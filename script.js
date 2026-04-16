document.getElementById('biodata-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman
    
    // Ambil data (opsional, bisa kamu simpan ke console dulu)
    const nama = document.getElementById('nama').value;
    console.log("Selamat datang, " + nama);

    // Sembunyikan overlay
    document.getElementById('form-overlay').style.display = 'none';
    
    alert("Data berhasil dikirim! Selamat menjelajahi portofolio saya.");
});