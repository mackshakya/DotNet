using Microsoft.EntityFrameworkCore;
using UserManagement.Server.Models;

namespace UserManagement.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        // Add other DbSets here
    }
}
