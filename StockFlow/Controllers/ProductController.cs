using Microsoft.AspNetCore.Mvc;
using StockFlow.Data;
using StockFlow.Models;
using System.Linq;

namespace StockFlow.Controllers
{
    public class ProductController : Controller
    {
        private readonly ApplicationDbContext _context;

        public ProductController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            return View();
        }

        // 1. LİSTELEME (GET - JSON)
        [HttpGet]
        public JsonResult ProductList()
        {
            var data = _context.Products.ToList();
            return new JsonResult(data);
        }

        // 2. EKLEME (POST - JSON)
        [HttpPost]
        public JsonResult AddProduct(Products product)
        {
            if (ModelState.IsValid)
            {
                var newProduct = new Products()
                {
                    Name = product.Name,
                    ProductCode = product.ProductCode,
                    StockQuantity = product.StockQuantity,
                    Price = product.Price
                };

                _context.Products.Add(newProduct);
                _context.SaveChanges();
                return new JsonResult("Ürün başarıyla kaydedildi.");
            }

            return new JsonResult("Validasyon hatası! Girdiğiniz verileri kontrol edin.");
        }

        // 3. DÜZENLEME İÇİN VERİ GETİRME (GET - JSON)
        [HttpGet]
        public JsonResult Edit(int id)
        {
            var data = _context.Products.SingleOrDefault(m => m.Id == id);
            if (data == null)
            {
                return new JsonResult(new { error = "Ürün bulunamadı" });
            }
            return new JsonResult(data);
        }

        // 4. VERİTABANINDA GÜNCELLEME (POST - JSON)
        [HttpPost]
        public JsonResult Update(Products product)
        {
            // ID'ye sahip ürünün veritabanında var olduğunu doğrula
            var existingProduct = _context.Products.Any(m => m.Id == product.Id);
            if (!existingProduct)
            {
                return new JsonResult("Güncellenecek ürün bulunamadı!");
            }

            _context.Products.Update(product);
            _context.SaveChanges();
            return new JsonResult("Ürün başarıyla güncellendi.");
        }

        // 5. SİLME (GET/POST - JSON)
        [HttpGet]
        public JsonResult Delete(int id)
        {
            var data = _context.Products.SingleOrDefault(m => m.Id == id);
            if (data != null)
            {
                _context.Products.Remove(data);
                _context.SaveChanges();
                return new JsonResult("Ürün başarıyla silindi.");
            }
            return new JsonResult("Silinecek ürün bulunamadı.");
        }
    }
}