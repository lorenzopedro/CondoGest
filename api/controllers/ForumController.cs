using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ForumController : ControllerBase
    {
        private readonly ForumService _forumService;

        public ForumController(ForumService forumService)
        {
            _forumService = forumService;
        }

        public class CreateForumDto
        {
            public string condominio { get; set; } = string.Empty;
            public string tipo { get; set; } = string.Empty;
            public string mensagem { get; set; } = string.Empty;
            public string autor { get; set; } = string.Empty;
            public string unidade { get; set; } = string.Empty;
        }

        [HttpGet]
        public async Task<ActionResult<List<ForumMessage>>> Get([FromQuery] string condominio)
        {
            if (string.IsNullOrWhiteSpace(condominio))
                return BadRequest(new { message = "Condomínio é obrigatório." });

            var msgs = await _forumService.GetByCondominioAsync(condominio);
            return Ok(msgs);
        }

        [HttpPost]
        public async Task<ActionResult<ForumMessage>> Create([FromBody] CreateForumDto dto)
        {
            var msg = new ForumMessage
            {
                condominio = dto.condominio,
                tipo = dto.tipo,
                mensagem = dto.mensagem,
                autor = dto.autor,
                unidade = dto.unidade
            };

            var criada = await _forumService.CreateAsync(msg);
            return Ok(criada);
        }
    }
}