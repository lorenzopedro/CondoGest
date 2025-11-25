using System;
using MongoDB.Bson.Serialization.Attributes;
using api.models;

namespace api.DTO.Funcionario
{
    public class CreateFuncionarioDto
    {
        [BsonElement("nome")]
        public string nome { get; set; } = string.Empty;

        [BsonElement("cpf")]
        public string cpf { get; set; } = string.Empty;

        [BsonElement("email")]
        public string email { get; set; } = string.Empty;

        [BsonElement("telefone")]
        public string telefone { get; set; } = string.Empty;

        [BsonElement("condominio")]
        public string condominio { get; set; } = string.Empty;

        [BsonElement("tipo")]
        public FuncionarioTipo tipo { get; set; }

        [BsonElement("dataAdmissao")]
        public DateTime dataAdmissao { get; set; }

        [BsonElement("ativo")]
        public bool ativo { get; set; } = true;
    }
}
