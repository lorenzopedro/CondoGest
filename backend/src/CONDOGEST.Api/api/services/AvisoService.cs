using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using MongoDB.Driver;

namespace api.services
{
    public class AvisoService
    {
        private readonly IMongoCollection<Aviso> _avisos;

        public AvisoService(IMongoDatabase database)
        {
            _avisos = database.GetCollection<Aviso>("avisos");
        }

        public async Task<List<Aviso>> GetByCondominioAsync(string condominio)
        {
            var filter = Builders<Aviso>.Filter.Eq(a => a.condominio, condominio);
            return await _avisos
                .Find(filter)
                .SortByDescending(a => a.criadoEm)
                .ToListAsync();
        }

        public async Task<Aviso> CreateAsync(Aviso aviso)
        {
            await _avisos.InsertOneAsync(aviso);
            return aviso;
        }
    }
}
