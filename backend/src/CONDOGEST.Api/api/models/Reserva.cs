using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public enum ReservaStatus
    {
        PENDENTE = 0,
        APROVADA = 1,
        RECUSADA = 2
    }

    public class Reserva
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string id { get; set; } = string.Empty;

        [BsonElement("condominio")]
        public string condominio { get; set; } = string.Empty;

        // Pode ser o ID da área ou apenas uma chave string
        [BsonElement("areaId")]
        public string areaId { get; set; } = string.Empty;

        [BsonElement("areaNome")]
        public string areaNome { get; set; } = string.Empty;

        [BsonElement("moradorEmail")]
        public string moradorEmail { get; set; } = string.Empty;

        [BsonElement("moradorNome")]
        public string moradorNome { get; set; } = string.Empty;

        [BsonElement("unidade")]
        public string unidade { get; set; } = string.Empty;

        // Para simplificar, vou armazenar como string (yyyy-MM-dd e HH:mm)
        [BsonElement("data")]
        public string data { get; set; } = string.Empty;

        [BsonElement("horario")]
        public string horario { get; set; } = string.Empty;

        [BsonElement("observacoes")]
        public string observacoes { get; set; } = string.Empty;

        [BsonElement("status")]
        public ReservaStatus status { get; set; } = ReservaStatus.PENDENTE;

        [BsonElement("feedbackSindico")]
        public string feedbackSindico { get; set; } = string.Empty;

        [BsonElement("criadoEm")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime criadoEm { get; set; } = DateTime.UtcNow;

        [BsonElement("atualizadoEm")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)]
        public DateTime? atualizadoEm { get; set; }
    }
}
