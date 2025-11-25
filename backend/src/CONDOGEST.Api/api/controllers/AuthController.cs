using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly MoradorService _moradorService;
        private readonly FuncionarioService _funcionarioService;

        public AuthController(MoradorService moradorService, FuncionarioService funcionarioService)
        {
            _moradorService = moradorService;
            _funcionarioService = funcionarioService;
        }

        public class LoginRequest
        {
            public string email { get; set; } = string.Empty;
            public string senha { get; set; } = string.Empty;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.email) || string.IsNullOrWhiteSpace(request.senha))
                return BadRequest(new { message = "E-mail e senha obrigatórios." });

            // 1) Tenta morador
            var morador = await _moradorService.ValidateLoginAsync(request.email, request.senha);
            if (morador != null)
            {
                var unidade = $"{morador.bloco} {morador.apartamento}".Trim();

                return Ok(new
                {
                    id = morador.id,
                    nome = morador.nome,
                    email = morador.email,
                    tipoUsuario = "morador",
                    condominio = morador.condominio,
                    bloco = morador.bloco,
                    apartamento = morador.apartamento,
                    unidade
                });
            }

            var funcionario = await _funcionarioService.ValidateLoginAsync(request.email, request.senha);
            if (funcionario != null)
            {
                var tipoUsuario = funcionario.tipo == FuncionarioTipo.SINDICO
                    ? "sindico"
                    : "funcionario";

                return Ok(new
                {
                    id = funcionario.id,
                    nome = funcionario.nome,
                    email = funcionario.email,
                    tipoUsuario,
                    condominio = funcionario.condominio,
                    unidade = string.Empty
                });
            }

            return Unauthorized(new { message = "E-mail ou senha inválidos." });
        }
    }
}
