using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public class Funcionario
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string id { get; set; } = string.Empty;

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
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime dataAdmissao { get; set; }

        [BsonElement("dataDemissao")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime? dataDemissao { get; set; }

        [BsonElement("senha")]
        public string senhaHash { get; set; } = string.Empty;

        [BsonElement("ativo")]
        public bool ativo { get; set; } = true;
    }

    public enum FuncionarioTipo
    {
        ADMINISTRADOR = 0,
        SINDICO = 1,
        ZELADOR = 2,
        OUTROS = 3
    }
}
