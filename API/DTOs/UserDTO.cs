
namespace API.DTOs
{
    public class UserDTO
    {
        public required string Email { get; set; }
        public required string Token { get; set; }    
        public required string DisplayName { get; set; }
        }
}