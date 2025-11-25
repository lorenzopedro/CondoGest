
namespace api.DTO.Morador;

public class GetMorador
{
    public string? nome { get; set; } = string.Empty;
    public string? cpf { get; set; } = string.Empty;
    public string? email { get; set; } = string.Empty;
    public string? telefone { get; set; } = string.Empty;
    public string? bloco { get; set; } = string.Empty;
    public string? apartamento { get; set; } = string.Empty;
    public string? placaVeiculo { get; set; } = string.Empty;
    public string? modeloVeiculo { get; set; } = string.Empty;
    public bool? ativo { get; set; } = true;
    
} 