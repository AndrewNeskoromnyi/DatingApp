
using Microsoft.EntityFrameworkCore;

namespace DatingApp.API.Data
{
    public  class AppDbContext(DbContextOptions options) : DbContext(options)
    {
        public DbSet<Entities.AppUser> Users => Set<Entities.AppUser>();
    }
}