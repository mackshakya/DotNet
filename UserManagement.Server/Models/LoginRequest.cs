using System.ComponentModel.DataAnnotations;

namespace UserManagement.Server.Models
{
    public class LoginRequest
    {
        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Email format is invalid.")]
        public string Email { get; set; }
        public string PasswordHash { get; set; }
    }
}
