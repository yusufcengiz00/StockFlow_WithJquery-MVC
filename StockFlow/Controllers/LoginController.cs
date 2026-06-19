using Microsoft.AspNetCore.Mvc;

namespace StockFlow.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
