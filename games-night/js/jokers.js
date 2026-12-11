/*
 * Jokers: each team has one joker a night. Played on a round, it doubles every point
 * that team scores in that round (and every point taken away, so undoing stays fair).
 *
 *   state.jokers = { t1: "music", t3: "brain-2" }   team id → round id
 *
 * A joker is played on the round intro (the TV, J then a number key, or the host
 * controls). The host can still play or take back a joker during the round if it was
 * forgotten: the points that team already scored in the round are doubled (or halved)
 * there and then. Once the round reaches its standings, its jokers are locked.
 * Jokers are optional: a switch on the "Pick the games" screen turns them on
 * (lineup.jokers === true). They're off unless the host turns them on.
 */
(function () {
  const S = () => GN.store.get();
  const G = () => GN.game;

  const J = (GN.jokers = {
    // Jokers are on for this night (and there's more than one round to choose from).
    enabled() {
      const l = GN.lineup.current();
      return l.jokers === true && GN.rounds().filter((r) => r.number).length > 1;
    },
    // Switch jokers on or off. This doesn't start the scores again (unlike other line-up changes).
    setEnabled(on) {
      GN.store.set((s) => ({ lineup: { ...(s.lineup || GN.lineup.fromPack()), jokers: !!on } }));
    },
    // The round id a team played its joker on, or null.
    of(teamId) { return (S().jokers || {})[teamId] || null; },
    // Is this team's joker on this round?
    on(teamId, round) { return !!round && !!round.number && J.enabled() && J.of(teamId) === round.id; },
    // The teams playing their joker on a round.
    teamsOn(round) { return round ? S().teams.filter((t) => J.on(t.id, round)) : []; },
    // The round a team used its joker on (for "used in Round 2").
    roundOf(teamId) { const id = J.of(teamId); return id ? GN.rounds().find((r) => r.id === id) || null : null; },

    // Can a team's joker be played on / taken off the current round right now?
    canChange(teamId) {
      const round = G().round(), s = S();
      if (!J.enabled() || !round || !round.number || s.screen !== "play" || s.show.phase === "standings") return false;
      const used = J.of(teamId);
      // A joker spent on another round moves only if that round was never played or scored in.
      return !used || used === round.id || (!s.played.includes(used) && !s.log.some((l) => l.team === teamId && l.round === used));
    },

    /* Play (or take back) a team's joker on the current round. */
    toggle(teamId) {
      if (!J.canChange(teamId)) return false;
      const round = G().round(), s = S(), team = s.teams.find((t) => t.id === teamId);
      if (!team) return false;
      const playing = J.of(teamId) !== round.id;
      // Points this team already scored in this round, counted once.
      const base = s.log.filter((l) => l.team === teamId && l.round === round.id)
        .reduce((n, l) => n + (l.joker ? l.points / 2 : l.points), 0);
      const fix = playing ? base : -base;
      GN.store.set((st) => {
        const jokers = { ...(st.jokers || {}) };
        if (playing) jokers[teamId] = round.id; else delete jokers[teamId];
        const patch = { jokers, jokerAt: { team: teamId, round: round.id, on: playing, n: ((st.jokerAt && st.jokerAt.n) || 0) + 1 } };
        if (fix) {
          // Catch up the points scored before the joker went on (or came off).
          patch.teams = st.teams.map((t) => (t.id === teamId ? { ...t, score: t.score + fix } : t));
          patch.byRound = GN.tally(st.byRound, round.id, teamId, fix);
          patch.log = [...st.log, { team: teamId, points: fix, round: round.id, joker: true, catchup: playing ? "on" : "off",
            label: playing ? `Joker: ${round.name} points so far doubled` : `Joker taken back: ${round.name}`, at: Date.now() }].slice(-200);
        }
        return patch;
      });
      return true;
    },

    /* Keyboard on the big screen and host window: J, then a team's number. */
    armed: false,
    arm() {
      if (!J.enabled() || !G().round() || !G().round().number || S().show.phase === "standings") return false;
      J.armed = true;
      clearTimeout(J._t);
      J._t = setTimeout(() => { J.armed = false; document.dispatchEvent(new CustomEvent("gn:joker-arm")); }, 4000);
      document.dispatchEvent(new CustomEvent("gn:joker-arm"));
      return true;
    },
    disarm() { J.armed = false; clearTimeout(J._t); document.dispatchEvent(new CustomEvent("gn:joker-arm")); },

    // A small joker card, in the team's colour. Drawn here, so it works offline.
    icon(cls = "") {
      return `<svg class="jk ${cls}" viewBox="0 0 24 32" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="29" rx="3.5"/><path d="M6 13 9 8l3 4 3-4 3 5-2.2 1H8.2z"/><circle cx="12" cy="19" r="3.2"/><text x="12" y="28.4">×2</text></svg>`;
    }
  });
})();
