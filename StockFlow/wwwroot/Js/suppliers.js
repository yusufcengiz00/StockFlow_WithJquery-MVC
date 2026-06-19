$(document).ready(function () {
    ShowSupplierData();

    $('#txtSearchSupplier').on('keyup', function () {
        var value = $(this).val().toLowerCase();
        $('#supplier_table_data tr').filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    $('#btnAddSupplier').click(function () {
        ClearSupplierTextBox();
        $('#SupplierModal').modal('show');
        $('#AddSupplier').css('display', 'block');
        $('#btnUpdateSupplier').css('display', 'none');
        $('#supplierHeading').text('Yeni Tedarikçi Ekle');
    });

    $('#btnUpdateSupplier').click(function () {
        UpdateSupplier();
    });
});

// 1. LİSTELEME (GET)
function ShowSupplierData() {
    var url = $('#urlSupplierData').val();
    $.ajax({
        url: url,
        type: 'Get',
        dataType: 'json',
        success: function (result) {
            var object = '';
            $.each(result, function (index, item) {
                object += '<tr>';
                // Firma Adı
                object += '<td class="py-3 text-white fw-bold"><i class="fa fa-building text-muted me-2"></i>' + item.companyName + '</td>';
                // Yetkili
                object += '<td class="py-3 text-secondary">' + item.contactName + '</td>';
                // İletişim
                object += '<td class="py-3 text-secondary font-monospace small">' +
                    '<div><i class="fa fa-phone me-1"></i>' + item.phone + '</div>' +
                    '<div><i class="fa fa-envelope me-1"></i>' + item.email + '</div>' +
                    '</td>';
                // Şehir
                object += '<td class="py-3"><span class="badge" style="background:#334155; color:#e2e8f0;">' + item.city + '</span></td>';
                // İşlemler
                object += '<td class="py-3 text-end">' +
                    '<button class="btn btn-link p-0 me-3" onclick="EditSupplier(' + item.id + ')" title="Düzenle"><i class="fa fa-edit" style="color: #f59e0b; font-size: 1.2rem;"></i></button>' +
                    '<button class="btn btn-link p-0" onclick="DeleteSupplier(' + item.id + ')" title="Sil"><i class="fa fa-trash" style="color: #ef4444; font-size: 1.2rem;"></i></button>' +
                    '</td>';
                object += '</tr>';
            });
            $('#supplier_table_data').html(object);
        },
        error: function () { alert("Tedarikçi verileri yüklenemedi!"); }
    });
}

// 2. EKLEME (POST)
function AddSupplier() {
    var objData = {
        CompanyName: $('#CompanyName').val(),
        ContactName: $('#ContactName').val(),
        Phone: $('#SupplierPhone').val(),
        Email: $('#SupplierEmail').val(),
        City: $('#SupplierCity').val()
    };

    $.ajax({
        url: '/Supplier/AddSupplier',
        type: 'Post',
        data: objData,
        success: function () {
            alert('Tedarikçi başarıyla kaydedildi.');
            ClearSupplierTextBox();
            ShowSupplierData();
            HideSupplierModal();
        },
        error: function () { alert("Tedarikçi kaydedilirken bir hata oluştu!"); }
    });
}

// 3. GÜNCELLEME İÇİN VERİ GETİRME (GET)
function EditSupplier(id) {
    $.ajax({
        url: '/Supplier/Edit?id=' + id,
        type: 'Get',
        success: function (response) {
            $('#SupplierModal').modal('show');
            $('#SupplierId').val(response.id);
            $('#CompanyName').val(response.companyName);
            $('#ContactName').val(response.contactName);
            $('#SupplierPhone').val(response.phone);
            $('#SupplierEmail').val(response.email);
            $('#SupplierCity').val(response.city);

            $('#AddSupplier').css('display', 'none');
            $('#btnUpdateSupplier').css('display', 'block');
            $('#supplierHeading').text('Tedarikçi Bilgilerini Güncelle');
        }
    });
}

// 4. VERİTABANINDA GÜNCELLEME (POST)
function UpdateSupplier() {
    var objData = {
        Id: $('#SupplierId').val(),
        CompanyName: $('#CompanyName').val(),
        ContactName: $('#ContactName').val(),
        Phone: $('#SupplierPhone').val(),
        Email: $('#SupplierEmail').val(),
        City: $('#SupplierCity').val()
    };

    $.ajax({
        url: '/Supplier/Update',
        type: 'Post',
        data: objData,
        success: function () {
            alert('Tedarikçi başarıyla güncellendi.');
            HideSupplierModal();
            ShowSupplierData();
            ClearSupplierTextBox();
        },
        error: function () { alert("Tedarikçi güncellenirken bir hata oluştu!"); }
    });
}

// 5. SİLME (GET)
function DeleteSupplier(id) {
    if (confirm('Bu tedarikçiyi silmek istediğinize emin misiniz?')) {
        $.ajax({
            url: '/Supplier/Delete?id=' + id,
            type: 'Get',
            success: function () {
                alert('Tedarikçi silindi!');
                ShowSupplierData();
            }
        });
    }
}

function ClearSupplierTextBox() {
    $('#SupplierId').val('');
    $('#CompanyName').val('');
    $('#ContactName').val('');
    $('#SupplierPhone').val('');
    $('#SupplierEmail').val('');
    $('#SupplierCity').val('');
}

function HideSupplierModal() { $('#SupplierModal').modal('hide'); }