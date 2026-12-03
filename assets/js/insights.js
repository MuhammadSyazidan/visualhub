/* VisualHub — research page charts (plain SVG/HTML, hover tooltips, tables alongside) */
(function () {
  const VH = window.VH;
  const t = (a, b) => VH.t(a, b);
  const C = { a: "#2F63B8", b: "#C08636", ink: "#13234A", ink3: "#6E7A96", grid: "#E4EAF5" };
  const num = (v, d) => v.toLocaleString(VH.lang === "en" ? "en-US" : "id-ID", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });

  // ---------- Tooltip ----------
  let tip;
  function showTip(e, html) {
    if (!tip) { tip = document.createElement("div"); tip.className = "tip"; document.body.appendChild(tip); }
    tip.innerHTML = html; tip.style.opacity = 1;
    const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 10);
    tip.style.transform = `translate(${x}px, ${e.clientY - tip.offsetHeight - 12}px)`;
  }
  const hideTip = () => { if (tip) tip.style.opacity = 0; };
  function bindTips(root) {
    root.querySelectorAll("[data-tip]").forEach((el) => {
      el.addEventListener("mousemove", (e) => showTip(e, el.dataset.tip));
      el.addEventListener("mouseleave", hideTip);
    });
  }
  const legend = (items) => items.map(([c, l]) => `<span><i style="background:${c}"></i>${l}</span>`).join("");

  // ---------- 1. Problems (horizontal bars) ----------
  const PROBLEMS = [
    ["a", 45.7, "Keamanan pembayaran (takut tertipu)", "Payment safety (fear of scams)"],
    ["b", 37.0, "Aliran klien baru yang stabil", "Steady flow of new clients"],
    ["b", 34.8, "Mengelola jadwal & invoice", "Schedule & invoice management"],
    ["b", 32.6, "Klien membayar tepat waktu", "Clients paying on time"],
    ["a", 30.4, "Komunikasi cepat & jelas", "Fast, clear communication"],
    ["b", 28.3, "Harga wajar (tidak ditekan)", "Fair price (no low-balling)"],
    ["a", 23.9, "Menemukan portofolio yang cocok", "Finding a matching portfolio"],
    ["a", 23.9, "Harga transparan", "Transparent pricing"],
    ["a", 21.7, "Kepastian jadwal", "Schedule certainty"],
    ["b", 19.6, "Eksposur portofolio", "Portfolio exposure"],
  ];
  function probChart() {
    const max = 50;
    document.getElementById("probLegend").innerHTML = legend([[C.a, t("Masalah klien", "Client problem")], [C.b, t("Masalah kreator", "Creator problem")]]);
    const el = document.getElementById("probChart");
    el.innerHTML = PROBLEMS.map(([g, v, id, en]) => {
      const who = g === "a" ? t("Klien", "Clients") : t("Kreator", "Creators");
      return `<div class="bar-row" data-tip="<strong>${t(id, en)}</strong><br>${who}: ${num(v, 1)}%">
        <span class="bar-label">${t(id, en)}</span>
        <span class="bar-track"><span class="bar" style="width:${(v / max) * 100}%;background:${C[g]}"></span><span class="bar-val">${num(v, 1)}%</span></span></div>`;
    }).join("");
    bindTips(el);
  }

  // ---------- 2. Scenarios ----------
  function scenChart() {
    const data = [[t("Pesimis", "Pessimistic"), 8087], [t("Dasar", "Base"), 15473], [t("Optimis", "Optimistic"), 22527]];
    const max = 25000, be = 19523;
    const el = document.getElementById("scenChart");
    el.innerHTML = `<div class="ref" style="left:calc(var(--lab) + 12px + (100% - var(--lab) - 82px) * ${be / max})"><span>${t("Titik impas", "Break-even")} ${num(be)}</span></div>` +
      data.map(([l, v]) => `<div class="bar-row" data-tip="<strong>${l}</strong><br>${num(v)} ${t("pesanan", "bookings")}">
        <span class="bar-label">${l}</span><span class="bar-track"><span class="bar" style="width:${(v / max) * 100}%;background:${C.a}"></span><span class="bar-val">${num(v)}</span></span></div>`).join("");
    bindTips(el);
  }

  // ---------- 3. Financials (grouped bars, SVG) ----------
  function finChart() {
    const rows = [[t("Tahun 1", "Year 1"), 3.16, -0.66], [t("Tahun 2", "Year 2"), 12.49, 3.52], [t("Tahun 3", "Year 3"), 23.71, 8.02]];
    document.getElementById("finLegend").innerHTML = legend([[C.a, t("Pendapatan komisi", "Commission revenue")], [C.b, t("Laba bersih", "Net profit")]]);
    const W = 560, H = 320, pl = 40, pr = 10, pt = 20, pb = 34;
    const min = -5, max = 30;
    const y = (v) => pt + ((max - v) / (max - min)) * (H - pt - pb);
    const gw = (W - pl - pr) / rows.length, bw = 44, gap = 4;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("Pendapatan dan laba bersih tiga tahun, dalam miliar rupiah", "Revenue and net profit over three years, in Rp billion")}">`;
    for (let v = min; v <= max; v += 5) {
      s += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 0 ? "#A9B4CC" : C.grid}" stroke-width="${v === 0 ? 1.5 : 1}"/>`;
      s += `<text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" class="ax">${v}</text>`;
    }
    rows.forEach(([lab, rev, np], i) => {
      const cx = pl + gw * i + gw / 2;
      [[rev, C.a, t("Pendapatan", "Revenue")], [np, C.b, t("Laba bersih", "Net profit")]].forEach(([v, col, name], j) => {
        const x = cx - bw - gap / 2 + j * (bw + gap);
        const top = Math.min(y(v), y(0)), h = Math.max(2, Math.abs(y(v) - y(0)));
        const r = 4;
        const path = v >= 0
          ? `M${x},${top + h}V${top + r}q0,-${r} ${r},-${r}h${bw - 2 * r}q${r},0 ${r},${r}V${top + h}z`
          : `M${x},${top}V${top + h - r}q0,${r} ${r},${r}h${bw - 2 * r}q${r},0 ${r},-${r}V${top}z`;
        s += `<g class="hit" data-tip="<strong>${lab}</strong><br>${name}: Rp ${num(v, 2)} ${t("miliar", "billion")}"><rect x="${x - 2}" y="${pt}" width="${bw + 4}" height="${H - pt - pb}" fill="transparent"/><path d="${path}" fill="${col}"/></g>`;
        s += `<text x="${x + bw / 2}" y="${v >= 0 ? y(v) - 6 : y(v) + 14}" text-anchor="middle" class="val">${num(v, 1)}</text>`;
      });
      s += `<text x="${cx}" y="${H - 10}" text-anchor="middle" class="ax">${lab}</text>`;
    });
    s += "</svg>";
    const el = document.getElementById("finChart");
    el.innerHTML = s;
    bindTips(el);
  }

  // ---------- 4. Joint space map ----------
  function mapChart() {
    const opts = [
      ["VisualHub", 0.86, 0.85, true],
      ["Fastwork", 0.2, 0.62], [t("Rekomendasi mulut ke mulut", "Word-of-mouth referral"), 0.24, 0.55],
      ["SweetEscape", 0.58, 0.5, false, "l"], ["Bridestory", 0.36, 0.38], [t("Cari di Instagram / WhatsApp", "Instagram / WhatsApp search"), 0.28, 0.2],
    ];
    const segs = [
      [t("Pencari keamanan", "Security seekers"), 30.4, 0.55, 0.88, "l"],
      [t("Pencari portofolio", "Portfolio seekers"), 19.6, 0.6, 0.72, "l"],
      [t("Pencari kemudahan", "Convenience seekers"), 37.0, 0.8, 0.65, "b"],
      [t("Pencari harga", "Price seekers"), 13.0, 0.84, 0.46, "b"],
    ];
    const W = 560, H = 440, p = 40;
    const X = (v) => p + v * (W - 2 * p), Y = (v) => H - p - v * (H - 2 * p);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("Peta posisi: kepercayaan terhadap transparansi harga", "Positioning map: trust against price transparency")}">`;
    s += `<rect x="${p}" y="${p}" width="${W - 2 * p}" height="${H - 2 * p}" fill="#F7F9FD" stroke="${C.grid}"/>`;
    s += `<line x1="${W / 2}" x2="${W / 2}" y1="${p}" y2="${H - p}" stroke="${C.grid}"/><line x1="${p}" x2="${W - p}" y1="${H / 2}" y2="${H / 2}" stroke="${C.grid}"/>`;
    segs.forEach(([l, pct, x, y, pos]) => {
      const r = 6 + pct * 0.85;
      s += `<g class="hit" data-tip="<strong>${l}</strong><br>${num(pct, 1)}% ${t("responden", "of respondents")}"><circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${C.b}" fill-opacity=".28" stroke="${C.b}" stroke-width="1.5"/></g>`;
      s += pos === "l"
        ? `<text x="${X(x) - r - 6}" y="${Y(y) + 4}" text-anchor="end" class="seg">${l} ${num(pct, 1)}%</text>`
        : `<text x="${X(x)}" y="${Y(y) + r + 14}" text-anchor="middle" class="seg">${l} ${num(pct, 1)}%</text>`;
    });
    opts.forEach(([l, x, y, hero, side]) => {
      s += `<g class="hit" data-tip="<strong>${l}</strong>"><circle cx="${X(x)}" cy="${Y(y)}" r="${hero ? 9 : 6}" fill="${hero ? "#224178" : C.a}" stroke="#fff" stroke-width="2"/>${hero ? `<circle cx="${X(x)}" cy="${Y(y)}" r="14" fill="none" stroke="${C.b}" stroke-width="2"/>` : ""}</g>`;
      const left = hero || side === "l";
      s += `<text x="${X(x) + (hero ? -18 : left ? -10 : 10)}" y="${Y(y) + (hero ? -16 : 4)}" text-anchor="${left ? "end" : "start"}" class="${hero ? "hero" : "lab"}">${l}</text>`;
    });
    s += `<text x="${W - p}" y="${H - 12}" text-anchor="end" class="ax">${t("Transparansi harga & kemudahan pesan →", "Price transparency & ease of booking →")}</text>`;
    s += `<text transform="translate(16 ${H - p}) rotate(-90)" class="ax">${t("Kepercayaan & keamanan transaksi →", "Trust & transaction security →")}</text>`;
    s += "</svg>";
    const el = document.getElementById("mapChart");
    el.innerHTML = s;
    bindTips(el);
  }

  function all() { probChart(); scenChart(); finChart(); mapChart(); }
  document.addEventListener("DOMContentLoaded", all);
  document.addEventListener("langchange", () => { if (document.getElementById("probChart")) all(); });
})();
