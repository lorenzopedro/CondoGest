using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Options;
using api.models;
using MongoDB.Driver;
using Microsoft.OpenApi.Models;
using api.services;
using MongoDB.Bson;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.AspNetCore.Identity;

namespace CONDOGEST.Api
{
    public class Program
    {
        
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Configurar logging detalhado
            builder.Logging.ClearProviders();
            builder.Logging.AddConsole();
            builder.Logging.AddDebug();
            
            // Em produção, usar logging mais detalhado
            if (builder.Environment.IsProduction())
            {
                builder.Logging.SetMinimumLevel(LogLevel.Information);
                builder.Logging.AddFilter("Microsoft.EntityFrameworkCore", LogLevel.Warning);
                builder.Logging.AddFilter("System.Net.Http.HttpClient", LogLevel.Warning);
            }
            else
            {
                builder.Logging.SetMinimumLevel(LogLevel.Debug);
            }

            // Swagger
            builder.Services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo 
                { 
                    Title = "CONDOGEST API", 
                    Version = "v1",
                    Description = "API para gerenciamento de condomínio"
                });
            });

            // Configuração do MongoDB
            builder.Services.Configure<MongoDbSettings>(builder.Configuration.GetSection("MongoDbSettings"));
            
            builder.Services.AddSingleton<IMongoClient>(sp =>
            {
                var settings = sp.GetRequiredService<IOptions<MongoDbSettings>>().Value;
                return new MongoClient(settings.ConnectionString);
            });
            
            builder.Services.AddSingleton<IMongoDatabase>(sp =>
            {
                var client = sp.GetRequiredService<IMongoClient>();
                var settings = sp.GetRequiredService<IOptions<MongoDbSettings>>().Value;
                return client.GetDatabase(settings.DatabaseName);
            });

            // Serviços de domínio
            builder.Services.AddScoped<FuncionarioService>();
            builder.Services.AddScoped<MoradorService>();
            builder.Services.AddScoped<ReservaService>();
            builder.Services.AddScoped<AreaService>();
            builder.Services.AddScoped<AvisoService>();
            builder.Services.AddScoped<ForumService>();

            builder.Services.AddControllers();

            // CORS
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend", policy =>
                {
                    policy.WithOrigins(
                            "http://localhost:3000",
                            "http://localhost:5173",
                            "http://localhost:4173",
                            "https://*.azurestaticapps.net",
                            "https://seudominio.com")
                          .AllowAnyMethod()
                          .AllowAnyHeader()
                          .AllowCredentials();
                });
            });
            
            var app = builder.Build();
            
            var logger = app.Services.GetRequiredService<ILogger<Program>>();
            logger.LogInformation("Aplicação CONDOGEST iniciada em {DateTime}", DateTime.Now);

            // Middleware de erros
            app.UseMiddleware<CONDOGEST.Api.Middleware.ErrorHandlingMiddleware>();

            // Swagger
            app.UseSwagger();
            app.UseSwaggerUI(c =>
            {
                c.SwaggerEndpoint("/swagger/v1/swagger.json", "CONDOGEST API V1");
                c.RoutePrefix = string.Empty;
            });

            app.UseHttpsRedirection();

            // Logging de requisição
            app.Use(async (context, next) =>
            {
                var loggerReq = context.RequestServices.GetRequiredService<ILogger<Program>>();
                loggerReq.LogInformation("🌐 {Method} {Path} - User-Agent: {UserAgent}", 
                    context.Request.Method, 
                    context.Request.Path, 
                    context.Request.Headers.UserAgent.ToString());
                    
                await next();
                
                loggerReq.LogInformation("✅ {Method} {Path} - Status: {StatusCode}", 
                    context.Request.Method, 
                    context.Request.Path, 
                    context.Response.StatusCode);
            });

            app.UseCors("AllowFrontend");

            app.MapControllers();

            // Testar conectividade + seed do síndico
            try
            {
                var mongoClient = app.Services.GetRequiredService<IMongoClient>();
                var database = app.Services.GetRequiredService<IMongoDatabase>();
                var mongoSettings = app.Services.GetRequiredService<IOptions<MongoDbSettings>>().Value;
                
                logger.LogInformation("🔍 Testando conectividade com MongoDB...");
                logger.LogInformation("📊 Database: {DatabaseName}", mongoSettings.DatabaseName);
                logger.LogInformation("🔗 Connection String: {ConnectionString}", 
                    mongoSettings.ConnectionString?.Substring(0, Math.Min(50, mongoSettings.ConnectionString.Length)) + "...");
                
                var serverCheckCancellation = new CancellationTokenSource(TimeSpan.FromSeconds(120));
                var result = await database.RunCommandAsync<BsonDocument>("{ping:1}", cancellationToken: serverCheckCancellation.Token);
                
                logger.LogInformation("✅ Conectividade com MongoDB confirmada! Resposta: {Response}", result.ToJson());
                
                var funcionariosCollectionDoc = database.GetCollection<BsonDocument>("funcionarios");
                var count = await funcionariosCollectionDoc.CountDocumentsAsync(new BsonDocument());
                logger.LogInformation("📈 Funcionários na base: {Count}", count);

                // Garantir um síndico padrão
                var funcionariosCollection = database.GetCollection<Funcionario>("funcionarios");
                var sindicoExistente = await funcionariosCollection
                    .Find(f => f.tipo == FuncionarioTipo.SINDICO && f.ativo)
                    .FirstOrDefaultAsync();

                if (sindicoExistente == null)
                {
                    var novoSindico = new Funcionario
                    {
                        nome = "Síndico do Sistema",
                        email = "sindico@condogest.com",
                        cpf = "00000000000",
                        telefone = "34999999999",
                        tipo = FuncionarioTipo.SINDICO,
                        dataAdmissao = DateTime.UtcNow,
                        dataDemissao = null,
                        ativo = true
                    };

                    var hasher = new PasswordHasher<Funcionario>();
                    var senhaPadrao = "Senha@123";
                    novoSindico.senhaHash = hasher.HashPassword(novoSindico, senhaPadrao);

                    await funcionariosCollection.InsertOneAsync(novoSindico);
                    logger.LogInformation("✅ Síndico padrão criado: email={Email} senha={Senha}", novoSindico.email, senhaPadrao);
                }
                else
                {
                    logger.LogInformation("✔️ Já existe um síndico cadastrado ({Email})", sindicoExistente.email);
                }
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "❌ Erro ao conectar com MongoDB ou realizar seed: {Message}", ex.Message);
                logger.LogError("🔍 Detalhes do erro: {StackTrace}", ex.StackTrace);
                logger.LogWarning("⚠️  A aplicação continuará, mas pode haver problemas ao acessar dados.");
            }

            logger.LogInformation("Configuração completa. Iniciando servidor...");
            await app.RunAsync();
        }
    }
}