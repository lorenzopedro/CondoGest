using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using MongoDB.Driver;
using Microsoft.AspNetCore.Identity;
using api.DTO.Funcionario;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Logging;

namespace api.services
{
    public class FuncionarioService
    {
        private readonly IMongoDatabase _database;
        private readonly IMongoCollection<Funcionario> _funcionarios;
        private readonly PasswordHasher<Funcionario> _passwordHasher;
        private readonly ILogger<FuncionarioService> _logger;

        public FuncionarioService(
            IMongoClient mongoClient,
            IOptions<MongoDbSettings> settings,
            ILogger<FuncionarioService> logger)
        {
            _logger = logger;
            _logger.LogInformation("Inicializando FuncionarioService...");

            try
            {
                _database = mongoClient.GetDatabase(settings.Value.DatabaseName);
                _funcionarios = _database.GetCollection<Funcionario>("funcionarios");
                _passwordHasher = new PasswordHasher<Funcionario>();

                _logger.LogInformation("FuncionarioService inicializado com sucesso. Database: {DatabaseName}", settings.Value.DatabaseName);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao inicializar FuncionarioService");
                throw;
            }
        }

        public async Task<List<Funcionario>> GetAsync()
        {
            try
            {
                _logger.LogInformation("Buscando todos os funcionários no banco de dados");
                var funcionarios = await _funcionarios.Find(_ => true).ToListAsync();
                _logger.LogInformation("Encontrados {Count} funcionários no banco", funcionarios.Count);
                return funcionarios;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao buscar funcionários no banco de dados");
                throw;
            }
        }

        public async Task<Funcionario?> GetAsync(string id)
        {
            try
            {
                _logger.LogInformation("Buscando funcionário por ID: {Id}", id);
                var funcionario = await _funcionarios.Find(f => f.id == id).FirstOrDefaultAsync();

                if (funcionario != null)
                    _logger.LogInformation("Funcionário encontrado: {Nome}", funcionario.nome);
                else
                    _logger.LogWarning("Funcionário não encontrado com ID: {Id}", id);

                return funcionario;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao buscar funcionário por ID: {Id}", id);
                throw;
            }
        }

        public async Task CreateAsync(CreateFuncionarioDto dto, string senha)
        {
            try
            {
                _logger.LogInformation("Criando novo funcionário: {Nome}", dto.nome);

                var funcionario = new Funcionario
                {
                    nome = dto.nome,
                    cpf = dto.cpf,
                    email = dto.email,
                    telefone = dto.telefone,
                    condominio = dto.condominio,
                    tipo = dto.tipo,
                    dataAdmissao = dto.dataAdmissao,
                    dataDemissao = null,
                    ativo = dto.ativo
                };

                string hashedSenha = _passwordHasher.HashPassword(funcionario, senha);
                funcionario.senhaHash = hashedSenha;

                await _funcionarios.InsertOneAsync(funcionario);
                _logger.LogInformation("Funcionário criado com sucesso: {Nome}, ID: {Id}", funcionario.nome, funcionario.id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao criar funcionário: {Nome}", dto.nome);
                throw;
            }
        }

        public async Task UpdateAsync(string id, Funcionario funcionario)
        {
            try
            {
                _logger.LogInformation("Atualizando funcionário: {Id}", id);
                var result = await _funcionarios.ReplaceOneAsync(f => f.id == id, funcionario);

                if (result.ModifiedCount > 0)
                    _logger.LogInformation("Funcionário atualizado com sucesso: {Id}", id);
                else
                    _logger.LogWarning("Nenhum funcionário foi atualizado. ID: {Id}", id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao atualizar funcionário: {Id}", id);
                throw;
            }
        }

        public async Task RemoveAsync(string id)
        {
            try
            {
                _logger.LogInformation("Removendo funcionário: {Id}", id);
                var result = await _funcionarios.DeleteOneAsync(f => f.id == id);

                if (result.DeletedCount > 0)
                    _logger.LogInformation("Funcionário removido com sucesso: {Id}", id);
                else
                    _logger.LogWarning("Nenhum funcionário foi removido. ID: {Id}", id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao remover funcionário: {Id}", id);
                throw;
            }
        }
        public async Task<Funcionario?> ValidateLoginAsync(string email, string senha)
        {
            var funcionario = await _funcionarios.Find(f => f.email == email).FirstOrDefaultAsync();
            if (funcionario == null) return null;

            var result = _passwordHasher.VerifyHashedPassword(funcionario, funcionario.senhaHash, senha);
            if (result == PasswordVerificationResult.Success ||
                result == PasswordVerificationResult.SuccessRehashNeeded)
            {
                return funcionario;
            }

            return null;
        }
    }
}
