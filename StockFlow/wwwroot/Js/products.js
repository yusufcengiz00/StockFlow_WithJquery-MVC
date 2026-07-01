$(document).ready(function () {
    ShowProductData();

    $('#txtSearchProduct').on('keyup', function () {
        var value = $(this).val().toLowerCase();
        $('#product_table_data tr').filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    $('#btnAddProduct').click(function () {
        ClearProductTextBox();
        $('#ProductModal').modal('show');
        $('#prodIdLayout').hide();
        $('#AddProduct').css('display', 'block');
        $('#btnUpdateProduct').css('display', 'none');
        $('#productHeading').text('Yeni Ürün Ekle');
    });

    $('#btnUpdateProduct').click(function () {
        UpdateProduct();
    });
});

// Listeleme
function ShowProductData() {
    var url = $('#urlProductData').val();
    $.ajax({
        url: url,
        type: 'Get',
        dataType: 'json',
        success: function (result) {
            var object = '';
            $.each(result, function (index, item) {
                object += '<tr>';
                object += '<td class="py-3"><i class="fa fa-box text-muted me-2"></i>' + item.name + '</td>';
                object += '<td class="py-3 text-secondary font-monospace">' + item.productCode.toUpperCase() + '</td>';
                object += '<td class="py-3"><span class="stock-badge">' + item.stockQuantity + ' Adet</span></td>';
                object += '<td class="py-3 fw-bold">' + item.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) + ' ₺</td>';
                object += '<td class="py-3 text-end">' +
                    '<button class="btn btn-link p-0 me-3" onclick="EditProduct(' + item.id + ')" title="Düzenle"><i class="fa fa-edit" style="color: #f59e0b; font-size: 1.2rem;"></i></button>' +
                    '<button class="btn btn-link p-0" onclick="DeleteProduct(' + item.id + ')" title="Sil"><i class="fa fa-trash" style="color: #ef4444; font-size: 1.2rem;"></i></button>' +
                    '</td>';
                object += '</tr>';
            });
            $('#product_table_data').html(object);
        }
    });
}

// Ekleme
function AddProduct() {
    var objData = {
        Name: $('#ProductName').val(),
        ProductCode: $('#ProductCode').val(),
        StockQuantity: $('#StockQuantity').val(),
        Price: $('#ProductPrice').val()
    };

    $.ajax({
        url: '/Product/AddProduct',
        type: 'Post',
        data: objData,
        contentType: 'application/x-www-form-urlencoded;charset=utf-8;',
        dataType: 'json',
        success: function () {
            alert('Ürün başarıyla kaydedildi.');
            ClearProductTextBox();
            ShowProductData();
            HideProductModal();
        },
        error: function () {
            alert("Ürün kaydedilirken bir hata oluştu!");
        }
    });
}

// Düzenleme
function EditProduct(id) {
    $.ajax({
        url: '/Product/Edit?id=' + id,
        type: 'Get',
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (response) {
            $('#ProductModal').modal('show');
            $('#ProductId').val(response.id);
            $('#ProductName').val(response.name);
            $('#ProductCode').val(response.productCode);
            $('#StockQuantity').val(response.stockQuantity);
            $('#ProductPrice').val(response.price);

            $('#AddProduct').css('display', 'none');
            $('#btnUpdateProduct').css('display', 'block');
            $('#productHeading').text('Ürün Bilgilerini Güncelle');
        },
        error: function () {
            alert('Ürün bilgileri bulunamadı!');
        }
    });
}

// Güncelleme
function UpdateProduct() {
    var objData = {
        Id: $('#ProductId').val(),
        Name: $('#ProductName').val(),
        ProductCode: $('#ProductCode').val(),
        StockQuantity: $('#StockQuantity').val(),
        Price: $('#ProductPrice').val()
    };

    $.ajax({
        url: '/Product/Update',
        type: 'Post',
        data: objData,
        contentType: 'application/x-www-form-urlencoded;charset=utf-8;',
        dataType: 'json',
        success: function () {
            alert('Ürün başarıyla güncellendi.');
            HideProductModal();
            ShowProductData();
            ClearProductTextBox();
        },
        error: function () {
            alert("Ürün güncellenirken bir hata oluştu!");
        }
    });
}

// Silme
function DeleteProduct(id) {
    if (confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
        $.ajax({
            url: '/Product/Delete?id=' + id,
            type: 'Get',
            success: function () {
                alert('Ürün silindi!');
                ShowProductData();
            },
            error: function () {
                alert("Ürün silinirken bir hata meydana geldi!");
            }
        });
    }
}

// Yardımcı Fonksiyonlar
function ClearProductTextBox() {
    $('#ProductId').val('');
    $('#ProductName').val('');
    $('#ProductCode').val('');
    $('#StockQuantity').val('');
    $('#ProductPrice').val('');
}

function HideProductModal() {
    $('#ProductModal').modal('hide');
}