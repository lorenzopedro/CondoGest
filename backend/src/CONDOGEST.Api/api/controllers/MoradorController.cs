using System.Collections.Generic;
using System.Threading.Tasks;
using api.DTO.Morador;
using api.models;
using api.services;
using Microsoft.AspNetCore.Mvc;

namespace api.controllers;

[ApiController]
[Route("api/[controller]")]
public class MoradorController : ControllerBase
{
    private readonly MoradorService _moradorService;

    public MoradorController(MoradorService moradorService)
    {
        _moradorService = moradorService;
    }

    [HttpGet]
    public async Task<ActionResult<List<Morador>>> Get(GetMorador getMorador) =>
        await _moradorService.GetAsync(getMorador);

    [HttpGet("{id}")]
    public async Task<ActionResult<Morador?>> Get(string id) =>
        await _moradorService.GetAsync(id);

    [HttpPost]
    public async Task<Morador> Create(CreateMoradorDto createMorador, string senha)
    {
        return await _moradorService.CreateAsync(createMorador, senha);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, Morador morador)
    {
        await _moradorService.UpdateAsync(id, morador);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        await _moradorService.RemoveAsync(id);
        return NoContent();
    }
}