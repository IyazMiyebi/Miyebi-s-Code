/*
 * Game state: teams, scores, settings and where we are in the show.
 * Saved in the browser (localStorage) so a refresh mid-game loses nothing.
 */
(function () {
  const KEY = "gn.state.v1";

  GN.VERSION = "1.0";
  // When this window loaded its files. Pressing H uses it to spot a host window that was
  // opened before the TV page was reloaded, so may still run older files (js/app.js).
  GN.loadedAt = Date.now();

  GN.TEAM_COLOURS = [
    { id: "ember", name: "Ember Red", hex: "#ff4a1c" },
    { id: "iris", name: "Iris Violet", hex: "#8b5cff" },
    { id: "acid", name: "Acid Lime", hex: "#c6ff3d" },
    { id: "ice", name: "Ice Blue", hex: "#5ce1ff" },
    { id: "rose", name: "Rose Pink", hex: "#ff3fd0" },
    { id: "gold", name: "Gold Yellow", hex: "#ffc23d" },
    { id: "mint", name: "Mint Green", hex: "#2ee6a6" },
    { id: "steel", name: "Steel Grey", hex: "#a9b8c9" }
  ];
  GN.MAX_TEAMS = GN.TEAM_COLOURS.length;
  // "1st", "2nd", "3rd", "4th"…
  GN.ordinal = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");
  // The team a number key (1–8) stands for, whatever Shift does to the key on this keyboard.
  GN.digitKey = (e) => { const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code || ""); return m ? Number(m[1]) : /^[1-9]$/.test(e.key) ? Number(e.key) : 0; };

  // Escape text before putting it into HTML (team names and pack content are typed by people).
  GN.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  GN.colourHex = (id) => (GN.TEAM_COLOURS.find((c) => c.id === id) || GN.TEAM_COLOURS[0]).hex;

  function makeTeam(i) {
    return {
      id: "t" + (i + 1),
      name: "Team " + GN.TEAM_COLOURS[i].name.split(" ")[0],
      colour: GN.TEAM_COLOURS[i].id,
      captain: "",
      players: "",
      score: 0
    };
  }

  const newNight = () => "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  // A new random number for the games that pick fresh questions every game (js/lineup.js).
  const newPick = () => 1 + Math.floor(Math.random() * 2147483646);
  GN.newPick = newPick;

  function fresh() {
    return {
      version: 1,
      pack: GN.defaultPack,
      rules: { ...GN.defaultPack.rules },
      teams: [makeTeam(0), makeTeam(1)],
      settings: { sound: true, motion: "auto", touchControls: "auto" },
      screen: "title",
      lineup: null,  // tonight's games (js/lineup.js); null = the pack's own running order
      // Where we are in the live show (see js/game.js).
      show: { round: null, item: 0, phase: "intro", timesUp: false, board: false, shuffle: 0,
        clip: { n: 0, stop: 0, item: null, playing: false, pending: false, played: false, error: null } },
      timer: { duration: 0, left: 0, endsAt: null, running: false },
      music: {},    // song clips found for the music round (see js/music.js)
      tvSound: null, // false while the big screen can't make sound yet (nobody has clicked it)
      finaleAt: 0,   // when the finale was last started (the host can replay it)
      // Phone remote (js/remote.js): the TV window runs it while enabled.
      remote: { enabled: false, code: "", status: "off", phones: 0 },
      // Phone buzzers (js/buzz.js): one phone per team; the TV window runs it while enabled.
      buzzers: { enabled: false, code: "", status: "off", teams: {} },
      nightId: newNight(), // this game, for the Hall of Fame (js/fame.js)
      pick: newPick(), // which questions Brain Games picks this game; new when a game starts
      jokers: {},   // team id → the round it played its joker on (js/jokers.js)
      jokerAt: null, // the last joker played or taken back, so the TV can make a fuss
      byRound: {},  // points per round per team, for the round-by-round table (js/breakdown.js)
      log: [],      // every score change, newest last, so it can be undone
      played: []    // round ids that reached their standings
    };
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.version === 1) {
        const base = fresh();
        return {
          ...base,
          ...saved,
          // Until the content editor (Stage 8) saves custom packs, always use the latest
          // built-in questions, so fixes reach browsers that saved an older copy.
          pack: saved.packCustom ? saved.pack : base.pack,
          rules: { ...base.rules, ...saved.rules },
          settings: { ...base.settings, ...saved.settings },
          show: { ...base.show, ...saved.show, clip: { ...base.show.clip, ...(saved.show && saved.show.clip), playing: false, pending: false } },
          timer: { ...base.timer, ...saved.timer },
          remote: { ...base.remote, ...saved.remote, status: "off", phones: 0 },
          buzzers: { ...base.buzzers, ...saved.buzzers, status: "off", teams: {} }
        };
      }
    } catch (e) { /* storage blocked or corrupt: start fresh */ }
    return fresh();
  }

  /* Which window is this?  show = the big screen (TV) · host = #host on the laptop
     · remote = ?remote=CODE on a phone (js/remote.js)
     · player = ?play=CODE on a team's phone, the buzzer (js/buzz.js). */
  const params = new URLSearchParams(location.search);
  GN.remoteCode = params.get("remote") || "";
  GN.playCode = (params.get("play") || "").toUpperCase();
  GN.role = GN.remoteCode ? "remote" : GN.playCode ? "player" : location.hash === "#host" ? "host" : location.hash === "#edit" || location.hash.startsWith("#pack=") ? "edit" : "show";
  // Phones keep no game of their own: they never save it or share it with other windows.
  const isRemote = GN.role === "remote" || GN.role === "player";

  // The phone's clock can differ from the laptop's; timers read the time through this.
  GN.clockOffset = 0;
  GN.now = () => Date.now() + GN.clockOffset;

  const listeners = new Set();
  // A phone starts empty and is filled in by the laptop.
  let state = isRemote ? fresh() : load();

  /* The big screen and the host window share one game. Every change is sent to the
     other window straight away (BroadcastChannel), with a localStorage fallback. */
  let channel = null;
  try { if (!isRemote) channel = new BroadcastChannel("gn-sync"); } catch (e) { /* older browser */ }
  function receive(next) {
    if (!next || next.version !== 1) return;
    const prev = state;
    state = next;
    listeners.forEach((fn) => fn(state, prev));
  }
  if (channel) channel.onmessage = (e) => receive(e.data);
  else if (!isRemote) window.addEventListener("storage", (e) => {
    if (e.key === KEY && e.newValue) { try { receive(JSON.parse(e.newValue)); } catch (err) { /* ignore */ } }
  });

  GN.store = {
    get: () => state,
    set(patch) {
      const prev = state;
      state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
      if (!isRemote) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
      try { channel && channel.postMessage(state); } catch (e) { /* ignore */ }
      listeners.forEach((fn) => fn(state, prev));
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    // The phone remote replaces its whole copy with the laptop's.
    _replace: receive,
    reset() { const keep = state.settings; state = fresh(); state.settings = keep; GN.store.set({}); },
    // A new game with the same teams: scores, log and progress back to zero.
    resetScores() {
      const base = fresh();
      GN.store.set((s) => ({ teams: s.teams.map((t) => ({ ...t, score: 0 })), log: [], byRound: {}, played: [], jokers: {}, jokerAt: null, show: base.show, timer: base.timer, nightId: newNight() }));
    },

    setTeamCount(n) {
      n = Math.max(2, Math.min(GN.MAX_TEAMS, n));
      GN.store.set((s) => {
        const teams = s.teams.slice(0, n);
        while (teams.length < n) {
          // Give a new team the first colour nobody is using yet.
          const t = makeTeam(teams.length);
          const used = teams.map((x) => x.colour);
          const free = GN.TEAM_COLOURS.find((c) => !used.includes(c.id));
          t.colour = free.id;
          t.name = "Team " + free.name.split(" ")[0];
          teams.push(t);
        }
        return { teams };
      });
    },
    updateTeam(id, patch) {
      GN.store.set((s) => ({ teams: s.teams.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
    }
  };

  /* Motion: honour the device's "reduce motion" setting unless the host overrides it. */
  const mq = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  GN.motionOK = () => {
    const m = state.settings.motion;
    if (m === "full") return true;
    if (m === "reduce") return false;
    return !(mq && mq.matches);
  };

  /* Word scramble: keep a stored scramble only if it uses exactly the same letters and
     is not the answer itself; otherwise shuffle until it differs. */
  GN.isValidScramble = (answer, scrambled) => {
    const a = (answer || "").toUpperCase().replace(/\s/g, "");
    const s = (scrambled || "").toUpperCase().replace(/\s/g, "");
    return !!s && s !== a && [...s].sort().join("") === [...a].sort().join("");
  };
  // `variant` 0 is the pack's own scramble; 1, 2, 3… are reshuffles (the host's
  // "shuffle letters" button). Each is the same in every window.
  GN.scramble = (answer, scrambled, variant = 0) => {
    if (!variant && GN.isValidScramble(answer, scrambled)) return scrambled.toUpperCase().replace(/\s/g, "");
    const a = answer.toUpperCase().replace(/\s/g, "");
    if (new Set(a).size < 2) return a; // "AAA" cannot be scrambled
    // Shuffle with a random sequence seeded by the word itself, so the big screen and
    // the host window always show the same scramble.
    let seed = ([...a].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) + variant * 7919) >>> 0;
    const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    let s = a;
    while (s === a) {
      const arr = [...a];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      s = arr.join("");
    }
    return s;
  };
})();
