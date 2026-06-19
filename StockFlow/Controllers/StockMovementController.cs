using Microsoft.AspNetCore.Mvc;
using StockFlow.Data;
using StockFlow.Models;
using System;
using System.Linq;

namespace StockFlow.Controllers
{
    public class StockMovementController : Controller
    {
        private readonly ApplicationDbContext _context;

        public StockMovementController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            return View();
        }

        // 1. LİSTELEME (GET - JSON) -> Tablolar ilişkisiz olduğu için => LINQ JOIN
        [HttpGet]
        public JsonResult StockMovementList()
        {
            var data = (from movement in _context.StockMovements
                        join product in _context.Products on movement.ProductId equals product.Id
                        select new
                        {
                            id = movement.Id,
                            productId = movement.ProductId,
                            productName = product.Name, // İlişki olmasa da Join sayesinde ismi alabildik
                            movementType = movement.MovementType,
                            quantity = movement.Quantity,
                            movementDate = movement.MovementDate.ToString("dd.MM.yyyy HH:mm"),
                            description = movement.Description
                        }).ToList();

            return new JsonResult(data);
        }

        // 2. EKLEME (POST - JSON) -> Manuel Id eşleştirmeli Stok Güncelleme
        [HttpPost]
        public JsonResult AddStockMovement(StockMovements stockMovements)
        {
            if (!ModelState.IsValid)
            {
                return new JsonResult("Validasyon hatası! Girdiğiniz verileri kontrol edin.");
            }

            // İlişki olmasa da elle ProductId üzerinden ürünü sorguluyoruz
            var product = _context.Products.FirstOrDefault(p => p.Id == stockMovements.ProductId);
            if (product == null)
            {
                return new JsonResult("Hareket yapılmak istenen ürün bulunamadı!");
            }

            // Stok Güncelleme Algoritması
            if (stockMovements.MovementType == "Giriş")
            {
                product.StockQuantity += stockMovements.Quantity;
            }
            else if (stockMovements.MovementType == "Çıkış")
            {
                if (product.StockQuantity < stockMovements.Quantity)
                {
                    return new JsonResult($"Yetersiz stok! Mevcut stok: {product.StockQuantity}. Çıkış yapılmak istenen: {stockMovements.Quantity}");
                }
                product.StockQuantity -= stockMovements.Quantity;
            }

            // Yeni hareketi oluştur
            var newStockMovement = new StockMovements()
            {
                ProductId = stockMovements.ProductId,
                MovementType = stockMovements.MovementType,
                Quantity = stockMovements.Quantity,
                MovementDate = DateTime.Now,
                Description = stockMovements.Description
            };

            _context.StockMovements.Add(newStockMovement);
            _context.Products.Update(product); // Ürün tablosundaki stok alanını günceller
            _context.SaveChanges();

            return new JsonResult("Stok hareketi başarıyla kaydedildi ve ürün stoğu güncellendi.");
        }

        // 3. DÜZENLEME İÇİN VERİ GETİRME (GET - JSON)
        [HttpGet]
        public JsonResult Edit(int id)
        {
            var data = _context.StockMovements.SingleOrDefault(m => m.Id == id);
            if (data == null)
            {
                return new JsonResult(new { error = "Stok hareketi bulunamadı" });
            }
            return new JsonResult(data);
        }

        // 4. VERİTABANINDA GÜNCELLEME (POST - JSON)
        [HttpPost]
        public JsonResult Update(StockMovements stockMovements)
        {
            var existingStockMovement = _context.StockMovements.Any(m => m.Id == stockMovements.Id);
            if (!existingStockMovement)
            {
                return new JsonResult("Güncellenecek stok hareketi bulunamadı!");
            }

            _context.StockMovements.Update(stockMovements);
            _context.SaveChanges();
            return new JsonResult("Stok hareketi başarıyla güncellendi.");
        }

        // 5. SİLME (GET) -> Manuel Id eşleştirmeli Stok İadesi
        [HttpGet]
        public JsonResult Delete(int id)
        {
            var data = _context.StockMovements.SingleOrDefault(m => m.Id == id);
            if (data == null)
            {
                return new JsonResult("Silinecek Stok hareketi bulunamadı.");
            }

            // Silinen harekete göre ana tablodaki stoğu düzeltelim
            var product = _context.Products.FirstOrDefault(p => p.Id == data.ProductId);
            if (product != null)
            {
                if (data.MovementType == "Giriş") product.StockQuantity -= data.Quantity;
                else if (data.MovementType == "Çıkış") product.StockQuantity += data.Quantity;

                _context.Products.Update(product);
            }

            _context.StockMovements.Remove(data);
            _context.SaveChanges();
            return new JsonResult("Stok hareketi başarıyla silindi ve ürün stoğu düzeltildi.");
        }
    }
}