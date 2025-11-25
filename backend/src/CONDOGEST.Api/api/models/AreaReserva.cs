using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace api.models
{
    public class AreaReserva
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string id { get; set; } = string.Empty;

        [BsonElement("condominio")]
        public string condominio { get; set; } = string.Empty;

        [BsonElement("nome")]
        public string nome { get; set; } = string.Empty;

        [BsonElement("descricao")]
        public string descricao { get; set; } = string.Empty;

        [BsonElement("emoji")]
        public string emoji { get; set; } = "🏢";

        [BsonElement("ativo")]
        public bool ativo { get; set; } = true;
    }
}
