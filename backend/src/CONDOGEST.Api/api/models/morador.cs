using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public class Morador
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

        [BsonElement("bloco")]
        public string bloco { get; set; } = string.Empty;

        [BsonElement("apartamento")]
        public string apartamento { get; set; } = string.Empty;

        [BsonElement("temVeiculo")]
        public bool temVeiculo { get; set; } = false;

        [BsonElement("placaVeiculo")]
        public string? placaVeiculo { get; set; } = string.Empty;

        [BsonElement("modeloVeiculo")]
        public string? modeloVeiculo { get; set; } = string.Empty;

        [BsonElement("senha")]
        public string senhaHash { get; set; } = string.Empty;

        [BsonElement("ativo")]
        public bool ativo { get; set; } = true;
    }
}
