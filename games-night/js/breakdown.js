/*
 * Round by round: each team's points in every round, as a table. Shown on the finale
 * ("Round by round"), under the scoreboard (G) and in the host controls.
 * The best score in each round is lit; a joker round is marked ×2.
 */
(function () {
  const S = () => GN.store.get();
  const esc = GN.esc;

  // Points per round per team. A game started before this table existed has no
  // byRound yet: work it out from the score log instead (as far back as it goes).
  function points() {
    const s = S();
    if (s.byRound && Object.keys(s.byRound).length) return s.byRound;
    return (s.log || []).reduce((all, l) => GN.tally(all, l.round, l.team, l.points), {});
  }

  const B = (GN.breakdown = {
    points,
    // The rows: every round that was played or scored in, in running order, then any bonus.
    rows() {
      const s = S(), pts = points();
      const scored = (id) => pts[id] && Object.values(pts[id]).some((v) => v);
      const rows = GN.rounds().filter((r) => s.played.includes(r.id) || scored(r.id))
        .map((r) => ({ id: r.id, round: r, label: r.number ? `R${r.number}` : "TB", name: r.name }));
      // Points from a round no longer in the line-up, or given outside a round.
      const known = new Set(rows.map((r) => r.id));
      const extra = Object.keys(pts).filter((id) => !known.has(id) && scored(id));
      if (extra.length) rows.push({ id: extra, round: null, label: "+", name: "Bonus points" });
      return rows.map((row) => {
        const ids = Array.isArray(row.id) ? row.id : [row.id];
        const by = {};
        s.teams.forEach((t) => { by[t.id] = ids.reduce((n, id) => n + ((pts[id] || {})[t.id] || 0), 0); });
        const best = Math.max(...Object.values(by));
        return { ...row, by, best };
      });
    },
    // Anything to show yet?
    any() { return B.rows().length > 0; },

    /* The table. Teams across the top (in standings order), rounds down the side. */
    html({ caption = "Round by round" } = {}) {
      const rows = B.rows();
      if (!rows.length) return `<p class="bd__empty">No rounds scored yet.</p>`;
      const teams = GN.game.standings();
      const jk = (t, row) => row.round && GN.jokers && GN.jokers.on(t.id, row.round);
      return `
        <div class="bd" style="--cols:${teams.length}">
          <table class="bd__table">
            ${caption ? `<caption class="bd__cap">${esc(caption)}</caption>` : ""}
            <thead><tr><th scope="col" class="bd__corner"><span class="sr">Round</span></th>${teams.map((t) =>
              `<th scope="col" class="bd__team" style="--team:${GN.colourHex(t.colour)}"><span>${esc(t.name)}</span></th>`).join("")}</tr></thead>
            <tbody>${rows.map((row) => `
              <tr><th scope="row" class="bd__round"><b>${esc(row.label)}</b> <span>${esc(row.name)}</span></th>${teams.map((t) => {
                const v = row.by[t.id], top = v > 0 && v === row.best;
                return `<td class="bd__cell${top ? " is-top" : ""}${v ? "" : " is-zero"}" style="--team:${GN.colourHex(t.colour)}">${v}${jk(t, row) ? `<span class="bd__jk" title="Joker: double points">${GN.jokers.icon()}</span>` : ""}</td>`;
              }).join("")}</tr>`).join("")}
            </tbody>
            <tfoot><tr><th scope="row" class="bd__round"><b>Total</b></th>${teams.map((t) =>
              `<td class="bd__cell bd__total" style="--team:${GN.colourHex(t.colour)}">${t.score}</td>`).join("")}</tr></tfoot>
          </table>
        </div>`;
    }
  });
})();
