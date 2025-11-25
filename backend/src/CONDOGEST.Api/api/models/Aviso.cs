using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public class Aviso
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string id { get; set; } = string.Empty;

        [BsonElement("condominio")]
        public string condominio { get; set; } = string.Empty;

        [BsonElement("titulo")]
        public string titulo { get; set; } = string.Empty;

        [BsonElement("mensagem")]
        public string mensagem { get; set; } = string.Empty;

        [BsonElement("criadoPor")]
        public string criadoPor { get; set; } = string.Empty;

        [BsonElement("criadoEm")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime criadoEm { get; set; } = DateTime.UtcNow;
    }
}
