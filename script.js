function hitungUmur() {
    var tahunLahir = prompt('Masukkan tahun lahir Anda (contoh: 2005):');

    if (!tahunLahir) {
        return;
    }

    var tahunLahirNumber = Number(tahunLahir);
    var tahunSekarang = new Date().getFullYear();

    if (Number.isNaN(tahunLahirNumber) || tahunLahirNumber <= 0 || tahunLahirNumber > tahunSekarang) {
        alert('Tahun lahir tidak valid.');
        return;
    }

    var umur = tahunSekarang - tahunLahirNumber;
    alert('Umur kamu adalah ' + umur + ' tahun');

    var ul = document.getElementById('daftarHistory');
    if (ul) {
        var li = document.createElement('li');
        li.textContent = 'Lahir ' + tahunLahirNumber + ' → ' + umur + ' tahun';
        ul.insertBefore(li, ul.firstChild);
    }
}

function gantiGambar(event) {
    var file = event.target.files && event.target.files[0];

    if (!file) {
        return;
    }

    var reader = new FileReader();

    reader.onload = function () {
        var output = document.getElementById('previewGambar');
        if (output) {
            output.src = reader.result;
        }
    };

    reader.readAsDataURL(file);
}