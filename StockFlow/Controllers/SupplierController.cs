using Microsoft.AspNetCore.Mvc;
using StockFlow.Data;
using StockFlow.Models;
using System.Linq;

namespace StockFlow.Controllers
{
    public class SupplierController : Controller
    {
        private readonly ApplicationDbContext _context;

        public SupplierController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            return View();
        }

        // Listeleme
        [HttpGet]
        public JsonResult SupplierList()
        {
            var data = _context.Suppliers.ToList();
            return new JsonResult(data);
        }

        // Ekleme
        [HttpPost]
        public JsonResult AddSupplier(Suppliers suppliers)
        {
            if (ModelState.IsValid)
            {
                var newSupplier = new Suppliers()
                {
                    CompanyName = suppliers.CompanyName,
                    ContactName = suppliers.ContactName,
                    Phone = suppliers.Phone,
                    Email = suppliers.Email,
                    City = suppliers.City
                };

                _context.Suppliers.Add(newSupplier);
                _context.SaveChanges();
                return new JsonResult("Tedarikçi başarıyla kaydedildi.");
            }

            return new JsonResult("Validasyon hatası! Girdiğiniz verileri kontrol edin.");
        }

        // Düzenleme
        [HttpGet]
        public JsonResult Edit(int id)
        {
            var data = _context.Suppliers.SingleOrDefault(m => m.Id == id);
            if (data == null)
            {
                return new JsonResult(new { error = "Tedarikçi bulunamadı" });
            }
            return new JsonResult(data);
        }

        // Güncelleme
        [HttpPost]
        public JsonResult Update(Suppliers suppliers)
        {
            var existingSupplier = _context.Suppliers.Any(m => m.Id == suppliers.Id);
            if (!existingSupplier)
            {
                return new JsonResult("Güncellenecek tedarikçi bulunamadı!");
            }

            _context.Suppliers.Update(suppliers);
            _context.SaveChanges();
            return new JsonResult("Tedarikçi başarıyla güncellendi.");
        }

        // Silme
        [HttpGet]
        public JsonResult Delete(int id)
        {
            var data = _context.Suppliers.SingleOrDefault(m => m.Id == id);
            if (data != null)
            {
                _context.Suppliers.Remove(data);
                _context.SaveChanges();
                return new JsonResult("Tedarikçi başarıyla silindi.");
            }
            return new JsonResult("Silinecek tedarikçi bulunamadı.");
        }
    }
}