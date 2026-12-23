import type { Article, Tutorial, WasteLocation } from "./types";

export const seedArticles: Article[] = [
  {
    id: "10000000-0000-4000-8000-000000000001",
    title: "Mengenal Sampah Organik di Dapur",
    category: "ORGANIK",
    summary:
      "Sisa makanan dan daun termasuk sampah organik yang bisa diolah menjadi kompos.",
    key_stat: "Sekitar 40–50% timbulan sampah nasional adalah sampah organik (KLHK, 2023).",
    source_note: "KLHK, 2023 — angka dapat berubah mengikuti pembaruan data resmi.",
    image_url: null,
    body: `Sampah organik adalah sampah yang berasal dari sisa makhluk hidup dan mudah terurai secara alami. Di rumah tangga, sampah ini paling sering berasal dari sisa makanan, kulit buah, sisa sayuran, daun kering, dan sisa teh atau kopi.

Karena mudah terurai, sampah organik sebaiknya tidak dicampur dengan plastik atau kertas. Campuran tersebut membuat proses penguraian lebih lambat dan menyulitkan pemilahan.

Langkah praktisnya cukup sederhana: tiriskan sisa makanan, pisahkan dari kemasan plastik, lalu masukkan ke wadah organik atau komposter. Setelah beberapa minggu, sampah ini dapat berubah menjadi kompos yang berguna untuk tanaman.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000002",
    title: "Kulit Telur dan Tulang: Masuk Sampah Apa?",
    category: "ORGANIK",
    summary:
      "Kulit telur dan tulang termasuk organik, tetapi perlu penanganan kecil sebelum dikompos.",
    key_stat: "Kulit telur dan tulang termasuk sampah organik rumah tangga.",
    source_note: "Panduan praktis pemilahan sampah rumah tangga.",
    image_url: null,
    body: `Kulit telur dan tulang termasuk sampah organik karena berasal dari sisa hewan dan dapat terurai. Meski begitu, keduanya membutuhkan waktu lebih lama dibanding sisa sayuran.

Sebelum dimasukkan ke komposter, remukkan kulit telur dan potong tulang menjadi bagian yang lebih kecil. Langkah ini membantu mikroorganisme bekerja lebih cepat.

Jika belum memiliki komposter, kumpulkan keduanya dalam wadah organik terpisah. Pastikan tidak tercampur plastik, minyak berlebih, atau kemasan makanan.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000003",
    title: "Memilah Plastik: Bersih, Kering, Bernilai",
    category: "ANORGANIK",
    summary:
      "Botol dan kemasan plastik lebih mudah didaur ulang bila dicuci dan dikeringkan.",
    key_stat:
      "Indonesia menghasilkan sekitar 3,2 juta ton sampah plastik per tahun (World Bank, 2021).",
    source_note: "World Bank, 2021 — angka dapat berubah mengikuti pembaruan data.",
    image_url: null,
    body: `Plastik termasuk sampah anorganik yang bisa didaur ulang, tetapi kualitasnya sangat dipengaruhi kebersihan. Botol plastik yang masih kotor dan berbau sering ditolak bank sampah.

Kosongkan isi botol, bilas dengan air bersih, lalu keringkan sebelum dimasukkan ke wadah daur ulang. Lepaskan label atau tutup yang berbeda jenis bila memungkinkan.

Plastik sekali pakai seperti sedotan dan sachet lebih sulit didaur ulang. Kurangi penggunaannya dan jangan mencampurnya dengan botol yang sudah bersih.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000004",
    title: "Kertas dan Kardus yang Layak Daur Ulang",
    category: "ANORGANIK",
    summary:
      "Kertas dan kardus tetap bernilai selama kering dan tidak tercampur sisa makanan.",
    key_stat: "Kertas dan kardus termasuk sampah anorganik yang dapat didaur ulang.",
    source_note: "Panduan praktis pemilahan sampah rumah tangga.",
    image_url: null,
    body: `Kertas dan kardus termasuk sampah anorganik daur ulang. Jenis yang paling mudah diterima adalah kardus, kertas HVS, koran, dan kertas buku yang masih bersih.

Simpan kertas tetap kering dan lipat kardus agar tidak memakan banyak tempat. Hindari mencampurnya dengan sisa makanan, minyak, atau tisu bekas yang sulit didaur ulang.

Kertas yang sudah sobek tetap bisa disalurkan selama tidak basah dan tidak berjamur. Pisahkan dari plastik pembungkus sebelum diserahkan ke bank sampah.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000005",
    title: "Cara Aman Membuang Baterai Bekas",
    category: "B3",
    summary:
      "Baterai bekas termasuk sampah B3 yang tidak boleh dicampur dengan sampah rumah tangga.",
    key_stat:
      "Baterai bekas mengandung bahan berbahaya yang perlu dikelola khusus.",
    source_note: "Prinsip pengelolaan sampah B3 rumah tangga.",
    image_url: null,
    body: `Baterai bekas termasuk sampah Bahan Berbahaya dan Beracun atau B3. Baterai harus dipisahkan dari sampah lain agar bahan di dalamnya tidak mencemari tanah atau air.

Kumpulkan baterai dalam wadah tertutup dan hindari kondisi yang dapat membuatnya bocor atau panas. Serahkan ke bank sampah yang menerima B3 atau petugas pengelola limbah setempat.

Jangan membakar, membongkar, atau mencampur baterai dengan sampah organik. Jika baterai sudah bocor, bungkus dengan rapat sebelum dibuang.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000006",
    title: "Minyak Jelantah dan Obat Kedaluwarsa",
    category: "B3",
    summary:
      "Keduanya tidak boleh dibuang ke saluran air atau dicampur sampah dapur.",
    key_stat: "Minyak jelantah dan obat kedaluwarsa termasuk limbah B3 rumah tangga.",
    source_note: "Prinsip pengelolaan sampah B3 rumah tangga.",
    image_url: null,
    body: `Minyak jelantah tidak boleh langsung dibuang ke saluran air karena dapat mencemari lingkungan. Tampung minyak dalam wadah tertutup, lalu serahkan ke bank sampah atau pengelola yang menerima minyak bekas.

Obat kedaluwarsa juga termasuk limbah B3 rumah tangga. Keluarkan obat dari kemasan bila memungkinkan, lalu kumpulkan di wadah terpisah untuk diserahkan ke fasilitas kesehatan atau petugas setempat.

Jangan mencampur minyak dan obat dengan sampah makanan. Keduanya membutuhkan penanganan khusus agar tidak mencemari tanah dan air.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000007",
    title: "Kaca dan Logam: Pastikan Aman dan Bersih",
    category: "ANORGANIK",
    summary:
      "Kaca dan logam dapat didaur ulang, tetapi pecahan kaca harus dibungkus aman.",
    key_stat: "Kaca dan logam termasuk sampah anorganik yang bernilai daur ulang.",
    source_note: "Panduan praktis pemilahan sampah rumah tangga.",
    image_url: null,
    body: `Botol kaca dan kaleng logam termasuk sampah anorganik yang dapat didaur ulang. Keduanya perlu dibersihkan dari sisa isi sebelum disalurkan.

Bungkus pecahan kaca dengan kertas tebal atau kardus agar tidak melukai petugas. Untuk kaleng, bilas dan keringkan sebelum dikumpulkan terpisah.

Hindari mencampur kaca dengan plastik atau kertas. Wadah yang sudah dipisahkan dengan baik akan lebih mudah diterima bank sampah.`,
  },
  {
    id: "10000000-0000-4000-8000-000000000008",
    title: "Mengubah Sisa Dapur Menjadi Kompos",
    category: "ORGANIK",
    summary:
      "Kompos rumahan bisa dibuat dari sisa sayur, buah, dan daun kering dengan wadah sederhana.",
    key_stat: "Hingga 40% sampah rumah tangga dapat dikurangi melalui pengomposan.",
    source_note: "Klaim edukatif umum — perlu diverifikasi dengan data program lokal.",
    image_url: null,
    body: `Mengompos adalah cara sederhana mengurangi sampah organik di rumah. Siapkan wadah berlubang, lalu isi dengan lapisan tanah, sisa sayur dan buah, serta daun kering.

Jaga kelembapan campuran dan aduk secara berkala. Hindari memasukkan tulang besar, minyak, atau plastik ke dalam komposter.

Setelah beberapa minggu, kompos akan berwarna gelap dan berbau seperti tanah. Gunakan untuk tanaman di pot atau taman rumah.`,
  },
];

export const seedLocations: WasteLocation[] = [
  {
    id: "20000000-0000-4000-8000-000000000001",
    name: "TPS Menteng",
    type: "TPS",
    address: "Jl. Menteng Raya, Jakarta Pusat",
    lat: -6.1958,
    lng: 106.832,
    opening_hours: "Senin–Sabtu, 07.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Logam"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000002",
    name: "Bank Sampah Bersih Menteng",
    type: "BANK_SAMPAH",
    address: "Jl. Pegangsaan Timur, Jakarta Pusat",
    lat: -6.1865,
    lng: 106.829,
    opening_hours: "Selasa–Minggu, 08.00–16.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Logam"],
    contact: "021-0000001 (contoh)",
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000003",
    name: "TPS Kebayoran Baru",
    type: "TPS",
    address: "Jl. Kyai Maja, Jakarta Selatan",
    lat: -6.244,
    lng: 106.799,
    opening_hours: "Setiap hari, 06.00–18.00",
    accepted_waste: ["Plastik", "Kertas", "Organik", "Logam"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000004",
    name: "Bank Sampah Kemang",
    type: "BANK_SAMPAH",
    address: "Jl. Kemang Raya, Jakarta Selatan",
    lat: -6.26,
    lng: 106.814,
    opening_hours: "Senin–Sabtu, 09.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Elektronik"],
    contact: "021-0000002 (contoh)",
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000005",
    name: "TPS Jagakarsa",
    type: "TPS",
    address: "Jl. Mohamad Kahfi I, Jakarta Selatan",
    lat: -6.334,
    lng: 106.823,
    opening_hours: "Setiap hari, 07.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Organik"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000006",
    name: "Bank Sampah Rawamangun",
    type: "BANK_SAMPAH",
    address: "Jl. Pemuda, Jakarta Timur",
    lat: -6.197,
    lng: 106.888,
    opening_hours: "Senin–Sabtu, 08.00–16.00",
    accepted_waste: ["Plastik", "Kertas", "Logam", "Minyak Jelantah"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000007",
    name: "TPS Jatinegara",
    type: "TPS",
    address: "Jl. I Gusti Ngurah Rai, Jakarta Timur",
    lat: -6.225,
    lng: 106.87,
    opening_hours: "Setiap hari, 06.30–17.30",
    accepted_waste: ["Plastik", "Kertas", "Organik", "Kaca"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000008",
    name: "TPS Cengkareng",
    type: "TPS",
    address: "Jl. Daan Mogot, Jakarta Barat",
    lat: -6.145,
    lng: 106.735,
    opening_hours: "Setiap hari, 07.00–18.00",
    accepted_waste: ["Plastik", "Kertas", "Organik"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000009",
    name: "Bank Sampah Grogol",
    type: "BANK_SAMPAH",
    address: "Jl. Kyai Tapa, Jakarta Barat",
    lat: -6.166,
    lng: 106.787,
    opening_hours: "Selasa–Sabtu, 08.00–15.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Logam"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000010",
    name: "TPS Tanjung Priok",
    type: "TPS",
    address: "Jl. Enggano, Jakarta Utara",
    lat: -6.108,
    lng: 106.88,
    opening_hours: "Setiap hari, 07.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Logam"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000011",
    name: "Bank Sampah Kelapa Gading",
    type: "BANK_SAMPAH",
    address: "Jl. Boulevard Barat, Jakarta Utara",
    lat: -6.159,
    lng: 106.906,
    opening_hours: "Senin–Sabtu, 09.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Elektronik"],
    contact: "021-0000003 (contoh)",
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000012",
    name: "TPS Tangerang Kota",
    type: "TPS",
    address: "Jl. TMP Taruna, Tangerang",
    lat: -6.178,
    lng: 106.63,
    opening_hours: "Setiap hari, 06.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Organik"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000013",
    name: "Bank Sampah Alam Sutera",
    type: "BANK_SAMPAH",
    address: "Jl. Alam Sutera Boulevard, Tangerang Selatan",
    lat: -6.24,
    lng: 106.653,
    opening_hours: "Selasa–Minggu, 08.00–16.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Logam"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000014",
    name: "TPS Bekasi Timur",
    type: "TPS",
    address: "Jl. Cut Mutia, Bekasi",
    lat: -6.239,
    lng: 107.006,
    opening_hours: "Setiap hari, 07.00–18.00",
    accepted_waste: ["Plastik", "Kertas", "Organik"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000015",
    name: "Bank Sampah Harapan Jaya",
    type: "BANK_SAMPAH",
    address: "Jl. Harapan Jaya, Bekasi Utara",
    lat: -6.205,
    lng: 106.989,
    opening_hours: "Senin–Sabtu, 08.00–16.00",
    accepted_waste: ["Plastik", "Kertas", "Elektronik", "Minyak Jelantah"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000016",
    name: "TPS Depok Lama",
    type: "TPS",
    address: "Jl. Margonda Raya, Depok",
    lat: -6.404,
    lng: 106.818,
    opening_hours: "Setiap hari, 06.30–17.30",
    accepted_waste: ["Plastik", "Kertas", "Organik", "Kaca"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000017",
    name: "Bank Sampah Margonda",
    type: "BANK_SAMPAH",
    address: "Jl. K.H. Noer Ali, Depok",
    lat: -6.37,
    lng: 106.832,
    opening_hours: "Senin–Sabtu, 09.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Logam", "Kaca"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000018",
    name: "TPS Bogor Tengah",
    type: "TPS",
    address: "Jl. Pajajaran, Bogor",
    lat: -6.595,
    lng: 106.792,
    opening_hours: "Setiap hari, 06.00–17.00",
    accepted_waste: ["Plastik", "Kertas", "Organik"],
    contact: null,
    is_sample: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000019",
    name: "Bank Sampah Pajajaran",
    type: "BANK_SAMPAH",
    address: "Jl. Raya Bogor, Bogor",
    lat: -6.58,
    lng: 106.806,
    opening_hours: "Selasa–Minggu, 08.00–16.00",
    accepted_waste: ["Plastik", "Kertas", "Kaca", "Logam", "Elektronik"],
    contact: null,
    is_sample: true,
  },
];

export const seedTutorials: Tutorial[] = [
  {
    id: "30000000-0000-4000-8000-000000000001",
    title: "Pot Tanaman dari Botol Plastik",
    waste_type: "Plastik",
    difficulty: "MUDAH",
    image_url: "/tutorials/pot-botol.jpg",
    source_note:
      "Referensi foto: Instructables (Planters Made From Used Plastic Bottles & Self Watering Planter From a Plastic Bottle).",
    tools: [
      "Botol plastik ukuran 1,5 liter",
      "Gunting atau cutter",
      "Tanah dan bibit tanaman",
      "Cat akrilik (opsional)",
    ],
    steps: [
      {
        order: 1,
        text: "Cuci botol plastik hingga bersih, lalu keringkan.",
        image_url: "/tutorials/pot-botol-step2.jpg",
      },
      {
        order: 2,
        text: "Potong bagian atas botol dengan gunting atau cutter.",
        image_url: "/tutorials/pot-botol-step2.jpg",
      },
      {
        order: 3,
        text: "Buat beberapa lubang kecil di bagian bawah untuk drainase.",
        image_url: "/tutorials/pot-botol-step3.jpg",
      },
      {
        order: 4,
        text: "Isi dengan tanah, tanam bibit, lalu siram secukupnya.",
        image_url: "/tutorials/pot-botol-step4.jpg",
      },
    ],
    tips: "Gunakan sarung tangan saat memotong plastik agar aman dan permukaan potongan lebih rapi.",
  },
  {
    id: "30000000-0000-4000-8000-000000000002",
    title: "Tempat Pensil dari Kaleng Bekas",
    waste_type: "Logam",
    difficulty: "MUDAH",
    image_url: "/tutorials/kaleng-pensil.jpg",
    source_note:
      "Referensi foto: Instructables (Rainbow Recycled Tin Can Pencil Holder).",
    tools: ["Kaleng bekas", "Kertas kado atau kain", "Lem", "Gunting"],
    steps: [
      {
        order: 1,
        text: "Bersihkan kaleng dan pastikan tidak ada bagian tajam yang menonjol.",
        image_url: "/tutorials/kaleng-pensil-step1.jpg",
      },
      {
        order: 2,
        text: "Ukur kertas kado atau kain sesuai tinggi dan keliling kaleng.",
        image_url: "/tutorials/kaleng-pensil-step1.jpg",
      },
      {
        order: 3,
        text: "Rekatkan lapisan hiasan pada permukaan kaleng.",
        image_url: "/tutorials/kaleng-pensil-step2.jpg",
      },
      {
        order: 4,
        text: "Keringkan, lalu gunakan sebagai tempat alat tulis.",
        image_url: "/tutorials/kaleng-pensil.jpg",
      },
    ],
    tips: "Tekan tepi kaleng yang tajam terlebih dahulu agar aman saat digunakan.",
  },
  {
    id: "30000000-0000-4000-8000-000000000003",
    title: "Kompos Sederhana dari Sisa Dapur",
    waste_type: "Organik",
    difficulty: "MUDAH",
    image_url: "/tutorials/kompos.jpg",
    source_note:
      "Referensi foto: Flickr CC-BY (composing compost & Compost 06/08/2007).",
    tools: ["Wadah komposter berlubang", "Sisa sayur dan buah", "Tanah", "Daun kering"],
    steps: [
      {
        order: 1,
        text: "Siapkan wadah komposter dan beri lapisan tanah di bagian dasar.",
        image_url: "/tutorials/kompos.jpg",
      },
      {
        order: 2,
        text: "Cacah sisa dapur menjadi bagian kecil, lalu masukkan ke wadah.",
        image_url: "/tutorials/kompos.jpg",
      },
      {
        order: 3,
        text: "Tutup dengan daun kering dan aduk seminggu sekali.",
        image_url: "/tutorials/kompos.jpg",
      },
      {
        order: 4,
        text: "Panen kompos setelah berwarna gelap dan berbau seperti tanah.",
        image_url: "/tutorials/kompos-hasil.jpg",
      },
    ],
    tips: "Jaga campuran tidak terlalu basah. Tambahkan daun kering bila mulai berbau asam.",
  },
  {
    id: "30000000-0000-4000-8000-000000000004",
    title: "Dompet Mini dari Karton Susu",
    waste_type: "Kertas",
    difficulty: "SEDANG",
    image_url: "/tutorials/dompet-karton.jpg",
    source_note:
      "Referensi foto: Instructables (Tetra Pak Wallet & Milk Carton Wallet).",
    tools: ["Karton susu bekas", "Gunting", "Lem", "Kain flanel", "Klip kecil"],
    steps: [
      {
        order: 1,
        text: "Cuci karton susu, buka lipatannya, lalu keringkan.",
        image_url: "/tutorials/dompet-karton-step1.jpg",
      },
      {
        order: 2,
        text: "Potong karton menjadi pola persegi panjang sesuai ukuran dompet.",
        image_url: "/tutorials/dompet-karton-step2.jpg",
      },
      {
        order: 3,
        text: "Lipat pola dan rekatkan sisi-sisinya hingga membentuk kantong.",
        image_url: "/tutorials/dompet-karton-step3.jpg",
      },
      {
        order: 4,
        text: "Tambahkan lapisan kain flanel sebagai penutup dan hiasan.",
        image_url: "/tutorials/dompet-karton-step4.jpg",
      },
      {
        order: 5,
        text: "Pasang klip kecil agar dompet dapat ditutup rapat.",
        image_url: "/tutorials/dompet-karton-hasil.jpg",
      },
    ],
    tips: "Gunakan lem yang kuat untuk bahan karton agar dompet lebih awet.",
  },
  {
    id: "30000000-0000-4000-8000-000000000005",
    title: "Tempat Lilin dari Gelas Kaca Bekas",
    waste_type: "Kaca",
    difficulty: "MUDAH",
    image_url: "/tutorials/lilin-kaca.jpg",
    source_note:
      "Referensi foto: Instructables (Jar Candle With Strings & Mason Jar Candle).",
    tools: ["Gelas kaca bekas", "Lilin", "Sumbu lilin", "Pita atau tali rami"],
    steps: [
      {
        order: 1,
        text: "Cuci gelas kaca hingga bersih dan keringkan sempurna.",
        image_url: "/tutorials/lilin-kaca-step2.jpg",
      },
      {
        order: 2,
        text: "Letakkan sumbu di tengah gelas dan tempelkan ke dasar.",
        image_url: "/tutorials/lilin-kaca-step2.jpg",
      },
      {
        order: 3,
        text: "Lelehkan lilin, lalu tuang perlahan ke dalam gelas.",
        image_url: "/tutorials/lilin-kaca-step2.jpg",
      },
      {
        order: 4,
        text: "Diamkan hingga lilin mengeras, lalu hias dengan pita.",
        image_url: "/tutorials/lilin-kaca.jpg",
      },
    ],
    tips: "Letakkan gelas di permukaan tahan panas saat menuang lilin.",
  },
  {
    id: "30000000-0000-4000-8000-000000000006",
    title: "Wadah Alat Tulis dari Kardus Sepatu",
    waste_type: "Kertas",
    difficulty: "MUDAH",
    image_url: "/tutorials/kardus-wadah.jpg",
    source_note:
      "Referensi foto: Flickr CC-BY-NC-ND & Instructables (Shoe Box Desktop Organizer).",
    tools: ["Kardus sepatu bekas", "Gunting", "Kain perca", "Lem"],
    steps: [
      {
        order: 1,
        text: "Potong bagian penutup kardus agar tersisa wadah terbuka.",
        image_url: "/tutorials/kardus-wadah-step1.jpg",
      },
      {
        order: 2,
        text: "Bungkus permukaan kardus dengan kain perca.",
        image_url: "/tutorials/kardus-wadah-step2.jpg",
      },
      {
        order: 3,
        text: "Lipat kain pada bagian dalam dan rekatkan dengan lem.",
        image_url: "/tutorials/kardus-wadah-step3.jpg",
      },
      {
        order: 4,
        text: "Isi dengan buku, alat tulis, atau perlengkapan meja lainnya.",
        image_url: "/tutorials/kardus-wadah.jpg",
      },
    ],
    tips: "Gunakan kardus yang masih kokoh agar wadah tidak mudah penyok.",
  },
  {
    id: "30000000-0000-4000-8000-000000000007",
    title: "Lampu Hias dari Botol Plastik",
    waste_type: "Plastik",
    difficulty: "SEDANG",
    image_url: "/tutorials/lampu-botol.jpg",
    source_note: "Referensi foto: Flickr CC-BY-NC-SA (_MG_9797 & _MG_9830r).",
    tools: ["Botol plastik bening", "Lampu LED", "Kabel", "Gunting", "Pita"],
    steps: [
      {
        order: 1,
        text: "Potong botol plastik menjadi beberapa bagian sesuai pola.",
        image_url: "/tutorials/lampu-botol-2.jpg",
      },
      {
        order: 2,
        text: "Rangkai bagian botol hingga membentuk tudung lampu.",
        image_url: "/tutorials/lampu-botol-2.jpg",
      },
      {
        order: 3,
        text: "Pasang lampu LED dan kabel dengan aman di tengah rangkaian.",
        image_url: "/tutorials/lampu-botol.jpg",
      },
      {
        order: 4,
        text: "Ikat bagian sambungan dengan pita agar rapi.",
        image_url: "/tutorials/lampu-botol-2.jpg",
      },
      {
        order: 5,
        text: "Uji lampu sebelum digantung di kamar atau teras.",
        image_url: "/tutorials/lampu-botol.jpg",
      },
    ],
    tips: "Gunakan lampu LED, bukan lampu pijar, agar plastik tidak meleleh karena panas.",
  },
  {
    id: "30000000-0000-4000-8000-000000000008",
    title: "Bingkai Foto dari Keyboard Bekas",
    waste_type: "Elektronik",
    difficulty: "SEDANG",
    image_url: "/tutorials/bingkai-keyboard.jpg",
    source_note:
      "Referensi foto: Instructables (Keyboard Picture Frame) & Flickr CC-BY-NC-SA.",
    tools: ["Keyboard bekas", "Karton tebal", "Lem tembak", "Gunting", "Foto"],
    steps: [
      {
        order: 1,
        text: "Lepaskan tombol-tombol keyboard dan bersihkan permukaannya.",
        image_url: "/tutorials/bingkai-keyboard-step1.jpg",
      },
      {
        order: 2,
        text: "Potong karton tebal menjadi bingkai foto sesuai ukuran.",
        image_url: "/tutorials/bingkai-keyboard-step2.jpg",
      },
      {
        order: 3,
        text: "Tempelkan tombol keyboard mengelilingi bingkai sebagai hiasan.",
        image_url: "/tutorials/bingkai-keyboard-step3.jpg",
      },
      {
        order: 4,
        text: "Pasang foto di bagian belakang dan tambahkan penyangga.",
        image_url: "/tutorials/bingkai-keyboard.jpg",
      },
    ],
    tips: "Pastikan komponen elektronik sudah tidak terhubung ke listrik sebelum dibongkar.",
  },
];
