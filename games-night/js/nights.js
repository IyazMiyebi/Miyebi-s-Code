/*
 * Saved game nights: the teams (names, colours, captains, players), the games picked for
 * each round, and the points and timers, saved in this browser under a name. Loading one
 * sets everything up in one go, with every score at 0.
 */
(function () {
  const KEY = "gn.nights.v1";
  const S = () => GN.store.get();
  const clone = (x) => JSON.parse(JSON.stringify(x));

  function read() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
  }

  const N = (GN.nights = {
    list: () => read().sort((a, b) => b.savedAt - a.savedAt),
    // "4 teams · 5 rounds"
    summary(night) {
      const t = night.teams.length, r = (night.lineup && night.lineup.rounds ? night.lineup.rounds.length : GN.lineup.fromPack().rounds.length);
      return `${t} teams · ${r} ${r === 1 ? "round" : "rounds"}`;
    },
    // Save what's set up now. A night with the same name is replaced.
    save(name, lineup = GN.lineup.current()) {
      const s = S();
      name = String(name || "").trim().slice(0, 40) || "Game night";
      const night = {
        id: "night-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name,
        savedAt: Date.now(),
        teams: s.teams.map(({ name, colour, captain, players }) => ({ name, colour, captain, players })),
        lineup: clone(lineup),
        rules: clone(s.rules)
      };
      const list = read().filter((n) => n.name.toLowerCase() !== name.toLowerCase());
      list.push(night);
      return write(list) ? night : null;
    },
    remove(id) { write(read().filter((n) => n.id !== id)); },
    // Set the show up from a saved night: its teams, games and scoring, every score at 0.
    load(id) {
      const night = read().find((n) => n.id === id);
      if (!night) return null;
      const colours = GN.TEAM_COLOURS.map((c) => c.id);
      const teams = night.teams.slice(0, GN.MAX_TEAMS).map((t, i) => ({
        id: "t" + (i + 1),
        name: t.name || "Team " + (i + 1),
        colour: colours.includes(t.colour) ? t.colour : colours[i],
        captain: t.captain || "",
        players: t.players || "",
        score: 0
      }));
      GN.lineup.set(clone(night.lineup));
      GN.store.set((s) => ({ teams, rules: { ...s.rules, ...night.rules } }));
      return night;
    }
  });
})();
