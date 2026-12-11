/*
 * Hall of Fame on the big screen: the teams with the most wins, and the latest games.
 * (The list is kept by js/fame.js; Settings can remove a game.)
 */
(function () {
  GN.screens = GN.screens || {};
  const esc = GN.esc;
  let from = "title";
  // Back goes to wherever the Hall of Fame was opened from.
  GN.store.subscribe((s, prev) => { if (s.screen === "fame" && prev && prev.screen && prev.screen !== "fame") from = prev.screen; });

  const word = (n) => (n === 1 ? "win" : "wins");

  GN.screens.fame = {
    label: "Hall of Fame",
    mount(root, nav) {
      function render() {
        const table = GN.fame.table().slice(0, 8);
        const games = GN.fame.list().slice(0, 6);
        const top = table[0];
        root.innerHTML = `
          <div class="fame">
            <header class="fame__head">
              <p class="eyebrow">Every game, every winner</p>
              <h2 class="display">Hall of <em>Fame</em></h2>
            </header>
            ${!table.length ? `<p class="fame__empty">No winners yet. Play to the end and reveal the winner: the champions are saved here, night after night.</p>` : `
            <div class="fame__cols">
              <section class="fame__table" aria-labelledby="fame-most">
                <h3 class="fame__h" id="fame-most">Most wins</h3>
                <ol>${table.map((r, i) => `
                  <li class="fame__row${i === 0 ? " is-top" : ""}" style="--team:${GN.colourHex(r.colour)}">
                    <span class="fame__rank">${i === 0 || r.wins !== table[i - 1].wins ? i + 1 : "="}</span>
                    <span class="fame__name">${esc(r.name)}</span>
                    <span class="fame__wins" aria-label="${r.wins} ${word(r.wins)}">${r.wins <= 5 ? '<span class="fame__cups" aria-hidden="true">' + "🏆".repeat(r.wins) + "</span>" : ""}<b>${r.wins}</b> ${word(r.wins)}</span>
                  </li>`).join("")}</ol>
              </section>
              <section class="fame__games" aria-labelledby="fame-latest">
                <h3 class="fame__h" id="fame-latest">Latest games</h3>
                <ul>${games.map((e) => {
                  const w = GN.fame.winners(e);
                  const runner = e.teams.find((t) => t.place > 1);
                  return `<li class="fame__game" style="--team:${GN.colourHex(w[0].colour)}">
                    <span class="fame__when">${GN.fame.date(e.at)} · ${esc(e.title)}</span>
                    <span class="fame__who">${w.map((t) => esc(t.name)).join(" & ")}${w.length > 1 ? " <em>(draw)</em>" : ""}</span>
                    <span class="fame__score">${w[0].score} pts${runner ? ` · ${esc(runner.name)} ${runner.score}` : ""}</span>
                  </li>`; }).join("")}</ul>
              </section>
            </div>
            ${top && top.wins > 1 ? `<p class="fame__crown">Reigning legends: <b>${esc(top.name)}</b>, ${top.wins} ${word(top.wins)}.</p>` : ""}`}
            <div class="teams__actions">
              <button class="btn btn--ghost" type="button" data-back data-autofocus>Back</button>
            </div>
          </div>`;
        root.querySelector("[data-back]").addEventListener("click", () => nav.go(GN.screens[from] && from !== "fame" ? from : "title"));
      }
      render();
      const again = () => render();
      document.addEventListener("gn:fame-change", again);
      return () => document.removeEventListener("gn:fame-change", again);
    }
  };
})();
