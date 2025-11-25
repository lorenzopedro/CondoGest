using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using MongoDB.Driver;

namespace api.services
{
    public class AreaService
    {
        private readonly IMongoCollection<AreaReserva> _areas;

        public AreaService(IMongoDatabase database)
        {
            _areas = database.GetCollection<AreaReserva>("areas_reserva");
        }

        public async Task<List<AreaReserva>> GetByCondominioAsync(string condominio)
        {
            var filter = Builders<AreaReserva>.Filter.Eq(a => a.condominio, condominio) &
                         Builders<AreaReserva>.Filter.Eq(a => a.ativo, true);

            return await _areas
                .Find(filter)
                .SortBy(a => a.nome)
                .ToListAsync();
        }

        public async Task<AreaReserva> CreateAsync(AreaReserva area)
        {
            area.ativo = true;
            await _areas.InsertOneAsync(area);
            return area;
        }
    }
}
