/* VisualHub — landing page */
(function () {
  const VH = window.VH;

  const SPECS = [
    { type: "graduation", id: "Wisuda", en: "Graduation" },
    { type: "campus", id: "Acara kampus", en: "Campus events" },
    { type: "product", id: "Foto produk", en: "Product shoots" },
    { type: "concert", id: "Konser", en: "Concerts" },
    { type: "wedding", id: "Pernikahan", en: "Weddings" },
    { type: "corporate", id: "Korporat", en: "Corporate" },
  ];

  function renderHero() {
    const el = document.getElementById("heroBA");
    const pos = el.querySelector(".ba-range")?.value || 38;
    el.innerHTML = VH.baMarkup(() => VH.scene("graduation"), { pos });
  }

  function renderSpecs() {
    document.getElementById("specGrid").innerHTML = SPECS.map(
      (s) =>
        '<a class="spec" href="app.html#/search?cat=' + s.type + '">' +
        '<span class="spec-img">' + VH.scene(s.type) + "</span>" +
        '<span class="spec-name">' + VH.t(s.id, s.en) + "</span></a>"
    ).join("");
  }

  function initSearch() {
    const form = document.getElementById("heroSearch");
    const date = form.querySelector('[name="date"]');
    const d = new Date();
    d.setDate(d.getDate() + 14);
    date.min = new Date().toISOString().slice(0, 10);
    date.value = d.toISOString().slice(0, 10);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const p = new URLSearchParams(new FormData(form));
      location.href = "app.html#/search?" + p.toString();
    });
  }

  function initWaitlist() {
    const form = document.getElementById("waitlist");
    const err = document.getElementById("waitlistError");
    const done = document.getElementById("waitlistDone");

    document.querySelectorAll('[data-role="creator"]').forEach((a) =>
      a.addEventListener("click", () => {
        form.querySelector('input[value="creator"]').checked = true;
      })
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let msg = "";
      if (!data.name.trim()) msg = VH.t("Isi nama Anda.", "Enter your name.");
      else if (!/^\S+@\S+\.\S+$/.test(data.email)) msg = VH.t("Masukkan alamat email yang valid, misalnya nama@email.com.", "Enter a valid email address, such as name@email.com.");
      if (msg) {
        err.textContent = msg;
        err.hidden = false;
        return;
      }
      err.hidden = true;
      try {
        const list = JSON.parse(localStorage.getItem("vh-waitlist") || "[]");
        list.push({ ...data, at: new Date().toISOString() });
        localStorage.setItem("vh-waitlist", JSON.stringify(list));
      } catch (e2) {}
      const first = data.name.trim().split(" ")[0];
      const roleMsg = {
        creator: VH.t("Kami akan mengabari Anda saat pendaftaran Founding Creator dibuka.", "We'll let you know when Founding Creator registration opens."),
        org: VH.t("Kami akan mengabari Anda saat akun organisasi dan Event Pass tersedia.", "We'll let you know when organization accounts and the Event Pass are available."),
        client: VH.t("Kami akan mengirim voucher Rp 100 ribu saat VisualHub hadir di " + data.area + ".", "We'll send your Rp 100k voucher when VisualHub launches in " + data.area + "."),
      }[data.role];
      done.innerHTML = "<strong>" + VH.t("Terima kasih, ", "Thanks, ") + first + ".</strong> " + roleMsg;
      done.hidden = false;
      form.querySelector('button[type="submit"]').disabled = true;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHero();
    renderSpecs();
    initSearch();
    initWaitlist();
  });
  document.addEventListener("langchange", () => {
    renderHero();
    renderSpecs();
  });
})();
