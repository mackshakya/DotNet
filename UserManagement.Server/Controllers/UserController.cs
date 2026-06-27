using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using UserManagement.Server.Data;
using UserManagement.Server.Models;
using System.Net.Http;
using System.Threading.Tasks;
using System.Text.Json;

namespace UserManagement.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;
        public UserController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }
        [HttpGet("userdata")]
        
        public async Task<IActionResult> UserData()
        {
            using HttpClient client = new HttpClient();
            //var UserDatas = List<UserDataDetails>();

            List<UserDataDetails> userList = new List<UserDataDetails>();

            HttpResponseMessage response = await client.GetAsync("https://dummyjson.com/users");
            response.EnsureSuccessStatusCode();

            string responseBody = await response.Content.ReadAsStringAsync();
            using JsonDocument doc = JsonDocument.Parse(responseBody);
            JsonElement root = doc.RootElement;

            if (root.TryGetProperty("users", out JsonElement users))
            {
                foreach (JsonElement user in users.EnumerateArray())
                {

                    //UserDataDetails MyListUse = new UserDataDetails()
                    //{
                    //    FirstName = user.GetProperty("firstName").GetString(),
                    //    LastName = user.GetProperty("lastName").GetString(),
                    //    Gender = user.GetProperty("gender").GetString(),
                    //};
                    //userList.Add(MyListUse);
                    string firstName = user.GetProperty("firstName").GetString();
                    string lastName = user.GetProperty("lastName").GetString();
                    string gender = user.GetProperty("gender").GetString();

                    userList.Add(new UserDataDetails
                    {
                        //FirstName = $"{firstName} {lastName}",
                        FirstName = firstName,
                        LastName = lastName,
                        Gender = gender
                    });

                    
                }
            }

            // Create dummy user with extracted data
            var finalUser = new User
            {
                UserId = 1,
                FName = "John",
                MName = "A.",
                LName = "Doe",
                FullName = "John A. Doe",
                Email = "john.doe@example.com",
                PasswordHash = null,
                RegisteredAt = DateTime.Now,
                Age = 30,
                UserDatas = userList
            };
            // Deserialize to a dynamic object
            //var userData = JsonSerializer.Deserialize<dynamic>(responseBody);

            GetSeatMapDetailsList objGetSeatMapDetailsList1 = new GetSeatMapDetailsList
            {
                UnitKey = "101",
                Designator = "Des-101",
                Assignable = "Yes"
            };

            GetSeatMapDetailsList objGetSeatMapDetailsList2 = new GetSeatMapDetailsList();
            objGetSeatMapDetailsList2.UnitKey = "102";
            objGetSeatMapDetailsList2.Designator = "Des-102";
            objGetSeatMapDetailsList2.Assignable = "No";

            //List<GetSeatMapDetailsList> lst = new List<GetSeatMapDetailsList>();
            //lst.Add(objGetSeatMapDetailsList1);
            //lst.Add(objGetSeatMapDetailsList2);

            GetSeatMapDetails objGetSeatMapDetails = new GetSeatMapDetails();
            //objGetSeatMapDetails.GetSeatMapDetailsLists = objGetSeatMapDetailsList1;
            //objGetSeatMapDetails.GetSeatMapDetailsLists = objGetSeatMapDetailsList2;

            //objGetSeatMapDetails.GetSeatMapDetailsLists = lst;

            objGetSeatMapDetails.GetSeatMapDetailsLists.Add(objGetSeatMapDetailsList1);
            objGetSeatMapDetails.GetSeatMapDetailsLists.Add(objGetSeatMapDetailsList2);

            var first = objGetSeatMapDetails.GetSeatMapDetailsLists.FirstOrDefault();

            // Return the response as JSON
            return Ok(new { message = "User data fetched successfully", data = finalUser });
            //return Content(responseBody, "application/json");
        }

        private string GenerateJwtToken(User user)
        {
            var jwtSettings = _configuration.GetSection("Jwt");
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["Key"]));

            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.UserId.ToString()),
                new Claim(ClaimTypes.Name, user.FullName),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(Convert.ToDouble(jwtSettings["ExpiresInMinutes"])),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }


        [HttpPost("register")]
        public IActionResult Register([FromBody] User user)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState); // returns validation errors
            }

            if (_context.Users.Any(u => u.Email == user.Email))
                //return BadRequest("Email already exists.");
                return BadRequest(new { message = "Email already exists." });

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(user.PasswordHash);
            user.RegisteredAt = DateTime.Now;

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new { message = "User registered successfully" });
        }

        
        [HttpPost("login")]
        [Produces("application/json")]
        public IActionResult Login([FromBody] LoginRequest loginUser)
        {
            var user = _context.Users.FirstOrDefault(u => u.Email == loginUser.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(loginUser.PasswordHash, user.PasswordHash))
                return Unauthorized("Invalid email or password.");
            var token = GenerateJwtToken(user);
            return Ok(new
            {
                message = "Login successful",
                token,
                user = new { user.UserId, user.FullName, user.Email }
            });
        }

        [Authorize]
        [HttpGet]
        [Produces("application/json")]
        [ProducesResponseType(typeof(List<User>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = _context.Users
                .OrderBy(u => u.UserId)
                .Select(u => new { u.UserId, u.FullName, u.Email, u.RegisteredAt,u.Age, u.FName, u.MName, u.LName })
                .ToList();

            return Ok(new { users });
        }

        /// <summary>
        /// Gets user by ID
        /// </summary>
        /// <param name="id">User ID</param>
        /// <returns>User data</returns>
        /// <response code="200">Returns the user</response>
        /// <response code="401">If the token is missing or invalid</response>
        [Authorize]
        [HttpGet("{id}")]
        [Produces("application/json")]
        [ProducesResponseType(typeof(User), StatusCodes.Status200OK)]       
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public IActionResult GetUserByID(int id) { 
            var user = _context.Users.Find(id);
            if (user == null)
                return NotFound(new { message = "User not found" });
            var dto = new User
            {
                UserId = user.UserId,
                FullName = user.FullName,
                Email = user.Email,
                FName = user.FName,
                MName = user.MName,
                LName = user.LName,
                RegisteredAt = user.RegisteredAt,
                Age = user.Age
            };

            return Ok(dto);

        }
        [Authorize]
        [HttpPost("{id}")]
        [Produces("application/json")]
        [ProducesResponseType(typeof(User), StatusCodes.Status200OK)]
        public IActionResult UpdateUserByID(int id, [FromBody] User updateuser)
        {
            var user = _context.Users.Find(id);
            if (user == null)
                return NotFound(new { message = "User Not Found" });
            user.FullName = updateuser.FullName;
            user.FName = updateuser.FName;
            user.MName = updateuser.MName;
            user.LName = updateuser.LName;
            user.Email = updateuser.Email;
            user.Age = updateuser.Age;

            _context.SaveChanges();

            return Ok(new { message = "User updated successfully", user });

        }
    }
}
