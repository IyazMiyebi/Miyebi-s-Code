/*
 * Hall of Fame: every game's winners, kept in this browser from night to night.
 * A game is saved when its winner is revealed (replaying the reveal updates the same
 * game, it doesn't add another). Teams count as the same champions when their names
 * match, ignoring capitals and extra spaces.
 */
(function () {
  const KEY = "gn.fame.v1";
  const MAX = 200;
  const keyOf = (name) => String(name || "").trim().replace(/\s+/g, " ").toLowerCase();

  function read() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX))); } catch (e) { /* storage full or blocked */ }
    document.dispatchEvent(new CustomEvent("gn:fame-change"));
  }

  // Another window (the host controls) changed the list.
  window.addEventListener("storage", (e) => { if (e.key === KEY) document.dispatchEvent(new CustomEvent("gn:fame-change")); });

  const F = (GN.fame = {
    keyOf,
    // Newest first.
    list: () => read().sort((a, b) => b.at - a.at),

    /* Save (or update) this game's result. Games where nobody scored aren't saved. */
    record(state) {
      const s = state || GN.store.get();
      if (!s.teams.some((t) => t.score > 0)) return null;
      const teams = GN.game.standings().map((t) => ({ name: t.name, colour: t.colour, score: t.score, place: t.place, players: t.players || "" }));
      const id = s.nightId || "n" + Date.now().toString(36);
      const list = read();
      const old = list.find((e) => e.id === id);
      const entry = { id, at: old ? old.at : Date.now(), title: s.pack.title || "Games Night", teams };
      if (old) list[list.indexOf(old)] = entry; else list.push(entry);
      write(list);
      return entry;
    },
    remove(id) { write(read().filter((e) => e.id !== id)); },
    clear() { write([]); },

    winners: (entry) => entry.teams.filter((t) => t.place === 1),

    /* Champions by number of wins (a draw counts as a win for each team in it). */
    table() {
      const rows = new Map();
      read().forEach((e) => F.winners(e).forEach((t) => {
        const k = keyOf(t.name);
        const r = rows.get(k) || { name: t.name, colour: t.colour, wins: 0, last: 0, best: 0 };
        r.wins++;
        if (e.at >= r.last) { r.last = e.at; r.name = t.name; r.colour = t.colour; }
        r.best = Math.max(r.best, t.score);
        rows.set(k, r);
      }));
      return [...rows.values()].sort((a, b) => b.wins - a.wins || b.last - a.last);
    },
    // How many games a team with this name has won.
    wins: (name) => { const k = keyOf(name); return read().filter((e) => F.winners(e).some((t) => keyOf(t.name) === k)).length; },

    date: (at) => new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
  });
})();
