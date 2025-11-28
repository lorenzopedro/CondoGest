using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using MongoDB.Driver;

namespace api.services
{
    public class ForumService
    {
        private readonly IMongoCollection<ForumMessage> _forum;

        public ForumService(IMongoDatabase database)
        {
            _forum = database.GetCollection<ForumMessage>("forum");
        }

        public async Task<List<ForumMessage>> GetByCondominioAsync(string condominio)
        {
            var filter = Builders<ForumMessage>.Filter.Eq(f => f.condominio, condominio);
            return await _forum
                .Find(filter)
                .SortByDescending(f => f.criadoEm)
                .ToListAsync();
        }

        public async Task<ForumMessage> CreateAsync(ForumMessage message)
        {
            message.criadoEm = System.DateTime.UtcNow;
            await _forum.InsertOneAsync(message);
            return message;
        }
    }
}