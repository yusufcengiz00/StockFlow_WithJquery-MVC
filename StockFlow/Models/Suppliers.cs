using System.ComponentModel.DataAnnotations;

namespace StockFlow.Models
{
    public class Suppliers
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tedarikçi adı boş geçilemez")]
        public string CompanyName { get; set; }

        [Required(ErrorMessage = "Yetkili kişi boş geçilemez")]
        public string ContactName { get; set; }

        [Required(ErrorMessage = "Telefon numarası boş geçilemez")]
        [Phone(ErrorMessage = "Geçerli bir telefon numarası giriniz")]
        public string Phone { get; set; }

        public string Email { get; set; }
        public string City { get; set; }
    }
}