/*
 * The live show on the big screen: round intro, question with countdown, the
 * "time's up" moment, the answer reveal and the standings between rounds.
 * Everything it shows comes from the shared game state, so the host window can drive it.
 */
(function () {
  GN.screens = GN.screens || {};
  const esc = GN.esc;
  const G = () => GN.game;
  const RING = 2 * Math.PI * 54;

  function pointsLine(round) {
    const r = GN.store.get().rules;
    return {
      music: `${r.musicBoth} points for title and artist · ${r.musicOne} for one`,
      scramble: `${r.scramble} points per word`,
      quiz: `${G().points(round)} points ${round.turns ? "if the team manages it" : "per " + GN.lineup.noun(round, 1)}`,
      mini: `${r.mini} points per win`,
      category: `${r.categoryAnswer} points per answer · ${r.categoryBonus} bonus for the last team standing`,
      tiebreak: "Closest answer wins"
    }[round.kind];
  }
  const STAGE_FOR = { mini: 5, category: 6 };
  const NOTE = {
    music: "Clips are official 30-second previews from Apple Music. Each plays on the TV, then the timer starts.",
    scramble: "Stage 3 adds animated letter tiles."
  };

  /* ---------- Views ---------- */
  function introHTML(round, index, total) {
    const playable = G().playable(round);
    return `
      <div class="intro">
        <canvas class="intro__ascii" aria-hidden="true"></canvas>
        <div class="intro__text">
          <p class="eyebrow">${round.number ? `Round ${round.number} of ${total}` : "Extra time"}</p>
          <h2 class="intro__name" data-decode="${esc(round.name)}">${esc(round.name)}</h2>
          ${round.subtitle ? `<p class="intro__sub">${esc(round.subtitle)}</p>` : ""}
          <ul class="intro__how">${round.howTo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="intro__pts">${pointsLine(round)}</p>
          ${GN.jokers.enabled() && round.number ? '<div class="jokers" data-jokers></div>' : ""}
          ${playable ? (NOTE[round.kind] ? `<p class="intro__note">${NOTE[round.kind]}</p>` : "") : `<p class="intro__note">This round’s screens arrive in Stage ${STAGE_FOR[round.kind]}. For now, play it off-screen, award points with the team buttons, then press Space for the standings.</p>`}
        </div>
      </div>`;
  }

  // What the players see for each kind of question.
  function promptHTML(round, item, reveal) {
    const turn = turnHTML(round);
    if (turn && round.kind !== "quiz") return turn + kindHTML(round, item, reveal);
    return kindHTML(round, item, reveal);
  }
  // "Your turn: Team X" when the round is played a team at a time.
  function turnHTML(round) {
    const team = G().turnTeam(round, GN.store.get().show.item);
    return team ? `<p class="turn" style="--team:${GN.colourHex(team.colour)}"><span>Your turn</span> ${esc(team.name)}</p>` : "";
  }
  function kindHTML(round, item, reveal) {
    if (round.kind === "scramble") {
      const letters = [...G().letters(round, item)];
      return `<div class="tiles${reveal ? " is-solved" : ""}" aria-label="${reveal ? "Answer" : "Letters"}: ${esc(letters.join(" "))}">${letters.map((c, j) =>
        `<span class="tile" data-ch="${esc(c)}" style="--j:${j};--k:${j}"><b>${esc(c)}</b></span>`).join("")}</div>`;
    }
    if (round.kind === "music") {
      return `<div class="clip"><span class="eq" aria-hidden="true">${"<i></i>".repeat(9)}</span>
        <p class="q__text">Name the <em>song</em> and the <em>artist</em>.</p>
        <p class="clip__status" data-clip-status></p></div>`;
    }
    // Questions arrive a word at a time.
    const flag = round.style === "flag";
    const q = item.q || (flag ? "Which country's flag is this?" : "");
    const emoji = round.style === "emoji";
    const words = q.split(/\s+/).map((w, i) => `<span class="w" style="--w:${i}">${esc(w)}</span>`).join(" ");
    const opts = G().options(round, item), right = Number(item.correct) || 0;
    return turnHTML(round)
      + (item.hint ? `<p class="q__hint">${esc(item.hint)}</p>` : "")
      + (flag && GN.flags ? `<div class="q__flag">${GN.flags.svg(item.flag)}</div>` : "")
      + `<p class="q__text${q.length > 90 ? " is-long" : ""}${emoji ? " is-emoji" : ""}${flag ? " is-flagq" : ""}${reveal ? "" : " is-arriving"}"${emoji ? ` aria-label="Emojis: ${esc(q)}"` : ""}>${words}</p>`
      + (opts.length ? `<ol class="opts${opts.length === 2 ? " opts--two" : ""}">${opts.map((o, j) =>
        `<li class="opt${reveal ? (j + 1 === right ? " is-right" : " is-wrong") : ""}" data-opt="${j + 1}" style="--o:${j}"><span class="opt__k" aria-hidden="true">${"ABCDEF"[j]}</span><span class="opt__v">${esc(o)}</span></li>`).join("")}</ol>` : "");
  }

  // Slide the scramble tiles into a new order (a reshuffle, or the answer).
  function arrange(view, letters, solved) {
    const box = view && view.querySelector(".tiles");
    if (!box) return;
    const tiles = [...box.children];
    const first = new Map(tiles.map((t) => [t, t.getBoundingClientRect()]));
    const used = new Set();
    const order = [...letters].map((ch) => {
      const t = tiles.find((x) => !used.has(x) && x.dataset.ch === ch) || tiles.find((x) => !used.has(x));
      used.add(t);
      return t;
    });
    order.forEach((t, i) => { box.appendChild(t); t.style.setProperty("--k", i); });
    box.classList.toggle("is-solved", solved);
    box.setAttribute("aria-label", (solved ? "Answer: " : "Letters: ") + [...letters].join(" "));
    if (!GN.motionOK()) return;
    order.forEach((t, i) => {
      const a = first.get(t), b = t.getBoundingClientRect();
      t.animate([
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` },
        { transform: "none" }
      ], { duration: 750, delay: i * 55, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" });
    });
  }

  // The round intro: which teams are playing their joker here. Tap a team (or J, then its number).
  function jokersHTML(round) {
    const s = GN.store.get(), J = GN.jokers;
    const on = J.teamsOn(round);
    return `<p class="jokers__k">${J.icon()} ${on.length ? `Joker${on.length > 1 ? "s" : ""} played: <b>double points</b> for ${on.map((t) => esc(t.name)).join(" & ")}` : "Playing your joker? Every point counts <b>double</b> this round"}</p>
      <div class="jokers__teams">${s.teams.map((t, i) => {
        const here = J.on(t.id, round), used = J.roundOf(t.id), can = J.canChange(t.id);
        const tag = here ? "×2 this round" : used ? (s.played.includes(used.id) ? `used in Round ${used.number}` : `on Round ${used.number}`) : "joker ready";
        return `<button type="button" class="jchip${here ? " is-on" : ""}${!here && used ? " is-used" : ""}" data-joker="${t.id}" style="--team:${GN.colourHex(t.colour)}" ${can ? "" : "disabled"}
          aria-pressed="${here}" title="${here ? "Take back" : "Play"} ${esc(t.name)}’s joker (J then ${i + 1})">
          ${J.icon("jchip__ic")}<span class="jchip__name">${esc(t.name)}</span><span class="jchip__tag">${tag}</span></button>`;
      }).join("")}</div>`;
  }

  function questionHTML(round, i, item, reveal) {
    return `
      <div class="q${reveal ? " is-reveal" : ""}${round.kind === "music" ? " q--music" : ""}">
        <canvas class="q__ascii" aria-hidden="true"></canvas>
        ${round.kind === "music" ? '<div class="q__spiral" aria-hidden="true"></div>' : ""}
        <header class="q__head">
          <p class="eyebrow">${esc(G().itemLabel(round, i))}</p>
          <p class="q__round">${esc(round.name)}</p>
        </header>
        <div class="q__prompt">${promptHTML(round, item, reveal)}</div>
        <div class="timer" data-timer>
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="timer__track" cx="60" cy="60" r="54"/><circle class="timer__ring" cx="60" cy="60" r="54" style="stroke-dasharray:${RING}"/></svg>
          <span class="timer__num" data-num></span>
          <span class="timer__state" data-state></span>
        </div>
        <div class="answer" data-answer ${reveal && round.kind !== "scramble" ? "" : "hidden"}>
          <p class="answer__k">Answer</p>
          <p class="answer__v" data-answer-text></p>
        </div>
      </div>`;
  }

  function standingsHTML(title, round) {
    const list = G().standings();
    const leaders = list.filter((t) => t.place === 1);
    const lead = list.length && list[0].score > 0
      ? (leaders.length > 1 ? "All square at the top" : `${esc(leaders[0].name)} in the lead`)
      : "Everything to play for";
    return `
      <div class="stand">
        <header class="stand__head">
          <p class="eyebrow">${esc(title)}</p>
          <h2 class="display">Standings. <em>${lead}</em></h2>
        </header>
        <div class="stand__cards">
          ${list.map((t) => `
            <div class="hang hang--score${t.place === 1 && t.score > 0 ? " is-lead" : ""}" data-hang="${t.id}" style="--team:${GN.colourHex(t.colour)}">
              <span class="hang__string" aria-hidden="true"></span>
              <div class="hang__card">
                <span class="hang__hole" aria-hidden="true"></span>
                <span class="hang__place">${GN.ordinal(t.place)}</span>
                <span class="hang__name">${esc(t.name)}</span>
                <span class="hang__score" data-score-for="${t.id}">${t.score}</span>
                ${round && GN.jokers.on(t.id, round) ? `<span class="hang__joker">${GN.jokers.icon()} Joker ×2</span>` : ""}
              </div>
            </div>`).join("")}
        </div>
      </div>`;
  }

  GN.screens.play = {
    label: "Live show",
    mount(root) {
      root.innerHTML = `
        <div class="play">
          <div class="play__view" data-view></div>
          <div class="board" data-board hidden></div>
          <div class="slam" data-slam aria-hidden="true"><span>Time’s up</span></div>
          <p class="play__hint" data-hint></p>
          <div data-strip></div>
          <div class="dock-wrap" data-dock></div>
        </div>`;
      const viewEl = root.querySelector("[data-view]");
      const boardEl = root.querySelector("[data-board]");
      const slamEl = root.querySelector("[data-slam]");
      const hintEl = root.querySelector("[data-hint]");
      const strip = GN.ui.scoreStrip(root.querySelector("[data-strip]"));
      const undock = GN.ui.dock(root.querySelector("[data-dock]"));
      // Taps and clicks on the screen itself: team lanes (finished / out) and picking a winner.
      root.addEventListener("click", (e) => {
        const round = G().round(), ph = GN.store.get().show.phase;
        const lane = e.target.closest("[data-lane]");
        if (lane && round && round.kind === "mini" && ph === "question") {
          const id = lane.dataset.lane, m = GN.mini.state();
          if (m.times[id] != null || m.out[id] != null) GN.mini.unmark(id); else GN.mini.mark(id);
          return;
        }
        const jk = e.target.closest("[data-joker]");
        if (jk) { GN.jokers.toggle(jk.dataset.joker); return; }
        const pick = e.target.closest("[data-pick]");
        if (pick && round && ph === "reveal") {
          if (round.kind === "mini") GN.mini.setWinner(pick.dataset.pick);
          if (round.kind === "tiebreak") GN.tiebreak.setWinner(pick.dataset.pick);
        }
      });
      let key = "", boardKey = "", cleanups = [], boardCleanups = [], hangers = {}, raf = 0, lastWhole = null;

      const clear = (list) => { list.forEach((f) => f()); list.length = 0; };

      function renderView() {
        const s = GN.store.get(), sh = s.show, round = G().round();
        if (!round) return;
        // A mini game's result screen is redrawn when the host picks the winner.
        const k = `${sh.round}-${sh.item}-${sh.phase}` + (round.kind === "mini" && sh.phase === "reveal" ? `-${(sh.mini && sh.mini.winner) || "none"}` : "")
          + (round.kind === "category" && sh.phase === "reveal" ? `-${(sh.cat && sh.cat.winner) || "none"}` : "");
        if (k === key) return;
        const prevPhase = key.split("-")[2];
        const sameQuestion = key && key.split("-").slice(0, 2).join("-") === `${sh.round}-${sh.item}`;
        key = k;

        // Question → reveal on the same item keeps the screen and adds the answer.
        if (sameQuestion && prevPhase === "question" && sh.phase === "reveal" && round.kind !== "mini" && round.kind !== "category") {
          showAnswer(round, viewEl.querySelector(".view:last-child"), true);
          return;
        }
        clear(cleanups);
        Object.values(hangers).forEach((h) => h.destroy());
        hangers = {};
        spiral = null;

        const total = GN.rounds().filter((r) => r.number).length;
        let html = "";
        if (sh.phase === "intro") html = introHTML(round, sh.round, total);
        else if (sh.phase === "standings") html = standingsHTML(round.number ? `After Round ${round.number}` : `After the ${round.name.toLowerCase()}`, round);
        else if (round.kind === "mini") html = GN.miniView.html(round, sh.item, G().item(), sh.phase === "reveal");
        else if (round.kind === "category") html = GN.categoryView.html(round, sh.item, G().item(), sh.phase === "reveal");
        else html = questionHTML(round, sh.item, G().item(), sh.phase === "reveal");

        const next = document.createElement("div");
        next.className = "view is-in";
        next.innerHTML = html;
        viewEl.querySelectorAll(".view").forEach((old) => {
          old.classList.add("is-out");
          setTimeout(() => old.remove(), GN.motionOK() ? 600 : 0);
        });
        viewEl.appendChild(next);
        requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove("is-in")));

        if (sh.phase === "intro") {
          GN.sound.play("whoosh");
          const c = next.querySelector(".intro__ascii");
          const fx = GN.fx.asciiField(c, { text: round.number ? String(round.number).padStart(2, "0") : "TB", formMs: 1600, alpha: 0.9 });
          cleanups.push(() => fx.destroy());
          const h = next.querySelector("[data-decode]");
          cleanups.push(GN.fx.decode(h, h.dataset.decode, 1100));
        }
        if (sh.phase === "standings") {
          GN.sound.play("applause");
          next.querySelectorAll("[data-hang]").forEach((el, i) => {
            hangers[el.dataset.hang] = GN.fx.hang(el, { startAngle: i % 2 ? 0.3 : -0.28, length: 1.3 + i * 0.12 });
          });
        }
        if (round.kind === "music" && (sh.phase === "question" || sh.phase === "reveal")) mountSpiral(round, next, sh.phase === "reveal");
        if (round.kind === "category" && (sh.phase === "question" || sh.phase === "reveal")) {
          GN.categoryView.update(next, s, null);
          const h = next.querySelector("[data-decode]");
          if (h) cleanups.push(GN.fx.decode(h, h.dataset.decode, 900));
          if (sh.phase === "reveal" && sh.cat && sh.cat.winner) GN.sound.play("applause");
        }
        if (round.kind === "mini" && (sh.phase === "question" || sh.phase === "reveal")) {
          cleanups.push(GN.miniView.start(next));
          GN.miniView.update(next, s, null);
          const h = next.querySelector("[data-decode]");
          if (h) cleanups.push(GN.fx.decode(h, h.dataset.decode, 900));
          if (sh.phase === "reveal" && sh.mini && sh.mini.winner) { GN.sound.play("applause"); GN.sound.play("reveal"); }
        }
        if (sh.phase === "intro" && round.kind === "music") GN.music.prepare();
        if (sh.phase === "reveal" && round.kind !== "mini" && round.kind !== "category") showAnswer(round, next, false);
        if (sh.phase === "question" || sh.phase === "reveal") { lastWhole = null; tickTimer(); }
      }

      /* ---------- Music: spiral of covers, clip playback, sound bars ---------- */
      let spiral = null, eqRaf = 0;
      function mountSpiral(round, view, revealed) {
        const host = view.querySelector(".q__spiral");
        if (!host) return;
        const item = GN.store.get().show.item;
        spiral = GN.fx.spiral(host, round.items.map(() => ({ art: null })));
        const sp = spiral;
        cleanups.push(() => sp.destroy());
        spiral.focus(item);
        // Covers of songs already revealed (never the ones still to come).
        round.items.forEach((_, i) => {
          if (i < item || (i === item && revealed)) coverFor(round, i).then((u) => u && sp.reveal(i, u, true));
        });
        eqLoop();
      }
      async function coverFor(round, i) {
        const opt = GN.music.option(round, i);
        return opt && opt.art ? GN.music.localUrl(opt.art) : null;
      }
      function eqLoop() {
        cancelAnimationFrame(eqRaf);
        const bars = root.querySelectorAll(".view:last-child .eq i");
        if (!bars.length) return;
        const lv = GN.music.player.levels(bars.length);
        bars.forEach((b, i) => { b.style.height = lv ? Math.max(8, Math.round(lv[i] * 100)) + "%" : ""; });
        root.querySelector(".view:last-child .eq").classList.toggle("is-live", !!lv);
        eqRaf = requestAnimationFrame(eqLoop);
      }
      function clipStatus() {
        const el = root.querySelector(".view:last-child [data-clip-status]");
        if (!el) return;
        const s = GN.store.get(), sh = s.show, round = G().round();
        if (sh.phase !== "question") { el.textContent = ""; return; }
        el.textContent = sh.clip.playing ? "Listen…" : sh.clip.pending ? "Get ready…" : G().hasClip() ? (sh.clip.played ? "" : "Get ready…") : "The host will play this one.";
      }

      function showAnswer(round, view, withSound) {
        const box = view.querySelector("[data-answer]");
        const text = G().answerOf(round, G().item());
        view.querySelector(".q").classList.add("is-reveal");
        if (withSound) GN.sound.play("reveal");
        // Music: the song's cover turns over in the spiral (the clip replays from game.reveal).
        if (round.kind === "music") {
          const i = GN.store.get().show.item;
          if (spiral) { const sp = spiral; coverFor(round, i).then((u) => u && sp.reveal(i, u)); }
        }
        // Word scramble: the tiles themselves fly into the answer.
        if (round.kind === "scramble") {
          if (withSound) arrange(view, G().letters(round, G().item()), true);
          return;
        }
        // Multiple choice: the right option lights up, the others fade.
        const right = Number((G().item() || {}).correct) || 0;
        view.querySelectorAll("[data-opt]").forEach((o) => {
          o.classList.toggle("is-right", Number(o.dataset.opt) === right);
          o.classList.toggle("is-wrong", Number(o.dataset.opt) !== right);
        });
        box.hidden = false;
        box.querySelector("[data-answer-text]").classList.toggle("is-long", text.length > 28);
        cleanups.push(GN.fx.decode(box.querySelector("[data-answer-text]"), text, 900));
        // Short answers are also written large in ASCII behind the question.
        if (round.kind === "tiebreak") GN.categoryView.tiebreak(view);
        if (text.length <= 12 && round.kind !== "music") {
          const fx = GN.fx.asciiField(view.querySelector(".q__ascii"), { text: text.toUpperCase(), formMs: 1100, alpha: 0.32, fill: 0.7 });
          cleanups.push(() => fx.destroy());
        }
      }

      function renderBoard() {
        const s = GN.store.get();
        const k = String(s.show.board || "off");
        if (k === boardKey) return;
        boardKey = k;
        clear(boardCleanups);
        if (!s.show.board) {
          boardEl.classList.remove("is-on");
          setTimeout(() => { if (!GN.store.get().show.board) { boardEl.hidden = true; boardEl.innerHTML = ""; } }, GN.motionOK() ? 400 : 0);
          return;
        }
        boardEl.hidden = false;
        // G a second time swaps the cards for the round-by-round table.
        const bd = s.show.board === "bd";
        boardEl.classList.toggle("is-bd", bd);
        boardEl.innerHTML = bd
          ? `<div class="stand"><header class="stand__head"><p class="eyebrow">Scoreboard</p><h2 class="display">Round <em>by round</em></h2></header><div class="board__bd" data-board-bd>${GN.breakdown.html({ caption: "" })}</div></div>`
          : standingsHTML("Scoreboard", G().round());
        requestAnimationFrame(() => boardEl.classList.add("is-on"));
        boardEl.querySelectorAll("[data-hang]").forEach((el, i) => {
          const h = GN.fx.hang(el, { startAngle: i % 2 ? 0.25 : -0.22, length: 1.3 + i * 0.12 });
          boardCleanups.push(() => h.destroy());
          hangers["board-" + el.dataset.hang] = h;
        });
      }

      // Scores changed: roll the numbers and bounce the hanging cards.
      function scoresChanged(prev) {
        const { teams } = GN.store.get();
        strip.update(prev);
        let up = false, down = false;
        teams.forEach((t) => {
          const before = (prev.teams.find((x) => x.id === t.id) || t).score;
          if (before === t.score) return;
          t.score > before ? (up = true) : (down = true);
          root.querySelectorAll(`[data-score-for="${t.id}"]`).forEach((el) => GN.ui.roll(el, before, t.score));
          [hangers[t.id], hangers["board-" + t.id]].forEach((h) => h && h.nudge(1.4));
        });
        // The round-by-round table under the scoreboard keeps up too.
        const bd = boardEl.querySelector("[data-board-bd]");
        if (bd && !boardEl.hidden) bd.innerHTML = GN.breakdown.html();
        if (up) GN.sound.play("score");
        else if (down) GN.sound.play("minus");
      }

      function tickTimer() {
        cancelAnimationFrame(raf);
        const el = root.querySelector(".view:last-child [data-timer]");
        if (!el) return;
        const s = GN.store.get(), t = s.timer, sh = s.show;
        const left = G().secondsLeft();
        const whole = Math.ceil(left - 0.001);
        const frac = t.duration ? left / t.duration : 0;
        el.querySelector(".timer__ring").style.strokeDashoffset = String(RING * (1 - frac));
        el.querySelector("[data-num]").textContent = sh.timesUp ? "0" : whole;
        const state = sh.phase === "reveal" ? "Revealed" : sh.timesUp ? "Time’s up" : t.running ? "" : t.left < t.duration ? "Paused" : "Ready";
        el.querySelector("[data-state]").textContent = state;
        el.classList.toggle("is-urgent", t.running && whole <= 5);
        el.classList.toggle("is-done", sh.timesUp);
        el.classList.toggle("is-idle", !t.running && !sh.timesUp);
        const q = el.closest(".q");
        if (q) q.classList.toggle("is-urgent", t.running && whole <= 5);
        if (t.running && lastWhole !== null && whole !== lastWhole && whole > 0) {
          GN.sound.play(whole <= 5 ? "tickUrgent" : "tick");
          if (whole <= 5) { el.classList.remove("is-beat"); void el.offsetWidth; el.classList.add("is-beat"); }
        }
        lastWhole = whole;
        if (t.running) raf = requestAnimationFrame(tickTimer);
      }

      function slam(text) {
        GN.sound.play("buzzer");
        const m = GN.store.get().show.mini, round = G().round();
        slamEl.querySelector("span").textContent = text || (round && round.kind === "mini" && m && m.stage === "look" ? "Cover it!" : "Time’s up");
        slamEl.classList.remove("is-on"); void slamEl.offsetWidth; slamEl.classList.add("is-on");
        root.classList.remove("is-shake"); void root.offsetWidth;
        if (GN.motionOK()) root.classList.add("is-shake");
      }

      let jokersKey = "";
      function renderJokers() {
        const s = GN.store.get(), round = G().round();
        strip.marks(round);
        const box = root.querySelector(".view:last-child [data-jokers]");
        if (!box || !round) return;
        const k = JSON.stringify([s.jokers, s.played, s.teams.map((t) => [t.id, t.name, t.colour]), GN.jokers.armed, round.id]);
        if (k === jokersKey && box.childElementCount) return;
        jokersKey = k;
        box.innerHTML = jokersHTML(round);
        box.classList.toggle("is-armed", GN.jokers.armed);
      }
      const onArm = () => { renderJokers(); renderHint(); };
      document.addEventListener("gn:joker-arm", onArm);

      function renderHint() {
        const r = G().round();
        const n = GN.store.get().teams.length, ph = GN.store.get().show.phase;
        const mini = r && r.kind === "mini", mode = mini && G().item() && G().item().mode;
        const teamKeys = !mini || ph === "intro" || ph === "standings" ? "score"
          : ph === "reveal" ? "pick the winner" : mode === "stopwatch" ? "team finished" : mode === "last-standing" ? "team out" : "score";
        const catKeys = r && r.kind === "category" && ph === "question" ? "· <kbd>X</kbd> out (repeat or wrong) " : "";
        const jk = GN.jokers.enabled() && r && r.number && ph !== "standings";
        if (GN.jokers.armed) { hintEl.innerHTML = `Joker: press <kbd>1</kbd>–<kbd>${n}</kbd> for the team playing it (again to take it back)`; return; }
        hintEl.innerHTML = `<kbd>Space</kbd> ${esc(G().nextLabel())} <span class="play__keys">${catKeys}${jk ? `· <kbd>J</kbd>+<kbd>1</kbd>–<kbd>${n}</kbd> joker ` : ""}· <kbd>←</kbd> back ${r && r.kind === "scramble" ? "· <kbd>X</kbd> shuffle " : ""}${r && r.kind === "music" ? "· <kbd>A</kbd> play again " : ""}· <kbd>P</kbd> pause · <kbd>1</kbd>–<kbd>${n}</kbd> ${teamKeys} · <kbd>U</kbd> undo · <kbd>G</kbd> scoreboard · <kbd>Esc</kbd> rounds</span>`;
      }

      function onChange(s, prev) {
        if (s.screen !== "play" || s.show.round == null) return;
        renderView();
        renderBoard();
        renderJokers();
        renderHint();
        clipStatus();
        if (prev) {
          if (prev.teams !== s.teams) scoresChanged(prev);
          if (s.jokerAt && s.jokerAt !== prev.jokerAt) {
            const t = s.teams.find((x) => x.id === s.jokerAt.team);
            if (t && s.jokerAt.on) { GN.sound.play("reveal"); GN.ui.toast(`${t.name} plays their joker: double points this round!`, 4000); }
            else if (t) GN.ui.toast(`${t.name}’s joker is taken back.`, 3000);
          }
          const sh = s.show, ph = prev.show;
          if (G().round() && G().round().kind === "mini" && sh.phase === "question") GN.miniView.update(viewEl.querySelector(".view:last-child"), s, prev);
          if (G().round() && G().round().kind === "category" && sh.phase === "question") {
            const what = GN.categoryView.update(viewEl.querySelector(".view:last-child"), s, prev);
            if (what === "win") { GN.sound.play("applause"); GN.sound.play("reveal"); }
            else if (what === "out") slam("Out!");
          }
          if (G().round() && G().round().kind === "tiebreak" && sh.phase === "reveal" && (ph.tb !== sh.tb)) GN.categoryView.tiebreak(viewEl.querySelector(".view:last-child"));
          if (!ph.timesUp && sh.timesUp && ph.phase === "question" && sh.phase === "question" && ph.item === sh.item && ph.round === sh.round) slam();
          if (!prev.timer.running && s.timer.running && s.timer.left === s.timer.duration && !(G().round() && G().round().kind === "category")) GN.sound.play("start");
          if (prev.timer !== s.timer || prev.show !== s.show) { lastWhole = null; tickTimer(); }
          if ((prev.show.shuffle || 0) !== (sh.shuffle || 0) && sh.phase === "question" && ph.item === sh.item && ph.round === sh.round) {
            arrange(viewEl.querySelector(".view:last-child"), G().letters(G().round(), G().item()), false);
            GN.sound.play("whoosh");
          }
        }
      }

      const unsub = GN.store.subscribe(onChange);
      onChange(GN.store.get(), null);

      return () => {
        unsub();
        document.removeEventListener("gn:joker-arm", onArm);
        GN.jokers.disarm();
        cancelAnimationFrame(raf);
        cancelAnimationFrame(eqRaf);
        clear(cleanups);
        clear(boardCleanups);
        Object.values(hangers).forEach((h) => h.destroy());
        strip.destroy();
        undock();
      };
    },

    // Keys while the show is running (see app.js for the rest).
    onKey(e) {
      const g = G(), k = e.key;
      // Mini games: number keys mark a team finished/out, or pick the winner.
      const round = g.round(), ph = GN.store.get().show.phase;
      const num = GN.digitKey(e);
      // Jokers: J, then the team's number key.
      if (GN.jokers.armed && num && !e.shiftKey) {
        const team = GN.store.get().teams[num - 1];
        GN.jokers.disarm();
        if (team && !GN.jokers.toggle(team.id)) GN.ui.toast(`${team.name}’s joker is already used${GN.jokers.roundOf(team.id) ? " in Round " + GN.jokers.roundOf(team.id).number : ""}.`, 3000);
        return true;
      }
      if (GN.jokers.armed && !num && k !== "Shift") GN.jokers.disarm();
      if (k.toLowerCase() === "j") { if (!GN.jokers.arm()) GN.ui.toast(GN.jokers.enabled() ? "Jokers are played before or during a round." : "Jokers are off. Turn them on under Pick the games.", 3000); return true; }
      if (round && round.kind === "mini" && num && (ph === "question" || ph === "reveal")) {
        const team = GN.store.get().teams[num - 1];
        if (!team) return false;
        if (ph === "reveal") GN.mini.setWinner(team.id);
        else if (e.shiftKey) GN.mini.unmark(team.id);
        else GN.mini.mark(team.id);
        return true;
      }
      // Tie-breaker result: a number key gives that team the tie-break.
      if (round && round.kind === "tiebreak" && ph === "reveal" && num) {
        const team = GN.store.get().teams[num - 1];
        if (team) GN.tiebreak.setWinner(team.id);
        return true;
      }
      if (round && round.kind === "mini" && ph === "question" && k.toLowerCase() === "p" && g.item() && g.item().mode !== "memory") { GN.mini.toggleClock(); return true; }
      // Number keys 1–8 score for that team; Shift takes the points away.
      if (num) {
        const team = GN.store.get().teams[num - 1];
        if (!team) return false;
        const pts = g.points(g.round());
        g.award(team.id, e.shiftKey ? -pts : pts);
        return true;
      }
      switch (k.toLowerCase()) {
        case " ": case "arrowright": case "pagedown": case "enter": g.advance(); return true;
        case "arrowleft": case "pageup": g.back(); return true;
        case "p": g.togglePause(); return true;
        case "t": g.restartTimer(); return true;
        case "r": if (GN.store.get().show.phase === "question") g.reveal(); return true;
        case "g": g.toggleBoard(); return true;
        case "x":
          if (round && round.kind === "category" && ph === "question") GN.category.out();
          else g.shuffle();
          return true;
        case "a": g.playClip(); return true;
        case "u": g.undo(); return true;
        case "escape": g.exit(); return true;
      }
      return false;
    }
  };
})();
