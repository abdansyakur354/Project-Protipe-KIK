KANTIN SEKOLAH — WEBSITE STATIS

CARA MENJALANKAN
1. Ekstrak folder kantin-sekolah.
2. Buka index.html menggunakan browser.
3. Untuk pengalaman terbaik, jalankan dengan ekstensi Live Server (opsional).

LOGIN DEMO ADMIN
Username: admin
Password: kantin123

PENGATURAN DEVELOPER
Buka js/data.js:
- APP_CONFIG.classes: daftar kelas yang valid.
- APP_CONFIG.categories: daftar kategori barang.
- APP_CONFIG.adminUsername dan adminPassword: kredensial demo admin.
- INITIAL_PRODUCTS: data barang awal.

PERILAKU PENYIMPANAN
- Nama dan kelas pembeli disimpan di LocalStorage agar otomatis terisi saat kembali ke halaman login.
- Produk, perubahan CRUD, keranjang, pesanan, dan perubahan status hanya berada di memori JavaScript.
- Refresh halaman mengembalikan produk ke data awal dan menghapus keranjang serta pesanan simulasi.
- Foto yang diunggah hanya berupa preview sementara.
- QRIS hanya simulasi, tidak memproses pembayaran sungguhan.

CATATAN
Ini adalah prototipe frontend statis. Login admin di sisi browser bukan sistem keamanan untuk penggunaan publik. Jangan gunakan kredensial atau data sensitif sungguhan.
Gambar contoh menggunakan URL Unsplash; koneksi internet diperlukan untuk memuat gambar contoh. Ganti URL tersebut dengan gambar lokal di assets/images jika diperlukan.
