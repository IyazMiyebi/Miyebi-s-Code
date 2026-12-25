/*
 * Title screen: the show's name on a rippling liquid surface.
 */
(function () {
  GN.screens = GN.screens || {};

  const FONTS = [
    'italic 400 100px "Instrument Serif"',
    '900 100px "Archivo"',
    '500 20px "JetBrains Mono"'
  ];

  // Draws text one character at a time so letter spacing works in every browser.
  function spaced(ctx, text, x, y, spacing) {
    const chars = [...text];
    const total = chars.reduce((w, c) => w + ctx.measureText(c).width, 0) + spacing * (chars.length - 1);
    let cx = x - total / 2;
    ctx.textAlign = "left";
    for (const c of chars) {
      ctx.fillText(c, cx, y);
      cx += ctx.measureText(c).width + spacing;
    }
  }

  // floor(): where the buttons under the title start, as a share of the height (0 to 1).
  function paint(pack, floor) {
    return function (ctx, w, h) {
      const m = Math.min(w, h);

      // Ground: warm black with a low red-orange sun and a faint violet haze.
      ctx.fillStyle = "#0c0809";
      ctx.fillRect(0, 0, w, h);
      let g = ctx.createRadialGradient(w * 0.72, h * 1.02, 0, w * 0.72, h * 1.02, m * 0.95);
      g.addColorStop(0, "rgba(255,122,48,0.95)");
      g.addColorStop(0.28, "rgba(255,74,28,0.75)");
      g.addColorStop(0.6, "rgba(179,18,46,0.35)");
      g.addColorStop(1, "rgba(179,18,46,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      g = ctx.createRadialGradient(w * 0.12, h * 0.05, 0, w * 0.12, h * 0.05, m * 0.8);
      g.addColorStop(0, "rgba(139,92,255,0.32)");
      g.addColorStop(1, "rgba(139,92,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Fine dot screen, like the ASCII-pixel texture in the reference.
      ctx.fillStyle = "rgba(243,235,225,0.05)";
      const step = Math.max(6, Math.round(m / 140));
      for (let y = step / 2; y < h; y += step) {
        for (let x = (y / step) % 2 ? step / 2 : 0; x < w; x += step) ctx.fillRect(x, y, 1.2, 1.2);
      }

      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#f3ebe1";

      // GAMES NIGHT: heavy condensed grotesk, sized to fill the width.
      // On a tall screen (a phone) it breaks onto two lines.
      const words = (pack.title || "Huddl").replace(/^ultimate\s+/i, "").toUpperCase();
      const lines = w / h < 1 && words.includes(" ") ? words.split(/\s+/) : [words];
      try { ctx.fontStretch = "condensed"; } catch (e) { /* older browsers */ }
      const setBig = (px) => { ctx.font = `900 ${px}px "Archivo", "Arial Narrow", sans-serif`; };
      let size = h * (lines.length > 1 ? 0.2 : 0.3);
      setBig(size);
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      if (widest > w * 0.9) size *= (w * 0.9) / widest;
      const kicker = /^ultimate/i.test(pack.title) ? "Ultimate" : pack.title === GN.defaultPack.title ? "Games night" : "";
      const kick = kicker ? (lines.length > 1 ? 0.75 : 0.62) * (kicker === "Ultimate" ? 1 : 0.6) : 0;

      // Keep the whole stack (mono line, kicker, caps, mono line) clear of the buttons
      // underneath ("Are you ready?", Start the show): lift it, and shrink it if it still won't fit.
      const px0 = Math.max(11, m * 0.022);
      const reach = (lines.length - 1) * 0.9 + 0.72 + kick * 0.62; // caps + kicker above the baseline, per px of size
      const below = px0 * 3.1, over = px0 * 2.5;                   // mono lines under and over the stack
      const ceil = h * 0.08, ground = Math.min(h, h * (floor ? floor() : 1) - m * 0.035);
      let base = h * 0.56 + (lines.length - 1) * size * 0.9 * 0.5;
      if (base + below > ground) {
        const room = ground - ceil - below - over;
        if (size * reach > room) size = Math.max(room / reach, h * 0.05);
        base = ground - below;
      }
      setBig(size);
      ctx.textAlign = "center";
      const lead = size * 0.9;
      lines.forEach((l, i) => ctx.fillText(l, w / 2, base - (lines.length - 1 - i) * lead));
      try { ctx.fontStretch = "normal"; } catch (e) { /* ignore */ }
      const top = base - (lines.length - 1) * lead - size * 0.72; // cap height of the first line

      // A word in italic serif, tucked over the top-left of the caps: "Ultimate" for an
      // "Ultimate …" title, "Games night" over the built-in HUDDL.
      let above = top;
      if (kicker) {
        const s = size * kick;
        const capLeft = w / 2 - ctx.measureText(lines[0]).width / 2; // still in the big font
        ctx.font = `italic 400 ${s}px "Instrument Serif", "Times New Roman", serif`;
        ctx.fillStyle = "#ff4a1c";
        ctx.textAlign = "left";
        ctx.fillText(kicker, capLeft + size * 0.05, top + s * 0.18);
        ctx.fillStyle = "#f3ebe1";
        above = top - s * 0.62;
      }

      // Spaced mono lines above and below, shrunk to fit narrow screens.
      ctx.fillStyle = "rgba(243,235,225,0.78)";
      const monoLine = (text, y) => {
        let px = Math.max(11, m * 0.022);
        for (let i = 0; i < 8; i++) {
          ctx.font = `500 ${px}px "JetBrains Mono", ui-monospace, monospace`;
          const wdt = [...text].reduce((a, c) => a + ctx.measureText(c).width, 0) + px * 0.9 * (text.length - 1);
          if (wdt <= w * 0.9 || px <= 9) break;
          px *= Math.max(0.6, (w * 0.9) / wdt);
        }
        spaced(ctx, text, w / 2, y, px * 0.9);
        return px;
      };
      const px = Math.max(11, m * 0.022);
      monoLine((pack.tagline || "").toUpperCase(), above - px * 1.6);
      monoLine(strap(pack).toUpperCase(), base + px * 2.6);
    };
  }

  // "5 rounds • …" follows tonight's line-up.
  const strap = (pack) => {
    const n = GN.rounds().filter((r) => r.number).length;
    return (pack.strapline || "").replace(/^\d+ rounds?/i, n + (n === 1 ? " round" : " rounds"));
  };

  GN.screens.title = {
    label: "Title",
    mount(root, nav) {
      const pack = GN.store.get().pack;
      root.innerHTML = `
        <canvas class="title__canvas" aria-hidden="true"></canvas>
        <h1 class="sr">${GN.esc(pack.title)}: ${GN.esc(pack.tagline)}. ${GN.esc(strap(pack))}.</h1>
        <div class="title__foot">
          <p class="title__ask">Are you ready?</p>
          <button class="btn btn--big" type="button" data-autofocus data-start>Start the show
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          <div class="title__nights" data-nights hidden></div>
          ${GN.fame.list().length ? `<button type="button" class="chip chip--quiet" data-fame><span aria-hidden="true">🏆</span> Hall of Fame</button>` : ""}
          <button type="button" class="chip chip--quiet" data-install hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 11l4 4 4-4M5 20h14"/></svg> Add to home screen</button>
          <p class="title__hint"><kbd>Space</kbd> next · <kbd>F</kbd> full screen · <kbd>H</kbd> host controls · <kbd>S</kbd> settings</p>
        </div>`;
      root.querySelector("[data-start]").addEventListener("click", () => nav.go("teams"));
      const fameBtn = root.querySelector("[data-fame]");
      if (fameBtn) fameBtn.addEventListener("click", () => nav.go("fame"));

      // Saved game nights: one tap sets up the teams and games and goes to the house rules.
      const nightsEl = root.querySelector("[data-nights]");
      let armed = null;
      function renderNights() {
        const list = GN.nights.list().slice(0, 4);
        nightsEl.hidden = !list.length;
        root.querySelector(".title__foot").classList.toggle("has-nights", list.length > 0);
        nightsEl.innerHTML = list.length ? `<span class="title__nights-k">Or play a saved night</span>` + list.map((n) =>
          `<button type="button" class="chip${armed === n.id ? " is-armed" : ""}" data-night="${n.id}">${armed === n.id ? "Tap again: scores go back to 0" : GN.esc(n.name)}</button>`).join("") : "";
      }
      nightsEl.addEventListener("click", (e) => {
        const b = e.target.closest("[data-night]");
        if (!b) return;
        const id = b.dataset.night;
        if (armed !== id && GN.lineup.inProgress()) { armed = id; renderNights(); nightsEl.querySelector(`[data-night="${id}"]`).focus(); return; }
        const night = GN.nights.load(id);
        if (night) { GN.ui.toast(`Loaded “${night.name}”: ${GN.nights.summary(night)}.`); nav.go("rules"); }
      });
      renderNights();

      // On a phone or tablet (or where the browser offers it), a way to install the app.
      const installBtn = root.querySelector("[data-install]");
      const syncInstall = () => { const k = GN.install.kind(); installBtn.hidden = k === "installed" || (k === "steps" && !GN.touchUI()); };
      installBtn.addEventListener("click", () => GN.install.install());
      document.addEventListener("gn:install-change", syncInstall);
      syncInstall();

      const canvas = root.querySelector("canvas");
      let alive = true;
      const foot = root.querySelector(".title__foot");
      const floor = () => {
        const c = canvas.getBoundingClientRect(), f = foot.getBoundingClientRect();
        return c.height && f.height ? (f.top - c.top) / c.height : 1;
      };
      const fx = GN.fx.liquid(canvas, paint(pack, floor));
      // Redraw when the buttons grow or shrink (saved nights, Hall of Fame, install).
      let footH = foot.offsetHeight;
      const footRO = new ResizeObserver(() => { if (alive && foot.offsetHeight !== footH) { footH = foot.offsetHeight; fx.repaint(); } });
      footRO.observe(foot);
      // Repaint once the fonts are ready, or the title would draw in a fallback face.
      if (document.fonts && document.fonts.load) {
        Promise.all(FONTS.map((f) => document.fonts.load(f))).then(() => alive && fx.repaint()).catch(() => {});
      }
      const unsub = GN.store.subscribe(() => fx.play());
      // A welcome splash in the middle of the title.
      const hello = setTimeout(() => fx.drop(0.5, 0.48), 500);
      return () => { alive = false; footRO.disconnect(); clearTimeout(hello); unsub(); fx.destroy(); document.removeEventListener("gn:install-change", syncInstall); };
    }
  };
})();
