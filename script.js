const PEOPLE = [
  {
    name: "Yandi Nawang",
    role: "Petani kelapa sawit",
    age: "21 tahun",
    description:
      "Pak Yandi adalah petani kebun sawit. Ia menggunakan Toyota Hilux double cabin untuk membawa hasil panen dan menempuh jalan perkebunan.",
    fact: "Peran: pengemudi Hilux dan pengelola kebun.",
  },
  {
    name: "Yedtro Yosadrax",
    role: "Pengelola hasil panen",
    age: "21 tahun",
    description:
      "Yedtro Yosadrax membantu mencatat hasil panen, mengatur kebutuhan kebun, dan memastikan muatan sawit dibawa dengan tertata.",
    fact: "Peran: mengelola hasil panen dan administrasi kebun.",
  },
  {
    name: "Virgo Bertrando Collin",
    role: "Pekerja kebun",
    age: "21 tahun",
    description:
      "Virgo membantu orang tuanya mengangkut hasil panen serta merawat kebun. Ia tertarik pada kendaraan tangguh yang mendukung pekerjaan sehari-hari.",
    fact: "Peran: membantu kegiatan kebun dan pengangkutan.",
  },
];

const GENERATIONS = [
  {
    number: 1,
    year: "1968–1972",
    name: "Generasi Pertama",
    tagline: "Awal sebuah legenda",
    description:
      "Hilux sendiri secara resmi hadir pada Maret 1968, atau 52 tahun yang lalu. Nama itu diambil dari kepanjangan High (tinggi) dan Luxury (mewah) guna melepaskan kesan kendaraan pikap ini hanya sebagai angkutan barang. Toyota tetap mempertahankan mesin di depan pada Hilux, tidak mengikuti trend desain truk saat itu. Pabrikan lain umumnya menghilangkan hidung truk dan mesin dipindahkan ke bawah jok depan agar daya angkut bertambah banyak. Alhasil bak truk bisa dibuat lebih panjang tanpa mengurangi dimensi truk secara keseluruhan. Toyota tetap mempertahankan desain mesin depan karena menganggap, kebutuhan sebagai pikap perkotaan tidak membutuhkan daya angkut barang besar. Jadi, Hilux tidak perlu memotong hidungnya, kendaraan pun tetap lebih stylish untuk orang kota pemilik usaha. Salah satu alasan Toyota tetap mempertahankan desain mesin karena faktor pasar Amerika Serikat. Sebagai salah satu pasar terbesar di dunia, kendaraan komersial di Paman Sam tetap mengadopsi hidung di depan. Dan Toyota ingin mengekspor Hilux ke sana. Terbukti Hilux diterima di AS setelah masuk pada 1969. Hilux generasi awal mengadopsi konstruksi sasis terpisah antara kabin dan bak belakang, serta mengandalkan suspensi double wishbone di depan dan per daun (leaf spring) di belakang. Dengan daya angkut maksimal 1.000 kg, Hilux memakai mesin 1.490 cc 4 silinder bertenaga 70 PS pada 5.000 rpm serta transmisi manual 4-speed. Tahun 1971, Hilux memanfaatkan mesin lebih besar 1.587 cc 4-silinder bertenaga 83 PS pada 5.400 rpm, disertai opsi bak belakang standar atau lebih panjang.",
    fact: "Ciri utama: pickup kompak dengan mesin depan dan penggerak roda belakang.",
  },
  {
    number: 2,
    year: "1972–1978",
    name: "Generasi Kedua",
    tagline: "Lebih nyaman dan bertenaga",
    description:
      "Pada Mei 1972, model terbaru Hilux diperkenalkan. Punya julukan RoKeHi yang merupakan singkatan dari Rocket Hilux dengan interior yang lebih nayaman dan update di bagian eksterior. Dengan bak mencapai panjang 2.25 m, Hilux langsung membuat banyak penggemar truk di AS jatuh cinta. Diperkuat mesin 2.0 liter dengan pilihan transmisi otomatis 3 percepatan sebagai pilihan. Kemampuannya adalah 136,1 km/jam dalam sebuah uji coba dan memiliki tenaga sampai 121 hp. Pilihan mesin lainnya adalah 1.6 liter dengan tenaga 83 PS.",
    fact: "Sorotan: peningkatan kenyamanan dan pilihan varian bodi.",
  },
  {
    number: 3,
    year: "1978–1983",
    name: "Generasi Ketiga",
    tagline: "Kemampuan semakin luas",
    description:
      "Histori yang paling stand out untuk pasar Amerika adalah Toyota menyediakan warna oranye disertai slogan 'Hilux California -- born in Japan, raised in the U.S'. Yang ikonik lagi mungkin masih pada ingat tulisan TOYOTA dalam huruf kapital di bak belakang Hilux? Pelopornya adalah generasi ketiga. Hilux Generasi Ketiga ini juga mencatatkan produksi lebih dari 1 juta unit di akhir 1978. Tepat 1 dasawarsa sejak kemunculannya di tahun 1968. Generasi ketiga juga diwarnai dengan inovasi model penggerak 4 roda (AWD) pada Oktober 1979. Mesin yang dipakai juga lebih besar 18R-J 4 silinder segaris 2.0 liter yang menghasilkan tenaga 109 PS. Selain itu, pabrikan Toyota juga mulai menyediakan pilihan mesin diesel di generasi ini untuk pertama kalinya pada tipe penggerak roda belakang. Mengandalkan jantung pacu 4 silinder segaris 2.188,  bertenaga 72 PS pada 4.2000 rpm dan torsi 14,5 kgm pada 2.400 rpm. Masih di generasi ketiga, Toyota memperkenalkan Hilux model double cabin (kabin ganda) pada Oktober 1981.",
    fact: "Sorotan: pilihan 4WD dan ragam tipe yang lebih luas.",
  },
  {
    number: 4,
    year: "1983–1988",
    name: "Generasi Keempat",
    tagline: "Desain lebih modern",
    description:
      "Pada Agustus 1983, Hilux baru diperkenalkan. Meski baru dijual resmi pada taun berikutnya. Toyota Hilux generasi 4 ini diberi kode RN45. Bagian interior dan eksterior pikap ini mengalami banyak penyegaran. Selain itu juga ada varian baru yaitu Xtracab yang menambahkan ruang di bagian belakang kursi depan. Ia dibekali beberapa pilihan mesin: 1.600 cc (12R-J), 1.800 cc (2Y), diesel 2.200 cc (L) dan 2.400 cc (2L). Pada 1984 Toyota meluncurkan Hilux Surf atau yang juga dikenal dengan nama Toyota 4Runner di beberapa pasar. Hilux Surf adalah versi Station Wagon dari Toyota Hilux 4x4, tapi kini orang menyebutnya sebagai SUV. Selain itu pada 1986 dan 1987, Toyota mengeluarkan versi facelift. Ada redesign pada bagian griile, bumper, dan update interior. Meski kemudian Toyota mengeluarkan generasi baru pada 1988 namun generasi keempat ini tetap diproduksi dan dijual higga 1997 di pasar Afrika Selatan.",
    fact: "Sorotan: desain baru serta pengembangan varian 4WD.",
  },
  {
    number: 5,
    year: "1988–1997",
    name: "Generasi Kelima",
    tagline: "Tangguh untuk berbagai medan",
    description:
      "Model berikutnya hadir pada 1988. Generasi kelima ini diberi kode bodi VN105/LN106/YN100. Toyota memperkenalkan model long-wheelbase dengan jarak 3.099 mm. Di sini fokus pengembangan adalah menjadikan Toyota Hilux sebagai kendaraan recreational vehicle (RV). Makanya banyak ubahan pada eksteriornya. Toyota Hilux RWD (Rear Wheel drive) memakai mesin bensin 1.800 cc (2Y) dan diesel 2.400 cc (2L) sedang versi 4WD pakai mesin bensin 2.000 cc (3Y) dan diesel 2.800 cc. Produksi Hilux dihentikan di AS kemudian posisinya digantikan Tacoma pada 1995.",
    fact: "Sorotan: pilihan mesin dan konfigurasi pasar yang beragam.",
  },
  {
    number: 6,
    year: "1997–2004",
    name: "Generasi Keenam",
    tagline: "Kuat sekaligus praktis",
    description:
      "Memasuki life cycle berikutnya, Toyota melansir generasi keenam pada 1999. Generasi diberi kode bodi RZN147/LN147/LN167. Pada generasi ini ditawarkan lini untuk bisnis dan personal. Makanya Toyota Hilux dibekali fitur yang mendukung statusnya sebagai kendaraan serba guna seperti penambahan panjang dan tinggi bak dan peningkatan kesenyapan kabin. Toyota juga memperluas pilihan mesin yang bisa didapatkan konsumen. Tersedia dalam pilihan 2WD dan 4WD serta 3 pilihan mesin (Bensin: 2.000 cc dan 2.700 cc; Diesel: 2.400 cc dan 3.000 cc). Pada 1998, Toyota memperkenalkan model SUV dari Hilux yang diberi nama Sport Rider. Namun model ini hanya dijual di pasar Thailand. Pada 2005, Toyota menghentikan produksi Hilux di pabriknya di Jepang. Produksi Hilux dilakukan di negara lain. ",
    fact: "Sorotan: pemisahan karakter varian kerja dan penggunaan rekreasi.",
  },
  {
    number: 7,
    year: "2004–2015",
    name: "Generasi Ketujuh",
    tagline: "Hilux mendunia",
    description:
      "Hilux generasi ketujuh diluncurkan pada Agustus 2004 sebagai truk pikap baru yang dijual di lebih dari 140 negara di seluruh dunia. Mewarisi gaya tangguh dari model generasi keenam, Hilux menawarkan kepada pelanggan abad ke-21 tingkat daya tahan dan kenyamanan tinggi yang mereka cari, dengan ruang interior yang luas, kenyamanan yang lebih baik, serta kenyamanan berkendara layaknya kendaraan penumpang dan kemudahan sebuah SUV. Sebagai bagian dari proyek Innovative International Multi-purpose Vehicle (IMV), Toyota mengembangkan lima model baru pada satu platform—tiga model truk pikap (Hilux), satu model minivan (Innova), dan satu model kendaraan sport utility (Fortuner). Untuk menyediakan produk yang lebih menarik dengan harga yang lebih terjangkau dan dirilis secara bersamaan kepada pelanggan di seluruh dunia, perusahaan juga mengembangkan sistem produksi dan pasokan yang optimal dalam skala global. Hilux generasi ketujuh ini adalah yang pertama yang tidak diproduksi di Jepang, dengan sebagian besar kendaraan diproduksi di Thailand, Afrika Selatan, dan Argentina untuk dikirim ke negara-negara di wilayah mereka sendiri, dan sebagian diproduksi di Malaysia, Pakistan, dan Venezuela.",
    fact: "Sorotan: platform global, kabin lebih luas, serta pilihan mesin diesel.",
  },
  {
    number: 8,
    year: "2015–sekarang*",
    name: "Generasi Kedelapan",
    tagline: "Teknologi dan ketangguhan",
    description:
      "Hilux generasi kedelapan diluncurkan pada Mei 2015. Untuk benar-benar memahami apa yang diharapkan pelanggan dan tantangan yang mereka hadapi setiap hari, tim pengembang melakukan perjalanan keliling dunia, mendapatkan umpan balik langsung dari pelanggan dan berkendara di berbagai jenis jalan untuk merasakan berbagai kondisi penggunaan. Seluruh konsep pengembangan Hilux generasi kedelapan berpusat pada 'mendefinisikan ulang ketangguhan,' dengan tujuan menjadikan Hilux baru 'lebih tangguh' berdasarkan interpretasi yang jauh lebih luas dari kata tersebut. Desain Hilux generasi kedelapan tidak hanya lebih tangguh tetapi juga mengurangi tekanan semaksimal mungkin. Melampaui gagasan konvensional tentang ketangguhan, ia menawarkan kenyamanan berkendara yang membuat perjalanan jauh dan berat menjadi kurang melelahkan, kabin yang tenang yang memungkinkan komunikasi dalam kondisi apa pun, dan jangkauan jelajah yang lebih luas berkat efisiensi bahan bakar yang lebih baik. Ia juga dapat diandalkan untuk memberikan ketangguhan, performa, responsivitas, dan keselamatan legendaris yang diharapkan dari model ini.",
    fact: "Sorotan: platform IMV, fitur keselamatan, dan penyempurnaan berkala. *Periode berbeda menurut pasar.",
  },
];

const GENERATION_TECH = {
  1: {
    bodyCode: "N10",
    intro:
      "Dikembangkan oleh Toyota dan diproduksi oleh Hino Motors, generasi pertama menjadi batu fondasi bagi keandalan mekanis yang kelak melekat pada nama Hilux.",
    sections: [
      {
        heading: "Mesin & Transmisi",
        text: "Jantung generasi ini adalah mesin bensin 4-silinder OHV berkarburator. Mula-mula hadir versi 1.5 liter seri 2R dengan tenaga 70 PS, lalu pada 1971 ditingkatkan menjadi 1.6 liter seri 12R yang menghasilkan 83 PS. Tenaganya disalurkan lewat transmisi manual 4-percepatan bertuas kolom (column shifter): sederhana, namun mudah dipercaya.",
      },
      {
        heading: "Sasis & Suspensi",
        text: "Hilux dibangun di atas sasis tangga terpisah (body-on-frame), rancangan yang kelak menjadi ciri khasnya. Di depan, suspensi double wishbone dengan per keong (coil spring) menjaga kenyamanan, sedangkan di belakang poros kaku (rigid axle) dengan per daun (leaf spring) siap menopang beban hingga 1.000 kg.",
      },
      {
        heading: "Keselamatan",
        text: "Perlindungan pada masa itu masih sangat mendasar dan murni mekanis. Kabin mengandalkan struktur baja dasar dan kaca depan laminasi standar era tersebut, ditambah titik pemasangan seatbelt. Di banyak pasar, sabuk pengaman masih berupa opsi atau sekadar lap belt sederhana tanpa retractor modern.",
      },
      {
        heading: "Fitur Komputer",
        text: "Pada generasi ini komputer kendaraan belum dikenal. Seluruh sistem bekerja secara mekanis dan elektrik dasar: karburator, pengapian konvensional contact breaker dengan koil, serta alternator dan regulator konvensional.",
      },
    ],
    breakthrough:
      "Sasis tangga terpisah (body-on-frame) dan suspensi depan double wishbone dengan per keong.",
  },
  2: {
    bodyCode: "N20",
    intro:
      "Fokus pengembangan bergeser ke kenyamanan berkendara jarak jauh dan performa jalan raya, tanpa mengorbankan daya angkut yang menjadi jati diri Hilux.",
    sections: [
      {
        heading: "Mesin & Transmisi",
        text: "Toyota memperkenalkan varian Highway dengan mesin lebih besar, yaitu 2.0 liter seri 18R bertenaga 105 PS. Untuk pertama kalinya, Hilux juga mengadopsi transmisi otomatis 3-percepatan demi kenyamanan berkendara di jalan tol.",
      },
      {
        heading: "Emisi & Rangka",
        text: "Memasuki pertengahan dekade 1970-an, teknologi mesin disempurnakan agar memenuhi standar emisi gas buang Jepang yang kian ketat. Jarak sumbu roda (wheelbase) turut diperpanjang untuk meningkatkan stabilitas kendaraan.",
      },
      {
        heading: "Keselamatan",
        text: "Perlengkapan keselamatan dasar mulai bertambah: seatbelt lebih umum terpasang, hazard lamp (lampu darurat) hadir, dan desain dasbor serta kolom kemudi lebih mempertimbangkan reduksi benturan dibanding era 1960-an.",
      },
      {
        heading: "Fitur Komputer",
        text: "Belum ada komputer kendaraan. Namun di sejumlah pasar yang menerapkan regulasi emisi lebih ketat, mulai muncul modul kontrol emisi atau vakum dan pengapian elektronik sederhana (electronic ignition) pada beberapa varian tertentu.",
      },
    ],
    breakthrough:
      "Transmisi otomatis 3-percepatan dan penyesuaian awal terhadap standar emisi modern.",
  },
  3: {
    bodyCode: "N30, N40",
    intro:
      "Generasi ini menjadi titik balik besar. Masuknya teknologi penggerak empat roda dan mesin diesel melambungkan reputasi off-road Hilux.",
    sections: [
      {
        heading: "Penggerak 4WD & Diesel",
        text: "Pada 1979, Toyota meluncurkan sistem 4WD paruh waktu (part-time) yang dilengkapi transfer case rasio rendah (low-range gearing) dan pengunci hub roda manual. Di saat yang sama, mesin diesel pertama (seri L) diperkenalkan untuk menghasilkan torsi besar pada putaran rendah.",
      },
      {
        heading: "Suspensi & Pengereman",
        text: "Pegas keong pada suspensi depan digantikan batang torsi (torsion bar) agar lebih tangguh dan ringkas. Sistem pengereman pun naik kelas dengan rem cakram depan sebagai standar pada varian atas.",
      },
      {
        heading: "Keselamatan",
        text: "Kontrol kendaraan meningkat berkat sistem 4WD dengan low-range yang memberi traksi di medan berat. Rem cakram depan pada varian tertentu juga membantu menjaga konsistensi pengereman dibanding tromol penuh.",
      },
      {
        heading: "Fitur Komputer",
        text: "Belum ada ECU modern. Kendali mesin masih bertumpu pada karburator dan pompa injeksi diesel mekanis, meski beberapa varian atau pasar tertentu mulai mengenal pengapian elektronik tanpa distributor point (platina) serta voltage regulator solid-state.",
      },
    ],
    breakthrough:
      "Penggerak 4WD dengan low-range, mesin diesel pertama, rem cakram depan, dan torsion bar.",
  },
  4: {
    bodyCode: "N50, N60, N70",
    intro:
      "Toyota mulai mengadopsi injeksi bahan bakar elektronik dan suspensi independen untuk mendekatkan rasa berkendara Hilux ke mobil penumpang.",
    sections: [
      {
        heading: "Teknologi Mesin",
        text: "Hadir mesin bensin berteknologi EFI (Electronic Fuel Injection) serta varian bensin turbocharged di beberapa pasar. Jajaran diesel juga diperluas dengan seri 2L 2.4 liter yang lebih bertenaga dan efisien.",
      },
      {
        heading: "Suspensi Independen (IFS)",
        text: "Pada varian 4WD, mulai pertengahan generasi ini, Toyota mengganti as roda kaku depan (solid front axle) dengan suspensi depan independen (Independent Front Suspension). Hasilnya, kenyamanan dan kendali meningkat drastis, baik di jalan aspal maupun medan bergelombang.",
      },
      {
        heading: "Keselamatan",
        text: "Stabilitas dan kendali arah membaik berkat IFS pada model 4WD serta distribusi pengereman yang lebih baik. Perlindungan kabin sendiri masih mengandalkan zona deformasi dasar dan sabuk pengaman.",
      },
      {
        heading: "Fitur Komputer",
        text: "Inilah awal mula komputer mesin pada Hilux. Varian bensin EFI dibekali ECU (Engine Control Unit) generasi awal yang mengatur durasi injeksi bahan bakar dan waktu pengapian berdasarkan sensor seperti air flow meter, posisi throttle, dan suhu mesin. Mesin diesel umumnya masih memakai kontrol mekanis.",
      },
    ],
    breakthrough: "Mesin bensin injeksi (EFI) dan suspensi depan independen (IFS) pada model 4WD.",
  },
  5: {
    bodyCode: "N80–N110",
    intro:
      "Konsep “kekuatan, ketangguhan, dan kenyamanan” diwujudkan lewat peningkatan struktur bodi dan transmisi.",
    sections: [
      {
        heading: "Konstruksi Bodi & Sasis",
        text: "Toyota mengadopsi pintu cetak dengan bingkai jendela terintegrasi (pressed doors) untuk meningkatkan kekedapan kabin dan aerodinamika. Struktur sasis diperkuat agar mampu meredam getaran dan puntiran ekstrem.",
      },
      {
        heading: "Drivetrain & Kenyamanan",
        text: "Hilux kini menawarkan opsi transmisi otomatis 4-percepatan dengan kontrol elektronik, power steering yang semakin umum, serta opsi mesin diesel turbo (2L-T). Untuk pasar Amerika Utara tersedia pula mesin V6 demi performa penjelajahan yang lebih tinggi.",
      },
      {
        heading: "Keselamatan",
        text: "Kabin dengan pintu cetak terintegrasi meningkatkan kekakuan struktur samping. Power steering membantu manuver darurat, dan seatbelt hadir dengan mekanisme penggulung yang lebih baik.",
      },
      {
        heading: "Fitur Komputer",
        text: "Komputer kini meluas ke mesin dan transmisi otomatis. Selain ECU EFI pada varian bensin, varian dengan ECT (Electronically Controlled Transmission) memakai unit kontrol transmisi untuk mengatur titik perpindahan gigi berdasarkan kecepatan, beban mesin, dan posisi throttle.",
      },
    ],
    breakthrough:
      "Pintu cetak terintegrasi (pressed doors) untuk aerodinamika, serta transmisi otomatis kontrol elektronik.",
  },
  6: {
    bodyCode: "N140–N190",
    intro:
      "Generasi ini menjadi jembatan menuju era modern: segmen pekerja dan gaya hidup (sports pickup) dipisahkan, dan teknologi diesel modern mulai lahir.",
    sections: [
      {
        heading: "Transisi Mesin Common-Rail",
        text: "Pada akhir masa baktinya, di awal 2000-an, Toyota mulai menyematkan mesin diesel injeksi langsung D-4D (Direct Injection 4-Stroke Common-Rail Diesel). Teknologi ini menggantikan sistem injeksi mekanis lama demi efisiensi bahan bakar dan emisi yang jauh lebih baik.",
      },
      {
        heading: "Keselamatan & Kabin",
        text: "Inilah lompatan besar menuju keselamatan modern. Hilux mulai memiliki airbag untuk pengemudi dan/atau penumpang depan pada varian tertentu, pretensioner sabuk pengaman di beberapa pasar, serta rem ABS (Anti-lock Braking System) agar roda tidak mengunci saat pengereman mendadak di permukaan licin.",
      },
      {
        heading: "Fitur Komputer",
        text: "Komputer kini mengontrol injeksi diesel modern dan ABS. Pada varian D-4D, ECU menghitung tekanan rail, waktu injeksi, dan jumlah bahan bakar secara presisi lewat berbagai sensor tekanan dan suhu. Modul kontrol terpisah juga bekerja untuk ABS dan airbag (SRS airbag control module).",
      },
    ],
    breakthrough: "Awal teknologi diesel common-rail (D-4D), airbag, dan rem ABS.",
  },
  7: {
    bodyCode: "AN10, AN20, AN30 (Vigo)",
    intro:
      "Melalui proyek global IMV (Innovative International Multi-purpose Vehicle), Hilux berbagi platform sasis dengan Fortuner dan Innova, dan membawa lompatan teknologi yang besar.",
    sections: [
      {
        heading: "Diesel VNT & Common-Rail Penuh",
        text: "Generasi ini mengandalkan keluarga mesin diesel seri KD, yaitu 1KD-FTV 3.0 liter dan 2KD-FTV 2.5 liter, berteknologi common-rail lengkap dengan VNT dan intercooler untuk mendongkrak torsi dan efisiensi. Mesin bensinnya mengadopsi teknologi katup variabel VVT-i (seri TR).",
      },
      {
        heading: "Sasis & Elektronik",
        text: "Sasis tangga yang dipakai memiliki kekakuan torsional 45% lebih tinggi dibanding generasi sebelumnya. Fitur keselamatan elektronik seperti ABS, EBD (Electronic Brake-force Distribution), dan VSC (Vehicle Stability Control) mulai menjadi standar pada varian menengah ke atas.",
      },
      {
        heading: "Keselamatan",
        text: "Perlindungan makin lengkap dengan ABS dan EBD yang membagi gaya rem depan-belakang sesuai beban. Varian lebih tinggi dibekali VSC serta TRC (Traction Control) untuk mencegah oversteer, understeer, dan selip roda.",
      },
      {
        heading: "Fitur Komputer",
        text: "Jaringan sensor dan modul kontrol kini lebih terintegrasi. ECU mesin diesel VNT common-rail dan bensin VVT-i mengelola katup variabel, tekanan boost VNT, serta suplai bahan bakar secara real-time. Modul ABS/VSC membaca putaran tiap roda, sudut kemudi, dan yaw rate (gerakan berputar bodi) untuk mengoreksi arah mobil secara otomatis.",
      },
    ],
    breakthrough: "Platform global IMV, diesel VNT dengan intercooler, dan mesin bensin VVT-i.",
  },
  8: {
    bodyCode: "AN110, AN120, AN130 (Revo)",
    intro:
      "Generasi ini memadukan ketangguhan ekstrem dengan kecerdasan elektronik, efisiensi mesin generasi baru, dan teknologi keselamatan aktif.",
    sections: [
      {
        heading: "Mesin GD Series & Mild-Hybrid",
        text: "Seri KD digantikan mesin diesel 1GD-FTV (2.8 liter) dan 2GD-FTV (2.4 liter) yang memakai teknologi Thermo Swing Wall Insulation (TSWIN). Hasilnya efisiensi termal tinggi, torsi lebih besar di putaran rendah, dan suara yang lebih senyap. Pada pembaruan akhir (2023–2024), Toyota juga menyematkan teknologi 48V Mild-Hybrid di sejumlah pasar untuk membantu akselerasi dan menekan emisi.",
      },
      {
        heading: "Transmisi & Mode Berkendara",
        text: "Hilux dilengkapi transmisi otomatis 6-percepatan Super ECT yang cerdas, serta fitur Drive Mode (ECO dan POWER) untuk mengatur respons bukaan gas sesuai kebutuhan pengemudi.",
      },
      {
        heading: "Traksi & Off-Road Elektronik",
        text: "Selain sistem 4x4 part-time dengan pengunci diferensial belakang (rear differential lock), tersedia pula A-TRC (Active Traction Control), HAC (Hill-start Assist Control), DAC (Downhill Assist Control), dan TSC (Trailer Sway Control).",
      },
      {
        heading: "Keselamatan Aktif",
        text: "Tingkat keselamatan aktif dan pasifnya menjadi yang paling canggih di lini Hilux. Selain ABS, EBD, BA (Brake Assist), VSC, dan TRC, varian tertinggi serta model facelift dibekali Toyota Safety Sense (TSS): radar dan kamera depan untuk Pre-Collision System (pengereman darurat otomatis), Lane Departure Alert, dan Dynamic Radar Cruise Control. Spesifikasi tinggi didukung hingga 7 airbag.",
      },
      {
        heading: "Fitur Komputer",
        text: "Arsitektur komputer otomotif modern dan ADAS. Puluhan sensor dan unit kontrol elektronik bekerja terkoordinasi, mulai dari ECU mesin GD Series (dan sistem 48V Mild-Hybrid pada model pembaruan tertentu), TCM transmisi Super ECT, modul stabilitas dan off-road, hingga komputer pemrosesan kamera dan radar untuk fitur keselamatan aktif. Semuanya dilengkapi unit infotainment layar sentuh serta MID (Multi-Information Display) di panel instrumen.",
      },
    ],
    breakthrough:
      "Mesin diesel GD Series, 48V Mild-Hybrid, transmisi Super ECT, A-TRC, dan Toyota Safety Sense.",
  },
};

const byId = (id) => document.getElementById(id);
const pad2 = (value) => String(value).padStart(2, "0");
const byNaturalName = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

function restartClass(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

const generationGrid = byId("generationGrid");
const generationViewport = byId("generationViewport");
const generationCarousel = byId("generationCarousel");
const generationNavigation = document.querySelector(".generation-navigation");
const generationPrev = byId("generationPrev");
const generationNext = byId("generationNext");
const generationCounter = byId("generationCounter");
const generationDots = byId("generationDots");
const slideModeButton = byId("slideMode");
const choiceModeButton = byId("choiceMode");

const CAR_IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp"];
const CAR_FALLBACK_COLORS = [
  "#b7b7aa",
  "#bd6338",
  "#64766b",
  "#c5c4b8",
  "#9d5736",
  "#687a80",
  "#a8aaa0",
  "#52675a",
];

function fallbackCarSvg(index) {
  const color = CAR_FALLBACK_COLORS[index];
  return `
    <svg viewBox="0 0 230 85" role="img" aria-label="Ilustrasi Hilux generasi ${index + 1}">
      <ellipse cx="113" cy="72" rx="91" ry="6" fill="#566057" opacity=".35"/>
      <path d="M20 48 L28 35 L113 35 L126 18 L174 18 L194 43 L214 48 L214 64 L18 64 Z"
            fill="${color}" stroke="#39443d" stroke-width="2"/>
      <path d="M130 22 L169 22 L185 42 L121 42 Z" fill="#425c5b" stroke="#d5d5c8" stroke-width="2"/>
      <path d="M29 39 L110 39 L110 60 L28 60 Z" fill="#8f9b8e" opacity=".6"/>
      <path d="M12 50 L28 50 L28 63 L12 63 Z" fill="#d9d2b7"/>
      <rect x="198" y="48" width="15" height="8" rx="2" fill="#eee0a8"/>
      <circle cx="62" cy="64" r="14" fill="#202522"/>
      <circle cx="62" cy="64" r="6" fill="#aeb5a9"/>
      <circle cx="180" cy="64" r="14" fill="#202522"/>
      <circle cx="180" cy="64" r="6" fill="#aeb5a9"/>
    </svg>`;
}

function createCarImage(index, container) {
  const number = pad2(index + 1);
  const image = document.createElement("img");
  let attempt = 0;
  const nextSource = () => `assets/cars/generation-${number}.${CAR_IMAGE_EXTENSIONS[attempt++]}`;

  image.alt = `Gambar Toyota Hilux generasi ${index + 1}`;
  image.decoding = "async";
  image.draggable = false;
  image.addEventListener("error", () => {
    if (attempt < CAR_IMAGE_EXTENSIONS.length) image.src = nextSource();
    else container.innerHTML = fallbackCarSvg(index);
  });
  image.src = nextSource();
  return image;
}

GENERATIONS.forEach((generation, index) => {
  const card = document.createElement("article");
  card.className = "generation-card";
  card.innerHTML =
    '<div class="generation-card-content">' +
    `<span class="generation-number">${pad2(generation.number)}</span>` +
    '<div class="mini-car"></div>' +
    `<h3>${generation.name}</h3>` +
    `<p>${generation.year} · ${generation.tagline}</p>` +
    "</div>" +
    `<button type="button" data-generation="${index}">Jelajahi sejarah ↗</button>`;

  const carBox = card.querySelector(".mini-car");
  carBox.appendChild(createCarImage(index, carBox));
  generationGrid.appendChild(card);
});

let activeGeneration = 0;

GENERATIONS.forEach((generation, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "generation-dot";
  dot.setAttribute("aria-label", `Tampilkan generasi ${generation.number}`);
  dot.addEventListener("click", () => showGeneration(index));
  generationDots.appendChild(dot);
});

function showGeneration(index) {
  const total = GENERATIONS.length;
  activeGeneration = (index + total) % total;
  generationGrid.style.transform = `translateX(-${activeGeneration * 100}%)`;

  [...generationGrid.children].forEach((card, i) => {
    card.classList.toggle("is-current", i === activeGeneration);
  });
  [...generationDots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === activeGeneration);
    dot.setAttribute("aria-current", String(i === activeGeneration));
  });

  generationCounter.textContent = `${pad2(activeGeneration + 1)} / ${pad2(total)}`;
  generationPrev.disabled = activeGeneration === 0;
  generationNext.disabled = activeGeneration === total - 1;
}

generationPrev.addEventListener("click", () => showGeneration(activeGeneration - 1));
generationNext.addEventListener("click", () => showGeneration(activeGeneration + 1));

generationViewport.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showGeneration(activeGeneration + 1);
  if (event.key === "ArrowLeft") showGeneration(activeGeneration - 1);
});

(function setupSwipe() {
  const MIN_DISTANCE = 45;
  let startX = 0;
  let startY = 0;

  generationViewport.addEventListener(
    "touchstart",
    (event) => {
      startX = event.changedTouches[0].screenX;
      startY = event.changedTouches[0].screenY;
    },
    { passive: true }
  );

  generationViewport.addEventListener(
    "touchend",
    (event) => {
      const dx = event.changedTouches[0].screenX - startX;
      const dy = event.changedTouches[0].screenY - startY;
      const isHorizontal = Math.abs(dx) > MIN_DISTANCE && Math.abs(dx) > Math.abs(dy);
      if (isHorizontal) showGeneration(activeGeneration + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );
})();

let galleryMode = null;
let galleryModeToken = 0;

function applyGalleryMode(isSlide) {
  generationCarousel.classList.toggle("choice-mode", !isSlide);
  generationCarousel.classList.toggle("slide-mode", isSlide);
  generationNavigation.hidden = !isSlide;

  slideModeButton.classList.toggle("active", isSlide);
  choiceModeButton.classList.toggle("active", !isSlide);
  slideModeButton.setAttribute("aria-pressed", String(isSlide));
  choiceModeButton.setAttribute("aria-pressed", String(!isSlide));

  if (!isSlide) {
    generationGrid.style.transform = "none";
    return;
  }

  generationGrid.style.transition = "none";
  showGeneration(activeGeneration);
  void generationGrid.offsetWidth;
  generationGrid.style.transition = "";
}

function setGalleryMode(mode) {
  if (galleryMode === mode) return;

  const isSlide = mode === "slide";
  const isFirstCall = galleryMode === null;
  galleryMode = mode;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isFirstCall || reduceMotion || !generationCarousel.offsetParent) {
    applyGalleryMode(isSlide);
    return;
  }

  const box = generationCarousel;
  const token = ++galleryModeToken;
  const FADE_MS = 240;
  const RESIZE_MS = 480;

  box.style.height = `${box.offsetHeight}px`;
  box.classList.add("is-switching", "is-fading");

  setTimeout(() => {
    if (token !== galleryModeToken) return;

    const startHeight = parseFloat(box.style.height);
    applyGalleryMode(isSlide);
    box.style.height = "auto";
    const endHeight = box.offsetHeight;

    box.style.height = `${startHeight}px`;
    void box.offsetHeight;
    box.style.height = `${endHeight}px`;
    box.classList.remove("is-fading");

    setTimeout(() => {
      if (token !== galleryModeToken) return;
      box.style.height = "";
      box.classList.remove("is-switching");
    }, RESIZE_MS);
  }, FADE_MS);
}

slideModeButton.addEventListener("click", () => setGalleryMode("slide"));
choiceModeButton.addEventListener("click", () => setGalleryMode("choice"));
setGalleryMode("slide");

const narrator = new Audio();
narrator.preload = "auto";
narrator.loop = false;

const MUSIC_VOLUME_DURING_NARRATION = 0.1;

function stopNarrator(keepMusicLowered = false) {
  if (!keepMusicLowered && window.hiluxMusic) window.hiluxMusic.restoreAfterNarration();
  narrator.pause();
  narrator.currentTime = 0;
  narrator.removeAttribute("src");
  narrator.load();
}

function playNarrator(generation) {
  const number = pad2(generation.number);
  stopNarrator(true); 
  narrator.src = `assets/narrator/narrator-generation-${number}.mp3`;
  narrator.load();
  if (window.hiluxMusic) window.hiluxMusic.lowerForNarration(MUSIC_VOLUME_DURING_NARRATION);
  narrator.play().catch(() => {
    console.warn(`Narator generasi ${number} belum bisa diputar. Periksa folder assets/narrator/.`);
  });
}

(function setupNarratorVolume() {
  const slider = byId("narratorVolume");
  const output = byId("narratorVolumeValue");
  if (!slider) return;

  try {
    const saved = localStorage.getItem("narratorVolume");
    if (saved !== null && saved !== "" && !isNaN(saved)) {
      slider.value = Math.min(1, Math.max(0, Number(saved)));
    }
  } catch (_) {

  }

  function applyVolume() {
    narrator.volume = Number(slider.value);
    output.textContent = `${Math.round(slider.value * 100)}%`;
  }

  slider.addEventListener("input", () => {
    applyVolume();
    try {
      localStorage.setItem("narratorVolume", slider.value);
    } catch (_) {

    }
  });
  applyVolume();
})();

byId("generationVideo").addEventListener("play", () => setNarratorPaused(true));

const modal = {
  backdrop: byId("modalBackdrop"),
  box: document.querySelector(".info-modal"),
  closeButton: byId("modalClose"),
  eyebrow: byId("modalEyebrow"),
  title: byId("modalTitle"),
  subtitle: byId("modalSubtitle"),
  description: byId("modalDescription"),
  fact: byId("modalFact"),
  profileImage: byId("modalProfileImg"),
  actions: byId("generationModalActions"),
  narratorToggle: byId("narratorToggle"),
};

const media = {
  panel: byId("generationMedia"),
  photoTab: byId("photoToggle"),
  videoTab: byId("videoToggle"),
  photoPanel: byId("photoPanel"),
  videoPanel: byId("videoPanel"),
  photoGrid: byId("photoGrid"),
  video: byId("generationVideo"),
  videoList: byId("videoList"),
};

let currentGeneration = null;
let narratorPaused = false;

function updateNarratorToggle() {
  modal.narratorToggle.textContent = narratorPaused ? "♫ Narator: OFF" : "♫ Narator: ON";
  modal.narratorToggle.setAttribute("aria-pressed", String(narratorPaused));
}

function setNarratorPaused(paused) {
  narratorPaused = paused;
  updateNarratorToggle();

  if (!narrator.getAttribute("src")) return;

  if (paused) {
    narrator.pause();
  } else {
    narrator.play().catch(() => {
      console.warn("Narator belum bisa dilanjutkan.");
    });
  }
}

const MONTH_NAMES =
  "Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember";

const HIGHLIGHT_PATTERN = new RegExp(
  "(" +
    [
      String.raw`(?:${MONTH_NAMES})\s+\d{4}`,
      String.raw`\b(?:1[89]|20)\d{2}\b`,
      String.raw`\d[\d.,]*\s?(?:km/jam|hp|PS|cc|liter|mm|m|negara|juta unit|percepatan)\b`,
      "RoKeHi",
      "RN45",
      "IMV",
      "AWD",
      "4WD",
      "2WD",
      "RWD",
      "SUV",
    ].join("|") +
    ")",
  "g"
);

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function splitIntoParagraphs(text) {
  const sentences = text.trim().split(/(?<=[.!?])\s+(?=[A-Z0-9'"])/);
  const paragraphs = [[sentences[0]]];
  let current = [];
  let length = 0;

  sentences.slice(1).forEach((sentence) => {
    current.push(sentence);
    length += sentence.length;
    const longEnough = current.length >= 2 && length > 150;
    if (longEnough || length > 300) {
      paragraphs.push(current);
      current = [];
      length = 0;
    }
  });
  if (current.length) paragraphs.push(current);
  return paragraphs;
}

function renderDescription(element, text, type, generationNumber) {
  element.classList.remove("is-rich");
  if (type !== "generation") {
    element.textContent = text;
    return;
  }

  let order = 0;
  const delay = () => `style="--d:${order++ * 110}ms"`;

  const paragraphs = splitIntoParagraphs(text);
  let html = paragraphs
    .map((sentences, i) => {
      const body = escapeHtml(sentences.join(" ")).replace(
        HIGHLIGHT_PATTERN,
        '<strong class="hl">$1</strong>'
      );
      return `<span class="desc-para${i === 0 ? " desc-lead" : ""}" ${delay()}>${body}</span>`;
    })
    .join("");

  const tech = GENERATION_TECH[generationNumber];
  if (tech) {
    html += `<span class="desc-divider" ${delay()}>Sorotan Teknologi &amp; Keselamatan</span>`;
    html += `<span class="desc-code" ${delay()}>Kode bodi · ${escapeHtml(tech.bodyCode)}</span>`;
    html += `<span class="desc-para" ${delay()}>${escapeHtml(tech.intro)}</span>`;
    html += tech.sections
      .map(
        (section) =>
          `<span class="desc-heading" ${delay()}>${escapeHtml(section.heading)}</span>` +
          `<span class="desc-para" ${delay()}>${escapeHtml(section.text)}</span>`
      )
      .join("");
    html += `<span class="desc-callout" ${delay()}><b>Terobosan utama</b>${escapeHtml(tech.breakthrough)}</span>`;
  }

  element.innerHTML = html;
  element.classList.add("is-rich");
}

function hideGenerationMedia() {
  media.photoPanel.hidden = true;
  media.videoPanel.hidden = true;
  media.panel.hidden = true;

  media.video.pause();
  media.video.removeAttribute("src");
  media.video.load();

  media.photoGrid.innerHTML = "";
  media.videoList.innerHTML = "";
  media.photoTab.classList.remove("active");
  media.videoTab.classList.remove("active");
  modal.box.classList.remove("is-generation", "is-person");
}

function openModal(data, type) {
  const isGeneration = type === "generation";

  stopNarrator();
  hideGenerationMedia();
  currentGeneration = isGeneration ? data : null;
  modal.actions.hidden = !isGeneration;
  setNarratorPaused(false);

  modal.eyebrow.textContent = isGeneration ? "ARSIP GENERASI TOYOTA HILUX" : "PROFIL PENGUNJUNG";
  modal.title.textContent = data.name;
  modal.subtitle.textContent = isGeneration
    ? `GENERASI ${data.number} · ${data.year} — ${data.tagline}`
    : `${data.role} · ${data.age}`;
  renderDescription(modal.description, data.description, type, data.number);
  modal.fact.textContent = data.fact;

  modal.backdrop.classList.add("show");
  modal.backdrop.setAttribute("aria-hidden", "false");
  modal.closeButton.focus();
}

function closeModal() {
  stopNarrator();
  hideGenerationMedia();
  modal.actions.hidden = true;
  currentGeneration = null;
  modal.backdrop.classList.remove("show");
  modal.backdrop.setAttribute("aria-hidden", "true");
  refreshFinaleButton();
}

document.querySelectorAll(".person").forEach((button) => {
  button.addEventListener("click", () => {
    const person = PEOPLE[Number(button.dataset.person)];
    openModal(person, "person");

    modal.profileImage.src = button.querySelector(".person-profile").getAttribute("src");
    modal.profileImage.alt = `Foto profil ${person.name}`;
    modal.box.classList.add("is-person");
  });
});

generationGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-generation]");
  if (!button) return;

  const generation = GENERATIONS[Number(button.dataset.generation)];
  markGenerationExplored(generation.number);
  openModal(generation, "generation");
  modal.box.classList.add("is-generation");
  showPhotos();
  playNarrator(generation);
});

media.photoTab.addEventListener("click", showPhotos);
media.videoTab.addEventListener("click", showVideo);
modal.narratorToggle.addEventListener("click", () => setNarratorPaused(!narratorPaused));
modal.closeButton.addEventListener("click", closeModal);
modal.backdrop.addEventListener("click", (event) => {
  if (event.target === modal.backdrop) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

const PHOTO_PATTERN = /\.(jpe?g|png|webp)$/i;
const VIDEO_PATTERN = /\.(mp4|webm|m4v|ogv|mov)$/i;
const PHOTO_PROBE_EXTENSIONS = ["jpg", "png", "jpeg", "webp", "svg"];
const VIDEO_PROBE_EXTENSIONS = ["mp4", "webm"];
const PROBE_LIMIT = 30;

function pickPictureFiles(files) {
  const raster = files.filter((file) => PHOTO_PATTERN.test(file)).sort(byNaturalName);
  return raster.length ? raster : files.filter((file) => /\.svg$/i.test(file)).sort(byNaturalName);
}

function pickVideoFiles(files) {
  return files.filter((file) => VIDEO_PATTERN.test(file)).sort(byNaturalName);
}

function imageExists(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

function videoExists(src) {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.onloadedmetadata = () => resolve(true);
    video.onerror = () => resolve(false);
    video.src = src;
  });
}

async function probeNumberedFiles(folder, prefix, extensions, exists) {
  const found = [];
  for (let i = 1; i <= PROBE_LIMIT; i++) {
    const base = `${folder}${prefix}-${pad2(i)}`;
    let hit = null;
    for (const extension of extensions) {
      if (await exists(`${base}.${extension}`)) {
        hit = `${base}.${extension}`;
        break;
      }
    }
    if (!hit) break;
    found.push({ src: hit });
  }
  return found;
}

const MEDIA_KINDS = {
  photo: {
    apiPath: "api/gallery",
    apiKey: "photos",
    manifestName: "GALLERY_MANIFEST",
    folder: (n) => `assets/gallery/generation-${n}/`,
    pickFiles: pickPictureFiles,
    probe: (n) =>
      probeNumberedFiles(
        `assets/gallery/generation-${n}/`,
        "photo",
        PHOTO_PROBE_EXTENSIONS,
        imageExists
      ),
  },
  video: {
    apiPath: "api/video",
    apiKey: "videos",
    manifestName: "VIDEO_MANIFEST",
    folder: (n) => `assets/video/generation-${n}/`,
    pickFiles: pickVideoFiles,
    probe: (n) =>
      probeNumberedFiles(
        `assets/video/generation-${n}/`,
        "video",
        VIDEO_PROBE_EXTENSIONS,
        videoExists
      ),
  },
};

const toMediaItems = (folder, files) =>
  files.map((file) => ({ src: folder + encodeURIComponent(file) }));

async function listFromDirectoryIndex(kind, n) {
  const config = MEDIA_KINDS[kind];
  const folder = config.folder(n);
  try {
    const response = await fetch(folder, { cache: "no-store" });
    if (!response.ok) return null;

    const page = new DOMParser().parseFromString(await response.text(), "text/html");
    const files = [
      ...new Set(
        [...page.querySelectorAll("a[href]")].map((link) =>
          decodeURIComponent((link.getAttribute("href") || "").split(/[?#]/)[0].split("/").pop())
        )
      ),
    ];
    const picked = config.pickFiles(files);
    return picked.length ? toMediaItems(folder, picked) : null;
  } catch (_) {
    return null;
  }
}

async function findMedia(kind, n) {
  const config = MEDIA_KINDS[kind];

  try {
    const response = await fetch(`${config.apiPath}?generation=${n}`, { cache: "no-store" });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data[config.apiKey])) return { items: data[config.apiKey], mode: "server" };
    }
  } catch (_) {

  }

  const listed = await listFromDirectoryIndex(kind, n);
  if (listed) return { items: listed, mode: "listing" };

  const manifest = window[config.manifestName] && window[config.manifestName][n];
  if (Array.isArray(manifest) && manifest.length) {
    return { items: toMediaItems(config.folder(n), manifest), mode: "manifest" };
  }

  return { items: await config.probe(n), mode: "probe" };
}

function appendProbeHint(container, noun, example) {
  const hint = document.createElement("p");
  hint.className = "photo-hint";
  hint.textContent =
    `Mode tanpa server: hanya ${noun} bernama ${example} yang terbaca. ` +
    'Jalankan "node server.js" lalu buka http://localhost:3000 agar semua file di folder tampil.';
  container.appendChild(hint);
}

let photoRequest = 0;
let videoRequest = 0;

async function showPhotos() {
  if (!currentGeneration) return;

  const generation = currentGeneration;
  const request = ++photoRequest;
  const n = pad2(generation.number);

  media.video.pause();
  media.videoPanel.hidden = true;
  media.photoPanel.hidden = false;
  media.panel.hidden = false;
  media.photoTab.classList.add("active");
  media.videoTab.classList.remove("active");
  media.photoGrid.innerHTML = '<p class="photo-empty">Memuat foto…</p>';

  const { items: photos, mode } = await findMedia("photo", n);
  if (request !== photoRequest || currentGeneration !== generation || media.photoPanel.hidden)
    return;

  media.photoGrid.innerHTML = "";
  if (!photos.length) {
    media.photoGrid.innerHTML = `<p class="photo-empty">Belum ada foto. Letakkan file .jpg / .png di folder assets/gallery/generation-${n}/</p>`;
  }

  photos.forEach((photo, i) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    image.alt = `Foto Toyota Hilux generasi ${generation.number} nomor ${i + 1}`;
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.title = "Klik untuk memperbesar";
    image.onerror = () => {
      image.alt = "File foto tidak dapat dimuat";
    };
    image.src = photo.src;
    caption.textContent = `Foto ${i + 1} · Generasi ${generation.number}`;
    figure.append(image, caption);
    media.photoGrid.appendChild(figure);
  });
  if (mode === "probe") appendProbeHint(media.photoGrid, "foto", "photo-01, photo-02, …");
}

function playVideoAt(index, autoplay) {
  const cards = [...media.videoList.querySelectorAll(".video-card")];
  if (!cards[index]) return;
  cards.forEach((card, i) => card.classList.toggle("active", i === index));
  media.video.hidden = false;
  media.video.src = cards[index].dataset.src;
  media.video.load();
  if (autoplay) media.video.play().catch(() => {});
}

async function showVideo() {
  if (!currentGeneration) return;
  const generation = currentGeneration;
  const request = ++videoRequest;
  const n = pad2(generation.number);
  media.photoPanel.hidden = true;
  media.videoPanel.hidden = false;
  media.panel.hidden = false;
  media.videoTab.classList.add("active");
  media.photoTab.classList.remove("active");
  media.videoList.innerHTML = '<p class="photo-empty">Memuat video…</p>';
  media.video.pause();
  media.video.hidden = true;
  const { items: videos, mode } = await findMedia("video", n);
  if (request !== videoRequest || currentGeneration !== generation || media.videoPanel.hidden)
    return;
  media.videoList.innerHTML = "";
  if (!videos.length) {
    media.videoList.innerHTML = `<p class="photo-empty">Belum ada video. Letakkan file .mp4 / .webm di folder assets/video/generation-${n}/</p>`;
    return;
  }

  videos.forEach((video, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "video-card";
    card.dataset.src = video.src;
    card.setAttribute("aria-label", `Putar video ${i + 1} generasi ${generation.number}`);
    const thumbnail = document.createElement("video");
    thumbnail.src = `${video.src}#t=0.5`;
    thumbnail.muted = true;
    thumbnail.preload = "metadata";
    thumbnail.playsInline = true;
    thumbnail.tabIndex = -1;
    const badge = document.createElement("span");
    badge.className = "play-badge";
    badge.textContent = "▶";
    const caption = document.createElement("span");
    caption.className = "video-caption";
    caption.textContent = `Video ${i + 1} · Generasi ${generation.number}`;
    card.append(thumbnail, badge, caption);
    card.addEventListener("click", () => playVideoAt(i, true));
    media.videoList.appendChild(card);
  });

  media.videoList.classList.toggle("single", videos.length < 2);
  playVideoAt(0, false);

  if (mode === "probe") appendProbeHint(media.videoList, "video", "video-01, video-02, …");
}

(function setupPhotoLightbox() {
  const root = document.createElement("div");
  root.className = "photo-lightbox";
  root.hidden = true;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Pratinjau foto");
  root.innerHTML = `
    <button type="button" class="lb-close" aria-label="Tutup foto">×</button>
    <button type="button" class="lb-nav lb-prev" aria-label="Foto sebelumnya">‹</button>
    <figure class="lb-figure">
      <img class="lb-img" alt="">
      <figcaption class="lb-caption"></figcaption>
    </figure>
    <button type="button" class="lb-nav lb-next" aria-label="Foto berikutnya">›</button>`;
  document.body.appendChild(root);

  const image = root.querySelector(".lb-img");
  const caption = root.querySelector(".lb-caption");
  const figure = root.querySelector(".lb-figure");
  const prevButton = root.querySelector(".lb-prev");
  const nextButton = root.querySelector(".lb-next");
  const closeButton = root.querySelector(".lb-close");

  let items = [];
  let index = 0;
  let opener = null;

  function render(replayZoom = true) {
    const item = items[index];
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent =
      items.length > 1 ? `${item.caption}  (${index + 1}/${items.length})` : item.caption;
    prevButton.hidden = nextButton.hidden = items.length < 2;

    if (replayZoom) {
      image.style.animation = "none";
      void image.offsetWidth;
      image.style.animation = "";
    }
  }

  function open(list, startIndex, fromElement) {
    items = list;
    index = startIndex;
    opener = fromElement || null;
    render();
    root.hidden = false;
    closeButton.focus();
  }

  function close() {
    root.hidden = true;
    image.removeAttribute("src");
    if (opener && document.contains(opener)) opener.focus();
  }

  function step(direction, replayZoom = true) {
    if (items.length < 2) return;
    index = (index + direction + items.length) % items.length;
    render(replayZoom);
  }

  let dragging = false;
  let justDragged = false;
  let startX = 0;
  let dragX = 0;
  image.draggable = false;

  root.addEventListener("click", (event) => {
    if (justDragged) return;
    if (event.target.closest(".lb-prev")) return step(-1);
    if (event.target.closest(".lb-next")) return step(1);
    close();
  });

  window.addEventListener(
    "keydown",
    (event) => {
      if (root.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    },
    true
  );

  root.addEventListener("pointerdown", (event) => {
    if (items.length < 2 || event.target.closest(".lb-nav, .lb-close")) return;
    dragging = true;
    startX = event.clientX;
    dragX = 0;
    root.setPointerCapture(event.pointerId);
  });

  root.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    dragX = event.clientX - startX;
    figure.style.transform = `translateX(${dragX}px)`;
    figure.style.opacity = String(Math.max(0.35, 1 - Math.abs(dragX) / (window.innerWidth * 0.9)));
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;

    if (Math.abs(dragX) > 8) {
      justDragged = true;
      setTimeout(() => (justDragged = false), 0);
    }

    const threshold = Math.min(90, window.innerWidth * 0.18);
    const from = dragX;
    const startOpacity = figure.style.opacity || 1;
    const passedThreshold = event.type !== "pointercancel" && Math.abs(from) > threshold;

    if (passedThreshold) {
      const direction = from < 0 ? 1 : -1;
      const slideOut = figure.animate(
        [
          { transform: `translateX(${from}px)`, opacity: startOpacity },
          { transform: `translateX(${-direction * window.innerWidth * 0.6}px)`, opacity: 0 },
        ],
        { duration: 160, easing: "ease-in", fill: "forwards" }
      );
      slideOut.onfinish = () => {
        slideOut.cancel();
        figure.style.transform = "";
        figure.style.opacity = "";
        step(direction, false);
        figure.animate(
          [
            { transform: `translateX(${direction * window.innerWidth * 0.4}px)`, opacity: 0 },
            { transform: "translateX(0)", opacity: 1 },
          ],
          { duration: 220, easing: "ease-out" }
        );
      };
    } else {

      figure.animate(
        [
          { transform: `translateX(${from}px)`, opacity: startOpacity },
          { transform: "translateX(0)", opacity: 1 },
        ],
        { duration: 180, easing: "ease-out" }
      );
      figure.style.transform = "";
      figure.style.opacity = "";
    }
    dragX = 0;
  }
  root.addEventListener("pointerup", endDrag);
  root.addEventListener("pointercancel", endDrag);

  function openFrom(thumbnail) {
    if (!thumbnail.naturalWidth) return;
    const loaded = [...media.photoGrid.querySelectorAll("img")].filter((img) => img.naturalWidth);
    const list = loaded.map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      caption: img.nextElementSibling ? img.nextElementSibling.textContent : "",
    }));
    open(list, loaded.indexOf(thumbnail), thumbnail);
  }

  media.photoGrid.addEventListener("click", (event) => {
    const thumbnail = event.target.closest("img");
    if (thumbnail) openFrom(thumbnail);
  });
  media.photoGrid.addEventListener("keydown", (event) => {
    const thumbnail = event.target.closest("img");
    if (thumbnail && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openFrom(thumbnail);
    }
  });
})();

const introPage = byId("intro");
const welcomePage = byId("welcome");
const galleryPage = byId("gallery");

const INTRO_EXIT_MS = 900;
const WELCOME_EXIT_MS = 2100;
const PAGE_ENTER_MS = 1000;

function enterPage(page) {
  page.classList.add("active", "page-enter");
  setTimeout(() => page.classList.remove("page-enter"), PAGE_ENTER_MS);
  scrollToTop();
}

byId("startExperience").addEventListener("click", () => {
  if (introPage.classList.contains("leaving")) return;

  introPage.classList.add("leaving");
  setTimeout(() => {
    introPage.classList.remove("active", "leaving");
    document.body.classList.remove("intro-active");
    const introBg = introPage.querySelector("video");
    if (introBg) introBg.pause();
    enterPage(welcomePage);
  }, INTRO_EXIT_MS);
});

byId("toGallery").addEventListener("click", () => {
  if (welcomePage.classList.contains("departing")) return;

  welcomePage.classList.add("departing");
  setTimeout(() => {
    welcomePage.classList.remove("active", "departing");
    enterPage(galleryPage);
  }, WELCOME_EXIT_MS);
});

byId("toWelcome").addEventListener("click", () => {
  stopNarrator();
  galleryPage.classList.remove("active");
  enterPage(welcomePage);
});

byId("brandHome").addEventListener("click", (event) => {
  event.preventDefault();
  if (welcomePage.classList.contains("departing") || introPage.classList.contains("active")) return;
  goToIntro();
});

function goToIntro() {
  stopNarrator();
  closeModal();

  welcomePage.classList.remove("active", "departing", "page-enter");
  galleryPage.classList.remove("active", "page-enter");

  introPage.classList.remove("leaving");
  introPage.classList.add("active");
  document.body.classList.add("intro-active");

  const introVideo = introPage.querySelector("video");
  if (introVideo) {
    introVideo.currentTime = 0;
    introVideo.play().catch(() => {});
  }
  scrollToTop();
}

(function setupMusicPlayer() {
  const toggleButton = byId("musicToggle");
  const prevButton = byId("musicPrev");
  const nextButton = byId("musicNext");
  const fileInput = byId("musicFile");
  const volumeSlider = byId("musicVolume");
  const titleElement = byId("musicTitle");
  const statusElement = byId("musicStatus");
  if (!toggleButton || !fileInput || !volumeSlider || !titleElement || !statusElement) return;

  const audio = new Audio();
  audio.preload = "auto";
  audio.volume = Number(volumeSlider.value);

  let playlist = [];
  let trackIndex = 0;
  let isPlaying = false;
  let errorsInRow = 0;
  let flashTimer = null;
  const temporaryUrls = [];

  const prettyName = (fileName) =>
    fileName
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .trim();

  let currentTitle = titleElement.textContent;

  function fitTitle() {
    const box = titleElement.parentElement;
    titleElement.classList.remove("is-scrolling");
    titleElement.textContent = currentTitle;
    if (!box.clientWidth || titleElement.offsetWidth <= box.clientWidth) return;

    const gap = "\u2003\u2003\u2003";
    const SCROLL_SPEED = 35;
    titleElement.textContent = currentTitle + gap + currentTitle + gap;
    const seconds = titleElement.offsetWidth / 2 / SCROLL_SPEED + 1.5;
    titleElement.style.setProperty("--marquee-time", `${seconds.toFixed(1)}s`);
    titleElement.classList.add("is-scrolling");
  }

  function setTitle(name) {
    currentTitle = name;
    titleElement.title = name;
    fitTitle();
  }

  if (window.ResizeObserver) new ResizeObserver(fitTitle).observe(titleElement.parentElement);
  if (document.fonts) document.fonts.ready.then(fitTitle);

  function refreshStatus() {
    if (!playlist.length) {
      statusElement.textContent = "Klik + Tambah musik";
      return;
    }
    const position = `${trackIndex + 1}/${playlist.length}`;
    statusElement.textContent = isPlaying ? position : `Dijeda · ${position}`;
  }

  function flash(message, duration = 5000) {
    statusElement.textContent = message;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(refreshStatus, duration);
  }

  function updateButton(playing) {
    isPlaying = playing;
    toggleButton.textContent = playing ? "Ⅱ" : "▶";
    toggleButton.setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik");
    toggleButton.classList.toggle("is-playing", playing);
  }

  function playMusic() {
    if (!audio.src) return Promise.resolve(false);
    return audio
      .play()
      .then(() => {
        updateButton(true);
        refreshStatus();
        return true;
      })
      .catch((error) => {
        if (error && error.name === "AbortError") return false;
        updateButton(false);
        statusElement.textContent = "Ketuk ▶ untuk memulai musik";
        return false;
      });
  }

  function loadTrack(index, autoplay) {
    if (!playlist.length) return;
    trackIndex = ((index % playlist.length) + playlist.length) % playlist.length;

    const track = playlist[trackIndex];
    audio.src = track.src;
    audio.loop = playlist.length === 1;
    setTitle(track.name);
    refreshStatus();
    if (autoplay) playMusic();
  }

  let fadeFrame = 0;
  let resumeAfterVideo = false;
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  function cancelFade() {
    if (!fadeFrame) return;
    cancelAnimationFrame(fadeFrame);
    fadeFrame = 0;
  }
  function setVolume(value) {
    audio.volume = value;
    volumeSlider.value = String(value);
  }
  function fadeTo(target, duration, onDone) {
    cancelFade();
    const from = audio.volume;
    const startTime = performance.now();
    (function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      setVolume(from + (target - from) * easeInOut(progress));
      if (progress < 1) {
        fadeFrame = requestAnimationFrame(step);
      } else {
        fadeFrame = 0;
        setVolume(target);
        if (onDone) onDone();
      }
    })(startTime);
  }

  let userVolume = null;
  window.hiluxMusic = {
    lowerForNarration(level = 0.1, duration = 450) {
      if (userVolume === null) userVolume = audio.volume;
      fadeTo(Math.min(level, userVolume), duration);
    },
    restoreAfterNarration(duration = 900) {
      if (userVolume === null) return;
      const target = userVolume;
      fadeTo(target, duration, () => {
        userVolume = null;
      });
    },
    fadeOutAndPause(duration = 2400) {
      userVolume = null;
      resumeAfterVideo = !audio.paused;
      if (!resumeAfterVideo) return;
      fadeTo(0, duration, () => {
        audio.pause();
        updateButton(false);
        refreshStatus();
      });
    },
    fadeInResume(target = 0.5, duration = 3500) {
      userVolume = null;
      cancelFade();
      if (!resumeAfterVideo) return;
      resumeAfterVideo = false;
      setVolume(0);
      playMusic().then((started) => {
        if (started) fadeTo(target, duration);
        else setVolume(target);
      });
    },
  };

  function unlockOnFirstInteraction(event) {
    if (event.target.closest && event.target.closest("#musicPlayer")) return;
    removeUnlockListeners();
    if (audio.paused) playMusic();
  }

  function removeUnlockListeners() {
    document.removeEventListener("pointerdown", unlockOnFirstInteraction);
    document.removeEventListener("keydown", unlockOnFirstInteraction);
  }
  document.addEventListener("pointerdown", unlockOnFirstInteraction);
  document.addEventListener("keydown", unlockOnFirstInteraction);
  toggleButton.addEventListener("click", () => {
    removeUnlockListeners();
    if (!playlist.length) return flash("Klik + Tambah musik", 3000);

    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      updateButton(false);
      refreshStatus();
    }
  });

  if (prevButton) prevButton.addEventListener("click", () => loadTrack(trackIndex - 1, true));
  if (nextButton) nextButton.addEventListener("click", () => loadTrack(trackIndex + 1, true));

  volumeSlider.addEventListener("input", () => {
    cancelFade();
    userVolume = null;
    audio.volume = Number(volumeSlider.value);
  });

  audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
  audio.addEventListener("playing", () => {
    errorsInRow = 0;
  });
  audio.addEventListener("error", () => {
    updateButton(false);
    errorsInRow++;

    if (playlist.length > 1 && errorsInRow < playlist.length) {
      flash("Lagu tidak dapat dimuat, lanjut ke berikutnya…", 2500);
      setTimeout(() => loadTrack(trackIndex + 1, true), 400);
    } else {
      statusElement.textContent = "Audio tidak dapat dimuat";
    }
  });

  async function saveToServer(file) {
    const response = await fetch(`api/playlist?name=${encodeURIComponent(file.name)}`, {
      method: "POST",
      headers: { "Content-Type": "audio/mpeg" },
      body: file,
    });
    if (!response.ok) throw new Error(`Server menolak (${response.status})`);
    return response.json();
  }

  fileInput.addEventListener("change", async () => {
    const files = [...fileInput.files];
    fileInput.value = "";
    if (!files.length) return;

    let firstNewIndex = -1;
    let savedCount = 0;
    let temporaryCount = 0;

    for (const file of files) {
      const isMp3 = /\.mp3$/i.test(file.name) || file.type === "audio/mpeg";
      let track;

      try {
        if (!isMp3) throw new Error("bukan MP3");
        const saved = await saveToServer(file);
        track = { src: saved.src, name: saved.name };
        savedCount++;
      } catch (_) {
        const url = URL.createObjectURL(file);
        temporaryUrls.push(url);
        track = { src: url, name: prettyName(file.name) };
        temporaryCount++;
      }

      playlist.push(track);
      if (firstNewIndex < 0) firstNewIndex = playlist.length - 1;
    }

    loadTrack(firstNewIndex, true);

    let message = `${savedCount + temporaryCount} lagu ditambahkan`;
    if (temporaryCount) message += " · sementara (tidak tersimpan di folder)";
    flash(message, 6000);
  });

  const DEFAULT_TRACKS = [
    { src: "assets/playlist/lagu-1.mp3", name: "Lagu 1" },
    { src: "assets/playlist/lagu-2.mp3", name: "Lagu 2" },
  ];

  (async () => {
    try {
      const response = await fetch("api/playlist", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data.tracks) && !playlist.length) playlist = data.tracks;
      }
    } catch (_) {
    }

    if (!playlist.length) playlist = DEFAULT_TRACKS.slice();

    if (playlist.length && !audio.src) {
      loadTrack(0, false);
      playMusic();
    } else {
      refreshStatus();
    }
  })();

  window.addEventListener("beforeunload", () => {
    audio.pause();
    temporaryUrls.forEach((url) => URL.revokeObjectURL(url));
  });
})();

(function buildCitySkyline() {
  const near = document.querySelector(".city-near");
  const far = document.querySelector(".city-far");
  if (!near || !far) return;

  const NEAR_BUILDINGS = [
    [8, 62, 82, "flat"], [78, 48, 110, "antenna"], [134, 70, 66, "gable"], [212, 56, 96, "flat"],
    [276, 84, 58, "flat"], [368, 50, 118, "antenna"], [426, 64, 76, "flat"], [498, 46, 100, "antenna"],
    [552, 78, 62, "gable"], [638, 58, 90, "flat"], [704, 60, 72, "flat"], [772, 52, 104, "antenna"],
  ];
  const FAR_BUILDINGS = [
    [0, 44, 70, "flat"], [52, 36, 92, "flat"], [96, 52, 58, "flat"], [156, 40, 84, "antenna"],
    [204, 60, 50, "flat"], [272, 38, 96, "flat"], [318, 50, 64, "flat"], [376, 44, 88, "antenna"],
    [428, 56, 54, "flat"], [492, 36, 80, "flat"], [536, 48, 98, "antenna"], [592, 60, 60, "flat"],
    [660, 40, 86, "flat"], [708, 52, 56, "flat"], [768, 34, 92, "flat"], [810, 44, 66, "flat"],
    [862, 60, 78, "flat"], [930, 50, 58, "flat"],
  ];

  const NIGHT_COLORS = {
    far: { body: "#3b4a40", roof: "#33413a", on: "#6b7a68", off: "#46564b" },
    near: { body: "#26322b", roof: "#1d2722", on: "#e9b16a", off: "#33433a" },
  };
  const DAY_COLORS = {
    far: { body: "#a3b7c6", roof: "#94a9ba", on: "#d3e6f1", off: "#b3c5d3" },
    near: { body: "#7890a3", roof: "#667e92", on: "#c4e2f3", off: "#8aa2b5" },
  };

  function buildLayer({ width, height, buildings, seed }, color) {
    let state = seed;
    const random = () => (state = (state * 16807) % 2147483647) / 2147483647;

    let svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>`;
    for (const [x, w, h, roof] of buildings) {
      const top = height - h;
      svg += `<rect x='${x}' y='${top}' width='${w}' height='${h}' fill='${color.body}'/>`;

      if (roof === "gable") {
        svg += `<polygon points='${x - 3},${top} ${x + w / 2},${top - 16} ${x + w + 3},${top}' fill='${color.roof}'/>`;
      } else if (roof === "antenna") {
        svg += `<rect x='${x + w / 2 - 1}' y='${top - 22}' width='2' height='22' fill='${color.roof}'/>`;
      } else {
        svg += `<rect x='${x - 2}' y='${top - 4}' width='${w + 4}' height='5' fill='${color.roof}'/>`;
      }

      for (let wy = top + 9; wy < height - 12; wy += 16) {
        for (let wx = x + 7; wx < x + w - 10; wx += 12) {
          const fill = random() < 0.28 ? color.on : color.off;
          svg += `<rect x='${wx}' y='${wy}' width='6' height='8' fill='${fill}'/>`;
        }
      }
    }
    return `url("data:image/svg+xml,${encodeURIComponent(`${svg}</svg>`)}")`;
  }

  const FAR_LAYER = { width: 1000, height: 104, buildings: FAR_BUILDINGS, seed: 7 };
  const NEAR_LAYER = { width: 840, height: 126, buildings: NEAR_BUILDINGS, seed: 3 };
  far.style.backgroundImage = buildLayer(FAR_LAYER, NIGHT_COLORS.far);
  near.style.backgroundImage = buildLayer(NEAR_LAYER, NIGHT_COLORS.near);
  far.style.setProperty("--city-day-img", buildLayer(FAR_LAYER, DAY_COLORS.far));
  near.style.setProperty("--city-day-img", buildLayer(NEAR_LAYER, DAY_COLORS.near));
})();

(function setupDynamicSky() {
  const scene = welcomePage;
  const sky = byId("sky");
  const sunElement = byId("skySun");
  const moonElement = byId("skyMoon");
  const nearCity = document.querySelector(".city-near");
  if (!scene || !sky || !sunElement || !moonElement) return;

  const hexToRgb = (hex) => {
    const value = hex.replace("#", "");
    return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  };
  const rgbToHex = (rgb) =>
    "#" +
    rgb
      .map((v) =>
        Math.round(Math.max(0, Math.min(255, v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("");
  const mixRgb = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const mixHex = (a, b, t) => rgbToHex(mixRgb(hexToRgb(a), hexToRgb(b), t));
  const smoothstep = (from, to, x) => {
    const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
    return t * t * (3 - 2 * t);
  };
  const luminance = ([r, g, b]) => {
    const channel = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };

  const NIGHT_SKY = ["#050816", "#0b1330", "#16224a", "#2a2f55"];
  const SKY_KEYFRAMES = [
    [0, NIGHT_SKY, 0],
    [4.75, NIGHT_SKY, 0],
    [5.5, ["#1b2250", "#4a3b78", "#c0607a", "#f2a65a"], 0.25], // fajar
    [6.25, ["#3d6fb5", "#86a8d8", "#f0b08a", "#ffd08a"], 0.65], // matahari terbit
    [7.5, ["#3a86d6", "#6fb0ea", "#a9d6f5", "#d8eefc"], 1], // pagi
    [12, ["#2f7fd8", "#5aa6ee", "#92c9f6", "#cfe8fb"], 1], // siang
    [16.5, ["#3a84d4", "#66a9e6", "#a3cdf0", "#e3eef6"], 1], // sore cerah
    [17.5, ["#4a78b8", "#9a8fb8", "#f0a878", "#ffcf8a"], 0.75], // keemasan
    [18.25, ["#2b3a7a", "#6a4a8a", "#d9665a", "#f59a52"], 0.3], // matahari terbenam
    [19, ["#0e1738", "#232a5c", "#4a3a6e", "#7a4a6a"], 0.08], // senja
    [19.75, NIGHT_SKY, 0],
    [24, NIGHT_SKY, 0],
  ];

  const SCENE_COLORS = {
    night: {
      "--bld-a": "#b8b6a7",
      "--bld-b": "#e1ded1",
      "--bld-c": "#aaa99d",
      "--glass-bg": "#34483e",
      "--glass-1": "#b8c6b8",
      "--glass-2": "#6d877a",
      "--glass-3": "#354c42",
      "--glass-frame": "#d8d5c9",
      "--door": "#1d2c26",
      "--door-frame": "#c4c2b7",
      "--step-1": "#8e9087",
      "--step-2": "#666b62",
      "--sign": "#29332c",
      "--road-1": "#555b53",
      "--road-2": "#303731",
      "--road-edge": "#777c70",
    },
    day: {
      "--bld-a": "#e9e4d6",
      "--bld-b": "#fffdf6",
      "--bld-c": "#cfc9b6",
      "--glass-bg": "#3f6b86",
      "--glass-1": "#e3f3fc",
      "--glass-2": "#79b8de",
      "--glass-3": "#2f7aa8",
      "--glass-frame": "#fbf9f1",
      "--door": "#2b5d73",
      "--door-frame": "#f3efe3",
      "--step-1": "#cfcabb",
      "--step-2": "#a8a393",
      "--sign": "#1d2a24",
      "--road-1": "#717871",
      "--road-2": "#4c534c",
      "--road-edge": "#a5aa9d",
    },
  };

  function parseHourParam(value) {
    if (!value) return null;
    const clock = value.match(/^(\d{1,2})[:.](\d{2})$/);
    if (clock) return Number(clock[1]) + Number(clock[2]) / 60;
    const decimal = parseFloat(value);
    return isNaN(decimal) ? null : ((decimal % 24) + 24) % 24;
  }

  const fakeHour = parseHourParam(new URLSearchParams(location.search).get("jam"));

  function currentHour() {
    if (fakeHour !== null) return fakeHour;
    const now = new Date();
    return (
      now.getHours() +
      now.getMinutes() / 60 +
      now.getSeconds() / 3600 +
      now.getMilliseconds() / 3.6e6
    );
  }

  function skyAt(hour) {
    let i = 0;
    while (i < SKY_KEYFRAMES.length - 2 && hour >= SKY_KEYFRAMES[i + 1][0]) i++;

    const [hourA, colorsA, brightnessA] = SKY_KEYFRAMES[i];
    const [hourB, colorsB, brightnessB] = SKY_KEYFRAMES[i + 1];
    const t = smoothstep(0, 1, (hour - hourA) / (hourB - hourA));

    return {
      colors: colorsA.map((color, k) => mixHex(color, colorsB[k], t)),
      brightness: brightnessA + (brightnessB - brightnessA) * t,
    };
  }

  let horizon = 0;

  function measureHorizon() {
    const sceneBox = scene.getBoundingClientRect();
    if (!sceneBox.width || !nearCity) return false;

    horizon = Math.max(120, nearCity.getBoundingClientRect().bottom - sceneBox.top);
    sky.style.height = `${horizon}px`;
    return true;
  }

  function placeBody(element, progress, sceneWidth, topPadding) {
    const x = sceneWidth * (0.04 + 0.92 * progress);
    const altitude = Math.sin(Math.PI * progress);
    const y = horizon - altitude * (horizon - topPadding);
    element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    return altitude;
  }

  let lastSkyWasLight = null;

  function updateSky() {
    if (scene.offsetParent === null && !scene.classList.contains("active")) return;
    if (!measureHorizon()) return;

    const hour = currentHour();
    const sceneWidth = scene.clientWidth;
    const TOP_PADDING = 70;

    const sunProgress = (hour - 6) / 12;
    const moonProgress = (hour >= 18 ? hour - 18 : hour + 6) / 12;
    const sunAltitude = placeBody(sunElement, sunProgress, sceneWidth, TOP_PADDING);
    placeBody(moonElement, moonProgress, sceneWidth, TOP_PADDING);

    const sunIsUp = hour >= 5.9 && hour < 18.4;
    const moonIsUp = hour >= 17.9 || hour < 6.4;
    sunElement.style.visibility = sunIsUp ? "visible" : "hidden";
    moonElement.style.visibility = moonIsUp ? "visible" : "hidden";

    const low = 1 - smoothstep(0, 0.45, Math.max(0, sunAltitude));
    scene.style.setProperty("--sun-core", mixHex("#fffbe6", "#ffd9a0", low));
    scene.style.setProperty("--sun-mid", mixHex("#ffe27a", "#ff9a3c", low));
    scene.style.setProperty("--sun-edge", mixHex("#ffc84a", "#ff6a2a", low));
    scene.style.setProperty("--sun-glow", mixHex("#ffd66e", "#ff8a3a", low) + "99");
    scene.style.setProperty("--sun-halo", mixHex("#ffcf6a", "#ff7a30", low) + "40");

    const { colors, brightness } = skyAt(hour);
    colors.forEach((color, i) => scene.style.setProperty(`--sky-${i}`, color));
    scene.style.setProperty("--stars", (1 - smoothstep(0.05, 0.6, brightness)).toFixed(3));
    scene.style.setProperty("--cloud", smoothstep(0.6, 0.98, brightness).toFixed(3));

    const dayAmount = smoothstep(0.15, 0.85, brightness);
    for (const name in SCENE_COLORS.night) {
      scene.style.setProperty(
        name,
        mixHex(SCENE_COLORS.night[name], SCENE_COLORS.day[name], dayAmount)
      );
    }
    scene.style.setProperty("--city-day", dayAmount.toFixed(3));

    const weights = [0.35, 0.4, 0.25];
    const average = [0, 1, 2]
      .map((i) => hexToRgb(colors[i]))
      .reduce((sum, rgb, k) => sum.map((v, i) => v + rgb[i] * weights[k]), [0, 0, 0]);
    const skyLuminance = luminance(average);
    const contrastWithDark = (skyLuminance + 0.05) / (luminance(hexToRgb("#14202b")) + 0.05);
    const contrastWithLight = (luminance(hexToRgb("#f1eee5")) + 0.05) / (skyLuminance + 0.05);
    const skyIsLight = contrastWithDark > contrastWithLight;

    if (skyIsLight !== lastSkyWasLight) {
      scene.classList.toggle("is-light-sky", skyIsLight);
      lastSkyWasLight = skyIsLight;
    }
  }

  updateSky();
  setInterval(updateSky, 1000);
  window.addEventListener("resize", updateSky);
  window.addEventListener("orientationchange", updateSky);
  new MutationObserver(updateSky).observe(scene, { attributes: true, attributeFilter: ["class"] });
})();

(function fitArrivalScene() {
  function fit() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isShortLandscape = width > 560 && height <= 560 && width > height;

    const zoom = isShortLandscape
      ? Math.min(1, (width * 0.5) / 480, (height - 120) / 380)
      : Math.min(1.3, (width * 0.9) / 480);

    document.documentElement.style.setProperty("--scene-zoom", Math.max(0.45, zoom).toFixed(3));
  }

  fit();
  window.addEventListener("resize", fit);
  window.addEventListener("orientationchange", fit);
})();

const TRAFFIC = {
  carModels: 8, // jumlah file di assets/cars (generation-01 ... generation-08)
  imagePath: (number) => `assets/cars/generation-${number}.png`,
  minSpeed: 140, // kecepatan jelajah (piksel adegan / detik)
  maxSpeed: 205,
  accel: 170, // percepatan saat jalan lagi
  comfortBrake: 260, // pengereman normal saat mendekati mobil di depan
  maxBrake: 720, // batas pengereman darurat
  gapRatio: 0.12, // jarak aman antar bumper = 12% panjang mobil
  spawnEveryMs: [1500, 3400], // jeda acak antar kemunculan mobil baru
  maxCars: 8,
  // Posisi ban pada tiap gambar mobil (piksel gambar 1200 x 444): [pusat x, pusat y, radius ban].
  // Urutan: ban belakang (kiri), ban depan (kanan). Ban diputar sesuai jarak tempuh mobil.
  wheelImage: { width: 1200, height: 444 },
  wheelInset: 3, // potongan ban dibuat sedikit lebih kecil dari ban agar tepinya tetap rapi
  maxSpinStep: 1, // batas putaran per frame (radian) supaya ban tidak tampak diam/mundur saat sangat cepat
  wheels: {
    1: [[298, 350, 94], [1022, 350, 94]],
    2: [[290, 349, 95], [1008, 349, 95]],
    3: [[302, 347, 97], [1010, 347, 97]],
    4: [[298, 354, 89], [1016, 354, 89]],
    5: [[286, 351, 93], [1032, 351, 93]],
    6: [[304, 349, 95], [1010, 349, 95]],
    7: [[284, 351, 93], [1004, 351, 93]],
    8: [[256, 349, 95], [960, 349, 95]],
  },
};

(function setupTraffic() {
  const layer = byId("traffic");
  const scene = welcomePage.querySelector(".arrival-scene");
  const probe = layer && layer.querySelector(".traffic-probe");
  const truckBody = document.querySelector("#truckWrap .truck-body");
  const truckWheels = Array.from(document.querySelectorAll("#truckWrap .truck-wheel"));
  if (!layer || !scene || !probe || !truckBody) return;

  const TRUCK_EDGE = 0.029; // ruang transparan di kiri/kanan gambar bodi
  const GROUND_OFFSET = 0.008; // bagian bawah ban mobil sedikit di atas dasar kotak truk

  let cars = [];
  let raf = 0;
  let lastFrame = 0;
  let nextSpawnAt = 0;
  let lastModel = 0;
  let needsInit = true;
  let truckPrevTail = null;
  let truckSpeed = 0;
  let truckWheelAngle = 0; // derajat; bertambah hanya saat truk bergerak

  const random = (min, max) => min + Math.random() * (max - min);

  // Semua ukuran dihitung dalam "piksel adegan" agar tetap benar pada zoom HP/tablet.
  function measure() {
    const probeRect = probe.getBoundingClientRect();
    const sceneRect = scene.getBoundingClientRect();
    const truckRect = truckBody.getBoundingClientRect();
    const scale = probeRect.width / 1000;
    if (!scale || !sceneRect.width) return null;

    const carWidth = truckRect.width / scale;
    const hasTruck = truckRect.width > 0 && truckRect.height > 0;
    return {
      scale,
      sceneWidth: sceneRect.width / scale,
      leftEdge: -sceneRect.left / scale,
      rightEdge: (window.innerWidth - sceneRect.left) / scale,
      carWidth: carWidth || 380,
      hasTruck,
      truckTail: hasTruck ? (truckRect.left - sceneRect.left) / scale + carWidth * TRUCK_EDGE : -Infinity,
      truckFront: hasTruck ? (truckRect.right - sceneRect.left) / scale - carWidth * TRUCK_EDGE : -Infinity,
    };
  }

  function pickModel() {
    let model;
    do {
      model = 1 + Math.floor(Math.random() * TRAFFIC.carModels);
    } while (model === lastModel && TRAFFIC.carModels > 1);
    lastModel = model;
    return model;
  }

  function sizeCar(car, width) {
    car.w = width;
    car.el.style.width = `${width}px`;
    car.el.style.height = `${width * (TRAFFIC.wheelImage.height / TRAFFIC.wheelImage.width)}px`; // rasio gambar 1200 x 444
    car.el.style.bottom = `${42 + width * GROUND_OFFSET}px`; // jalur yang sama dengan truk pengunjung
  }

  function addCar(x, width, speed) {
    const model = pickModel();
    const el = document.createElement("div");
    el.className = "traffic-car";
    const image = document.createElement("img");
    image.src = TRAFFIC.imagePath(pad2(model));
    image.alt = "";
    image.draggable = false;
    image.addEventListener("error", () => el.remove());
    // Badan + ban dibungkus satu wadah supaya getaran halus membawa ban ikut serta.
    const body = document.createElement("div");
    body.className = "traffic-body";
    body.appendChild(image);
    el.appendChild(body);
    layer.appendChild(el);

    // Ban: potongan lingkaran dari gambar mobil itu sendiri, diletakkan tepat di atas ban aslinya.
    const { width: imgW, height: imgH } = TRAFFIC.wheelImage;
    const url = TRAFFIC.imagePath(pad2(model));
    const wheels = (TRAFFIC.wheels[model] || []).map(([cx, cy, r]) => {
      const rc = r - TRAFFIC.wheelInset;
      const wheel = document.createElement("span");
      wheel.className = "traffic-wheel";
      wheel.style.left = `${(((cx - rc) / imgW) * 100).toFixed(4)}%`;
      wheel.style.top = `${(((cy - rc) / imgH) * 100).toFixed(4)}%`;
      wheel.style.width = `${(((2 * rc) / imgW) * 100).toFixed(4)}%`;
      wheel.style.height = `${(((2 * rc) / imgH) * 100).toFixed(4)}%`;
      wheel.style.backgroundImage = `url("${url}")`;
      wheel.style.backgroundSize = `${((imgW / (2 * rc)) * 100).toFixed(3)}% auto`;
      wheel.style.backgroundPosition = `${(((cx - rc) / (imgW - 2 * rc)) * 100).toFixed(3)}% ${(((cy - rc) / (imgH - 2 * rc)) * 100).toFixed(3)}%`;
      body.appendChild(wheel);
      return wheel;
    });

    const car = {
      el,
      x,
      v: speed,
      vDesired: random(TRAFFIC.minSpeed, TRAFFIC.maxSpeed),
      w: width,
      moving: null,
      wheels,
      wheelRadius: ((TRAFFIC.wheels[model] || [[0, 0, 94]])[0][2] / imgW), // radius ban sebagai pecahan lebar mobil
      wheelAngle: 0,
    };
    sizeCar(car, width);
    el.style.transform = `translate3d(${x}px,0,0)`;
    cars.push(car);
    return car;
  }

  function clearCars() {
    cars.forEach((car) => car.el.remove());
    cars = [];
  }

  // Awal adegan: beberapa mobil sudah melintas di depan tempat truk pengunjung akan berhenti.
  function populateAhead(m) {
    const gap = m.carWidth * TRAFFIC.gapRatio;
    const truckStopFront = m.sceneWidth * 0.19 + m.carWidth; // truk berhenti di left: 19%
    let x = truckStopFront + 80 + random(0, 60);
    for (let i = 0; i < 2 && x < m.rightEdge; i += 1) {
      const car = addCar(x, m.carWidth, 0);
      car.v = car.vDesired;
      x += m.carWidth + gap + random(40, 120);
    }
  }

  function reset() {
    clearCars();
    needsInit = true;
    truckPrevTail = null;
    truckSpeed = 0;
    truckWheelAngle = 0;
    truckWheels.forEach((wheel) => (wheel.style.transform = "rotate(0deg)"));
    nextSpawnAt = 0;
  }

  function spawn(m, now) {
    if (now < nextSpawnAt || cars.length >= TRAFFIC.maxCars) return;

    const gap = m.carWidth * TRAFFIC.gapRatio;
    const spawnX = m.leftEdge - m.carWidth - 40;
    const needFreeUntil = spawnX + m.carWidth + gap + 20;

    const rear = cars.reduce((min, car) => Math.min(min, car.x), Infinity);
    const roadFree = rear > needFreeUntil;
    // Jangan muncul menimpa truk pengunjung yang masih berada di sisi kiri layar.
    const truckClear = !m.hasTruck || m.truckTail > needFreeUntil;
    if (!roadFree || !truckClear) return;

    addCar(spawnX, m.carWidth, random(TRAFFIC.minSpeed, TRAFFIC.maxSpeed));
    nextSpawnAt = now + random(...TRAFFIC.spawnEveryMs);
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.016);
    lastFrame = now;

    const m = measure();
    if (!m) return;

    if (needsInit) {
      needsInit = false;
      populateAhead(m);
      nextSpawnAt = now + 700;
    }

    // Kecepatan truk pengunjung (dihaluskan) agar mobil di belakangnya ikut menyesuaikan.
    if (m.hasTruck && truckPrevTail !== null) {
      const raw = (m.truckTail - truckPrevTail) / dt;
      truckSpeed = Math.max(0, Math.min(900, truckSpeed * 0.5 + raw * 0.5));
    }
    // Ban truk pengunjung: sudut = jarak tempuh / jari-jari ban. Truk berhenti -> ban berhenti.
    if (m.hasTruck && truckPrevTail !== null && truckWheels.length) {
      const wheelBox = truckWheels[0].getBoundingClientRect();
      const tireRadius = (wheelBox.width / m.scale) * 0.695 * 0.5; // ban terlihat = 69,5% kotak gambar
      if (tireRadius > 1) {
        const step = Math.max(0, Math.min(TRAFFIC.maxSpinStep, (m.truckTail - truckPrevTail) / tireRadius));
        if (step > 0.0005) {
          truckWheelAngle = (truckWheelAngle + (step * 180) / Math.PI) % 360;
          const css = `rotate(${truckWheelAngle.toFixed(2)}deg)`;
          truckWheels.forEach((wheel) => (wheel.style.transform = css));
        }
      }
    }
    truckPrevTail = m.hasTruck ? m.truckTail : null;

    const gap = m.carWidth * TRAFFIC.gapRatio;
    cars.forEach((car) => {
      if (Math.abs(car.w - m.carWidth) > 0.5) sizeCar(car, m.carWidth);
    });

    // Urutkan dari yang paling depan; tiap mobil mengikuti mobil di depannya.
    cars.sort((a, b) => b.x - a.x);
    let leader = null;
    cars.forEach((car) => {
      let leaderTail = Infinity;
      let leaderSpeed = 0;
      if (leader) {
        leaderTail = leader.x;
        leaderSpeed = leader.v;
      }
      // Truk pengunjung menghalangi hanya mobil yang masih berada di belakangnya.
      if (m.hasTruck && m.truckTail >= car.x + car.w - 6 && m.truckTail < leaderTail) {
        leaderTail = m.truckTail;
        leaderSpeed = truckSpeed;
      }

      let target = car.vDesired;
      if (leaderTail !== Infinity) {
        const room = Math.max(0, leaderTail - (car.x + car.w) - gap);
        target = Math.min(target, Math.sqrt(leaderSpeed * leaderSpeed + 2 * TRAFFIC.comfortBrake * room));
      }

      car.v =
        car.v < target
          ? Math.min(target, car.v + TRAFFIC.accel * dt)
          : Math.max(target, car.v - TRAFFIC.maxBrake * dt);
      const prevX = car.x;
      car.x += car.v * dt;

      // Pengaman: mobil tidak pernah menembus mobil/truk di depannya.
      if (leaderTail !== Infinity) {
        const limit = leaderTail - car.w - 2;
        if (car.x > limit) {
          car.x = limit;
          car.v = Math.min(car.v, leaderSpeed);
        }
      }
      // Ban berputar sebesar jarak yang benar-benar ditempuh (setelah pengaman); diam saat mobil diam.
      const travelled = car.x - prevX;
      if (travelled > 0.01 && car.wheels.length) {
        const radius = car.w * car.wheelRadius;
        const step = Math.min(TRAFFIC.maxSpinStep, travelled / radius);
        car.wheelAngle = (car.wheelAngle + (step * 180) / Math.PI) % 360;
        const css = `rotate(${car.wheelAngle.toFixed(2)}deg)`;
        car.wheels.forEach((wheel) => (wheel.style.transform = css));
      }
      leader = car;
    });

    // Buang mobil yang sudah keluar dari layar sebelah kanan.
    cars = cars.filter((car) => {
      if (car.x > m.rightEdge + 100) {
        car.el.remove();
        return false;
      }
      return true;
    });

    cars.forEach((car) => {
      car.el.style.transform = `translate3d(${car.x.toFixed(1)}px,0,0)`;
      const moving = car.v > 8;
      if (moving !== car.moving) {
        car.moving = moving;
        car.el.classList.toggle("is-moving", moving);
      }
    });

    spawn(m, now);
  }

  function start() {
    if (raf) return;
    reset();
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    clearCars();
  }

  // Jalan hanya saat halaman 2 tampil; animasi truk selalu mulai dari awal saat halaman dibuka lagi.
  let wasActive = false;
  function syncWithPage() {
    const active = welcomePage.classList.contains("active");
    if (active === wasActive) return;
    wasActive = active;
    active ? start() : stop();
  }

  new MutationObserver(syncWithPage).observe(welcomePage, { attributes: true, attributeFilter: ["class"] });
  syncWithPage();
})();

/* ---------- 10. Finale: video penutup ---------- */

// Tombol "VIDEO SPESIAL" muncul di halaman galeri setelah semua generasi dijelajahi.
// Video diputar layar penuh tanpa bar (klik untuk jeda/lanjut), musik di-fade out, dan
// tombol skip harus ditekan-tahan. Setelah selesai, pengunjung kembali ke halaman intro
// dan musik naik perlahan lagi.
const FINALE = {
  skipHoldMs: 5000, // lama tekan-tahan tombol skip
  musicFadeOutMs: 2400, // lama musik mengecil ke 0%
  musicFadeInMs: 3500, // lama musik membesar saat kembali ke halaman intro
  musicReturnVolume: 0.5, // volume akhir (50%)
  keepUnlockedAfterFinish: true, // false = semua generasi harus dijelajahi lagi
};

const finale = {
  launch: byId("finaleLaunch"),
  overlay: byId("finaleOverlay"),
  video: byId("finaleVideo"),
  state: byId("finaleState"),
  skip: byId("finaleSkip"),
  skipFill: byId("finaleSkipFill"),
  back: byId("finaleBack"),
  credit: byId("creditScene"),
  creditRoll: byId("creditRoll"),
  creditReplay: byId("creditReplay"),
};

const exploredGenerations = new Set();
let finaleUnlocked = false;
let finaleOpen = false;
let finaleEnded = false;
let finaleBusy = false;
let finaleHintTimer = 0;

function markGenerationExplored(number) {
  exploredGenerations.add(number);
  if (exploredGenerations.size >= GENERATIONS.length) finaleUnlocked = true;
}

// Tombol hanya tampil di halaman galeri, saat popup tertutup dan finale belum berjalan.
function refreshFinaleButton() {
  const modalIsOpen = modal.backdrop.classList.contains("show");
  const shouldShow =
    finaleUnlocked && galleryPage.classList.contains("active") && !modalIsOpen && !finaleOpen;
  const preview = finale.launch.querySelector("video");

  if (shouldShow && finale.launch.hidden) {
    finale.launch.hidden = false;
    restartClass(finale.launch, "is-in");
    if (preview) preview.play().catch(() => {});
  } else if (!shouldShow && !finale.launch.hidden) {
    finale.launch.hidden = true;
    finale.launch.classList.remove("is-in");
    if (preview) preview.pause();
  }
}

new MutationObserver(refreshFinaleButton).observe(galleryPage, {
  attributes: true,
  attributeFilter: ["class"],
});

function flashFinaleState(symbol, persist) {
  finale.state.firstElementChild.textContent = symbol;
  finale.state.classList.remove("flash");
  void finale.state.offsetWidth;
  finale.state.classList.toggle("persist", persist);
  if (!persist) finale.state.classList.add("flash");
}

function toggleFinalePlayback() {
  if (finaleEnded) return;
  if (finale.video.paused) {
    finale.video.play().catch(() => {});
    flashFinaleState("▶", false);
  } else {
    finale.video.pause();
    flashFinaleState("Ⅱ", true);
  }
}

finale.video.addEventListener("click", toggleFinalePlayback);
finale.state.addEventListener("click", toggleFinalePlayback);
finale.video.addEventListener("contextmenu", (event) => event.preventDefault());
finale.overlay.addEventListener("keydown", (event) => {
  const isPlayKey = event.key === " " || event.key === "k";
  if (isPlayKey && event.target === finale.overlay) {
    event.preventDefault();
    toggleFinalePlayback();
  }
});

function openFinale() {
  if (finaleOpen || finaleBusy) return;
  finaleOpen = true;
  finaleEnded = false;

  stopNarrator();
  document.body.classList.add("finale-open");
  finale.skip.hidden = false;
  finale.back.hidden = true;
  finale.back.classList.remove("is-in");
  if (finale.credit) finale.credit.hidden = true;
  finale.video.hidden = false;
  finale.state.classList.remove("flash", "persist");
  resetSkipHold();
  finale.video.currentTime = 0;

  // Animasi buka: lingkaran melebar dari tombol di pojok kanan bawah.
  const box = finale.launch.getBoundingClientRect();
  const centerX = Math.round(box.left + box.width / 2);
  const centerY = Math.round(box.top + box.height / 2);
  const fullRadius = Math.hypot(innerWidth, innerHeight);
  finale.overlay.hidden = false;
  finale.overlay.animate(
    [
      { clipPath: `circle(0px at ${centerX}px ${centerY}px)` },
      { clipPath: `circle(${fullRadius}px at ${centerX}px ${centerY}px)` },
    ],
    { duration: 800, easing: "cubic-bezier(.6,.05,.2,1)" }
  );

  refreshFinaleButton();
  finale.overlay.focus({ preventScroll: true });
  finale.video.play().catch(() => flashFinaleState("▶", true));
  if (window.hiluxMusic) window.hiluxMusic.fadeOutAndPause(FINALE.musicFadeOutMs);

  // Tombol skip tampil sebagai petunjuk beberapa detik, lalu mengecil.
  finale.skip.classList.add("show-hint");
  clearTimeout(finaleHintTimer);
  finaleHintTimer = setTimeout(() => finale.skip.classList.remove("show-hint"), 3500);
}

finale.launch.addEventListener("click", openFinale);

function playCreditRoll() {
  if (!finale.credit || !finale.creditRoll) return;
  finale.credit.hidden = false;
  finale.credit.classList.remove("is-paused");
  finale.creditRoll.style.animation = "none";
  void finale.creditRoll.offsetWidth;
  finale.creditRoll.style.animation = "";
}

// Dipakai saat video selesai maupun saat di-skip: langsung menampilkan Credit Scene.
function endFinale() {
  if (finaleEnded) return;
  finaleEnded = true;

  finale.video.pause();
  finale.video.hidden = true;
  resetSkipHold();
  finale.state.classList.remove("flash", "persist");
  finale.skip.hidden = true;

  playCreditRoll();
  if (window.hiluxMusic) {
    window.hiluxMusic.fadeInResume(FINALE.musicReturnVolume, FINALE.musicFadeInMs);
  }

  finale.back.hidden = false;
  restartClass(finale.back, "is-in");
  finale.back.focus({ preventScroll: true });
}

if (finale.creditReplay) {
  finale.creditReplay.addEventListener("click", (event) => {
    event.stopPropagation();
    playCreditRoll();
  });
}

if (finale.credit) {
  finale.credit.addEventListener("click", (event) => {
    if (event.target.closest("button, a")) return;
    finale.credit.classList.toggle("is-paused");
  });
}

finale.video.addEventListener("ended", endFinale);

finale.back.addEventListener("click", () => {
  if (finaleBusy) return;
  finaleBusy = true;

  goToIntro(); // halaman intro sudah siap di balik overlay
  if (!FINALE.keepUnlockedAfterFinish) {
    finaleUnlocked = false;
    exploredGenerations.clear();
  }
  if (window.hiluxMusic) {
    window.hiluxMusic.fadeInResume(FINALE.musicReturnVolume, FINALE.musicFadeInMs);
  }

  const fadeOut = finale.overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 900,
    easing: "ease-in-out",
    fill: "forwards",
  });
  fadeOut.onfinish = () => {
    fadeOut.cancel();
    finale.overlay.hidden = true;
    if (finale.credit) finale.credit.hidden = true;
    finale.video.hidden = false;
    finale.video.currentTime = 0;
    document.body.classList.remove("finale-open");
    finaleOpen = false;
    finaleBusy = false;
    refreshFinaleButton();
  };
});

// ----- Skip: tekan dan tahan -----
const SKIP_RING_LENGTH = 2 * Math.PI * 19; // keliling lingkaran r=19 pada SVG tombol skip
let skipFrame = 0;
let skipStartTime = 0;
finale.skipFill.style.strokeDasharray = String(SKIP_RING_LENGTH);

function resetSkipHold() {
  cancelAnimationFrame(skipFrame);
  skipFrame = 0;
  skipStartTime = 0;
  finale.skip.classList.remove("holding");
  finale.skipFill.style.strokeDashoffset = String(SKIP_RING_LENGTH);
}

function startSkipHold() {
  if (skipFrame || finaleEnded) return;

  skipStartTime = performance.now();
  finale.skip.classList.add("holding");

  (function tick(now) {
    const progress = Math.min(1, (now - skipStartTime) / FINALE.skipHoldMs);
    finale.skipFill.style.strokeDashoffset = String(SKIP_RING_LENGTH * (1 - progress));
    if (progress >= 1) {
      skipFrame = 0;
      endFinale();
      return;
    }
    skipFrame = requestAnimationFrame(tick);
  })(skipStartTime);
}

finale.skip.addEventListener("pointerdown", (event) => {
  if (event.button !== undefined && event.button > 0) return;
  event.preventDefault();
  event.stopPropagation();
  if (finale.skip.setPointerCapture) finale.skip.setPointerCapture(event.pointerId);
  startSkipHold();
});
["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => {
  finale.skip.addEventListener(type, resetSkipHold);
});
finale.skip.addEventListener("click", (event) => event.stopPropagation());
finale.skip.addEventListener("contextmenu", (event) => event.preventDefault());
finale.skip.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
    event.preventDefault();
    startSkipHold();
  }
});
finale.skip.addEventListener("keyup", (event) => {
  if (event.key === "Enter" || event.key === " ") resetSkipHold();
});
finale.skip.addEventListener("blur", resetSkipHold);

(function restoreSession() {
  const KEY = "hiluxHeritageState";

  function read() {
    try {
      return JSON.parse(sessionStorage.getItem(KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function currentPage() {
    const active = [introPage, welcomePage, galleryPage].filter((page) =>
      page.classList.contains("active")
    );
    if (active.length !== 1) return null; // sedang transisi: jangan simpan
    return active[0].id;
  }

  function save() {
    const page = currentPage();
    if (!page) return;
    try {
      sessionStorage.setItem(
        KEY,
        JSON.stringify({
          page,
          generation: activeGeneration,
          explored: [...exploredGenerations],
        })
      );
    } catch (_) {
      /* penyimpanan tidak tersedia: abaikan */
    }
  }

  // ----- Pulihkan -----
  const saved = read();
  if (saved && (saved.page === "welcome" || saved.page === "gallery")) {
    introPage.classList.remove("active", "leaving");
    document.body.classList.remove("intro-active");
    const introBg = introPage.querySelector("video");
    if (introBg) introBg.pause();

    (Array.isArray(saved.explored) ? saved.explored : []).forEach(markGenerationExplored);

    if (saved.page === "gallery") {
      generationGrid.style.transition = "none";
      showGeneration(Number(saved.generation) || 0);
      void generationGrid.offsetWidth;
      generationGrid.style.transition = "";
      galleryPage.classList.add("active");
    } else {
      welcomePage.classList.add("active");
    }
    scrollToTop();
  }

  // ----- Simpan setiap ada perubahan -----
  const watch = { attributes: true, attributeFilter: ["class"] };
  [introPage, welcomePage, galleryPage].forEach((page) =>
    new MutationObserver(save).observe(page, watch)
  );
  new MutationObserver(save).observe(generationCounter, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  generationGrid.addEventListener("click", () => setTimeout(save, 0));
  save();
})();