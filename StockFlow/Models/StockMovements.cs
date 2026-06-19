using System.ComponentModel.DataAnnotations;

namespace StockFlow.Models
{
    public class StockMovements
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Ürün seçimi zorunludur")]
        public int ProductId { get; set; } // İlişkisiz olduğu için direkt int tutuyoruz

        [Required(ErrorMessage = "Hareket türü seçilmelidir")]
        public string MovementType { get; set; } // Örn: "Giriş" veya "Çıkış"

        [Required(ErrorMessage = "Miktar boş geçilemez")]
        [Range(1, int.MaxValue, ErrorMessage = "Miktar en az 1 olmalıdır")]
        public int Quantity { get; set; }

        [Required(ErrorMessage = "Hareket tarihi boş geçilemez")]
        public DateTime MovementDate { get; set; } = DateTime.Now;

        public string Description { get; set; }
    }
}