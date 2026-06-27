using System.ComponentModel.DataAnnotations;

namespace UserManagement.Server.Models
{
    public class User
    {
        public int UserId { get; set; }
        public string FName { get; set; }
        public string MName { get; set; }
        public string LName { get; set; }

        [Required(ErrorMessage = "Full name is required.")]
        [StringLength(100,ErrorMessage = "Full name can't exceed 100 characters.")]
        public string FullName { get; set; }

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Email format is invalid.")]
        public string Email { get; set; }
        public string? PasswordHash { get; set; }
        public DateTime? RegisteredAt { get; set; } = DateTime.Now;

        [Range(18, 100, ErrorMessage = "Age must be between 18 and 100.")]
        public int Age { get; set; }

        public List<UserDataDetails>? UserDatas { get; set; }
    }

    public class UserDataDetails
    {
        [Key] // This is important
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Gender { get; set; }
    }
}
