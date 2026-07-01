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

        // Listeleme
        [HttpGet]
        public JsonResult StockMovementList()
        {
            var data = (from movement in _context.StockMovements
                        join product in _context.Products on movement.ProductId equals product.Id
                        select new
                        {
                            id = movement.Id,
                            productId = movement.ProductId,
                            productName = product.Name,
                            movementType = movement.MovementType,
                            quantity = movement.Quantity,
                            movementDate = movement.MovementDate.ToString("dd.MM.yyyy HH:mm"),
                            description = movement.Description
                        }).ToList();

            return new JsonResult(data);
        }

        // Ekleme
        [HttpPost]
        public JsonResult AddStockMovement(StockMovements stockMovements)
        {
            if (!ModelState.IsValid)
            {
                return new JsonResult("Validasyon hatası! Girdiğiniz verileri kontrol edin.");
            }

            var product = _context.Products.FirstOrDefault(p => p.Id == stockMovements.ProductId);
            if (product == null)
            {
                return new JsonResult("Hareket yapılmak istenen ürün bulunamadı!");
            }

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

            var newStockMovement = new StockMovements()
            {
                ProductId = stockMovements.ProductId,
                MovementType = stockMovements.MovementType,
                Quantity = stockMovements.Quantity,
                MovementDate = DateTime.Now,
                Description = stockMovements.Description
            };

            _context.StockMovements.Add(newStockMovement);
            _context.Products.Update(product);
            _context.SaveChanges();

            return new JsonResult("Stok hareketi başarıyla kaydedildi ve ürün stoğu güncellendi.");
        }

        // Düzenleme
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

        // Güncelleme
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

        // Silme
        [HttpGet]
        public JsonResult Delete(int id)
        {
            var data = _context.StockMovements.SingleOrDefault(m => m.Id == id);
            if (data == null)
            {
                return new JsonResult("Silinecek Stok hareketi bulunamadı.");
            }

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