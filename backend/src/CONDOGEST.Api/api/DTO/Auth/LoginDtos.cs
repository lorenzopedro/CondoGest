namespace api.DTO.Auth
{
    public class LoginRequest
    {
        public string email { get; set; } = string.Empty;
        public string senha { get; set; } = string.Empty;
    }

    public class LoginResponse
    {
        public string id { get; set; } = string.Empty;
        public string nome { get; set; } = string.Empty;
        public string email { get; set; } = string.Empty;
        public string tipo { get; set; } = string.Empty; 
    }
}
