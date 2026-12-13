/*
 * The show's own web address, and moving to it from the old one.
 *
 * Saved nights, the Hall of Fame and question packs live in the browser, per web
 * address, so they don't follow the show to a new address by themselves. On the old
 * address (GitHub Pages) a banner offers to bring them along: one tap packs them into
 * the link itself (after "#move=", which never leaves the browser), opens the new
 * address, and the new address adds them to whatever it already has. Nothing is
 * uploaded anywhere.
 */
(function () {
  const HOME = "https://playhuddl.com/";
  const OLD_HOSTS = ["iyazmiyebi.github.io"];
  const KEY = "#move=";
  // What moves: lists are merged item by item, the draft only fills an empty slot.
  const LISTS = ["gn.nights.v1", "gn.fame.v1", "gn.packs.v1"];
  const SINGLES = ["gn.draft.v1"];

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
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  }
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  const Site = (GN.site = {
    HOME,
    isOld: () => OLD_HOSTS.includes(location.hostname),

    // Everything worth keeping from this browser, or null when there's nothing.
    saved() {
      const out = {};
      LISTS.forEach((k) => { const v = get(k); if (Array.isArray(v) && v.length) out[k] = v; });
      SINGLES.forEach((k) => { const v = get(k); if (v) out[k] = v; });
      return Object.keys(out).length ? out : null;
    },

    async moveLink() {
      const data = Site.saved();
      if (!data) return HOME;
      const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, data }));
      const body = canSqueeze ? "z" + toB64(await pipe(bytes, new CompressionStream("deflate-raw"))) : "j" + toB64(bytes);
      return HOME + KEY + body;
    },

    // Adds what came in a move link to this browser. Returns how many things were new.
    async take(hash) {
      const text = hash.slice(KEY.length);
      let bytes = fromB64(text.slice(1));
      if (text[0] === "z") bytes = await pipe(bytes, new DecompressionStream("deflate-raw"));
      const { data } = JSON.parse(new TextDecoder().decode(bytes));
      let added = 0;
      LISTS.forEach((k) => {
        if (!Array.isArray(data[k])) return;
        const have = Array.isArray(get(k)) ? get(k) : [];
        const seen = new Set(have.map((x) => (x && x.id) || JSON.stringify(x)));
        const fresh = data[k].filter((x) => !seen.has((x && x.id) || JSON.stringify(x)));
        if (fresh.length && put(k, have.concat(fresh))) added += fresh.length;
      });
      SINGLES.forEach((k) => { if (data[k] && !get(k) && put(k, data[k])) added++; });
      return added;
    }
  });

  // Arriving at the new address with saved things in the link.
  if (location.hash.startsWith(KEY)) {
    const hash = location.hash;
    history.replaceState(null, "", location.pathname + location.search);
    Site.take(hash).then(
      (n) => {
        document.dispatchEvent(new CustomEvent("gn:fame-change"));
        const say = () => GN.ui && GN.ui.toast(n ? `Brought over ${n} saved ${n === 1 ? "thing" : "things"} from the old address.` : "Everything from the old address was already here.", 7000);
        document.readyState === "complete" ? say() : window.addEventListener("load", say);
      },
      () => window.addEventListener("load", () => GN.ui && GN.ui.toast("That move link was cut short. Open the old address and tap Move again.", 8000))
    );
  }

  // On the old address: point the host to the new one. Player and remote phones are
  // left alone, so a game already running there carries on.
  if (Site.isOld() && GN.role === "show") {
    window.addEventListener("load", () => {
      const bar = document.createElement("div");
      bar.className = "moved";
      bar.setAttribute("role", "status");
      const name = HOME.replace(/^https:\/\//, "").replace(/\/$/, "");
      bar.innerHTML = `<span>Games Night is now <b>Huddl</b>, at its own address: <b>${name}</b></span>` +
        `<button class="btn" type="button" data-move>${Site.saved() ? "Move my saved nights there" : "Go there"}</button>` +
        `<button class="moved__x" type="button" aria-label="Hide" data-hide>×</button>`;
      bar.addEventListener("click", async (e) => {
        if (e.target.closest("[data-hide]")) bar.remove();
        if (e.target.closest("[data-move]")) location.href = await Site.moveLink();
      });
      document.body.appendChild(bar);
    });
  }
})();
