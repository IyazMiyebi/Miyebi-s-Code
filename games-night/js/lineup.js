/*
 * Tonight's line-up: which games are played, in what order, and how many questions each.
 * The games (with all their questions) live in the pack; the line-up only picks from them.
 * A game played twice gets the next questions the second time, never the same ones again.
 * No line-up (null) means the pack's own running order: its numbered rounds. Games with
 * no number are in the library only, ready to be picked.
 *
 *   lineup = { rounds: [{ game: "brain", count: 5 }, …], tiebreak: true, shuffle: 81723 }
 *
 * `shuffle` (a number) mixes up each game's questions: the same number always gives the
 * same order, so the TV and the host's window agree. A new number is a new mix.
 * A game marked `pick: true` (Brain Games and the Church night games) is mixed even with
 * shuffle off, using the number `pick` from the store, which is new each time a game starts.
 */
(function () {
  const S = () => GN.store.get();
  const MAX_ROUNDS = 10;
  // The kinds of game that "Take turns" can hand out one question per team.
  const TURN_KINDS = ["quiz", "scramble", "music"];

  // What one question is called in each kind of game.
  const NOUNS = {
    music: ["song", "songs"],
    scramble: ["word", "words"],
    quiz: ["question", "questions"],
    mini: ["challenge", "challenges"],
    category: ["category", "categories"]
  };
  // Pass a round (or game) to use its own word: "statement", "emoji"…
  const noun = (kindOrRound, n) => {
    if (kindOrRound && typeof kindOrRound === "object") {
      if (kindOrRound.noun && kindOrRound.kind === "quiz") { const w = kindOrRound.noun.toLowerCase(); return n === 1 ? w : w + (/(s|x|ch|sh)$/.test(w) ? "es" : "s"); }
      kindOrRound = kindOrRound.kind;
    }
    return (NOUNS[kindOrRound] || NOUNS.quiz)[n === 1 ? 0 : 1];
  };

  // Every game the line-up can use. The tie-breaker isn't one: it's added automatically.
  const library = (pack = S().pack) => pack.rounds.filter((r) => r.kind !== "tiebreak" && r.items.length);

  // The pack's own running order (its numbered rounds), with every question.
  // A game's `play` says how many questions the classic night uses (the rest are spares).
  const fromPack = (pack = S().pack) => ({ rounds: library(pack).filter((g) => g.number).map((g) => ({ game: g.id, count: Math.min(g.items.length, g.play || g.items.length) })), tiebreak: true });

  // A repeatable shuffle: the same seed and game always give the same order.
  function mixed(items, seed, salt) {
    let h = (seed >>> 0) ^ 0x9e3779b9;
    for (const c of salt) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
    const rand = () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }

  // A shuffle that keeps the game's mix: with `mixBy` (some words in the singer's name),
  // the songs that match stay in the same places and only swap with each other, and so do
  // the rest. Apostle Iren & Gospel Hits keeps about one gospel hit in three this way.
  function shuffled(g, seed) {
    if (!g.mixBy) return mixed(g.items, seed, g.id);
    const mine = (it) => String(it.artist || "").includes(g.mixBy);
    const a = mixed(g.items.filter(mine), seed, g.id), b = mixed(g.items.filter((it) => !mine(it)), seed, g.id + ":rest");
    return g.items.map((it) => (mine(it) ? a : b).shift());
  }

  // How many of a game's questions are still free for line-up slot `index`.
  function left(pack, rounds, index) {
    const id = rounds[index].game;
    const g = library(pack).find((x) => x.id === id);
    if (!g) return 0;
    const used = rounds.slice(0, index).filter((e) => e.game === id).reduce((n, e) => n + e.count, 0);
    return Math.max(0, g.items.length - used);
  }

  // Turn the line-up into the rounds the show plays (same shape as the pack's rounds).
  function build(pack, lineup, pick) {
    if (!lineup || !Array.isArray(lineup.rounds)) lineup = fromPack(pack);
    const games = library(pack), used = {}, parts = {}, out = [];
    const mix = typeof lineup.shuffle === "number" ? lineup.shuffle : null;
    for (const entry of lineup.rounds) {
      const g = games.find((x) => x.id === entry.game);
      if (!g) continue;
      const from = used[g.id] || 0;
      const seed = mix != null ? mix : g.pick === true && typeof pick === "number" ? pick : null;
      const pool = seed == null ? g.items : shuffled(g, seed);
      const items = pool.slice(from, from + Math.max(1, Math.floor(entry.count) || 1));
      if (!items.length) continue;
      used[g.id] = from + items.length;
      const part = (parts[g.id] = (parts[g.id] || 0) + 1);
      out.push({
        ...g,
        // "Take turns" (lineup.turns): each question goes to one team, in order, instead of
        // every team answering it. Turn-based games (Name 5) already work this way.
        ...(lineup.turns === true && TURN_KINDS.includes(g.kind) ? { turns: true } : {}),
        id: part > 1 ? `${g.id}-${part}` : g.id,
        game: g.id,
        number: out.length + 1,
        name: part > 1 ? `${g.name} ${part}` : g.name,
        items
      });
    }
    if (!out.length) return pack.rounds.filter((r) => r.number || r.kind === "tiebreak");
    if (lineup.tiebreak !== false) out.push(...pack.rounds.filter((r) => r.kind === "tiebreak"));
    return out;
  }

  // The rounds being played, rebuilt only when the pack or the line-up changes.
  let memo = { pack: null, lineup: undefined, pick: undefined, rounds: [] };
  GN.rounds = () => {
    const s = S();
    if (memo.pack !== s.pack || memo.lineup !== s.lineup || memo.pick !== s.pick) memo = { pack: s.pack, lineup: s.lineup, pick: s.pick, rounds: build(s.pack, s.lineup, s.pick) };
    return memo.rounds;
  };

  // Rough length of a round in seconds, for "about 45 minutes".
  function seconds(round, r) {
    const each = {
      music: r.musicClipSeconds + r.musicSeconds + 25,
      scramble: r.scrambleSeconds + 20,
      quiz: GN.game.seconds(round) + 25,
      mini: 150,
      category: 100
    }[round.kind] || 45;
    return 60 + each * round.items.length;
  }
  function minutes(rounds, r = S().rules) {
    const total = rounds.filter((x) => x.number).reduce((t, x) => t + seconds(x, r), 0);
    return Math.max(5, Math.round(total / 60 / 5) * 5);
  }

  // Ready-made line-ups. Each slot names a game (or, failing that, the first game of a kind).
  const PRESETS = [
    { id: "full", name: "The classic", note: "The original five rounds" },
    { id: "family", name: "Family night", note: "Something for every age", slots: [["truefalse", 6], ["emoji", 6], ["higherlower", 6], ["mini", 2], ["music", 5]] },
    { id: "quick", name: "Quick game", note: "Three short rounds", slots: [["truefalse", 5], ["oddoneout", 5], ["music", 5]] },
    { id: "quiz", name: "Quiz night", note: "Brains, words and facts", slots: [["brain", 5], ["truefalse", 6], ["scramble", 4], ["whosaid", 5], ["higherlower", 6], ["flags", 6], ["oddoneout", 5]] },
    { id: "party", name: "Party games", note: "Loud and on your feet", slots: [["mini", 3], ["lyrics", 6], ["namefive", 4], ["category", 4], ["emoji", 6]] },
    // Themed nights.
    { id: "christmas", theme: true, name: "Christmas special", note: "Carols, crackers and quizzes", slots: [["xmas-music", 8], ["xmas-truefalse", 8], ["mini", 2], ["xmas-emoji", 8], ["category", 4]] },
    { id: "afro", theme: true, name: "Afrobeats party", note: "Naija vibes all night", slots: [["afro-music", 8], ["afro-quiz", 8], ["mini", 2], ["emoji", 6], ["category", 4]] },
    { id: "throwback", theme: true, name: "Throwback night", note: "90s and 2000s classics", slots: [["throwback-music", 8], ["throwback-quiz", 8], ["throwback-lyrics", 8], ["higherlower", 6]] },
    { id: "football", theme: true, name: "Football night", note: "For the fans", slots: [["football-quiz", 8], ["football-truefalse", 8], ["mini", 2], ["football-higherlower", 8], ["category", 4]] },
    { id: "movies", theme: true, name: "Movie night", note: "Songs, quotes and emojis from the films", slots: [["movie-music", 8], ["movie-quotes", 8], ["movie-emoji", 8], ["movie-higherlower", 6]] },
    { id: "kids", theme: true, name: "Kids' party", note: "Easy and fun for younger players", slots: [["kids-music", 6], ["kids-truefalse", 8], ["kids-emoji", 8], ["mini", 2], ["kids-oddone", 6]] },
    { id: "church", theme: true, name: "Church night", note: "Bible, gospel and CCI, mixed with brain games and quizzes", slots: [["church-refresh", 8], ["brain", 8], ["church-bible-medium", 8], ["truefalse", 8], ["church-emoji", 8], ["church-whosaid", 8], ["church-oddone", 8], ["church-bible-hard", 8], ["church-cci", 8]] },
    { id: "bible", theme: true, name: "Bible quiz night", note: "No music needed", slots: [["church-bible", 8], ["church-truefalse", 8], ["church-whosaid", 6], ["church-emoji", 8], ["church-namefive", 4], ["church-cci", 8]] }
  ];
  function preset(id, pack = S().pack) {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return null;
    if (!p.slots) return fromPack(pack);
    const games = library(pack), rounds = [];
    for (const [want, count] of p.slots) {
      const g = games.find((x) => x.id === want) || games.find((x) => x.kind === want);
      if (!g) continue;
      rounds.push({ game: g.id, count });
      const free = left(pack, rounds, rounds.length - 1);
      if (!free) rounds.pop();
      else rounds[rounds.length - 1].count = Math.min(count, free);
    }
    return rounds.length ? { rounds, tiebreak: true } : null;
  }

  GN.lineup = {
    MAX_ROUNDS,
    PRESETS,
    noun,
    library,
    fromPack,
    left,
    build,
    minutes,
    preset,
    // The line-up being used now (the pack's own when none has been picked).
    current: () => S().lineup || fromPack(),
    // Which preset (if any) the current line-up matches.
    mixed,
    matches(lineup = GN.lineup.current()) {
      const same = (a, b) => !!a && !!b && JSON.stringify(a.rounds) === JSON.stringify(b.rounds);
      return (PRESETS.find((p) => same(preset(p.id), lineup)) || {}).id || null;
    },
    // Is a game under way? Changing the games then starts the scores again.
    inProgress: () => { const s = S(); return s.played.length > 0 || s.show.round != null || s.teams.some((t) => t.score !== 0); },
    // "Take turns" on or off. Like jokers, it doesn't start the scores again.
    turnsOn: () => GN.lineup.current().turns === true,
    setTurns(on) {
      GN.store.set((s) => ({ lineup: { ...(s.lineup || GN.lineup.fromPack()), turns: !!on } }));
    },
    set(lineup) {
      const base = GN.store.get();
      GN.store.set((s) => ({
        lineup,
        played: [],
        log: [],
        byRound: {},
        jokers: {},
        jokerAt: null,
        teams: s.teams.map((t) => ({ ...t, score: 0 })),
        show: { ...s.show, round: null, item: 0, phase: "intro", timesUp: false, board: false },
        timer: { ...base.timer, running: false, endsAt: null, left: 0, duration: 0 }
      }));
    }
  };
})();
