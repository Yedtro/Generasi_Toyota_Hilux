HILUX HERITAGE — PEMBARUAN KARAKTER DAN ANIMASI

Menjalankan:
1. Ekstrak ZIP.
2. Buka index.html menggunakan browser.
3. Koneksi internet diperlukan untuk font Google Fonts; website tetap berjalan tanpa font tersebut.

File utama:
- index.html: struktur halaman.
- style.css: tampilan, animasi karakter, roda, kendaraan, dan transisi.
- script.js: interaksi profil, sejarah generasi, dan navigasi.

Aset yang mudah diganti:
- assets/chibi-*-body.svg: badan karakter.
- assets/chibi-head-*.svg: kepala oval karakter.
- assets/hilux-body.svg: bodi kendaraan.
- assets/hilux-wheel.png: satu gambar ban (PNG transparan) yang otomatis dipakai untuk roda depan dan belakang.

Untuk mengganti aset dengan gambar lain, pertahankan nama file dan rasio tampilan, atau ubah atribut src di index.html.
Catatan: karakter dan ilustrasi Hilux adalah ilustrasi vektor orisinal bergaya kartun, bukan foto resmi Toyota. Nama karakter bersifat fiktif.


FITUR BARU — PEMUTAR MUSIK
- Tekan tombol ▶ di kiri bawah untuk memutar/jeda musik ambient bawaan.
- Tekan "Ganti musik" untuk memilih file audio dari perangkat (MP3, WAV, OGG, dan format audio browser lainnya).
- Atur volume menggunakan penggeser VOL.
- File audio pilihan diputar berulang selama halaman dibuka. File tidak diunggah ke server.

FITUR GALERI GENERASI
- Halaman kedua menampilkan satu generasi mobil pada satu waktu.
- Gunakan tombol panah, titik navigasi, atau geser layar ke kiri/kanan untuk berpindah generasi.
- Ilustrasi mobil memiliki animasi gerak halus.

PILIHAN MODE GALERI
- Pengunjung dapat memilih Model geser untuk melihat satu generasi secara bergantian.
- Pengunjung dapat memilih Model pilihan untuk melihat seluruh generasi dalam bentuk kartu.
- Tombol Jelajahi sejarah tetap tersedia pada kedua mode.


PEMBARUAN AUDIO OTOMATIS
- Website mencoba memutar playlist ambient bawaan secara otomatis saat dibuka.
- Playlist berisi dua trek audio di folder assets dan berganti otomatis setelah trek selesai.
- Jika browser memblokir autoplay bersuara, ketuk layar atau tombol ▶ satu kali untuk mengaktifkan musik. Ini adalah pembatasan keamanan browser, bukan kesalahan website.
- Saat tombol "Jelajahi sejarah" ditekan, file MP3 narator khusus generasi tersebut diputar.
- Saat tombol "Jelajahi sejarah" ditekan, volume musik turun halus menjadi 10% dan TETAP 10% (walau narasi sudah selesai atau narator di-OFF) sampai popup ditutup (tombol X, Escape, atau klik area luar popup). Setelah itu volume naik halus kembali ke volume terakhir pilihan pengunjung. Jika volume pengunjung sudah di bawah 10%, volume tidak dinaikkan. Menggeser slider VOL saat popup terbuka akan dihormati. Angkanya bisa diubah lewat konstanta MUSIC_VOLUME_DURING_NARRATION di script.js.


FITUR NARATOR MP3 PER GENERASI
- File narator berada di assets/narrator/.
- Setiap generasi memiliki file MP3 terpisah bernama narrator-generation-01.mp3 sampai narrator-generation-08.mp3.
- Ganti isi file dummy dengan rekaman masing-masing generasi dan pertahankan nama file.
- Narator diputar saat tombol "Jelajahi sejarah" ditekan dan berhenti saat modal ditutup.


STRUKTUR AUDIO YANG DIPERBARUI

1. Folder narator:
   assets/narrator/
   Berisi satu file MP3 untuk setiap generasi:
   - narrator-generation-01.mp3 (Generasi 1)
   - narrator-generation-02.mp3 (Generasi 2)
   - narrator-generation-03.mp3 (Generasi 3)
   - narrator-generation-04.mp3 (Generasi 4)
   - narrator-generation-05.mp3 (Generasi 5)
   - narrator-generation-06.mp3 (Generasi 6)
   - narrator-generation-07.mp3 (Generasi 7)
   - narrator-generation-08.mp3 (Generasi 8)

   Semua file di atas adalah MP3 dummy hening. Ganti isi file dengan rekaman narator
   masing-masing generasi. Pertahankan nama file agar pemanggilan otomatis tetap bekerja.

2. Folder playlist musik:
   assets/playlist/
   - ambient-heritage-01.wav
   - ambient-heritage-02.wav

   Letakkan file musik tambahan di folder ini. Untuk memasukkannya ke playlist,
   tambahkan entri file tersebut pada array `playlist` di bagian setupMusicPlayer()
   dalam script.js. Contoh:
   {src:"assets/playlist/nama-musik.mp3",name:"Nama Musik"}

3. Narator generasi diputar saat tombol "Jelajahi sejarah" ditekan.
   Narator berhenti saat tombol X, Escape, area luar modal, atau tombol kembali ke awal ditekan.
   Saat pengguna membuka generasi lain, audio generasi sebelumnya dihentikan terlebih dahulu.


FITUR MEDIA PADA JELAJAH SEJARAH
- Setiap modal generasi memiliki tombol "Narator: ON/OFF" di kiri bawah untuk membisukan atau mengaktifkan kembali audio narator.
- Tombol "Galeri" dan "Video" berada di bagian bawah modal. Galeri menampilkan tiga gambar untuk generasi yang sedang dibuka; Video memutar satu video untuk generasi tersebut.
- Foto dummy berada di assets/gallery/generation-01/ sampai generation-08/ dengan nama photo-01.svg, photo-02.svg, dan photo-03.svg. Ganti file tersebut dengan foto mobil generasi yang sesuai. Jika memakai format lain (JPG/PNG/WebP), ubah ekstensi/path di fungsi showPhotos() pada script.js.
- Video dummy berada di assets/video/generation-01/ sampai generation-08/ dengan nama video-01.mp4. Ganti dengan video Anda sendiri dan pertahankan nama file. Format MP4 (H.264) paling kompatibel dengan browser.
- Folder gallery dan video dipisah per generasi agar aset mudah dikelola.

PEMBARUAN TAMPILAN LAPTOP DAN HALAMAN PEMBUKA
- Web kini memiliki halaman intro sebelum halaman penyambutan. Tombol START membuka halaman penyambutan dengan transisi zoom/fade berbentuk lingkaran.
- Background video intro berada di assets/intro/intro-background.mp4. File tersebut adalah video dummy; ganti dengan video Anda sendiri dan pertahankan nama/path atau sesuaikan source pada index.html.
- Logo Toyota di kanan atas halaman intro dibuat sebagai SVG inline.
- Tiga karakter di halaman penyambutan kini memakai gambar profil PNG terpisah: assets/profile-andi.png, assets/profile-sari.png, dan assets/profile-budi.png. Ganti file PNG tersebut bila ingin menggunakan foto/ilustrasi sendiri dengan nama file yang sama.
- Ukuran halaman desktop/laptop disesuaikan dengan tinggi viewport agar tidak memunculkan scrollbar halaman di sisi kanan. Pada layar kecil, halaman tetap dapat digulir agar konten mudah diakses.


FITUR BARU — VIDEO SPESIAL DI HALAMAN 3 (FINALE)
- Setelah SEMUA 8 generasi dijelajahi (tombol "Jelajahi sejarah" ditekan pada tiap generasi) dan popup ditutup,
  muncul tombol bulat "VIDEO SPESIAL" di pojok kanan bawah halaman 3.
- Tombol ditekan -> video .mp4 layar penuh diputar otomatis tanpa bar video. Klik area video untuk jeda / lanjut.
- Musik di pemutar mengecil perlahan sampai 0% lalu dijeda selama video.
- Tombol skip kecil di pojok kanan bawah: tekan dan tahan 5 detik (cincin oranye mengisi penuh).
- Setelah video selesai (atau di-skip) muncul tombol "Kembali ke awal" -> halaman 1,
  musik dilanjutkan dan volumenya naik perlahan dari 0% ke 50%.
- Video dummy: assets/finale/finale-video.mp4 (ganti dengan video Anda, pertahankan nama file & format MP4/H.264).
- Pengaturan (durasi tahan skip, durasi fade, volume akhir 50%, dll.) ada di objek FINALE pada bagian bawah script.js.


FITUR BARU — LANGIT DINAMIS DI HALAMAN 2 (MENGIKUTI JAM LAPTOP)
- Latar halaman 2 (adegan penyambutan) berubah otomatis mengikuti jam di laptop pengunjung.
- Matahari bergerak dari KIRI ke KANAN pukul 06.00–18.00 (terbit di kiri, puncak di tengah saat siang, terbenam di kanan).
- Pukul 18.00–06.00 matahari digantikan BULAN yang juga bergerak kiri ke kanan; bintang muncul saat gelap.
- Warna langit berubah halus: malam -> fajar -> pagi -> siang -> keemasan -> senja -> malam.
- Saat cerah, gedung "HILUX EXPO" berganti ke gaya SIANG (dinding terang, kaca memantulkan langit biru),
  deretan gedung kota menjadi versi siang, jalan lebih terang, dan awan melayang pelan. Malam kembali ke tampilan semula.
- Warna teks judul otomatis gelap/terang mengikuti kecerahan langit agar tetap terbaca.
- Untuk menguji tanpa menunggu waktu: buka index.html?jam=12:00 (siang), ?jam=18:15 (senja), ?jam=22:00 (malam).
- Pengaturan jam terbit/terbenam, palet warna langit, dan warna gedung siang/malam ada di fungsi dynamicSky() pada script.js
  (konstanta SKY dan BLD). Gaya visualnya ada di bagian paling bawah style.css.


FITUR BARU — MOBIL MELINTAS DI HALAMAN 2 (LALU LINTAS & ANTREAN)
- Mobil melintas di jalan halaman 2 dari kiri ke kanan. Modelnya diambil acak dari assets/cars/generation-01.png sampai generation-08.png
  (model yang sama tidak muncul dua kali berturut-turut). Ganti/tambah gambar di folder itu; semua gambar harus menghadap ke kanan
  dengan rasio 1645 x 608 agar ukurannya sama dengan truk pengunjung.
- Saat truk pengunjung datang dan berhenti, mobil yang ada DI BELAKANGNYA ikut berhenti dan mengantre dengan jarak aman.
  Setelah truk pengunjung pergi (tombol "Masuk ke pameran"), antrean berjalan lagi satu per satu.
  Mobil yang sudah berada di depan truk tetap melaju seperti biasa.
- Pada layar HP, truk berhenti di tepi kiri layar sehingga mobil yang mengantre berada di luar layar.
- Lalu lintas hanya berjalan saat halaman 2 tampil dan dimulai dari awal setiap halaman 2 dibuka lagi.
- Pengaturan (kecepatan, percepatan, jarak antar mobil, jeda kemunculan, jumlah maksimal mobil) ada di objek TRAFFIC pada script.js
  (bagian "9b. Lalu lintas di jalan halaman 2"). Gaya visual ada di bagian paling bawah style.css.


PEMBARUAN BAN (HALAMAN 2)
- Ban truk pengunjung kini berputar sesuai jarak yang ditempuh truk: truk berhenti -> ban ikut berhenti, truk melaju/pergi -> ban berputar sesuai kecepatan. Putaran diatur script.js (setupTraffic), bukan lagi animasi CSS yang berjalan terus.
- Ban pada mobil lalu lintas juga berputar saat berjalan dan diam saat berhenti mengantre. Ban diambil sebagai potongan lingkaran dari gambar mobilnya sendiri; posisinya ada di TRAFFIC.wheels (script.js).
- Jika mengganti gambar assets/cars/generation-XX.png, sesuaikan koordinat ban pada TRAFFIC.wheels: [pusat x, pusat y, radius] dalam piksel gambar 1200 x 444.
