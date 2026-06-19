using StockFlow.Models;
using Microsoft.EntityFrameworkCore;

namespace StockFlow.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        // Tablolarımızı buraya tanımlıyoruz:
        public DbSet<Products> Products { get; set; }
        public DbSet<Suppliers> Suppliers { get; set; }
        public DbSet<StockMovements> StockMovements { get; set; }
    }
}