using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AvisoController : ControllerBase
    {
        private readonly AvisoService _avisoService;

        public AvisoController(AvisoService avisoService)
        {
            _avisoService = avisoService;
        }

        public class CreateAvisoDto
        {
            public string condominio { get; set; } = string.Empty;
            public string titulo { get; set; } = string.Empty;
            public string mensagem { get; set; } = string.Empty;
            public string criadoPor { get; set; } = string.Empty;
        }

        [HttpGet]
        public async Task<ActionResult<List<Aviso>>> Get([FromQuery] string condominio)
        {
            if (string.IsNullOrWhiteSpace(condominio))
                return BadRequest(new { message = "Condomínio é obrigatório." });

            var avisos = await _avisoService.GetByCondominioAsync(condominio);
            return Ok(avisos);
        }

        [HttpPost]
        public async Task<ActionResult<Aviso>> Create([FromBody] CreateAvisoDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.condominio) || string.IsNullOrWhiteSpace(dto.titulo))
                return BadRequest(new { message = "Condomínio e título são obrigatórios." });

            var aviso = new Aviso
            {
                condominio = dto.condominio,
                titulo = dto.titulo,
                mensagem = dto.mensagem,
                criadoPor = dto.criadoPor
            };

            var criado = await _avisoService.CreateAsync(aviso);
            return Ok(criado);
        }
    }
}
