using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReservaController : ControllerBase
    {
        private readonly ReservaService _reservaService;

        public ReservaController(ReservaService reservaService)
        {
            _reservaService = reservaService;
        }

        public class CreateReservaDto
        {
            public string condominio { get; set; } = string.Empty;
            public string areaId { get; set; } = string.Empty;
            public string areaNome { get; set; } = string.Empty;
            public string moradorEmail { get; set; } = string.Empty;
            public string moradorNome { get; set; } = string.Empty;
            public string unidade { get; set; } = string.Empty;
            public string data { get; set; } = string.Empty;
            public string horario { get; set; } = string.Empty;
            public string? observacoes { get; set; } = string.Empty;
        }

        public class UpdateReservaStatusDto
        {
            public ReservaStatus status { get; set; }
            public string? feedbackSindico { get; set; } = string.Empty;
        }

        [HttpPost]
        public async Task<ActionResult<Reserva>> Create([FromBody] CreateReservaDto dto)
        {
            var reserva = new Reserva
            {
                condominio = dto.condominio,
                areaId = dto.areaId,
                areaNome = dto.areaNome,
                moradorEmail = dto.moradorEmail,
                moradorNome = dto.moradorNome,
                unidade = dto.unidade,
                data = dto.data,
                horario = dto.horario,
                observacoes = dto.observacoes ?? string.Empty
            };

            var criada = await _reservaService.CreateAsync(reserva);
            return Ok(criada);
        }

        [HttpGet("morador/{email}")]
        public async Task<ActionResult<List<Reserva>>> GetByMorador(string email)
        {
            var reservas = await _reservaService.GetByMoradorAsync(email);
            return Ok(reservas);
        }

        [HttpGet]
        public async Task<ActionResult<List<Reserva>>> GetByCondominio([FromQuery] string condominio)
        {
            if (string.IsNullOrWhiteSpace(condominio))
                return BadRequest(new { message = "Condomínio é obrigatório." });

            var reservas = await _reservaService.GetByCondominioAsync(condominio);
            return Ok(reservas);
        }

        [HttpPut("{id}/status")]
        public async Task<ActionResult<Reserva>> AtualizarStatus(string id, [FromBody] UpdateReservaStatusDto dto)
        {
            var reserva = await _reservaService.UpdateStatusAsync(id, dto.status, dto.feedbackSindico);
            if (reserva == null)
                return NotFound(new { message = "Reserva não encontrada." });

            return Ok(reserva);
        }
    }
}
