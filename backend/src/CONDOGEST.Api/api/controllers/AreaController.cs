using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AreaController : ControllerBase
    {
        private readonly AreaService _areaService;

        public AreaController(AreaService areaService)
        {
            _areaService = areaService;
        }

        public class CreateAreaDto
        {
            public string condominio { get; set; } = string.Empty;
            public string nome { get; set; } = string.Empty;
            public string? descricao { get; set; } = string.Empty;
            public string? emoji { get; set; } = "🏢";
        }

        [HttpGet]
        public async Task<ActionResult<List<AreaReserva>>> Get([FromQuery] string condominio)
        {
            if (string.IsNullOrWhiteSpace(condominio))
                return BadRequest(new { message = "Condomínio é obrigatório." });

            var areas = await _areaService.GetByCondominioAsync(condominio);
            return Ok(areas);
        }

        [HttpPost]
        public async Task<ActionResult<AreaReserva>> Create([FromBody] CreateAreaDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.condominio) || string.IsNullOrWhiteSpace(dto.nome))
                return BadRequest(new { message = "Condomínio e nome são obrigatórios." });

            var area = new AreaReserva
            {
                condominio = dto.condominio,
                nome = dto.nome,
                descricao = dto.descricao ?? string.Empty,
                emoji = string.IsNullOrWhiteSpace(dto.emoji) ? "🏢" : dto.emoji
            };

            var criada = await _areaService.CreateAsync(area);
            return Ok(criada);
        }
    }
}
