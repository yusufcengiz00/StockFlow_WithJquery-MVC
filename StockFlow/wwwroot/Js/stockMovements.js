$(document).ready(function () {
    ShowStockMovementData();

    $('#txtSearchMovement').on('keyup', function () {
        var value = $(this).val().toLowerCase();
        $('#movement_table_data tr').filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    $('#btnAddMovement').click(function () {
        ClearMovementTextBox();
        $('#MovementModal').modal('show');
        $('#AddMovement').css('display', 'block');
        $('#btnUpdateMovement').css('display', 'none');
        $('#movementHeading').text('Yeni Stok Hareketi');
    });

    $('#btnUpdateMovement').click(function () {
        UpdateMovement();
    });
});

// 1. LİSTELEME (GET)
function ShowStockMovementData() {
    var url = $('#urlMovementData').val();
    $.ajax({
        url: url,
        type: 'Get',
        dataType: 'json',
        success: function (result) {
            var object = '';
            $.each(result, function (index, item) {
                // Giriş/Çıkış Badge'i için stil yönetimi
                var isGiris = item.movementType === "Giriş";
                var badgeStyle = isGiris ? 'background:#065f46; color:#a7f3d0;' : 'background:#991b1b; color:#fecaca;';
                var icon = isGiris ? 'fa-arrow-down' : 'fa-arrow-up';

                object += '<tr>';
                object += '<td class="py-3 text-white fw-bold"><i class="fa fa-box text-muted me-2"></i>' + item.productName + '</td>';
                object += '<td class="py-3"><span class="badge" style="' + badgeStyle + '"><i class="fa ' + icon + ' me-1"></i>' + item.movementType + '</span></td>';
                object += '<td class="py-3 fw-bold">' + item.quantity + ' Adet</td>';
                object += '<td class="py-3 text-secondary font-monospace small">' + item.movementDate + '</td>';
                object += '<td class="py-3 text-muted small">' + (item.description || '-') + '</td>';
                object += '<td class="py-3 text-end">' +
                    '<button class="btn btn-link p-0 me-3" onclick="EditMovement(' + item.id + ')" title="Düzenle"><i class="fa fa-edit" style="color: #f59e0b; font-size: 1.2rem;"></i></button>' +
                    '<button class="btn btn-link p-0" onclick="DeleteMovement(' + item.id + ')" title="Sil"><i class="fa fa-trash" style="color: #ef4444; font-size: 1.2rem;"></i></button>' +
                    '</td>';
                object += '</tr>';
            });
            $('#movement_table_data').html(object);
        },
        error: function () { alert("Stok hareketleri yüklenemedi!"); }
    });
}

// 2. EKLEME (POST)
function AddMovement() {
    var objData = {
        ProductId: $('#SelectProduct').val(),
        MovementType: $('#MovementType').val(),
        Quantity: $('#MovementQuantity').val(),
        Description: $('#MovementDescription').val()
    };

    $.ajax({
        url: '/StockMovement/AddStockMovement',
        type: 'Post',
        data: objData,
        success: function (response) {
            alert(response);
            if (!response.includes("Yetersiz") && !response.includes("Validasyon")) {
                ClearMovementTextBox();
                ShowStockMovementData();
                HideMovementModal();
            }
        },
        error: function () { alert("Stok hareketi kaydedilirken hata oluştu!"); }
    });
}

// 3. GÜNCELLEME İÇİN VERİ GETİRME (GET)
function EditMovement(id) {
    $.ajax({
        url: '/StockMovement/Edit?id=' + id,
        type: 'Get',
        success: function (response) {
            $('#MovementModal').modal('show');
            $('#MovementId').val(response.id);
            $('#SelectProduct').val(response.productId);
            $('#MovementType').val(response.movementType);
            $('#MovementQuantity').val(response.quantity);
            $('#MovementDescription').val(response.description);

            $('#AddMovement').css('display', 'none');
            $('#btnUpdateMovement').css('display', 'block');
            $('#movementHeading').text('Stok Hareketini Güncelle');
        }
    });
}

// 4. VERİTABANINDA GÜNCELLEME (POST)
function UpdateMovement() {
    var objData = {
        Id: $('#MovementId').val(),
        ProductId: $('#SelectProduct').val(),
        MovementType: $('#MovementType').val(),
        Quantity: $('#MovementQuantity').val(),
        Description: $('#MovementDescription').val()
    };

    $.ajax({
        url: '/StockMovement/Update',
        type: 'Post',
        data: objData,
        success: function (response) {
            alert(response);
            HideMovementModal();
            ShowStockMovementData();
            ClearMovementTextBox();
        },
        error: function () { alert("Güncelleme sırasında hata oluştu!"); }
    });
}

// 5. SİLME (GET)
function DeleteMovement(id) {
    if (confirm('Bu stok hareketini silmek istediğinize emin misiniz? (Stok durumu geri alınacaktır)')) {
        $.ajax({
            url: '/StockMovement/Delete?id=' + id,
            type: 'Get',
            success: function (response) {
                alert(response);
                ShowStockMovementData();
            }
        });
    }
}

function ClearMovementTextBox() {
    $('#MovementId').val('');
    $('#SelectProduct').val('');
    $('#MovementType').val('Giriş');
    $('#MovementQuantity').val('');
    $('#MovementDescription').val('');
}

function HideMovementModal() { $('#MovementModal').modal('hide'); }