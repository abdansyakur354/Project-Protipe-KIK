/* DATA YANG MUDAH DIUBAH DEVELOPER */
const APP_CONFIG = {
  schoolName: "Kantin Sekolah",
  adminUsername: "admin",
  adminPassword: "kantin123",
  // Masukkan kelas yang diizinkan dengan format kapital.
  classes: ["X RPL 1", "X RPL 2", "XI RPL 1", "XI RPL 2", "XII RPL 1", "XII RPL 2"],
  categories: ["Makanan", "Minuman", "Snack"]
};

// Ganti image dengan file lokal di assets/images/ atau URL gambar.
const INITIAL_PRODUCTS = [
  {id:1,name:"Nasi Goreng",category:"Makanan",price:12000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700"},
  {id:2,name:"Mie Goreng",category:"Makanan",price:10000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700"},
  {id:3,name:"Roti Bakar",category:"Makanan",price:8000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"},
  {id:4,name:"Es Teh",category:"Minuman",price:4000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700"},
  {id:5,name:"Air Mineral",category:"Minuman",price:3000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700"},
  {id:6,name:"Jus Jeruk",category:"Minuman",price:7000,availability:"Habis",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"},
  {id:7,name:"Keripik Kentang",category:"Snack",price:5000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=700"},
  {id:8,name:"Donat",category:"Snack",price:6000,availability:"Tersedia",image:"https://images.unsplash.com/photo-1527515545081-5db817172677?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"},
];
/* Hapus objek dengan URL contoh yang tidak digunakan bila mengganti data.
   Data produk, keranjang, dan pesanan akan diinisialisasi ulang saat halaman dimuat. */

