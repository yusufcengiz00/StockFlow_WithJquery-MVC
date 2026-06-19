using System.ComponentModel.DataAnnotations;

namespace StockFlow.Models
{
    public class Products
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Ürün adı boş geçilemez")]
        [StringLength(100, ErrorMessage = "Ürün adı en fazla {1} karakter olabilir")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Ürün kodu boş geçilemez")]
        public string ProductCode { get; set; }

        [Required(ErrorMessage = "Stok miktarı boş geçilemez")]
        public int StockQuantity { get; set; }

        [Required(ErrorMessage = "Fiyat boş geçilemez")]
        public decimal Price { get; set; }
    }
}