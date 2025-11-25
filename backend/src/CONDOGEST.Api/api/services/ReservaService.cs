using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using MongoDB.Driver;

namespace api.services
{
    public class ReservaService
    {
        private readonly IMongoCollection<Reserva> _reservas;

        public ReservaService(IMongoDatabase database)
        {
            _reservas = database.GetCollection<Reserva>("reservas");
        }

        public async Task<Reserva> CreateAsync(Reserva reserva)
        {
            reserva.criadoEm = DateTime.UtcNow;
            reserva.status = ReservaStatus.PENDENTE;
            await _reservas.InsertOneAsync(reserva);
            return reserva;
        }

        public async Task<List<Reserva>> GetByMoradorAsync(string moradorEmail)
        {
            return await _reservas
                .Find(r => r.moradorEmail == moradorEmail)
                .SortByDescending(r => r.criadoEm)
                .ToListAsync();
        }

        public async Task<List<Reserva>> GetByCondominioAsync(string condominio)
        {
            return await _reservas
                .Find(r => r.condominio == condominio)
                .SortByDescending(r => r.criadoEm)
                .ToListAsync();
        }

        public async Task<Reserva?> UpdateStatusAsync(string id, ReservaStatus status, string? feedback)
        {
            var filter = Builders<Reserva>.Filter.Eq(r => r.id, id);
            var update = Builders<Reserva>.Update
                .Set(r => r.status, status)
                .Set(r => r.feedbackSindico, feedback ?? string.Empty)
                .Set(r => r.atualizadoEm, DateTime.UtcNow);

            return await _reservas.FindOneAndUpdateAsync(
                filter,
                update,
                new FindOneAndUpdateOptions<Reserva>
                {
                    ReturnDocument = ReturnDocument.After
                });
        }
    }
}
