using Microsoft.AspNetCore.Mvc;

namespace StockFlow.Controllers
{
    public class AdminController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
