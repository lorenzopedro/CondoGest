using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;
using api.DTO.Funcionario;
using Microsoft.Extensions.Logging;

namespace api.controllers;

[ApiController]
[Route("api/[controller]")]
public class FuncionarioController : ControllerBase
{
    private readonly FuncionarioService _funcionarioService;
    private readonly ILogger<FuncionarioController> _logger;

    public FuncionarioController(FuncionarioService funcionarioService, ILogger<FuncionarioController> logger)
    {
        _funcionarioService = funcionarioService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<List<Funcionario>>> Get()
    {
        try
        {
            _logger.LogInformation("Iniciando busca de todos os funcionários");
            var funcionarios = await _funcionarioService.GetAsync();
            _logger.LogInformation("Busca concluída. Encontrados {Count} funcionários", funcionarios.Count);
            return Ok(funcionarios);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao buscar funcionários");
            return StatusCode(500, new { message = "Erro interno do servidor", error = ex.Message });
        }
    }

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Funcionario>> Get(string id)
    {
        try
        {
            _logger.LogInformation("Buscando funcionário com ID: {Id}", id);
            var funcionario = await _funcionarioService.GetAsync(id);

            if (funcionario == null)
            {
                _logger.LogWarning("Funcionário não encontrado com ID: {Id}", id);
                return NotFound(new { message = "Funcionário não encontrado" });
            }

            _logger.LogInformation("Funcionário encontrado: {Nome}", funcionario.nome);
            return Ok(funcionario);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao buscar funcionário com ID: {Id}", id);
            return StatusCode(500, new { message = "Erro interno do servidor", error = ex.Message });
        }
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateFuncionarioDto dto, string senha)
    {
        try
        {
            _logger.LogInformation("Criando novo funcionário: {Nome}", dto.nome);
            await _funcionarioService.CreateAsync(dto, senha);
            _logger.LogInformation("Funcionário criado com sucesso: {Nome}", dto.nome);
            return Ok(new { message = "Funcionário criado com sucesso" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao criar funcionário: {Nome}", dto.nome);
            return StatusCode(500, new { message = "Erro interno do servidor", error = ex.Message });
        }
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Funcionario funcionario)
    {
        try
        {
            _logger.LogInformation("Atualizando funcionário com ID: {Id}", id);
            var existingFuncionario = await _funcionarioService.GetAsync(id);

            if (existingFuncionario == null)
            {
                _logger.LogWarning("Funcionário não encontrado para atualização com ID: {Id}", id);
                return NotFound(new { message = "Funcionário não encontrado" });
            }

            funcionario.id = existingFuncionario.id;
            await _funcionarioService.UpdateAsync(id, funcionario);
            _logger.LogInformation("Funcionário atualizado com sucesso: {Id}", id);

            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao atualizar funcionário com ID: {Id}", id);
            return StatusCode(500, new { message = "Erro interno do servidor", error = ex.Message });
        }
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        try
        {
            _logger.LogInformation("Removendo funcionário com ID: {Id}", id);
            var funcionario = await _funcionarioService.GetAsync(id);

            if (funcionario == null)
            {
                _logger.LogWarning("Funcionário não encontrado para remoção com ID: {Id}", id);
                return NotFound(new { message = "Funcionário não encontrado" });
            }

            await _funcionarioService.RemoveAsync(id);
            _logger.LogInformation("Funcionário removido com sucesso: {Id}", id);

            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao remover funcionário com ID: {Id}", id);
            return StatusCode(500, new { message = "Erro interno do servidor", error = ex.Message });
        }
    }

     public class CreateSindicoDto
    {
        public string nome { get; set; } = string.Empty;
        public string cpf { get; set; } = string.Empty;
        public string email { get; set; } = string.Empty;
        public string telefone { get; set; } = string.Empty;
        public string condominio { get; set; } = string.Empty;
        public string senha { get; set; } = string.Empty;
    }

    [HttpPost("sindico")]
    public async Task<IActionResult> CreateSindico([FromBody] CreateSindicoDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.condominio) || string.IsNullOrWhiteSpace(dto.email) || string.IsNullOrWhiteSpace(dto.senha))
            return BadRequest(new { message = "Condomínio, e-mail e senha são obrigatórios." });

        var createDto = new CreateFuncionarioDto
        {
            nome = dto.nome,
            cpf = dto.cpf,
            email = dto.email,
            telefone = dto.telefone,
            condominio = dto.condominio,
            tipo = FuncionarioTipo.SINDICO,
            dataAdmissao = System.DateTime.UtcNow,
            ativo = true
        };

        await _funcionarioService.CreateAsync(createDto, dto.senha);
        return Ok(new { message = "Síndico criado com sucesso." });
    }

}