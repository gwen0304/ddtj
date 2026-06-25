# E-Book Interaktif: Pengenalan Kabel Jaringan (DDTJ SMK Kelas X)

Aplikasi media pembelajaran mandiri berbasis digital interaktif HTML5, CSS3, dan JavaScript murni. E-book ini disusun berdasarkan **Modul Ajar Dasar-Dasar Teknik Jaringan Komputer dan Telekomunikasi (DDTJ)** Fase E Kelas X SMK Teknik Komputer Jaringan (TKJ).

## 🚀 Fitur Utama Aplikasi
1. **Serverless Running:** Dapat dijalankan langsung dari penyimpanan komputer lokal cukup dengan mengklik ganda berkas `index.html` pada browser web apa pun (Chrome, Edge, Firefox, Safari) tanpa setup server/hosting.
2. **Text To Speech (TTS):** Membantu siswa mendengarkan narasi pembacaan materi secara lisan menggunakan modul native SpeechSynthesis API dalam Bahasa Indonesia murni.
3. **Persistent Progress via LocalStorage:** Menyimpan riwayat bacaan terakhir dan daftar penanda (bookmark) siswa secara otomatis agar tidak hilang saat browser ditutup.
4. **Adaptive Responsive UI:** Layout modern e-learning yang ramah layar smartphone, tablet, hingga komputer desktop.
5. **Interactive Quiz Engine:** Dilengkapi 10 butir soal uji kompetensi pilihan ganda dengan umpan balik instan beserta kalkulasi predikat kelulusan otomatis (*Sangat Baik, Baik, Cukup, Perlu Belajar Lagi*).

## 📂 Panduan Struktur Direktori
Pastikan susunan folder pada folder projek Anda terstruktur sebagai berikut:
```text
ebook-html5/
│
├── index.html          # File struktur markup utama e-book
├── css/
│   └── style.css       # File visual styling, variabel tema, & tata letak responsive
├── js/
│   └── script.js      # File logika navigasi, TTS API, LocalStorage, & Quiz engine
├── images/             # Folder penyimpanan aset gambar kustom (.jpg / .png)
│   ├── cover.jpg
│   ├── utp.jpg
│   ├── fiber-optic.jpg
│   └── rj45.jpg
└── README.md           # Berkas panduan dokumentasi ini