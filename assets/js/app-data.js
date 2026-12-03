/* VisualHub prototype — sample data. All creators, reviews and orders are fictional examples. */
window.VHData = (function () {
  const TIERS = {
    basic: {
      name: "Basic", price: 800000,
      sub: { id: "Liputan standar", en: "Standard coverage" },
      items: [
        { id: "4 jam liputan", en: "4 hours of coverage" },
        { id: "1 video highlight", en: "1 highlight video" },
        { id: "1 kali revisi", en: "1 revision" },
      ],
      revisions: 1,
    },
    standard: {
      name: "Standard", price: 1500000,
      sub: { id: "Liputan + konten sosmed", en: "Coverage + social content" },
      items: [
        { id: "8 jam liputan", en: "8 hours of coverage" },
        { id: "1 after-movie + 3 Reels/TikTok", en: "1 after-movie + 3 Reels/TikTok" },
        { id: "2 kali revisi", en: "2 revisions" },
      ],
      revisions: 2,
    },
    premium: {
      name: "Premium", price: 3500000,
      sub: { id: "Kampanye visual penuh", en: "Full visual campaign" },
      items: [
        { id: "2 hari (acara penuh)", en: "2 days (full event)" },
        { id: "1 after-movie + 5 Reels", en: "1 after-movie + 5 Reels" },
        { id: "Revisi tanpa batas", en: "Unlimited revisions" },
      ],
      revisions: 99,
    },
  };

  const ADDONS = [
    { key: "hour", price: 150000, label: { id: "Tambahan 1 jam liputan", en: "Extra hour of coverage" } },
    { key: "express", price: 200000, label: { id: "Pengiriman kilat 48 jam", en: "Express delivery in 48 hours" } },
    { key: "revision", price: 100000, label: { id: "Tambahan 1 kali revisi", en: "Extra revision round" } },
    { key: "raw", price: 150000, label: { id: "File RAW", en: "RAW files" } },
    { key: "second", price: 500000, label: { id: "Fotografer kedua", en: "Second shooter" } },
    { key: "drone", price: 400000, label: { id: "Footage drone", en: "Drone footage" } },
  ];

  const CATS = {
    graduation: { id: "Wisuda", en: "Graduation" },
    campus: { id: "Acara kampus", en: "Campus event" },
    product: { id: "Foto produk", en: "Product shoot" },
    concert: { id: "Konser", en: "Concert" },
    wedding: { id: "Pernikahan", en: "Wedding" },
    corporate: { id: "Korporat", en: "Corporate" },
    portrait: { id: "Potret", en: "Portrait" },
  };

  const AREAS = ["Depok", "Jakarta Selatan", "Jakarta Pusat", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara"];

  const R = (who, tier, stars, id, en, when) => ({ who, tier, stars, text: { id, en }, when });

  const CREATORS = [
    {
      id: "zayyan", name: "Zayyan M.", color: "#224178", area: "Depok", km: 2.1, rating: 4.9, reviews: 15, jobs: 42, reply: 25,
      role: { id: "Videografer & editor pascaproduksi", en: "Videographer & post-production editor" },
      cats: ["concert", "campus", "graduation"], tiers: ["basic", "standard", "premium"], founding: true,
      gear: "Sony A7 IV, DJI RS 3, DJI Mini 4 Pro",
      bio: { id: "Spesialis after-movie acara kampus dan konser. Fokus pada cerita, ritme musik, dan color grading yang konsisten.", en: "Specialises in after-movies for campus events and concerts, with a focus on story, musical pacing and consistent colour grading." },
      port: [["concert", "After-movie festival jazz kampus"], ["campus", "Dies Natalis FEB"], ["graduation", "Wisuda Agustus"], ["corporate", "Seminar Nasional"]],
      revs: [
        R("Andi P.", "Standard", 5, "Hasilnya rapi dan dikirim lebih cepat dari jadwal. Reels-nya langsung dipakai untuk publikasi.", "Clean result, delivered ahead of schedule. We used the Reels for publicity right away.", "Okt 2026"),
        R("Nabila S.", "Premium", 5, "Komunikasi lewat workspace jelas, revisi ditanggapi di hari yang sama.", "Clear communication in the workspace; revisions handled the same day.", "Sep 2026"),
      ],
    },
    {
      id: "dimas", name: "Dimas A.", color: "#9A5B00", area: "Depok", km: 1.4, rating: 4.9, reviews: 28, jobs: 64, reply: 15,
      role: { id: "Fotografer wisuda & potret", en: "Graduation & portrait photographer" },
      cats: ["graduation", "portrait"], tiers: ["basic", "standard"], founding: true,
      gear: "Canon R6 II, RF 85mm f/1.2, flash Godox",
      bio: { id: "Memotret wisuda di area UI dan sekitarnya sejak 2021. Paham titik foto terbaik di kampus dan jam cahaya paling bagus.", en: "Shooting graduations around UI since 2021. Knows the best spots on campus and the best light of the day." },
      port: [["graduation", "Wisuda bersama keluarga"], ["portrait", "Potret kelulusan"], ["graduation", "Sesi golden hour"], ["portrait", "Foto profil LinkedIn"]],
      revs: [
        R("Rani K.", "Basic", 5, "Arahan gayanya membantu sekali, keluarga saya jadi tidak kaku di foto.", "His posing directions really helped; my family didn't look stiff at all.", "Agu 2026"),
        R("Fajar H.", "Standard", 5, "Datang tepat waktu dan sudah tahu lokasi terbaik di kampus.", "Arrived on time and already knew the best spots on campus.", "Agu 2026"),
      ],
    },
    {
      id: "salsabila", name: "Salsabila T.", color: "#B0306A", area: "Depok", km: 3.2, rating: 4.7, reviews: 9, jobs: 18, reply: 40,
      role: { id: "Editor video & color grading", en: "Video editor & colour grader" },
      cats: ["campus", "product", "portrait"], tiers: ["basic", "standard"], founding: false,
      gear: "Fujifilm X-S20, DaVinci Resolve Studio",
      bio: { id: "Mengedit konten pendek untuk organisasi kampus dan UMKM, dengan gaya warna yang hangat dan natural.", en: "Edits short-form content for campus organisations and small businesses, in a warm, natural colour style." },
      port: [["campus", "Open House BEM"], ["product", "Katalog kopi lokal"], ["portrait", "Potret pengurus"], ["campus", "Malam keakraban"]],
      revs: [
        R("Kevin W.", "Standard", 5, "Warna videonya konsisten dengan brand kami.", "The colours matched our brand consistently.", "Okt 2026"),
        R("Dewi L.", "Basic", 4, "Hasil bagus, revisi pertama butuh waktu sedikit lebih lama.", "Good result; the first revision took a little longer.", "Jul 2026"),
      ],
    },
    {
      id: "raka", name: "Raka P.", color: "#1F7A4D", area: "Jakarta Selatan", km: 5.4, rating: 4.8, reviews: 12, jobs: 31, reply: 30,
      role: { id: "Video editor & motion designer", en: "Video editor & motion designer" },
      cats: ["graduation", "corporate", "product"], tiers: ["basic", "standard", "premium"], founding: true,
      gear: "Sony FX3, After Effects, Premiere Pro",
      bio: { id: "Menggabungkan liputan acara dengan motion graphic untuk peluncuran produk dan acara korporat.", en: "Combines event coverage with motion graphics for product launches and corporate events." },
      port: [["graduation", "Wisuda — color grading"], ["corporate", "Town hall tahunan"], ["product", "Peluncuran skincare"], ["corporate", "Konferensi pers"]],
      revs: [
        R("Maya T.", "Premium", 5, "Motion graphic-nya membuat video peluncuran kami terlihat profesional.", "The motion graphics made our launch video look professional.", "Sep 2026"),
      ],
    },
    {
      id: "nadia", name: "Nadia R.", color: "#6B3FA0", area: "Jakarta Barat", km: 4.0, rating: 4.8, reviews: 21, jobs: 49, reply: 20,
      role: { id: "Fotografer produk & UMKM", en: "Product & small-business photographer" },
      cats: ["product", "corporate"], tiers: ["basic", "standard", "premium"], founding: false,
      gear: "Nikon Z7 II, lampu studio portabel",
      bio: { id: "Foto katalog dan konten marketplace untuk UMKM makanan, minuman, dan kecantikan.", en: "Catalogue and marketplace content for food, drink and beauty small businesses." },
      port: [["product", "Katalog minuman"], ["product", "Flatlay skincare"], ["corporate", "Profil perusahaan"], ["product", "Menu kafe"]],
      revs: [
        R("Toko Senja", "Standard", 5, "Foto produknya menaikkan klik di marketplace kami.", "Her product photos lifted our marketplace clicks.", "Okt 2026"),
      ],
    },
    {
      id: "bima", name: "Bima S.", color: "#194DA0", area: "Jakarta Timur", km: 6.8, rating: 4.9, reviews: 33, jobs: 58, reply: 45,
      role: { id: "Fotografer & videografer pernikahan", en: "Wedding photographer & videographer" },
      cats: ["wedding", "portrait"], tiers: ["standard", "premium"], founding: true,
      gear: "Sony A1, Sony A7S III, gimbal Ronin",
      bio: { id: "Mendokumentasikan pernikahan dari akad sampai resepsi, termasuk film pernikahan sinematik.", en: "Covers weddings from the ceremony to the reception, including cinematic wedding films." },
      port: [["wedding", "Akad di taman"], ["wedding", "Resepsi malam"], ["portrait", "Prewedding"], ["wedding", "Film pernikahan"]],
      revs: [
        R("Intan & Reza", "Premium", 5, "Film pernikahannya bikin kami menangis. Tim sangat sigap.", "Our wedding film made us cry. A very responsive team.", "Jun 2026"),
      ],
    },
    {
      id: "kevin", name: "Kevin L.", color: "#0E7490", area: "Jakarta Pusat", km: 3.6, rating: 4.6, reviews: 11, jobs: 22, reply: 60,
      role: { id: "Dokumentasi konser & event", en: "Concert & event documentation" },
      cats: ["concert", "campus"], tiers: ["basic", "standard", "premium"], founding: false,
      gear: "Canon R5, 70-200mm f/2.8",
      bio: { id: "Terbiasa dengan cahaya panggung yang sulit dan kerumunan besar.", en: "Comfortable with difficult stage lighting and large crowds." },
      port: [["concert", "Festival musik kampus"], ["concert", "Konser amal"], ["campus", "Pentas seni"], ["concert", "Band indie lokal"]],
      revs: [
        R("Panitia Pensi", "Standard", 4, "Foto panggungnya tajam meskipun lampu minim.", "Sharp stage photos even in low light.", "Mei 2026"),
      ],
    },
    {
      id: "ayu", name: "Ayu P.", color: "#A3361F", area: "Jakarta Selatan", km: 2.9, rating: 4.8, reviews: 17, jobs: 37, reply: 20,
      role: { id: "Fotografer acara korporat", en: "Corporate event photographer" },
      cats: ["corporate", "campus"], tiers: ["basic", "standard", "premium"], founding: true,
      gear: "Sony A7 IV, 24-70mm f/2.8",
      bio: { id: "Seminar, town hall, dan peluncuran produk. Terbiasa menyiapkan SPK dan faktur pajak untuk klien perusahaan.", en: "Seminars, town halls and product launches. Used to preparing work orders and tax invoices for company clients." },
      port: [["corporate", "Seminar nasional"], ["corporate", "Gathering kantor"], ["campus", "Career fair"], ["product", "Peluncuran gadget"]],
      revs: [
        R("PT Arunika", "Premium", 5, "Dokumen SPK dan faktur pajak langsung tersedia, memudahkan bagian keuangan kami.", "The work order and tax invoice were ready straight away, which made life easy for our finance team.", "Okt 2026"),
      ],
    },
  ];

  const USER = {
    name: "Andi Pratama",
    email: "andi.pratama@contoh.id",
    org: { id: "Kepanitiaan Acara Kampus", en: "Campus Events Committee" },
    npwp: "01.234.567.8-912.000",
    address: { id: "Gedung Rektorat, Depok", en: "Rectorate Building, Depok" },
    card: "**** 4242",
  };

  const SEED_ORDERS = [
    { id: "VH-2026-0412", creatorId: "zayyan", tier: "standard", date: "2026-10-12", total: 1500000, stage: 4, rated: 5 },
    { id: "VH-2026-0388", creatorId: "dimas", tier: "basic", date: "2026-08-29", total: 800000, stage: 4, rated: 5 },
    { id: "VH-2026-0301", creatorId: "ayu", tier: "premium", date: "2026-07-12", total: 3500000, stage: 4, rated: 5 },
  ];

  return { TIERS, ADDONS, CATS, AREAS, CREATORS, USER, SEED_ORDERS };
})();
