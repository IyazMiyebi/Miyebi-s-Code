/*
 * Flags for the picture round, drawn here as SVG (no image files, nothing to download).
 * GN.flags.svg("ng") gives the flag; GN.flags.list is every flag, for the editor.
 * Proportions follow each country's official flag; colours are the usual web values.
 */
(function () {
  const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  // Five-pointed star: centre, outer radius, which way the first point faces (degrees, -90 = up).
  const star = (cx, cy, r, fill, turn = -90) => {
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const rad = ((turn + k * 36) * Math.PI) / 180, d = k % 2 ? r * 0.382 : r;
      pts.push((cx + d * Math.cos(rad)).toFixed(3) + "," + (cy + d * Math.sin(rad)).toFixed(3));
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
  };
  // Stripes of equal size, side by side (v) or one above the other (h).
  const v = (w, h, cs) => cs.map((c, i) => rect((w / cs.length) * i, 0, w / cs.length + 0.01, h, c)).join("");
  const hz = (w, h, cs) => cs.map((c, i) => rect(0, (h / cs.length) * i, w, h / cs.length + 0.01, c)).join("");
  // A Nordic cross: background, cross colour, cross start and thickness (x and y).
  const nordic = (w, h, bg, c, x, y, t) => rect(0, 0, w, h, bg) + rect(x, 0, t, h, c) + rect(0, y, w, t, c);

  const FLAGS = {
    ng: ["Nigeria", 24, 12, () => v(24, 12, ["#008751", "#ffffff", "#008751"])],
    fr: ["France", 30, 20, () => v(30, 20, ["#002395", "#ffffff", "#ed2939"])],
    it: ["Italy", 30, 20, () => v(30, 20, ["#009246", "#ffffff", "#ce2b37"])],
    ie: ["Ireland", 24, 12, () => v(24, 12, ["#169b62", "#ffffff", "#ff883e"])],
    ci: ["Côte d'Ivoire", 30, 20, () => v(30, 20, ["#f77f00", "#ffffff", "#009e60"])],
    be: ["Belgium", 30, 26, () => v(30, 26, ["#000000", "#fdda24", "#ef3340"])],
    ml: ["Mali", 30, 20, () => v(30, 20, ["#14b53a", "#fcd116", "#ce1126"])],
    sn: ["Senegal", 30, 20, () => v(30, 20, ["#00853f", "#fdef42", "#e31b23"]) + star(15, 10, 3.4, "#00853f")],
    cm: ["Cameroon", 30, 20, () => v(30, 20, ["#007a5e", "#ce1126", "#fcd116"]) + star(15, 10, 3.4, "#fcd116")],
    de: ["Germany", 25, 15, () => hz(25, 15, ["#000000", "#dd0000", "#ffce00"])],
    nl: ["Netherlands", 30, 20, () => hz(30, 20, ["#ae1c28", "#ffffff", "#21468b"])],
    gh: ["Ghana", 30, 20, () => hz(30, 20, ["#ce1126", "#fcd116", "#006b3f"]) + star(15, 10, 3.3, "#000000")],
    ua: ["Ukraine", 30, 20, () => hz(30, 20, ["#0057b7", "#ffd700"])],
    pl: ["Poland", 32, 20, () => hz(32, 20, ["#ffffff", "#dc143c"])],
    id: ["Indonesia", 30, 20, () => hz(30, 20, ["#ce1126", "#ffffff"])],
    co: ["Colombia", 30, 20, () => rect(0, 0, 30, 10, "#fcd116") + rect(0, 10, 30, 5, "#003893") + rect(0, 15, 30, 5, "#ce1126")],
    th: ["Thailand", 30, 20, () => rect(0, 0, 30, 20, "#a51931") + rect(0, 20 / 6, 30, 20 * 4 / 6, "#f4f5f8") + rect(0, 20 / 3, 30, 20 / 3, "#2d2a4a")],
    jp: ["Japan", 30, 20, () => rect(0, 0, 30, 20, "#ffffff") + `<circle cx="15" cy="10" r="6" fill="#bc002d"/>`],
    bd: ["Bangladesh", 10, 6, () => rect(0, 0, 10, 6, "#006a4e") + `<circle cx="4.5" cy="3" r="2" fill="#f42a41"/>`],
    vn: ["Vietnam", 30, 20, () => rect(0, 0, 30, 20, "#da251d") + star(15, 10, 6, "#ffff00")],
    se: ["Sweden", 16, 10, () => nordic(16, 10, "#006aa7", "#fecc02", 5, 4, 2)],
    dk: ["Denmark", 37, 28, () => nordic(37, 28, "#c8102e", "#ffffff", 12, 12, 4)],
    fi: ["Finland", 18, 11, () => nordic(18, 11, "#ffffff", "#002f6c", 5, 4, 3)],
    no: ["Norway", 22, 16, () => nordic(22, 16, "#ba0c2f", "#ffffff", 6, 6, 4) + rect(7, 0, 2, 16, "#00205b") + rect(0, 7, 22, 2, "#00205b")],
    ch: ["Switzerland", 32, 32, () => rect(0, 0, 32, 32, "#da291c") + rect(13, 6, 6, 20, "#ffffff") + rect(6, 13, 20, 6, "#ffffff")],
    gr: ["Greece", 27, 18, () => hz(27, 18, ["#0d5eaf", "#fff", "#0d5eaf", "#fff", "#0d5eaf", "#fff", "#0d5eaf", "#fff", "#0d5eaf"])
      + rect(0, 0, 10, 10, "#0d5eaf") + rect(4, 0, 2, 10, "#ffffff") + rect(0, 4, 10, 2, "#ffffff")],
    tr: ["Turkey", 30, 20, () => rect(0, 0, 30, 20, "#e30a17") + `<circle cx="10" cy="10" r="5" fill="#ffffff"/><circle cx="11.25" cy="10" r="4" fill="#e30a17"/>`
      + star(17, 10, 2.5, "#ffffff", 180)],
    jm: ["Jamaica", 24, 12, () => rect(0, 0, 24, 12, "#009b3a")
      + `<polygon points="0,0 12,6 0,12" fill="#000000"/><polygon points="24,0 12,6 24,12" fill="#000000"/>`
      + `<path d="M0,0 L24,12 M24,0 L0,12" stroke="#fed100" stroke-width="2"/>`]
  };

  GN.flags = {
    list: Object.entries(FLAGS).map(([code, f]) => ({ code, name: f[0] })).sort((a, b) => a.name.localeCompare(b.name)),
    has: (code) => Object.prototype.hasOwnProperty.call(FLAGS, String(code || "").toLowerCase()),
    name: (code) => (GN.flags.has(code) ? FLAGS[String(code).toLowerCase()][0] : ""),
    // The flag as an SVG, with a thin edge so white flags show on any background.
    svg(code, label = "A flag") {
      const f = GN.flags.has(code) ? FLAGS[String(code).toLowerCase()] : null;
      if (!f) return `<svg class="flag" viewBox="0 0 30 20" role="img" aria-label="Missing flag"><rect width="30" height="20" fill="#333"/><text x="15" y="12.5" fill="#ccc" font-size="5" text-anchor="middle">?</text></svg>`;
      const [, w, h, draw] = f;
      return `<svg class="flag" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet"><clipPath id="fc-${code}"><rect width="${w}" height="${h}"/></clipPath><g clip-path="url(#fc-${code})">${draw()}</g></svg>`;
    }
  };
})();
