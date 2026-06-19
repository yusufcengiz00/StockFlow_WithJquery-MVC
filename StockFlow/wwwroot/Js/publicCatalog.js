$(document).ready(function () {
    // Sayfa ilk açıldığında tabloyu temizle ve rehber mesajı göster
    $('#public_product_table').html('<tr><td colspan="5" class="text-center py-5 text-muted"><i class="fa-solid fa-arrow-down me-2"></i>Stok verilerini yüklemek için yukarıdaki "Stokları İncele & Listele" butonuna tıklayın.</td></tr>');
    $('#publicSearchProduct').prop('disabled', true);

    // Butona tıklandığında tetiklenecek olay
    $('#btnFetchCatalog').on('click', function (e) {
        e.preventDefault();
        FetchUserProductsWithAnimation();
    });

    // JQUERY ANLIK ARAMA MOTORU
    $('#publicSearchProduct').on('keyup', function () {
        var value = $(this).val().toLowerCase();
        $('#public_product_table tr').filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });
});

function FetchUserProductsWithAnimation() {
    var $btn = $('#btnFetchCatalog');
    var originalBtnText = $btn.html();

    $btn.html('<div class="spinner-border spinner-border-sm text-light me-2" role="status"></div>Veriler Çekiliyor...').prop('disabled', true);
    $('#public_product_table').html('<tr><td colspan="5" class="text-center py-5 text-muted"><div class="spinner-border spinner-border-sm text-primary me-2" role="status"></div>Güvenli veri hattından stoklar çekiliyor...</td></tr>');

    $.ajax({
        url: window.location.origin + '/User/ProductList',
        type: 'Get',
        dataType: 'json',
        success: function (result) {
            var totalCount = result.length;
            $btn.html(originalBtnText).prop('disabled', false);

            if (totalCount === 0) {
                $('#public_product_table').html('<tr><td colspan="5" class="text-center py-5 text-muted">Depoda aktif ürün kaydı bulunamadı.</td></tr>');
                return;
            }

            $('#publicSearchProduct').prop('disabled', false);
            $('#totalRecords').text('Toplam ' + totalCount + ' aktif kayıt bulundu. Sıralanıyor...');
            $('#public_product_table').empty();

            $.each(result, function (index, item) {
                var stockQty = item.stockQuantity || 0;

                // Fiyat formatlama (Fiyat alanının null gelme ihtimaline karşı kontrol)
                var price = item.price ? item.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' }) : "0,00 ₺";

                var badgeHtml = (stockQty <= 10)
                    ? '<span class="badge bg-danger bg-opacity-10 text-danger border border-danger-subtle badge-stock"><i class="fa-solid fa-triangle-exclamation me-1"></i> Kritik Seviye</span>'
                    : '<span class="badge bg-success bg-opacity-10 text-success border border-success-subtle badge-stock"><i class="fa-solid fa-check-circle me-1"></i> Stokta Var</span>';

                var $row = $('<tr class="border-bottom border-light-subtle" style="display: none;">' +
                    '<td class="py-3 px-4"><span class="badge bg-light text-dark border font-monospace px-2.5 py-1.5">' + (item.productCode || '-') + '</span></td>' +
                    '<td class="py-3 fw-bold text-secondary">' + (item.name || 'İsimsiz') + '</td>' +
                    '<td class="py-3 fw-bold text-primary">' + price + '</td>' +
                    '<td class="py-3"><h6 class="m-0 fw-bold ' + (stockQty <= 10 ? 'text-danger' : 'text-dark') + '">' + stockQty + ' Adet</h6></td>' +
                    '<td class="py-3">' + badgeHtml + '</td>' +
                    '</tr>');

                $('#public_product_table').append($row);

                setTimeout(function () {
                    $row.fadeIn(500);
                }, index * 120);
            });

            // İşlemler bittikten sonra metni güncelle
            setTimeout(function () {
                $('#totalRecords').text('Toplam ' + totalCount + ' aktif kayıt başarıyla listelendi.');
            }, totalCount * 120);

            $('html, body').animate({
                scrollTop: $("#urun-listesi").offset().top - 80
            }, 600);
        },
        error: function () {
            $btn.html(originalBtnText).prop('disabled', false);
            $('#public_product_table').html('<tr><td colspan="5" class="text-center py-5 text-danger fw-bold"><i class="fa-solid fa-circle-xmark me-2"></i>Veri bağlantısı başarısız!</td></tr>');
        }
    });
}