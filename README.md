# 📦 StockFlow - Modern Stok & Depo Yönetim Otomasyonu

StockFlow, orta ve küçük ölçekli işletmelerin depolarındaki ürünleri, tedarikçi ağını ve anlık stok hareketlerini dinamik ve şık bir arayüzle izlemesini ve yönetmesini sağlayan ASP.NET Core tabanlı modern bir web otomasyonudur.

---

## ✨ Özellikler

StockFlow iki ana erişim paneli sunar: **Sistem Yöneticisi (Admin) Paneli** ve **Personel (Depo Görevlisi) Portalı**.

### 🛠️ Yönetici Paneli
*   **Ürün Kataloğu Yönetimi**: Yeni ürün ekleme, güncelleme, silme ve anlık arama desteği.
*   **Tedarikçi Ağı**: Depoya ürün sağlayan tüm tedarikçilerin (firma, yetkili, telefon, e-posta, şehir) kaydı ve yönetimi.
*   **Stok Hareketleri Kontrolü**: Depoya yapılan tüm giriş ve çıkışların takibi. Yeni stok hareketi işlendiğinde ilgili ürünün stoğu veritabanında otomatik olarak güncellenir. Stok hareketi silindiğinde ise stok iade edilerek düzeltilir.

### 👥 Personel Portalı
*   **Anlık Stok Takibi**: Depodaki ürünlerin güncel adetlerini ve durumlarını inceleme.
*   **Kritik Seviye Uyarıları**: Stok miktarı kritik eşiğin (10 adet ve altı) altına düşen ürünlerde otomatik görsel uyarı işareti.
*   **Dinamik Sıralama & Arama**: AJAX tabanlı animasyonlu ürün listeleme ve jQuery tabanlı anlık veri filtreleme.

---

## 🎨 Tasarım Sistemimiz (Modern & Premium UI)

Uygulamanın görsel tasarımı tamamen modern trendler çerçevesinde yenilenmiştir:
*   **Slate Dark Modu**: Göz yormayan koyu mavi/gri (`#0b0f19`) arka plan ve kontrast beyaz metinler.
*   **Cam Morfizasyonu (Glassmorphism)**: Bulanık arka plana ve ince yarı saydam kenarlıklara sahip premium kartlar (`backdrop-filter`).
*   **Canlı Aksanlar**: Mint yeşili (`#00ffb3`) ve indigo mavi (`#6366f1`) gradyanlı neon detaylar.
*   **Yumuşak Gölgeler & Mikro Animasyonlar**: Hover olunduğunda yükselen ve gölge yayan etkileşimli elemanlar.

---

## 🛠️ Kullanılan Teknolojiler

*   **Çekirdek (Backend)**: .NET Core 10.0 (ASP.NET Core MVC)
*   **Veri Tabanı & ORM**: Entity Framework Core & MS SQL Server
*   **Arayüz (Frontend)**: Bootstrap 5, HTML5, Vanilla CSS, FontAwesome 6, SB Admin 2 (Modernize edilmiş sürüm)
*   **Asenkron İşlemler**: jQuery, AJAX ve JSON veri yapıları

---

## 🚀 Yerel Kurulum Rehberi

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edebilirsiniz.

### Gereksinimler
*   [.NET Core 10.0 SDK](https://dotnet.microsoft.com/download)
*   [MS SQL Server](https://www.microsoft.com/sql-server)

### Kurulum Adımları

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/kullanici/StockFlow.git
    cd StockFlow/StockFlow
    ```

2.  **Veritabanı Bağlantısını Yapılandırın:**
    `StockFlow/appsettings.json` dosyasındaki `Default` ConnectionString bağlantı dizesini kendi SQL Server adresinize göre düzenleyin:
    ```json
    "ConnectionStrings": {
      "Default": "Server=YOUR_SERVER_NAME;Database=StockFlowDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
    }
    ```

3.  **Veritabanını Oluşturun ve Migration'ları Uygulayın:**
    Terminalde proje dizinindeyken aşağıdaki komutu çalıştırarak tabloları SQL Server üzerinde oluşturun:
    ```bash
    dotnet ef database update
    ```

4.  **Projeyi Başlatın:**
    Aşağıdaki komutla projeyi derleyip çalıştırabilirsiniz:
    ```bash
    dotnet run
    ```
    Tarayıcınızda açılan yerel adrese (örn: `https://localhost:7193`) giderek sistemi kullanmaya başlayabilirsiniz.
