/* VisualHub — interactive client-app prototype (hash router, in-memory state saved to localStorage) */
(function () {
  const VH = window.VH;
  const D = window.VHData;
  const t = (a, b) => VH.t(a, b);
  const $screen = () => document.getElementById("screen");

  // ---------- Icons ----------
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
    orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.6l17.4-8.1a.6.6 0 0 0 0-1L3.4 3.4a.6.6 0 0 0-.8.7L4.6 11l8.4 1-8.4 1-2 6.9a.6.6 0 0 0 .8.7z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="#194DA0"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    building: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 21V5l8-2v18M12 8h8v13M4 21h17M7.5 8h1M7.5 12h1M7.5 16h1M15.5 12h1M15.5 16h1"/></svg>',
    card: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    help: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
    terms: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/></svg>',
    logout: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/></svg>',
    pinic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  };
  const verified = '<svg class="vbadge" viewBox="0 0 24 24" role="img" aria-label="VH Verified"><circle cx="12" cy="12" r="10" fill="#194DA0"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- State ----------
  const today = new Date();
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDays = (n) => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d); };

  function freshState() {
    return {
      search: { q: "", cat: "", loc: "Depok", date: addDays(14), tier: "", minRating: 0, onlyAvail: false, sort: "rec" },
      booking: null,
      orders: D.SEED_ORDERS.map((o) => ({ ...o, addons: [], loc: "Depok", messages: [], version: 1, revisionsUsed: 0, lines: null })),
      notifs: [
        { id: "n1", type: "sys", read: false, title: { id: "Promo: hemat 10% Senin–Kamis", en: "Offer: 10% off Monday to Thursday" }, body: { id: "Berlaku otomatis untuk paket di hari kerja.", en: "Applied automatically to weekday packages." }, ago: { id: "1 hari lalu", en: "1 day ago" } },
        { id: "n2", type: "sys", read: true, title: { id: "Akun organisasi terverifikasi", en: "Organization account verified" }, body: { id: "SPK dan faktur pajak kini tersedia di setiap pesanan.", en: "Work orders and tax invoices are now available on every booking." }, ago: { id: "3 hari lalu", en: "3 days ago" } },
        { id: "n3", type: "order", read: true, orderId: "VH-2026-0412", title: { id: "Dana diteruskan ke kreator", en: "Paid out to the creator" }, body: { id: "Pesanan #VH-2026-0412 selesai.", en: "Booking #VH-2026-0412 is complete." }, ago: { id: "2 minggu lalu", en: "2 weeks ago" } },
      ],
      favs: [],
      lastOrderId: null,
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem("vh-proto")) || freshState(); } catch (e) { S = freshState(); }
  const save = () => { try { localStorage.setItem("vh-proto", JSON.stringify(S)); } catch (e) {} };

  // ---------- Helpers ----------
  const creator = (id) => D.CREATORS.find((c) => c.id === id);
  const fmtDate = (s) => new Date(s + "T00:00:00").toLocaleDateString(VH.lang === "en" ? "en-GB" : "id-ID", { day: "numeric", month: "short", year: "numeric" });
  const daysUntil = (s) => Math.round((new Date(s + "T00:00:00") - new Date(iso(today) + "T00:00:00")) / 864e5);
  const initials = (n) => n.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  const avatar = (c, cls) => `<span class="avatar ${cls || ""}" style="background:${c.color}" aria-hidden="true">${initials(c.name)}</span>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const minPrice = (c) => Math.min(...c.tiers.map((k) => D.TIERS[k].price));

  function isAvailable(c, date) {
    let h = 0;
    for (const ch of c.id + date) h = (h * 31 + ch.charCodeAt(0)) % 997;
    return h % 4 !== 0;
  }
  const NEAR = { Depok: ["Jakarta Selatan", "Jakarta Timur"], "Jakarta Selatan": ["Depok", "Jakarta Pusat", "Jakarta Barat", "Jakarta Timur"], "Jakarta Pusat": ["Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara"], "Jakarta Barat": ["Jakarta Selatan", "Jakarta Pusat", "Jakarta Utara"], "Jakarta Timur": ["Depok", "Jakarta Selatan", "Jakarta Pusat", "Jakarta Utara"], "Jakarta Utara": ["Jakarta Pusat", "Jakarta Barat", "Jakarta Timur"] };
  const travelFee = (from, to) => (from === to ? 0 : (NEAR[from] || []).includes(to) ? 75000 : 150000);

  function quote(b) {
    const c = creator(b.creatorId);
    const tier = D.TIERS[b.tier];
    const lines = [{ label: { id: "Paket " + tier.name, en: tier.name + " package" }, amount: tier.price }];
    const notes = [];
    b.addons.forEach((k) => {
      const a = D.ADDONS.find((x) => x.key === k);
      lines.push({ label: a.label, amount: a.price });
    });
    const tf = travelFee(c.area, b.loc);
    if (tf) {
      lines.push({ label: { id: "Transport (di luar zona " + c.area + ")", en: "Travel (outside " + c.area + " zone)" }, amount: tf });
      notes.push({ kind: "warn", text: { id: "Lokasi di luar zona kreator: biaya transport " + VH.rp(tf) + ".", en: "Outside the creator's zone: travel fee " + VH.rp(tf) + "." } });
    }
    const days = daysUntil(b.date);
    if (days < 2) {
      lines.push({ label: { id: "Biaya kilat (< 48 jam)", en: "Rush fee (< 48 hours)" }, amount: 150000 });
      notes.push({ kind: "warn", text: { id: "Pesanan kurang dari 48 jam sebelum acara dikenakan biaya kilat Rp 150.000.", en: "Bookings less than 48 hours ahead carry a Rp 150,000 rush fee." } });
    }
    const dow = new Date(b.date + "T00:00:00").getDay();
    if (dow >= 1 && dow <= 4) {
      lines.push({ label: { id: "Hemat hari kerja (10%)", en: "Weekday saver (10%)" }, amount: -tier.price * 0.1 });
      notes.push({ kind: "good", text: { id: "Tanggal Senin–Kamis: hemat 10% dari harga paket.", en: "Monday–Thursday date: 10% off the package price." } });
    }
    if (days >= 30) notes.push({ kind: "good", text: { id: "Early bird (30+ hari lagi): gratis 1 kali revisi tambahan.", en: "Early bird (30+ days ahead): one free extra revision." } });
    if (b.promo === "VHBARU") lines.push({ label: { id: "Voucher VHBARU", en: "VHBARU voucher" }, amount: -100000 });
    const total = lines.reduce((s, l) => s + l.amount, 0);
    return { lines, notes, total };
  }

  function getOrder(id) { return S.orders.find((o) => o.id === id); }
  function pushNotif(n) { S.notifs.unshift({ id: "n" + Date.now() + Math.random(), read: false, ago: { id: "Baru saja", en: "Just now" }, ...n }); }

  const STAGES = [
    { id: "Dana ditahan di escrow", en: "Payment held in escrow" },
    { id: "Pemotretan selesai", en: "Shoot completed" },
    { id: "Hasil dikirim", en: "Result delivered" },
    { id: "Disetujui klien", en: "Approved by client" },
    { id: "Dana diteruskan ke kreator", en: "Paid out to the creator" },
  ];

  // ---------- Router ----------
  function parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    return { parts: path ? path.split("/") : [], params: new URLSearchParams(qs || "") };
  }
  const go = (h) => { location.hash = h; };

  // ---------- Guide ----------
  const GUIDE = {
    splash: { t: { id: "Layar pembuka", en: "Splash screen" }, b: { id: "Kesan pertama: VisualHub adalah tempat menemukan kreator visual untuk setiap cerita. Satu tombol, langsung masuk.", en: "First impression: VisualHub is where you find a visual creator for every story. One button, straight in." }, w: { id: "Prinsip desain: dari pencarian ke pemesanan dalam 3 ketukan.", en: "Design principle: from search to booking in 3 taps." } },
    home: { t: { id: "Beranda", en: "Home" }, b: { id: "Pencarian di posisi teratas, kategori kebutuhan, dan kreator pilihan di area pengguna.", en: "Search at the top, categories by need, and featured creators in the user's area." }, w: { id: "Klien mengeluhkan proses pencarian yang memakan waktu. Kategori mengikuti kebutuhan teratas di survei: acara kampus (32,6%), wisuda (30,4%), dan foto produk (37,0%).", en: "Clients said searching takes too long. Categories follow the top needs in the survey: campus events (32.6%), graduations (30.4%) and product shoots (37.0%)." } },
    search: { t: { id: "Hasil pencarian", en: "Search results" }, b: { id: "Filter lokasi, paket, rating, dan ketersediaan tanggal. Coba ubah lokasi atau aktifkan \"Tersedia\".", en: "Filter by location, package, rating and date availability. Try changing the location or turning on \"Available\"." }, w: { id: "Hyper-local search: 23,9% responden kesulitan menemukan portofolio yang cocok.", en: "Hyper-local search: 23.9% of respondents struggle to find a matching portfolio." } },
    creator: { t: { id: "Profil kreator", en: "Creator profile" }, b: { id: "Geser slider before–after untuk menilai kualitas edit. Ketuk karya lain untuk membandingkan.", en: "Drag the before–after slider to judge editing quality. Tap other work to compare." }, w: { id: "Portofolio interaktif dan ulasan hanya dari pesanan nyata membangun kepercayaan. Lencana VH Verified tampil di setiap profil.", en: "Interactive portfolios and reviews only from real bookings build trust. The VH Verified badge shows on every profile." } },
    book: { t: { id: "Pilih paket", en: "Choose a package" }, b: { id: "Ganti tanggal dan lokasi untuk melihat aturan harga: hemat hari kerja, early bird, biaya kilat, dan transport. Coba kode VHBARU.", en: "Change the date and location to see the pricing rules: weekday saver, early bird, rush fee and travel. Try the code VHBARU." }, w: { id: "Tiga paket tetap tampil di depan (23,9% mengeluhkan harga tersembunyi). Standard di tengah dengan label \"Paling populer\" agar menjadi pilihan alami.", en: "Three fixed packages shown upfront (23.9% cite hidden pricing). Standard sits in the middle, labelled \"Most popular\", so it becomes the natural choice." } },
    checkout: { t: { id: "Checkout escrow", en: "Escrow checkout" }, b: { id: "Pembayaran demo: tidak ada uang yang berpindah. Dana ditahan sampai klien menyetujui hasil.", en: "Demo payment: no money moves. Funds are held until the client approves the result." }, w: { id: "45,7% responden takut tertipu atau kehilangan DP, dan 32,6% kreator sering dibayar terlambat.", en: "45.7% of respondents fear scams or lost deposits, and 32.6% of creators are often paid late." } },
    order: { t: { id: "Workspace proyek", en: "Project workspace" }, b: { id: "Chat, file & revisi, serta invoice di satu tempat. Gunakan tombol demo untuk mensimulasikan langkah kreator. Coba ketik nomor WhatsApp di chat.", en: "Chat, files & revisions and the invoice in one place. Use the demo button to simulate the creator's steps. Try typing a WhatsApp number in the chat." }, w: { id: "30,4% mengeluhkan balasan lambat. Semua tetap di dalam aplikasi agar transaksi terlindungi; target kebocoran ke luar platform ≤ 15%.", en: "30.4% cite slow replies. Everything stays in the app so the deal stays protected; the off-platform leakage target is ≤ 15%." } },
    orders: { t: { id: "Riwayat pesanan", en: "Order history" }, b: { id: "Semua pesanan dengan status dan total pembayarannya.", en: "Every booking with its status and total." }, w: { id: "Target repeat booking 57,1% di tahun pertama, jadi memesan ulang kreator yang sama harus mudah.", en: "The Year 1 repeat target is 57.1%, so rebooking the same creator has to be easy." } },
    notifications: { t: { id: "Notifikasi", en: "Notifications" }, b: { id: "Kabar pesanan, pesan, dan sistem dalam satu daftar.", en: "Booking, message and system updates in one list." }, w: { id: "Target balasan kreator ≤ 2 jam saat uji pasar; notifikasi push menjaga ritme itu.", en: "Creator reply target is ≤ 2 hours in the market test; push alerts keep that pace." } },
    profile: { t: { id: "Profil pengguna", en: "User profile" }, b: { id: "Akun klien organisasi dengan NPWP, metode pembayaran, dan alamat.", en: "An organization client account with tax ID, payment method and address." }, w: { id: "Akun organisasi membuka SPK, faktur pajak, dan Event Pass untuk segmen organisasi & UMKM.", en: "Organization accounts unlock work orders, tax invoices and the Event Pass for the organizations & small business segment." } },
  };
  const FLOW = ["splash", "home", "search", "creator", "book", "checkout", "order", "orders", "notifications", "profile"];
  const FLOW_HREF = { splash: "#/", home: "#/home", search: "#/search", creator: "#/creator/zayyan", book: "#/book/zayyan", checkout: "#/checkout", order: null, orders: "#/orders", notifications: "#/notifications", profile: "#/profile" };

  function renderGuide(key) {
    const g = GUIDE[key];
    const idx = FLOW.indexOf(key);
    const orderHref = "#/order/" + (S.lastOrderId || S.orders[0].id);
    document.getElementById("guide").innerHTML = `
      <p class="guide-step">${t("Layar", "Screen")} ${idx + 1} ${t("dari", "of")} ${FLOW.length}</p>
      <h1>${t(g.t)}</h1>
      <p class="guide-body">${t(g.b)}</p>
      <div class="guide-why"><strong>${t("Kenapa begini", "Why it works this way")}</strong>${t(g.w)}</div>
      <nav class="guide-nav" aria-label="${t("Lompat ke layar", "Jump to screen")}">
        <p>${t("Lompat ke layar", "Jump to screen")}</p>
        <ol>${FLOW.map((k, i) => `<li><a href="${k === "order" ? orderHref : FLOW_HREF[k]}" ${k === key ? 'aria-current="true"' : ""}><span>${i + 1}</span>${t(GUIDE[k].t)}</a></li>`).join("")}</ol>
      </nav>
      <button class="guide-reset" type="button" data-act="reset">${t("Mulai ulang demo", "Restart the demo")}</button>
      <p class="demo-note">${t("Semua kreator, ulasan, dan pesanan di prototipe ini adalah data contoh.", "All creators, reviews and bookings in this prototype are sample data.")}</p>`;
  }

  // ---------- Shared pieces ----------
  const statusbar = (dark) => `<div class="statusbar ${dark ? "dark" : ""}" aria-hidden="true"><span>9:41</span><span>5G ▮▮▮</span></div>`;
  function tabbar(active) {
    const tabs = [["home", I.home, "Beranda", "Home"], ["search", I.search, "Cari", "Search"], ["orders", I.orders, "Pesanan", "Orders"], ["profile", I.user, "Profil", "Profile"]];
    return `<nav class="tabbar" aria-label="${t("Navigasi aplikasi", "App navigation")}">${tabs.map(([k, ic, id, en]) => `<a href="#/${k}" ${k === active ? 'aria-current="page"' : ""}>${ic}<span>${t(id, en)}</span></a>`).join("")}</nav>`;
  }
  const appbar = (title, backHref, extra) => `<div class="appbar">${backHref ? `<a class="icon-btn" href="${backHref}" aria-label="${t("Kembali", "Back")}">${I.back}</a>` : ""}<h2>${title}</h2>${extra || ""}</div>`;
  const ratingEl = (c) => `<span class="rating">${I.star}${c.rating.toFixed(1)}</span> <span class="meta">(${c.reviews} ${t("ulasan", "reviews")})</span>`;
  const whereEl = (c, loc) => `<span class="meta">${c.area === loc ? c.km.toString().replace(".", VH.lang === "en" ? "." : ",") + " km" : c.area}</span>`;
  const unread = () => S.notifs.some((n) => !n.read);

  // ---------- Screens ----------
  const screens = {};

  screens.splash = () => `
    <div class="splash">
      <div class="splash-bg">${VH.scene("concert")}</div>
      ${statusbar(true)}
      <div style="flex:1"></div>
      <div class="splash-logo"><img src="assets/img/logo-mark-light.svg" alt=""><span>Visual<b>Hub</b></span></div>
      <p>${t("Temukan kreator visual untuk setiap cerita.", "Find a visual creator for every story.")}</p>
      <a class="abtn abtn-primary abtn-block" href="#/home">${t("Mulai", "Get started")}</a>
      <p class="muted">${t("Sudah punya akun?", "Already have an account?")} <a href="#/home">${t("Masuk", "Sign in")}</a></p>
    </div>`;

  screens.home = () => {
    const loc = S.search.loc;
    const near = D.CREATORS.filter((c) => c.area === loc).concat(D.CREATORS.filter((c) => c.area !== loc)).slice(0, 5);
    return `
    ${statusbar()}
    <div class="appbar"><h2 style="display:flex;align-items:center;gap:8px"><img src="assets/img/logo-mark.svg" alt="" width="26">VisualHub</h2>
      <a class="icon-btn" href="#/notifications" aria-label="${t("Notifikasi", "Notifications")}">${I.bell}${unread() ? '<span class="dot"></span>' : ""}</a></div>
    <div class="app-body"><div class="app-pad">
      <form class="searchbox" data-form="home-search" role="search">${I.search}<input name="q" placeholder="${t("Cari jasa, misal: editor video, foto wisuda", "Search, e.g. video editor, graduation photos")}" aria-label="${t("Cari kreator", "Search creators")}"></form>
      <div class="home-hero"><div class="bg">${VH.scene("concert")}</div>
        <h3>${t("Temukan kreator visual untuk acara & kampanyemu", "Find the right visual creator for your event or campaign")}</h3>
        <p>${t("Dari dokumentasi acara hingga color grading. Transparan, aman, dan terpercaya.", "From event coverage to colour grading. Transparent, safe and trusted.")}</p></div>
      <div class="sec-title"><h3>${t("Kebutuhan kamu", "What do you need?")}</h3></div>
      <div class="cats">${["graduation", "campus", "product", "concert", "wedding", "corporate"].map((k) => `<button class="cat" data-act="cat" data-cat="${k}"><span class="img">${VH.scene(k)}</span>${t(D.CATS[k])}</button>`).join("")}</div>
      <div class="sec-title"><h3>${t("Kreator pilihan di", "Top creators in")} ${loc}</h3><a href="#/search">${t("Lihat semua", "See all")}</a></div>
      <div class="hscroll">${near.map((c) => `<a class="mini-creator" href="#/creator/${c.id}" style="color:inherit;text-decoration:none"><span class="img">${VH.scene(c.port[0][0])}</span><strong>${c.name} ${verified}</strong>${ratingEl(c)}</a>`).join("")}</div>
      <div class="promo"><span class="promo-pct">10%</span><div><strong>${t("Hemat hari kerja", "Weekday saver")}</strong><span>${t("Potongan otomatis untuk acara Senin–Kamis.", "Automatic discount for Monday–Thursday events.")}</span></div></div>
    </div></div>
    ${tabbar("home")}`;
  };

  function filtered() {
    const f = S.search;
    const q = f.q.trim().toLowerCase();
    let list = D.CREATORS.filter((c) => {
      if (f.cat && !c.cats.includes(f.cat)) return false;
      if (f.tier && !c.tiers.includes(f.tier)) return false;
      if (f.minRating && c.rating < f.minRating) return false;
      if (f.onlyAvail && !isAvailable(c, f.date)) return false;
      if (q) {
        const hay = [c.name, c.role.id, c.role.en, c.area, ...c.cats.map((k) => D.CATS[k].id + " " + D.CATS[k].en)].join(" ").toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    const sameArea = (c) => (c.area === f.loc ? 0 : travelFee(c.area, f.loc) === 75000 ? 1 : 2);
    const sorts = {
      rec: (a, b) => sameArea(a) - sameArea(b) || b.rating - a.rating,
      near: (a, b) => sameArea(a) - sameArea(b) || a.km - b.km,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      reviews: (a, b) => b.reviews - a.reviews,
    };
    return list.sort(sorts[f.sort]);
  }

  screens.search = () => {
    const f = S.search;
    const list = filtered();
    const sel = (name, opts, val, on) => `<select class="chip ${on ? "on" : ""}" data-filter="${name}" aria-label="${{ loc: t("Lokasi", "Location"), tier: t("Paket", "Package"), minRating: "Rating" }[name]}">${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(val) ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    return `
    ${statusbar()}
    <div class="appbar"><a class="icon-btn" href="#/home" aria-label="${t("Kembali", "Back")}">${I.back}</a>
      <form class="searchbox" data-form="search" role="search" style="flex:1">${I.search}<input name="q" value="${esc(f.q)}" placeholder="${t("Cari kreator atau jasa", "Search creators or services")}" aria-label="${t("Cari kreator", "Search creators")}"></form></div>
    <div class="filters">
      <div class="chips">
        ${sel("loc", D.AREAS.map((a) => [a, a]), f.loc, true)}
        ${sel("tier", [["", t("Semua paket", "Any package")], ["basic", "Basic"], ["standard", "Standard"], ["premium", "Premium"]], f.tier, f.tier)}
        ${sel("minRating", [[0, t("Semua rating", "Any rating")], [4.5, "★ 4.5+"], [4.8, "★ 4.8+"]], f.minRating, f.minRating)}
        <input class="chip" type="date" data-filter="date" value="${f.date}" min="${iso(today)}" aria-label="${t("Tanggal acara", "Event date")}">
        <button class="chip" data-act="toggle-avail" aria-pressed="${f.onlyAvail}">${t("Hanya yang tersedia", "Available only")}</button>
      </div>
      <div class="chips">
        <button class="chip" data-act="setcat" data-cat="" aria-pressed="${!f.cat}">${t("Semua", "All")}</button>
        ${Object.keys(D.CATS).map((k) => `<button class="chip" data-act="setcat" data-cat="${k}" aria-pressed="${f.cat === k}">${t(D.CATS[k])}</button>`).join("")}
      </div>
    </div>
    <div class="app-body"><div class="app-pad">
      <div class="result-count"><span>${list.length} ${t("kreator ditemukan", list.length === 1 ? "creator found" : "creators found")}</span>
        <label><span class="sr-only">${t("Urutkan", "Sort")}</span><select data-filter="sort">
          ${[["rec", t("Rekomendasi", "Recommended")], ["near", t("Terdekat", "Nearest")], ["rating", t("Rating tertinggi", "Top rated")], ["reviews", t("Ulasan terbanyak", "Most reviews")]].map(([v, l]) => `<option value="${v}" ${f.sort === v ? "selected" : ""}>${l}</option>`).join("")}
        </select></label></div>
      ${list.length ? list.map((c) => {
        const ok = isAvailable(c, f.date);
        return `<div class="ccard">
          <div class="ccard-top">
            <a class="ccard-link" href="#/creator/${c.id}" style="display:flex;gap:12px;flex:1;min-width:0">${avatar(c)}
              <span class="ccard-info"><span class="name">${c.name} ${verified}</span><span class="role">${t(c.role)}</span>
              <span class="ccard-line">${ratingEl(c)}${whereEl(c, f.loc)}</span></span></a>
            <button class="icon-btn fav" data-act="fav" data-id="${c.id}" aria-pressed="${S.favs.includes(c.id)}" aria-label="${t("Simpan", "Save")} ${c.name}">${I.heart}</button>
          </div>
          <a class="ccard-link" href="#/creator/${c.id}"><span class="thumbs">${c.port.slice(0, 3).map((p) => `<span>${VH.scene(p[0])}</span>`).join("")}</span></a>
          <div class="ccard-foot"><span class="from">${t("Mulai", "From")} <strong>${VH.rp(minPrice(c))}</strong></span>
            <span class="avail ${ok ? "ok" : "no"}">${ok ? t("Tersedia", "Available") : t("Penuh", "Booked")} ${fmtDate(f.date)}</span></div>
        </div>`;
      }).join("") : `<div class="empty"><strong>${t("Belum ada kreator yang cocok", "No matching creators yet")}</strong>${t("Hapus beberapa filter atau pilih lokasi lain.", "Clear some filters or choose another location.")}<br><button class="abtn abtn-soft" data-act="clear-filters">${t("Hapus filter", "Clear filters")}</button></div>`}
    </div></div>
    ${tabbar("search")}`;
  };

  let creatorTab = "port";
  let portSel = 0;
  screens.creator = (id) => {
    const c = creator(id) || D.CREATORS[0];
    const tab = creatorTab;
    let body = "";
    if (tab === "port") {
      const p = c.port[portSel] || c.port[0];
      body = `${VH.baMarkup(() => VH.scene(p[0]), { pos: 45 })}
        <p class="meta" style="margin-top:6px">${esc(p[1])}, ${t("sebelum dan sesudah diedit", "before and after editing")}</p>
        <div class="port-grid">${c.port.map((q, i) => `<button class="port-item" data-act="port" data-i="${i}" aria-pressed="${i === portSel}"><span class="img">${VH.scene(q[0])}</span><strong>${esc(q[1])}</strong></button>`).join("")}</div>`;
    } else if (tab === "about") {
      body = `<p style="margin-top:14px">${t(c.bio)}</p>
        <dl class="kv">
          <div><dt>${t("Spesialisasi", "Specialties")}</dt><dd>${c.cats.map((k) => t(D.CATS[k])).join(", ")}</dd></div>
          <div><dt>${t("Zona layanan", "Service zone")}</dt><dd>${c.area}. ${t("Di luar zona: biaya transport Rp 50–150 ribu, ditampilkan sebelum checkout.", "Outside the zone: Rp 50–150k travel fee, shown before checkout.")}</dd></div>
          <div><dt>${t("Paket yang ditawarkan", "Packages offered")}</dt><dd>${c.tiers.map((k) => D.TIERS[k].name).join(", ")}</dd></div>
          <div><dt>${t("Peralatan", "Gear")}</dt><dd>${c.gear}</dd></div>
          <div><dt>${t("Verifikasi", "Verification")}</dt><dd>${t("KTP dan portofolio sudah diperiksa tim VisualHub.", "ID and portfolio checked by the VisualHub team.")}</dd></div>
        </dl>`;
    } else {
      body = `<p class="meta" style="margin-top:12px">${t("Ulasan hanya bisa ditulis setelah pesanan selesai di VisualHub.", "Reviews can only be written after a booking is completed on VisualHub.")}</p>
        ${c.revs.map((r) => `<div class="review"><div class="review-top"><strong>${esc(r.who)}</strong><span class="rating">${I.star}${r.stars}</span></div>
          <span class="verified-buy">${I.check.replace("<svg", '<svg width="13" height="13"')} ${t("Pesanan terverifikasi", "Verified booking")}, ${r.tier}, ${r.when}</span>
          <p>${t(r.text)}</p></div>`).join("")}`;
    }
    return `
    <div class="app-body">
      <div class="cover">${VH.scene(c.port[0][0])}
        <a class="icon-btn back" href="#/search" aria-label="${t("Kembali", "Back")}">${I.back}</a>
        <button class="icon-btn fav" data-act="fav" data-id="${c.id}" aria-pressed="${S.favs.includes(c.id)}" aria-label="${t("Simpan", "Save")}">${I.heart}</button></div>
      <div class="profile-head">
        ${avatar(c, "lg")}
        <h2>${c.name} ${verified}</h2>
        <p class="meta" style="font-size:13.5px">${t(c.role)}</p>
        <p class="ccard-line" style="margin-top:4px">${ratingEl(c)}<span class="meta">${I.pin.replace("<svg", '<svg width="13" height="13" style="display:inline;vertical-align:-2px"')} ${c.area}</span></p>
        <div class="badges"><span class="badge">${verified} VH Verified</span>${c.founding ? `<span class="badge badge-gold">${I.star.replace("<svg", '<svg width="12" height="12"')} Founding Creator</span>` : ""}</div>
        <div class="stats3"><div><strong>${c.jobs}</strong><span>${t("proyek selesai", "jobs done")}</span></div><div><strong>±${c.reply} ${t("mnt", "min")}</strong><span>${t("waktu balas", "reply time")}</span></div><div><strong>${VH.rpShort(minPrice(c))}</strong><span>${t("mulai dari", "from")}</span></div></div>
        <div class="cta2"><button class="abtn abtn-outline" data-act="prechat">${t("Chat kreator", "Chat")}</button><a class="abtn abtn-primary" href="#/book/${c.id}">${t("Pesan jasa", "Book now")}</a></div>
        <div class="tabs" role="tablist">
          ${[["port", t("Portofolio", "Portfolio")], ["about", t("Tentang", "About")], ["rev", t("Ulasan", "Reviews") + " (" + c.reviews + ")"]].map(([k, l]) => `<button role="tab" data-act="ctab" data-tab="${k}" aria-selected="${tab === k}">${l}</button>`).join("")}
        </div>
        <div style="padding-bottom:24px">${body}</div>
      </div>
    </div>`;
  };

  function ensureBooking(id) {
    const c = creator(id) || D.CREATORS[0];
    if (!S.booking || S.booking.creatorId !== c.id) {
      S.booking = { creatorId: c.id, tier: c.tiers.includes("standard") ? "standard" : c.tiers[0], addons: [], date: S.search.date, loc: S.search.loc, promo: "", pay: "va" };
    }
    return S.booking;
  }

  const summaryHtml = (q) => `<div class="summary">${q.lines.map((l) => `<div><span>${t(l.label)}</span><span class="${l.amount < 0 ? "neg" : ""}">${l.amount < 0 ? "− " + VH.rp(-l.amount) : VH.rp(l.amount)}</span></div>`).join("")}<div class="total"><span>Total</span><span>${VH.rp(q.total)}</span></div></div>`;

  screens.book = (id) => {
    const b = ensureBooking(id);
    const c = creator(b.creatorId);
    const q = quote(b);
    const ok = isAvailable(c, b.date);
    return `
    ${statusbar()}
    ${appbar(t("Pilih paket", "Choose a package"), "#/creator/" + c.id)}
    <div class="app-body"><div class="app-pad">
      <div style="display:flex;gap:10px;align-items:center">${avatar(c)}<div><strong>${c.name} ${verified}</strong><div class="meta">${t(c.role)}</div></div></div>
      <p class="meta" style="margin-top:12px;font-size:13px">${t("Harga transparan: tiga paket dengan harga final, tanpa nego.", "Transparent pricing: three packages at final prices, no haggling.")}</p>
      ${["basic", "standard", "premium"].map((k) => {
        const tr = D.TIERS[k]; const off = !c.tiers.includes(k);
        return `<label class="tier-opt ${off ? "off" : ""}">${k === "standard" ? `<span class="pop">${t("Paling populer", "Most popular")}</span>` : ""}
          <input type="radio" name="tier" value="${k}" data-bk="tier" ${b.tier === k ? "checked" : ""} ${off ? "disabled" : ""}>
          <span class="tier-row"><strong>${tr.name}</strong><span class="price">${VH.rp(tr.price)}</span></span>
          <span class="meta">${off ? t("Tidak ditawarkan kreator ini", "Not offered by this creator") : t(tr.sub)}</span>
          ${off ? "" : `<ul>${tr.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`}</label>`;
      }).join("")}
      <div class="sec-title"><h3>${t("Jadwal & lokasi", "Date & location")}</h3></div>
      <div class="inp-row">
        <label class="inp"><span>${t("Tanggal acara", "Event date")}</span><input type="date" data-bk="date" value="${b.date}" min="${iso(today)}"></label>
        <label class="inp"><span>${t("Lokasi", "Location")}</span><select data-bk="loc">${D.AREAS.map((a) => `<option ${a === b.loc ? "selected" : ""}>${a}</option>`).join("")}</select></label>
      </div>
      ${ok ? "" : `<p class="fence warn">${t("Kreator sudah penuh di tanggal ini. Pilih tanggal lain.", "The creator is booked on this date. Pick another date.")}</p>`}
      ${q.notes.map((n) => `<p class="fence ${n.kind}">${t(n.text)}</p>`).join("")}
      <div class="sec-title"><h3>${t("Add-on (opsional)", "Add-ons (optional)")}</h3></div>
      ${D.ADDONS.map((a) => `<label class="addon"><input type="checkbox" data-bk="addon" value="${a.key}" ${b.addons.includes(a.key) ? "checked" : ""}><span>${t(a.label)}</span><b>+${VH.rpShort(a.price)}</b></label>`).join("")}
      <div class="sec-title"><h3>${t("Kode promo", "Promo code")}</h3></div>
      <form class="promo-row" data-form="promo"><label class="inp" style="margin:0;flex:1"><span class="sr-only">${t("Kode promo", "Promo code")}</span><input name="code" value="${esc(b.promo)}" placeholder="VHBARU" autocapitalize="characters"></label><button class="abtn abtn-soft" type="submit">${t("Pakai", "Apply")}</button></form>
      <p class="hint">${t("Voucher Rp 100 ribu untuk pesanan pertama. Coba kode VHBARU.", "Rp 100k voucher for a first booking. Try the code VHBARU.")}</p>
      <div class="sec-title"><h3>${t("Rincian harga", "Price breakdown")}</h3></div>
      ${summaryHtml(q)}
    </div></div>
    <div class="paybar"><div class="tot"><span>Total</span><strong>${VH.rp(q.total)}</strong></div>
      <a class="abtn abtn-primary" href="#/checkout" ${ok ? "" : 'aria-disabled="true" data-act="blocked"'}>${t("Lanjut ke pembayaran", "Continue to payment")}</a></div>`;
  };

  let paySheet = false;
  screens.checkout = () => {
    const b = S.booking || ensureBooking("zayyan");
    const c = creator(b.creatorId);
    const q = quote(b);
    const pays = [["va", t("Transfer bank (virtual account)", "Bank transfer (virtual account)"), t("Dicek otomatis", "Confirmed automatically")], ["ewallet", "E-wallet", t("GoPay, OVO, DANA, ShopeePay", "GoPay, OVO, DANA, ShopeePay")], ["card", t("Kartu kredit/debit", "Credit/debit card"), D.USER.card]];
    return `
    ${statusbar()}
    ${appbar(t("Pembayaran", "Payment"), "#/book/" + c.id)}
    <div class="app-body"><div class="app-pad">
      <div class="box"><div style="display:flex;gap:10px;align-items:center">${avatar(c)}<div><strong>${c.name}</strong><div class="meta">${t("Paket", "Package")} ${D.TIERS[b.tier].name}, ${fmtDate(b.date)}, ${b.loc}</div></div></div></div>
      <div class="box"><h4>${t("Rincian", "Breakdown")}</h4>${summaryHtml(q)}</div>
      <div class="shield">${I.shield}<span>${t("Dana ditahan di escrow dan baru diteruskan ke kreator setelah Anda menyetujui hasilnya.", "Your money is held in escrow and only released to the creator once you approve the result.")}</span></div>
      <div class="box"><h4>${t("Cara kerja escrow", "How escrow works")}</h4><ol class="escrow-mini">
        <li><b>1</b>${t("Anda membayar sekarang; dana ditahan mitra pembayaran berlisensi.", "You pay now; a licensed payment partner holds the money.")}</li>
        <li><b>2</b>${t("Kreator memotret dan mengirim hasil lewat workspace.", "The creator shoots and delivers through the workspace.")}</li>
        <li><b>3</b>${t("Anda setujui, atau otomatis disetujui 3 hari setelah hasil dikirim.", "You approve, or it's approved automatically 3 days after delivery.")}</li></ol></div>
      <div class="box"><h4>${t("Metode pembayaran", "Payment method")}</h4>
        ${pays.map(([k, l, s]) => `<label class="pay-opt"><input type="radio" name="pay" value="${k}" data-bk="pay" ${b.pay === k ? "checked" : ""}><span>${l}<small>${s}</small></span></label>`).join("")}</div>
      <p class="meta" style="margin-top:12px">${t("Pembatalan: 7+ hari sebelum acara refund penuh; 3–6 hari refund 75%; kurang dari 72 jam refund 50%. Satu kali ganti jadwal gratis jika 72+ jam sebelumnya.", "Cancellation: 7+ days before, full refund; 3–6 days, 75%; under 72 hours, 50%. One free reschedule 72+ hours ahead.")}</p>
    </div></div>
    <div class="paybar"><div class="tot"><span>${t("Bayar ke escrow", "Pay into escrow")}</span><strong>${VH.rp(q.total)}</strong></div>
      <button class="abtn abtn-primary" data-act="pay">${t("Bayar sekarang", "Pay now")}</button></div>
    ${paySheet ? `<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetT">
      <span class="sheet-icon">${I.check}</span>
      <h3 id="sheetT">${t("Pembayaran diterima", "Payment received")}</h3>
      <p>${t("Pembayaran demo " + VH.rp(q.total) + " ditahan di escrow. SPK sudah dibuat dan kreator sudah diberi tahu.", "Demo payment of " + VH.rp(q.total) + " is held in escrow. A work order has been created and the creator has been notified.")}</p>
      <button class="abtn abtn-primary abtn-block" data-act="open-ws">${t("Buka workspace proyek", "Open the project workspace")}</button></div></div>` : ""}`;
  };

  function createOrder() {
    const b = S.booking;
    const c = creator(b.creatorId);
    const q = quote(b);
    const id = "VH-" + b.date.slice(0, 4) + "-" + String(500 + Math.floor(Math.random() * 4000) + S.orders.length).padStart(4, "0");
    const order = {
      id, creatorId: c.id, tier: b.tier, date: b.date, loc: b.loc, addons: [...b.addons], total: q.total, lines: q.lines,
      stage: 0, version: 1, revisionsUsed: 0, rated: 0,
      messages: [
        { from: "sys", text: { id: "Pesanan dibuat. " + VH.rp(q.total) + " ditahan di escrow.", en: "Booking created. " + VH.rp(q.total) + " is held in escrow." } },
        { from: "them", text: { id: "Halo Kak Andi! Terima kasih sudah memesan. Boleh kirim rundown acaranya?", en: "Hi Andi! Thanks for booking. Could you send me the event rundown?" }, time: "10:02" },
      ],
    };
    S.orders.unshift(order);
    S.lastOrderId = id;
    S.booking = null;
    pushNotif({ type: "order", orderId: id, title: { id: "Pesanan disetujui", en: "Booking confirmed" }, body: { id: "Pesanan #" + id + " dibayar ke escrow.", en: "Booking #" + id + " paid into escrow." } });
    pushNotif({ type: "msg", orderId: id, title: { id: c.name + " mengirim pesan", en: c.name + " sent a message" }, body: { id: "Boleh kirim rundown acaranya?", en: "Could you send me the event rundown?" } });
    save();
    return id;
  }

  let wsTab = "chat";
  let typing = false;
  let showRevForm = false;
  let rateTmp = 0;
  screens.order = (id) => {
    const o = getOrder(id) || S.orders[0];
    const c = creator(o.creatorId);
    const tier = D.TIERS[o.tier];
    const allowed = tier.revisions + (daysUntil(o.date) >= 30 && o.stage < 4 ? 1 : 0);
    const stepper = `<div class="stepper" aria-hidden="true">${STAGES.map((_, i) => `<div class="${i < o.stage || o.stage === 4 ? "done" : i === o.stage ? "cur" : ""}"></div>`).join("")}</div>`;
    let body = "";
    if (wsTab === "chat") {
      const msgs = o.messages.length ? o.messages : [{ from: "sys", text: { id: "Proyek selesai. Riwayat chat diarsipkan.", en: "Project complete. Chat history archived." } }];
      body = `<div class="chat" id="chatLog">${msgs.map((m) => `<div class="msg ${m.from}">${esc(typeof m.text === "string" ? m.text : t(m.text))}${m.time ? `<time>${m.time}</time>` : ""}</div>`).join("")}</div>${typing ? `<p class="typing">${c.name} ${t("sedang mengetik…", "is typing…")}</p>` : ""}`;
    } else if (wsTab === "files") {
      if (o.stage < 2) {
        body = `<div class="empty"><strong>${t("Belum ada file", "No files yet")}</strong>${t("Kreator akan mengunggah hasil di sini setelah acara. Anda punya", "The creator will upload the result here after the event. You have")} ${allowed > 20 ? t("revisi tanpa batas", "unlimited revisions") : allowed + " " + t("kali revisi", "revision(s)")}.</div>`;
      } else {
        const sceneType = c.port[0][0];
        body = `<div class="app-pad"><p style="margin-top:12px"><strong>${t("Hasil versi", "Version")} ${o.version}</strong> <span class="meta">${t("dikirim", "delivered")} ${fmtDate(o.date)}</span></p>
          ${VH.baMarkup(() => VH.scene(sceneType), { pos: 40 })}
          <div class="file"><span class="file-ic">${I.video}</span><div><strong>after-movie_v${o.version}.mp4</strong><span class="meta">2:48, 412 MB</span></div></div>
          <div class="file"><span class="file-ic">${I.video}</span><div><strong>reels_${o.version}_1-3.zip</strong><span class="meta">3 ${t("video vertikal", "vertical videos")}, 96 MB</span></div></div>
          <div class="file"><span class="file-ic">${I.image}</span><div><strong>foto_terpilih_v${o.version}.zip</strong><span class="meta">120 ${t("foto", "photos")}, 640 MB</span></div></div>
          ${o.stage === 2 ? `
            <p class="meta" style="margin-top:12px">${t("Revisi terpakai", "Revisions used")}: ${o.revisionsUsed} ${t("dari", "of")} ${allowed > 20 ? "∞" : allowed}. ${t("Otomatis disetujui 3 hari setelah dikirim.", "Approved automatically 3 days after delivery.")}</p>
            ${showRevForm ? `<form data-form="revision" style="margin-top:10px"><label class="inp"><span>${t("Apa yang perlu diubah?", "What needs to change?")}</span><input name="note" required placeholder="${t("Misal: bagian 02:34 terlalu gelap", "E.g. the part at 02:34 is too dark")}"></label><button class="abtn abtn-outline abtn-block" style="margin-top:8px" type="submit">${t("Kirim permintaan revisi", "Send revision request")}</button></form>` : ""}
            <div class="cta2" style="grid-template-columns:1fr 1.3fr">
              <button class="abtn abtn-outline" data-act="rev" ${o.revisionsUsed >= allowed ? "disabled" : ""}>${t("Minta revisi", "Request revision")}</button>
              <button class="abtn abtn-primary" data-act="approve">${t("Setujui hasil", "Approve result")}</button></div>` : ""}
          ${o.stage === 4 ? (o.rated ? `<p class="fence good" style="margin-top:14px">${t("Anda memberi", "You rated this")} ${o.rated}★. ${t("Terima kasih!", "Thank you!")}</p>` : `
            <div class="box"><h4>${t("Beri ulasan untuk", "Rate")} ${c.name}</h4><p class="meta">${t("Ulasan Anda tampil dengan label Pesanan terverifikasi.", "Your review shows with a Verified booking label.")}</p>
            <div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-act="star" data-n="${n}" class="${n <= rateTmp ? "on" : ""}" aria-label="${n}">${I.star}</button>`).join("")}</div>
            <button class="abtn abtn-primary abtn-block" style="margin-top:10px" data-act="rate" ${rateTmp ? "" : "disabled"}>${t("Kirim ulasan", "Submit review")}</button></div>`) : ""}
        </div>`;
      }
    } else {
      const lines = o.lines || [{ label: { id: "Paket " + tier.name, en: tier.name + " package" }, amount: o.total }];
      body = `<div class="app-pad">
        <div class="inv-head"><span>Invoice #INV-${o.id.slice(3)}</span><strong>${VH.rp(o.total)}</strong>
          <span class="status">${o.stage === 4 ? t("Lunas, dana diteruskan", "Paid, released") : t("Lunas, di escrow", "Paid, in escrow")}</span></div>
        <div class="box"><h4>${t("Ditagihkan kepada", "Billed to")}</h4><p>${D.USER.name}, ${t(D.USER.org)}<br><span class="meta">NPWP ${D.USER.npwp}</span></p></div>
        <div class="box"><h4>${t("Rincian", "Breakdown")}</h4>${summaryHtml({ lines, total: o.total })}</div>
        <div class="cta2" style="grid-template-columns:1fr 1fr"><button class="abtn abtn-primary" data-act="dl" data-doc="invoice">${t("Unduh invoice", "Download invoice")}</button><button class="abtn abtn-outline" data-act="dl" data-doc="print">${t("Cetak", "Print")}</button></div>
        <div class="sec-title"><h3>${t("Dokumen pendukung", "Supporting documents")}</h3></div>
        <div class="file"><span class="file-ic">${I.file}</span><div><strong>${t("Surat Perintah Kerja (SPK)", "Work order (SPK)")}</strong><span class="meta">PDF, 2,1 MB</span></div><button class="linkish" data-act="dl" data-doc="spk">${t("Unduh", "Download")}</button></div>
        <div class="file"><span class="file-ic">${I.file}</span><div><strong>${t("Faktur pajak", "Tax invoice")}</strong><span class="meta">PDF, 1,4 MB</span></div><button class="linkish" data-act="dl" data-doc="tax">${t("Unduh", "Download")}</button></div>
        <p class="fence good" style="margin-top:14px">${t("Semua dokumen sudah diverifikasi dan tersimpan aman.", "All documents are verified and stored safely.")}</p>
      </div>`;
    }
    return `
    ${statusbar()}
    ${appbar(t("Proyek", "Project") + " #" + o.id, "#/orders", `<span class="status ${o.stage === 4 ? "done" : "prog"}">${o.stage === 4 ? t("Selesai", "Done") : t("Berjalan", "In progress")}</span>`)}
    <div class="ws-head">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px">${avatar(c)}<div><strong>${c.name} ${verified}</strong><div class="meta">${tier.name}, ${fmtDate(o.date)}, ${o.loc}</div></div></div>
      ${stepper}
      <p class="stage-label">${t(STAGES[o.stage])}<span>${o.stage + 1}/5</span></p>
      ${o.stage < 2 ? `<button class="demo-btn" data-act="advance">${t("Demo: simulasikan langkah kreator berikutnya", "Demo: simulate the creator's next step")}</button>` : ""}
      <div class="tabs ws-tabs" role="tablist">
        ${[["chat", "Chat"], ["files", t("File & revisi", "Files & revisions")], ["invoice", "Invoice"]].map(([k, l]) => `<button role="tab" data-act="wtab" data-tab="${k}" aria-selected="${wsTab === k}">${l}</button>`).join("")}
      </div>
    </div>
    <div class="app-body" id="wsBody">${body}</div>
    ${wsTab === "chat" ? `<form class="composer" data-form="chat"><input name="m" autocomplete="off" placeholder="${t("Tulis pesan…", "Write a message…")}" aria-label="${t("Tulis pesan", "Write a message")}"><button type="submit" aria-label="${t("Kirim", "Send")}">${I.send}</button></form>` : ""}`;
  };

  let ordTab = "all";
  screens.orders = () => {
    const list = S.orders.filter((o) => (ordTab === "all" ? true : ordTab === "prog" ? o.stage < 4 : o.stage === 4));
    return `
    ${statusbar()}
    ${appbar(t("Pesanan saya", "My bookings"), "#/home")}
    <div class="tabs" role="tablist" style="margin:0">${[["all", t("Semua", "All")], ["prog", t("Dalam proses", "In progress")], ["done", t("Selesai", "Completed")]].map(([k, l]) => `<button role="tab" data-act="otab" data-tab="${k}" aria-selected="${ordTab === k}">${l}</button>`).join("")}</div>
    <div class="app-body"><div class="app-pad">
      ${list.length ? list.map((o) => { const c = creator(o.creatorId); return `<a class="row" href="#/order/${o.id}"><span class="thumb">${VH.scene(c.port[0][0])}</span><span class="grow"><strong>#${o.id}</strong><span class="meta">${fmtDate(o.date)}, ${D.TIERS[o.tier].name}, ${c.name}</span><br><span style="font-weight:700">${VH.rp(o.total)}</span></span><span class="status ${o.stage === 4 ? "done" : "prog"}">${o.stage === 4 ? t("Selesai", "Done") : t("Berjalan", "In progress")}</span></a>`; }).join("")
        : `<div class="empty"><strong>${t("Belum ada pesanan di sini", "Nothing here yet")}</strong>${t("Cari kreator dan pesan paket pertama Anda.", "Find a creator and book your first package.")}<br><a class="abtn abtn-primary" href="#/search">${t("Cari kreator", "Find creators")}</a></div>`}
    </div></div>
    ${tabbar("orders")}`;
  };

  let notifTab = "all";
  screens.notifications = () => {
    const icon = { order: [I.orders, "#EAF0FC", "#194DA0"], msg: [I.msg, "#FDECEC", "#B42318"], sys: [I.tag, "#F6E8D2", "#7A5218"] };
    const list = S.notifs.filter((n) => notifTab === "all" || n.type === notifTab);
    return `
    ${statusbar()}
    ${appbar(t("Notifikasi", "Notifications"), "#/home", `<button class="linkish" data-act="readall">${t("Tandai dibaca", "Mark all read")}</button>`)}
    <div class="app-pad" style="padding-bottom:6px;flex:none"><div class="chips" style="margin:0;padding:0">${[["all", t("Semua", "All") + " (" + S.notifs.length + ")"], ["order", t("Pesanan", "Bookings")], ["msg", t("Pesan", "Messages")], ["sys", t("Sistem", "System")]].map(([k, l]) => `<button class="chip" data-act="ntab" data-tab="${k}" aria-pressed="${notifTab === k}">${l}</button>`).join("")}</div></div>
    <div class="app-body"><div class="app-pad">
      ${list.map((n) => { const [ic, bg, fg] = icon[n.type]; return `<button class="row ${n.read ? "" : "unread"}" data-act="notif" data-id="${n.id}"><span class="n-ic" style="background:${bg};color:${fg}">${ic}</span><span class="grow"><strong>${t(n.title)}</strong><span class="meta">${t(n.body)}</span><br><span class="meta">${t(n.ago)}</span></span></button>`; }).join("") || `<div class="empty"><strong>${t("Tidak ada notifikasi", "No notifications")}</strong></div>`}
    </div></div>
    ${tabbar("")}`;
  };

  screens.profile = () => `
    ${statusbar()}
    ${appbar(t("Profil", "Profile"))}
    <div class="app-body"><div class="app-pad">
      <div style="display:flex;gap:14px;align-items:center;margin-top:6px"><span class="avatar" style="background:#224178;width:60px;height:60px;font-size:20px">AP</span>
        <div><strong style="font-size:18px">${D.USER.name}</strong><div class="meta">${D.USER.email}</div><span class="badge" style="margin-top:4px">${verified} ${t("Akun organisasi", "Organization account")}</span></div></div>
      <div style="margin-top:18px">
        ${[[I.building, t("Informasi organisasi", "Organization details"), t(D.USER.org) + ", NPWP " + D.USER.npwp], [I.card, t("Metode pembayaran", "Payment method"), t("Kartu kredit", "Credit card") + " " + D.USER.card], [I.pinic, t("Alamat", "Address"), t(D.USER.address)], [I.help, t("Bantuan & pusat bantuan", "Help centre"), t("Dukungan 24/7", "24/7 support")], [I.terms, t("Syarat & ketentuan", "Terms & conditions"), ""]]
          .map(([ic, l, s]) => `<button class="row menu-row" data-act="na">${ic}<span class="grow"><strong>${l}</strong>${s ? `<span class="meta">${s}</span>` : ""}</span>${I.chev}</button>`).join("")}
        <a class="row menu-row logout" href="#/">${I.logout}<span class="grow"><strong>${t("Keluar", "Sign out")}</strong></span></a>
      </div>
    </div></div>
    ${tabbar("profile")}`;

  // ---------- Render ----------
  let current = { key: "", arg: "" };
  function render(keepScroll) {
    const { parts, params } = parse();
    let key = parts[0] || "splash";
    const arg = parts[1];
    if (key === "search" && [...params.keys()].length) {
      ["cat", "loc", "date", "q"].forEach((k) => { if (params.get(k) != null) S.search[k] = params.get(k); });
      save();
      history.replaceState(null, "", "#/search");
    }
    if (!screens[key]) key = "home";
    if (key === "order" && !getOrder(arg)) { go("#/order/" + S.orders[0].id); return; }
    const changed = current.key !== key || current.arg !== arg;
    if (changed) {
      if (key === "creator") { creatorTab = "port"; portSel = 0; }
      if (key === "order") { wsTab = "chat"; showRevForm = false; rateTmp = 0; }
      if (key !== "checkout") paySheet = false;
    }
    const body = document.querySelector("#screen .app-body");
    const st = keepScroll && body ? body.scrollTop : 0;
    $screen().innerHTML = screens[key](arg);
    current = { key, arg };
    const nb = document.querySelector("#screen .app-body");
    if (nb) nb.scrollTop = st;
    if (key === "order" && wsTab === "chat" && nb) nb.scrollTop = nb.scrollHeight;
    renderGuide(key);
  }

  // ---------- Events ----------
  function onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    const { parts } = parse();
    const o = parts[0] === "order" ? getOrder(parts[1]) : null;
    switch (act) {
      case "reset":
        try { localStorage.removeItem("vh-proto"); } catch (err) {}
        S = freshState(); current = { key: "" }; go("#/"); render(); VH.toast(t("Demo dimulai ulang", "Demo restarted"));
        break;
      case "cat": S.search.cat = el.dataset.cat; save(); go("#/search"); break;
      case "setcat": S.search.cat = el.dataset.cat; save(); render(true); break;
      case "toggle-avail": S.search.onlyAvail = !S.search.onlyAvail; save(); render(true); break;
      case "clear-filters": Object.assign(S.search, { q: "", cat: "", tier: "", minRating: 0, onlyAvail: false }); save(); render(); break;
      case "fav": {
        e.preventDefault();
        const id = el.dataset.id;
        S.favs = S.favs.includes(id) ? S.favs.filter((x) => x !== id) : [...S.favs, id];
        save(); render(true);
        VH.toast(S.favs.includes(id) ? t("Disimpan ke favorit", "Saved to favourites") : t("Dihapus dari favorit", "Removed from favourites"));
        break;
      }
      case "ctab": creatorTab = el.dataset.tab; render(true); break;
      case "port": portSel = +el.dataset.i; render(true); break;
      case "prechat": VH.toast(t("Di prototipe ini, chat terbuka di workspace setelah memesan.", "In this prototype, chat opens in the workspace after booking.")); break;
      case "blocked": e.preventDefault(); VH.toast(t("Pilih tanggal saat kreator tersedia.", "Pick a date when the creator is available.")); break;
      case "pay":
        el.disabled = true; el.textContent = t("Memproses…", "Processing…");
        setTimeout(() => { paySheet = true; render(true); }, 700);
        break;
      case "open-ws": { const id = createOrder(); paySheet = false; go("#/order/" + id); break; }
      case "wtab": wsTab = el.dataset.tab; showRevForm = false; render(); break;
      case "advance": {
        const c = creator(o.creatorId);
        if (o.stage === 0) {
          o.stage = 1;
          o.messages.push({ from: "sys", text: { id: c.name + " menandai pemotretan selesai.", en: c.name + " marked the shoot as completed." } });
          pushNotif({ type: "order", orderId: o.id, title: { id: "Pemotretan selesai", en: "Shoot completed" }, body: { id: "Kreator sedang mengedit hasil.", en: "The creator is editing your result." } });
        } else if (o.stage === 1) {
          o.stage = 2;
          o.messages.push({ from: "them", text: { id: "Hasil versi " + o.version + " sudah saya unggah di tab File ya, Kak.", en: "Version " + o.version + " is uploaded in the Files tab." }, time: "16:20" });
          pushNotif({ type: "order", orderId: o.id, title: { id: "Kreator mengirim hasil", en: "The creator delivered the result" }, body: { id: "Setujui dalam 3 hari, atau otomatis disetujui.", en: "Approve within 3 days, or it's approved automatically." } });
          wsTab = "files";
        }
        save(); render();
        break;
      }
      case "rev": showRevForm = !showRevForm; render(true); break;
      case "approve": {
        const c = creator(o.creatorId);
        o.stage = 4;
        o.messages.push({ from: "sys", text: { id: "Hasil disetujui. " + VH.rp(o.total) + " diteruskan dari escrow ke " + c.name + ".", en: "Result approved. " + VH.rp(o.total) + " released from escrow to " + c.name + "." } });
        pushNotif({ type: "order", orderId: o.id, title: { id: "Dana diteruskan ke kreator", en: "Paid out to the creator" }, body: { id: "Pesanan #" + o.id + " selesai.", en: "Booking #" + o.id + " is complete." } });
        save(); render(true);
        VH.toast(t("Hasil disetujui, dana diteruskan ke kreator", "Result approved, payment released to the creator"));
        break;
      }
      case "star": rateTmp = +el.dataset.n; render(true); break;
      case "rate": o.rated = rateTmp; save(); render(true); VH.toast(t("Ulasan terkirim", "Review submitted")); break;
      case "dl": VH.toast(t("Prototipe: dokumen PDF akan diunduh di aplikasi sebenarnya.", "Prototype: the PDF would download in the real app.")); break;
      case "otab": ordTab = el.dataset.tab; render(); break;
      case "ntab": notifTab = el.dataset.tab; render(); break;
      case "readall": S.notifs.forEach((n) => (n.read = true)); save(); render(true); break;
      case "notif": {
        const n = S.notifs.find((x) => x.id === el.dataset.id);
        n.read = true; save();
        if (n.orderId && getOrder(n.orderId)) go("#/order/" + n.orderId); else render(true);
        break;
      }
      case "na": VH.toast(t("Menu ini belum tersedia di prototipe.", "This menu isn't available in the prototype.")); break;
    }
  }

  function onChange(e) {
    const el = e.target;
    if (el.dataset.filter) {
      const k = el.dataset.filter;
      S.search[k] = k === "minRating" ? +el.value : el.value;
      save(); render(true);
    } else if (el.dataset.bk) {
      const b = S.booking;
      const k = el.dataset.bk;
      if (k === "addon") b.addons = el.checked ? [...b.addons, el.value] : b.addons.filter((x) => x !== el.value);
      else if (k === "date") { if (el.value) b.date = el.value; }
      else b[k] = el.value;
      save(); render(true);
    }
  }

  const PHONE_RE = /((\+?62|0)8\d{7,})|wa\.me|whats\s?app|\bwa\b/i;
  const REPLIES = [
    { id: "Siap, Kak. Sudah saya catat.", en: "Got it, noted." },
    { id: "Baik, nanti saya sesuaikan di hasil akhirnya.", en: "Sure, I'll adjust that in the final cut." },
    { id: "Noted! Saya datang 30 menit sebelum acara mulai.", en: "Noted! I'll arrive 30 minutes before it starts." },
  ];
  function onSubmit(e) {
    const form = e.target.closest("[data-form]");
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const data = Object.fromEntries(new FormData(form));
    if (kind === "home-search" || kind === "search") {
      S.search.q = data.q || ""; save();
      if (kind === "home-search") go("#/search"); else render();
    } else if (kind === "promo") {
      const code = (data.code || "").trim().toUpperCase();
      if (!code) { S.booking.promo = ""; render(true); return; }
      if (code === "VHBARU") { S.booking.promo = code; save(); render(true); VH.toast(t("Voucher Rp 100.000 dipakai", "Rp 100,000 voucher applied")); }
      else VH.toast(t("Kode " + code + " tidak dikenali. Coba VHBARU.", "Code " + code + " isn't recognised. Try VHBARU."));
    } else if (kind === "chat") {
      const text = (data.m || "").trim();
      if (!text) return;
      const { parts } = parse();
      const o = getOrder(parts[1]);
      const now = new Date();
      o.messages.push({ from: "me", text, time: now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0") });
      if (PHONE_RE.test(text)) {
        o.messages.push({ from: "warn", text: { id: "Simpan chat dan pembayaran di VisualHub. Transaksi di luar aplikasi tidak dilindungi escrow maupun perlindungan pembatalan.", en: "Keep chat and payment on VisualHub. Deals made outside the app aren't covered by escrow or cancellation protection." } });
      }
      save(); typing = true; render();
      const reply = REPLIES[o.messages.filter((m) => m.from === "me").length % REPLIES.length];
      setTimeout(() => {
        typing = false;
        o.messages.push({ from: "them", text: reply, time: now.getHours().toString().padStart(2, "0") + ":" + (now.getMinutes() + 1).toString().padStart(2, "0") });
        save();
        if (current.key === "order" && current.arg === o.id && wsTab === "chat") render();
        setTimeout(() => { const inp = document.querySelector('.composer input'); if (inp) inp.focus(); }, 0);
      }, 1300);
      setTimeout(() => { const inp = document.querySelector('.composer input'); if (inp) inp.focus(); }, 0);
    } else if (kind === "revision") {
      const { parts } = parse();
      const o = getOrder(parts[1]);
      o.revisionsUsed += 1; o.version += 1; o.stage = 1; showRevForm = false;
      o.messages.push({ from: "me", text: t("Permintaan revisi: ", "Revision request: ") + data.note });
      o.messages.push({ from: "them", text: { id: "Siap, revisinya saya kerjakan. Versi " + o.version + " menyusul.", en: "On it. Version " + o.version + " is coming." }, time: "17:05" });
      save(); wsTab = "chat"; render();
      VH.toast(t("Permintaan revisi terkirim", "Revision request sent"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const scr = $screen();
    scr.addEventListener("click", onClick);
    document.getElementById("guide").addEventListener("click", onClick);
    scr.addEventListener("change", onChange);
    scr.addEventListener("submit", onSubmit);
    window.addEventListener("hashchange", () => { render(); document.body.classList.remove("show-guide"); });
    const gt = document.getElementById("guideToggle");
    gt.addEventListener("click", () => {
      const on = document.body.classList.toggle("show-guide");
      gt.setAttribute("aria-expanded", String(on));
    });
    render();
  });
  document.addEventListener("langchange", () => { if (current.key) render(true); });
})();
