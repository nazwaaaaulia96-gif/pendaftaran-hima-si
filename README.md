Website Sistem Pendaftaran Anggota HIMA SI
Nama Proyek
Website Sistem Pendaftaran Anggota Organisasi Mahasiswa – HIMA Sistem Informasi.
Tujuan
Membuat website sederhana yang membantu organisasi mahasiswa menyampaikan informasi organisasi dan menerima data calon anggota secara digital, sehingga proses pendaftaran lebih rapi dan mudah dilakukan.
Fitur
- Halaman utama berisi profil, tujuan, nilai, dan informasi kegiatan organisasi.
- Formulir pendaftaran berisi nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib, format email, serta NIM berupa angka.
- Notifikasi ketika pendaftaran berhasil atau data belum valid.
- Penyimpanan data menggunakan LocalStorage browser.
- Navigasi menu responsif untuk komputer, tablet, dan smartphone.
Teknologi
- HTML5: struktur halaman dan formulir.
- CSS3: desain, tata letak, dan media query responsif.
- JavaScript: validasi, interaksi, notifikasi, dan LocalStorage.
- GitHub Pages: hosting website statis.
Struktur Folder
website-pendaftaran-hima-si/
├── index.html
├── style.css
├── script.js
└── README.md
Cara Menjalankan Website
1. Unduh atau clone repository ini.
2. Buka folder proyek di Visual Studio Code.
3. Jalankan index.html menggunakan browser, atau gunakan ekstensi Live Server.
4. Isi formulir dan tekan tombol Kirim Pendaftaran untuk mencoba validasi serta notifikasi.
Pengujian
No.	Skenario	Hasil yang diharapkan
1	Membuka website	Halaman tampil tanpa error
2	Mengirim formulir kosong	Pesan wajib diisi tampil
3	Mengisi email tidak valid	Pesan format email tampil
4	Mengisi NIM dengan huruf	Pesan NIM hanya angka tampil
5	Mengisi data valid	Notifikasi pendaftaran berhasil tampil
6	Memeriksa LocalStorage	Data pendaftaran tersimpan pada browser
7	Membuka dari layar kecil	Navigasi dan konten menyesuaikan layar
