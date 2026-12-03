/* VisualHub — illustrated "photos" for portfolios (SVG, no external images).
   Each call returns a fresh SVG string with unique gradient ids. */
(function () {
  const VH = (window.VH = window.VH || {});
  let uid = 0;

  function crowd(y, color, count, seed) {
    let s = "";
    for (let i = 0; i < count; i++) {
      const x = (i * 400) / (count - 1) + ((i * 37 + seed * 13) % 17) - 8;
      const r = 14 + ((i * 7 + seed) % 6);
      s += '<circle cx="' + x + '" cy="' + (y - r * 0.9) + '" r="' + r * 0.62 + '" fill="' + color + '"/>';
      s += '<rect x="' + (x - r) + '" y="' + (y - r * 0.35) + '" width="' + r * 2 + '" height="60" rx="' + r * 0.8 + '" fill="' + color + '"/>';
    }
    return s;
  }

  const scenes = {
    graduation(id) {
      return (
        '<defs><linearGradient id="s' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3F8F"/><stop offset=".55" stop-color="#E0795A"/><stop offset="1" stop-color="#F7C873"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#s' + id + ')"/>' +
        '<circle cx="300" cy="176" r="34" fill="#FFE2A8" opacity=".9"/>' +
        '<path d="M40 210V150h40v-20h60v20h40v60zM210 210v-70l50-30 50 30v70z" fill="#2B2350" opacity=".85"/>' +
        '<circle cx="260" cy="104" r="14" fill="#2B2350" opacity=".85"/>' +
        '<rect y="205" width="400" height="95" fill="#1E1838"/>' +
        [110, 200, 290].map((x, i) =>
          '<circle cx="' + x + '" cy="' + (196 - i * 4) + '" r="17" fill="#120E24"/>' +
          '<path d="M' + (x - 26) + ' ' + (180 - i * 4) + 'l26-10 26 10-26 10z" fill="#120E24"/>' +
          '<path d="M' + (x - 30) + ' 300v-60q30-36 60 0v60z" fill="#120E24"/>'
        ).join("") +
        '<path d="M150 70l18-7 18 7-18 7z" fill="#120E24" transform="rotate(-18 168 70)"/>' +
        '<path d="M230 50l14-6 14 6-14 6z" fill="#120E24" transform="rotate(22 244 50)"/>'
      );
    },
    concert(id) {
      return (
        '<defs><linearGradient id="b' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB8FF" stop-opacity=".75"/><stop offset="1" stop-color="#7FB8FF" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="m' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5FA2" stop-opacity=".7"/><stop offset="1" stop-color="#FF5FA2" stop-opacity="0"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="#0C1030"/>' +
        '<path d="M60 0l-60 230h140z" fill="url(#b' + id + ')"/>' +
        '<path d="M340 0l-80 230h140z" fill="url(#b' + id + ')"/>' +
        '<path d="M200 0l-70 220h140z" fill="url(#m' + id + ')"/>' +
        '<rect x="0" y="190" width="400" height="16" fill="#1A1F4A"/>' +
        '<circle cx="200" cy="140" r="12" fill="#05071A"/><path d="M182 190v-30q18-16 36 0v30z" fill="#05071A"/>' +
        '<path d="M214 150l20-18" stroke="#05071A" stroke-width="5"/>' +
        crowd(300, "#04061A", 11, 3)
      );
    },
    product(id) {
      return (
        '<defs><radialGradient id="p' + id + '" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#FBE3C4"/><stop offset="1" stop-color="#D98F5C"/></radialGradient>' +
        '<linearGradient id="g' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1F5E4F"/><stop offset=".45" stop-color="#3E9C7F"/><stop offset="1" stop-color="#16473B"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#p' + id + ')"/>' +
        '<ellipse cx="200" cy="262" rx="120" ry="18" fill="#B5683A" opacity=".45"/>' +
        '<rect x="110" y="215" width="180" height="48" fill="#F3D2AE"/><ellipse cx="200" cy="215" rx="90" ry="14" fill="#FBE7CF"/>' +
        '<rect x="170" y="110" width="60" height="105" rx="12" fill="url(#g' + id + ')"/>' +
        '<rect x="184" y="84" width="32" height="30" rx="5" fill="#16473B"/>' +
        '<rect x="176" y="150" width="48" height="34" rx="3" fill="#F7EFE3"/>' +
        '<rect x="178" y="118" width="7" height="88" rx="3" fill="#FFFFFF" opacity=".35"/>' +
        '<path d="M300 215q-10-60 30-90q-6 50-30 90zM96 215q-4-48-40-70q2 44 40 70z" fill="#3E7D55"/>'
      );
    },
    wedding(id) {
      return (
        '<defs><linearGradient id="w' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E6EC"/><stop offset="1" stop-color="#E9C9B3"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#w' + id + ')"/>' +
        '<path d="M110 300V140a90 90 0 0 1 180 0v160" fill="none" stroke="#8DAA7F" stroke-width="14"/>' +
        [[110, 150], [118, 110], [140, 76], [172, 56], [208, 52], [244, 62], [272, 88], [288, 124], [290, 168]]
          .map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (11 + (i % 3) * 3) + '" fill="' + ["#F2A7B8", "#FFFFFF", "#E98AA0"][i % 3] + '"/>').join("") +
        '<rect y="250" width="400" height="50" fill="#CFAF95"/>' +
        '<circle cx="178" cy="160" r="14" fill="#3A2A2A"/><path d="M160 300l6-120q12-10 24 0l6 120z" fill="#2E2A3A"/>' +
        '<circle cx="224" cy="164" r="13" fill="#5B3B30"/><path d="M200 300q8-90 24-120q16 30 26 120z" fill="#FFFFFF"/>'
      );
    },
    corporate(id) {
      return (
        '<defs><linearGradient id="c' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2C55"/><stop offset="1" stop-color="#0E1834"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#c' + id + ')"/>' +
        '<rect x="90" y="40" width="220" height="120" rx="6" fill="#2F5FB8"/>' +
        '<path d="M110 140l40-30 30 18 40-44 40 26 30-20" fill="none" stroke="#F2C26B" stroke-width="6" stroke-linejoin="round"/>' +
        '<rect x="0" y="180" width="400" height="20" fill="#24386A"/>' +
        '<rect x="300" y="150" width="34" height="40" fill="#3A4E82"/><circle cx="317" cy="136" r="10" fill="#0A1228"/>' +
        crowd(300, "#060C20", 9, 5)
      );
    },
    portrait(id) {
      return (
        '<defs><radialGradient id="r' + id + '" cx=".3" cy=".3" r="1"><stop offset="0" stop-color="#5DA0C9"/><stop offset="1" stop-color="#1E3D5C"/></radialGradient></defs>' +
        '<rect width="400" height="300" fill="url(#r' + id + ')"/>' +
        [[60, 60, 30, "#FFD58A"], [330, 80, 22, "#FFFFFF"], [80, 230, 18, "#9CE0FF"], [340, 240, 34, "#FFC07A"], [260, 40, 14, "#FFFFFF"]]
          .map((b) => '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + b[3] + '" opacity=".35"/>').join("") +
        '<circle cx="200" cy="130" r="48" fill="#C98A64"/><path d="M152 118q4-62 50-62q48 2 48 66q-14-30-48-34q-34 4-50 30z" fill="#2B1C17"/>' +
        '<path d="M100 300q10-100 100-100t100 100z" fill="#E8E2D6"/><path d="M178 200h44l-22 36z" fill="#C98A64"/>'
      );
    },
    campus(id) {
      return (
        '<defs><linearGradient id="k' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0F0"/><stop offset="1" stop-color="#E6F5FB"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#k' + id + ')"/>' +
        '<rect x="70" y="40" width="260" height="56" rx="6" fill="#F2B640"/><rect x="90" y="58" width="150" height="10" rx="5" fill="#1E3A78"/><rect x="90" y="74" width="100" height="8" rx="4" fill="#1E3A78" opacity=".6"/>' +
        '<path d="M20 200l50-50 50 50zM280 200l50-50 50 50z" fill="#E0564B"/><rect x="30" y="200" width="80" height="40" fill="#F4F0E8"/><rect x="290" y="200" width="80" height="40" fill="#F4F0E8"/>' +
        '<rect y="236" width="400" height="64" fill="#7FBF6A"/>' +
        crowd(300, "#203A6E", 10, 2)
      );
    },
  };

  VH.sceneTypes = Object.keys(scenes);
  /** Returns an SVG string of the given scene type. */
  VH.scene = function (type) {
    const id = "v" + ++uid;
    const body = (scenes[type] || scenes.portrait)(id);
    return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + "</svg>";
  };
})();
