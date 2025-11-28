using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public class ForumMessage
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string id { get; set; } = string.Empty;

        [BsonElement("condominio")]
        public string condominio { get; set; } = string.Empty;

        [BsonElement("tipo")]
        public string tipo { get; set; } = "reclamacao"; // reclamacao, sugestao, elogio, outro

        [BsonElement("mensagem")]
        public string mensagem { get; set; } = string.Empty;

        [BsonElement("autor")]
        public string autor { get; set; } = string.Empty; // Nome do morador

        [BsonElement("unidade")]
        public string unidade { get; set; } = string.Empty;

        [BsonElement("criadoEm")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime criadoEm { get; set; } = DateTime.UtcNow;
    }
}