using Microsoft.AspNetCore.Mvc;
using System.Linq;
using StockFlow.Models;
using StockFlow.Data;

namespace StockFlow.Controllers
{
    public class UserController : Controller
    {
       
        private readonly ApplicationDbContext _context;

        public UserController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpGet]
        public IActionResult ProductList()
        {
            var products = _context.Products
                .Select(p => new
                {
                    productCode = p.ProductCode,
                    name = p.Name,
                    category = "Genel",
                    shelfLocation = "Belirtilmemiş",
                    stockQuantity = p.StockQuantity,
                    price = p.Price
                })
                .ToList();

            return Json(products);
        }
    }
}