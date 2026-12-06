/*
 * Share a question pack as a link. The link carries only what differs from the
 * built-in questions (squeezed small), after "#pack=", so nothing is uploaded
 * anywhere: the pack lives inside the link itself. Opening the link shows the pack
 * in the editor, ready to use. The part after # never leaves the browser.
 */
(function () {
  const HOME = "https://iyazmiyebi.github.io/Miyebi-s-Code/";
  const KEY = "#pack=";
  const J = JSON.stringify;

  // Bytes <-> URL-safe text.
  const toB64 = (bytes) => {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const fromB64 = (text) => {
    const s = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  };
  const canSqueeze = typeof CompressionStream === "function" && typeof DecompressionStream === "function";
  async function pipe(bytes, stream) {
    const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return new Uint8Array(await res.arrayBuffer());
  }

  /* Only the parts that differ from the built-in pack. A round left as it was is
     left out, and the person opening the link gets the built-in one. */
  function difference(pack) {
    const p = GN.packs.normalize(pack), base = GN.packs.normalize(GN.defaultPack);
    const out = { rounds: [] };
    ["title", "tagline", "strapline"].forEach((k) => { if (p[k] !== base[k]) out[k] = p[k]; });
    if (J(p.houseRules) !== J(base.houseRules)) out.houseRules = p.houseRules;
    const rules = {};
    Object.keys(p.rules).forEach((k) => { if (p.rules[k] !== base.rules[k]) rules[k] = p.rules[k]; });
    if (Object.keys(rules).length) out.rules = rules;
    p.rounds.forEach((r) => {
      const b = base.rounds.find((x) => x.id === r.id);
      if (!b || J(r) !== J(b)) { const c = { ...r }; delete c.number; out.rounds.push(c); }
    });
    return out;
  }

  const S = (GN.share = {
    KEY,
    // The address people open: this page, or the public site when running from a file.
    home: () => (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : HOME),

    async link(pack) {
      const bytes = new TextEncoder().encode(J({ v: 1, pack: difference(pack) }));
      const body = canSqueeze ? "z" + toB64(await pipe(bytes, new CompressionStream("deflate-raw"))) : "j" + toB64(bytes);
      return S.home() + KEY + body;
    },

    /* The pack inside a link (or just its "#pack=…" part). Throws a plain message
       if the link is broken, for example cut short when it was copied. */
    async read(text) {
      const at = String(text || "").indexOf(KEY);
      const body = (at >= 0 ? String(text).slice(at + KEY.length) : String(text)).trim().replace(/[\s.,;)]+$/, "");
      const broken = new Error("That link doesn't work: it may have been cut short when it was copied. Ask for it again, or for the pack as a file.");
      let data;
      try {
        let bytes = fromB64(body.slice(1));
        if (body[0] === "z") {
          if (!canSqueeze) throw new Error("This browser is too old to open shared links. Try an up-to-date Chrome, Safari or Edge.");
          bytes = await pipe(bytes, new DecompressionStream("deflate-raw"));
        } else if (body[0] !== "j") throw broken;
        data = JSON.parse(new TextDecoder().decode(bytes));
      } catch (e) {
        throw e && e.message && e !== broken && /too old/.test(e.message) ? e : broken;
      }
      if (!data || !data.pack || !Array.isArray(data.pack.rounds)) throw broken;
      return GN.packs.normalize(data.pack);
    }
  });
})();
