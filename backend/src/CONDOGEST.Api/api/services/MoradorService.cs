using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Text.RegularExpressions;
using api.models;
using MongoDB.Driver;
using Microsoft.AspNetCore.Identity;
using api.DTO.Morador;
using MongoDB.Bson;
using Microsoft.Extensions.Options;

namespace api.services
{
    public class MoradorService
    {
        private readonly IMongoDatabase _database;
        private readonly IMongoCollection<Morador> _moradores;
        private readonly PasswordHasher<Morador> _passwordHasher;

        public MoradorService(IMongoClient mongoClient, IOptions<MongoDbSettings> settings)
        {
            _database = mongoClient.GetDatabase(settings.Value.DatabaseName);
            _moradores = _database.GetCollection<Morador>("moradores");
            _passwordHasher = new PasswordHasher<Morador>();
        }

        public async Task<List<Morador>> GetAsync(GetMorador getMorador)
        {
            var filter = Builders<Morador>.Filter.Empty;

            if (!string.IsNullOrWhiteSpace(getMorador.nome))
            {
                var pattern = Regex.Escape(getMorador.nome);
                filter &= Builders<Morador>.Filter.Regex(m => m.nome, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.cpf))
            {
                var pattern = $"^{Regex.Escape(getMorador.cpf)}$";
                filter &= Builders<Morador>.Filter.Regex(m => m.cpf, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.email))
            {
                var pattern = Regex.Escape(getMorador.email);
                filter &= Builders<Morador>.Filter.Regex(m => m.email, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.telefone))
            {
                var pattern = $"^{Regex.Escape(getMorador.telefone)}$";
                filter &= Builders<Morador>.Filter.Regex(m => m.telefone, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.bloco))
            {
                var pattern = $"^{Regex.Escape(getMorador.bloco)}$";
                filter &= Builders<Morador>.Filter.Regex(m => m.bloco, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.apartamento))
            {
                var pattern = $"^{Regex.Escape(getMorador.apartamento)}$";
                filter &= Builders<Morador>.Filter.Regex(m => m.apartamento, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.placaVeiculo))
            {
                var pattern = $"^{Regex.Escape(getMorador.placaVeiculo)}$";
                filter &= Builders<Morador>.Filter.Regex(m => m.placaVeiculo, new BsonRegularExpression(pattern, "i"));
            }

            if (!string.IsNullOrWhiteSpace(getMorador.modeloVeiculo))
            {
                var pattern = Regex.Escape(getMorador.modeloVeiculo);
                filter &= Builders<Morador>.Filter.Regex(m => m.modeloVeiculo, new BsonRegularExpression(pattern, "i"));
            }

            if (getMorador.ativo.HasValue)
            {
                filter &= Builders<Morador>.Filter.Eq(m => m.ativo, getMorador.ativo.Value);
            }

            return await _moradores.Find(filter).ToListAsync();
        }

        public async Task<Morador?> GetAsync(string id) =>
            await _moradores.Find(m => m.id == id).FirstOrDefaultAsync();

        public async Task<Morador> CreateAsync(CreateMoradorDto createMorador, string senha)
        {
            try
            {
                var morador = new Morador
                {
                    nome = createMorador.nome,
                    cpf = createMorador.cpf,
                    email = createMorador.email,
                    telefone = createMorador.telefone,
                    condominio = createMorador.condominio,
                    bloco = createMorador.bloco,
                    apartamento = createMorador.apartamento,
                    temVeiculo = createMorador.temVeiculo,
                    placaVeiculo = createMorador.placaVeiculo,
                    modeloVeiculo = createMorador.modeloVeiculo,
                    ativo = createMorador.ativo
                };

                string hashedSenha = _passwordHasher.HashPassword(morador, senha);
                morador.senhaHash = hashedSenha;

                await _moradores.InsertOneAsync(morador);
                return morador;
            }
            catch (Exception ex)
            {
                throw new Exception("Erro ao criar morador: " + ex.Message);
            }
        }

        public async Task UpdateAsync(string id, Morador morador) =>
            await _moradores.ReplaceOneAsync(m => m.id == id, morador);

        public async Task RemoveAsync(string id) =>
            await _moradores.DeleteOneAsync(m => m.id == id);

        public async Task<Morador?> ValidateLoginAsync(string email, string senha)
        {
            var morador = await _moradores.Find(m => m.email == email).FirstOrDefaultAsync();
            if (morador == null) return null;

            var result = _passwordHasher.VerifyHashedPassword(morador, morador.senhaHash, senha);
            if (result == PasswordVerificationResult.Success ||
                result == PasswordVerificationResult.SuccessRehashNeeded)
            {
                return morador;
            }

            return null;
        }
    }
}
