/*
 * Pick the games: how many rounds, which game each round is, and how many questions.
 * Ready-made line-ups are one tap away. Changes save straight away, unless a game is
 * already under way: then they wait for a yes, because new games start the scores again.
 */
(function () {
  GN.screens = GN.screens || {};
  const esc = GN.esc;
  const L = () => GN.lineup;

  // Each kind of game has its own colour on this screen.
  const TINT = { music: "var(--neon)", scramble: "var(--iris)", quiz: "var(--ember)", mini: "#c6ff3d", category: "#5ce1ff" };
  const tint = (g) => g.tint || TINT[g.kind] || "var(--paper)";
  const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  GN.numberWord = (n) => WORDS[n] || String(n);

  GN.screens.setup = {
    label: "Games",
    mount(root, nav) {
      const pack = GN.store.get().pack;
      const games = L().library(pack);
      const hasTiebreak = pack.rounds.some((r) => r.kind === "tiebreak");
      let draft = JSON.parse(JSON.stringify(L().current()));
      let dirty = false;

      root.innerHTML = `
        <div class="setup">
          <header class="teams__head">
            <p class="eyebrow">Game night · step 3</p>
            <h2 class="display">Pick the <em>games</em></h2>
            <p class="teams__summary" data-summary aria-live="polite"></p>
          </header>
          <div class="presets" role="group" aria-label="Ready-made line-ups" data-presets></div>
          <div class="presets presets--themes" role="group" aria-label="Themed nights" data-themes></div>
          <div class="count setup__count">
            <span class="count__label" id="rounds-label">Rounds</span>
            <button type="button" class="step-btn" data-rounds="-1" aria-label="One round fewer">−</button>
            <output class="setup__n" data-n aria-labelledby="rounds-label"></output>
            <button type="button" class="step-btn" data-rounds="1" aria-label="One round more">+</button>
          </div>
          <p class="setup__full" data-full hidden>Every question is in a round. To add a round, give another round fewer questions.</p>
          <ol class="slots" data-slots></ol>
          ${hasTiebreak ? `<label class="set-row setup__tb"><span>Tie-breaker if the top teams finish level</span>
            <input type="checkbox" class="toggle" data-tb></label>` : ""}
          <div class="set-row setup__jk">
            <label for="jk"><span>Jokers: each team doubles one round</span><small class="setup__hint">Before a round starts, a team can play its one joker: every point it scores in that round counts twice.</small></label>
            <span class="setup__mixbtns"><label class="setup__tgl"><span class="sr">Jokers</span><input id="jk" type="checkbox" class="toggle" data-jk></label></span>
          </div>
          <div class="set-row setup__jk">
            <label for="tt"><span>Take turns: one question per team</span><small class="setup__hint">Each question goes to one team, in order, instead of every team answering it. Phone buzzers rest while it's on. With 8 teams, give each round 8 questions.</small></label>
            <span class="setup__mixbtns"><label class="setup__tgl"><span class="sr">Take turns</span><input id="tt" type="checkbox" class="toggle" data-tt></label></span>
          </div>
          <div class="set-row setup__mix">
            <label for="mix"><span>Shuffle the questions</span><small class="setup__hint">Different questions in a different order each time you mix.</small></label>
            <span class="setup__mixbtns">
              <button type="button" class="btn btn--ghost btn--small" data-remix hidden>New mix</button>
              <label class="setup__tgl"><span class="sr">Shuffle the questions</span><input id="mix" type="checkbox" class="toggle" data-mix></label>
            </span>
          </div>
          <div class="setup__confirm" data-confirm hidden role="alert">
            <p>A game is under way. Playing these games instead starts every team's score again from 0.</p>
            <div class="set-reset__btns">
              <button type="button" class="btn btn--small btn--danger" data-apply>Use these games</button>
              <button type="button" class="btn btn--ghost btn--small" data-discard>Keep the games we're playing</button>
            </div>
          </div>
          <div class="teams__actions">
            <button class="btn btn--ghost" type="button" data-back>Back</button>
            <button class="btn" type="button" data-next data-autofocus>House rules
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          </div>
          <section class="nights" aria-labelledby="nights-h">
            <h3 class="rules__sub" id="nights-h">Saved game nights</h3>
            <p class="nights__note">Save these teams, games, points and timers to play them again with one tap.</p>
            <form class="nights__save" data-night-save>
              <label class="sr" for="night-name">Name for this game night</label>
              <input id="night-name" class="field__input" maxlength="40" placeholder="For example: Family Christmas" autocomplete="off">
              <button class="btn btn--small" type="submit">Save this night</button>
            </form>
            <ul class="nights__list" data-nights></ul>
          </section>
        </div>`;

      const $ = (q) => root.querySelector(q);
      const game = (id) => games.find((g) => g.id === id);
      const newSeed = (old) => { let n; do n = 1 + Math.floor(Math.random() * 2147483646); while (n === old); return n; };

      // Saved game nights. Loading or deleting takes a second tap when it would lose something.
      let armed = null;
      function renderNights() {
        const list = GN.nights.list();
        $("[data-nights]").innerHTML = list.length ? list.map((n) => `
          <li class="night">
            <span class="night__name">${esc(n.name)}</span>
            <span class="night__meta">${esc(GN.nights.summary(n))} · saved ${new Date(n.savedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
            <span class="night__btns">
              <button type="button" class="btn btn--small${armed === "load:" + n.id ? " btn--danger" : ""}" data-night-load="${n.id}">${armed === "load:" + n.id ? "Tap again: scores go back to 0" : "Load"}</button>
              <button type="button" class="btn btn--ghost btn--small${armed === "del:" + n.id ? " btn--danger" : ""}" data-night-del="${n.id}" aria-label="${armed === "del:" + n.id ? "Tap again to delete " + esc(n.name) : "Delete " + esc(n.name)}">${armed === "del:" + n.id ? "Tap again to delete" : "Delete"}</button>
            </span>
          </li>`).join("") : `<li class="nights__empty">Nothing saved yet.</li>`;
      }
      root.addEventListener("submit", (e) => {
        if (!e.target.matches("[data-night-save]")) return;
        e.preventDefault();
        const input = $("#night-name");
        const night = GN.nights.save(input.value, JSON.parse(JSON.stringify(draft)));
        if (!night) { GN.ui.toast("This browser wouldn't save it (storage may be full or blocked)."); return; }
        input.value = "";
        armed = null;
        renderNights();
        GN.ui.toast(`Saved “${night.name}”.`);
      });
      root.addEventListener("click", (e) => {
        const load = e.target.closest("[data-night-load]"), del = e.target.closest("[data-night-del]");
        if (!load && !del) { if (armed && !e.target.closest(".nights")) { armed = null; renderNights(); } return; }
        const id = (load || del).dataset[load ? "nightLoad" : "nightDel"];
        const key = (load ? "load:" : "del:") + id;
        if (armed !== key && (del || L().inProgress())) { armed = key; renderNights(); root.querySelector(`[data-night-${load ? "load" : "del"}="${id}"]`).focus(); return; }
        armed = null;
        if (del) { GN.nights.remove(id); renderNights(); $("#night-name").focus(); return; }
        const night = GN.nights.load(id);
        dirty = false;
        draft = JSON.parse(JSON.stringify(L().current()));
        normalise();
        render("[data-next]");
        renderNights();
        if (night) GN.ui.toast(`Loaded “${night.name}”: ${GN.nights.summary(night)}.`);
      });

      // Keep every slot playable: counts within the questions left, never an empty slot.
      function normalise() {
        const rounds = draft.rounds;
        for (let i = 0; i < rounds.length; i++) {
          if (!game(rounds[i].game)) rounds[i].game = games[0].id;
          let free = L().left(pack, rounds, i);
          if (!free) {
            const other = games.find((g) => L().left(pack, [...rounds.slice(0, i), { game: g.id, count: 1 }], i) > 0);
            if (!other) { rounds.splice(i, 1); i--; continue; }
            rounds[i].game = other.id;
            free = L().left(pack, rounds, i);
          }
          rounds[i].count = Math.max(1, Math.min(free, Math.floor(rounds[i].count) || 1));
        }
      }
      // A new round: a game not in the line-up yet if there is one, else the one with most left.
      function newSlot() {
        const rounds = draft.rounds;
        const freeFor = (g) => L().left(pack, [...rounds, { game: g.id, count: 1 }], rounds.length);
        const unused = games.find((g) => !rounds.some((e) => e.game === g.id) && freeFor(g) > 0);
        const best = unused || games.slice().sort((a, b) => freeFor(b) - freeFor(a))[0];
        const free = best ? freeFor(best) : 0;
        return free ? { game: best.id, count: Math.min(5, free) } : null;
      }

      function slotHTML(e, i) {
        const g = game(e.game);
        const free = L().left(pack, draft.rounds, i);
        const option = (x) => {
          const can = L().left(pack, [...draft.rounds.slice(0, i), { game: x.id, count: 1 }], i) > 0;
          return `<option value="${esc(x.id)}" ${x.id === e.game ? "selected" : ""} ${can ? "" : "disabled"}>${esc(x.name)}${can ? "" : " (all used)"}</option>`;
        };
        // Everyday games first, then one group per theme.
        const themes = [...new Set(games.map((x) => x.theme).filter(Boolean))];
        const options = themes.length
          ? `<optgroup label="Games">${games.filter((x) => !x.theme).map(option).join("")}</optgroup>` +
            themes.map((t) => `<optgroup label="${esc(t)}">${games.filter((x) => x.theme === t).map(option).join("")}</optgroup>`).join("")
          : games.map(option).join("");
        const n = draft.rounds.length;
        return `
          <li class="slot" style="--tint:${tint(g)}">
            <span class="slot__no">Round ${i + 1}</span>
            <label class="slot__game"><span class="sr">Game for round ${i + 1}</span>
              <select class="field__input" data-game="${i}">${options}</select></label>
            <p class="slot__blurb">${g.theme ? `<span class="slot__theme">${esc(g.theme)}</span> ` : ""}${esc(g.blurb || "")}</p>
            <div class="slot__qs">
              <button type="button" class="step-btn" data-count="${i}" data-by="-1" ${e.count <= 1 ? "disabled" : ""} aria-label="Fewer ${L().noun(g, 2)} in round ${i + 1}">−</button>
              <span class="slot__count"><b>${e.count}</b> ${L().noun(g, e.count)}</span>
              <button type="button" class="step-btn" data-count="${i}" data-by="1" ${e.count >= free ? "disabled" : ""} aria-label="More ${L().noun(g, 2)} in round ${i + 1}">+</button>
            </div>
            <div class="slot__move">
              <button type="button" class="step-btn" data-move="${i}" data-by="-1" ${i === 0 ? "disabled" : ""} aria-label="Move round ${i + 1} earlier">↑</button>
              <button type="button" class="step-btn" data-move="${i}" data-by="1" ${i === n - 1 ? "disabled" : ""} aria-label="Move round ${i + 1} later">↓</button>
              <button type="button" class="step-btn" data-remove="${i}" ${n <= 1 ? "disabled" : ""} aria-label="Remove round ${i + 1}">✕</button>
            </div>
          </li>`;
      }

      function render(focusSel) {
        const rounds = L().build(pack, draft);
        const n = draft.rounds.length;
        const qs = draft.rounds.reduce((t, e) => t + e.count, 0);
        const teams = GN.store.get().teams.length;
        $("[data-summary]").textContent = `${n} ${n === 1 ? "round" : "rounds"} · ${qs} to play · about ${L().minutes(rounds)} minutes · ${teams} teams`;
        $("[data-n]").textContent = n;
        root.querySelector('[data-rounds="-1"]').disabled = n <= 1;
        const noneLeft = !newSlot();
        root.querySelector('[data-rounds="1"]').disabled = n >= L().MAX_ROUNDS || noneLeft;
        $("[data-full]").hidden = !(noneLeft && n < L().MAX_ROUNDS);
        const on = L().matches(draft);
        const presetHTML = (p) => `
          <button type="button" class="preset${p.theme ? " preset--theme" : ""}" data-preset="${p.id}" aria-pressed="${on === p.id}">
            <span class="preset__name">${esc(p.name)}</span><span class="preset__note">${esc(p.note)}</span></button>`;
        const usable = L().PRESETS.filter((p) => L().preset(p.id, pack));
        $("[data-presets]").innerHTML = usable.filter((p) => !p.theme).map(presetHTML).join("");
        $("[data-themes]").innerHTML = usable.filter((p) => p.theme).map(presetHTML).join("");
        $("[data-themes]").hidden = !usable.some((p) => p.theme);
        const mixOn = typeof draft.shuffle === "number";
        $("[data-mix]").checked = mixOn;
        $("[data-remix]").hidden = !mixOn;
        $("[data-slots]").innerHTML = draft.rounds.map(slotHTML).join("");
        const tb = $("[data-tb]");
        if (tb) tb.checked = draft.tiebreak !== false;
        $("[data-jk]").checked = draft.jokers === true;
        $("[data-jk]").disabled = n < 2;
        $("[data-tt]").checked = draft.turns === true;
        $("[data-confirm]").hidden = !dirty;
        if (focusSel) { const f = root.querySelector(focusSel); if (f && !f.disabled) f.focus(); }
      }

      // Point at "Use these games" / "Keep the games we're playing".
      function nudge() { const c = $("[data-confirm]"); c.classList.remove("is-nudge"); void c.offsetWidth; c.classList.add("is-nudge"); c.querySelector("[data-apply]").focus(); }
      // Pressing H asks this first: games picked but not saved yet would not be in the host controls.
      GN.setupUnsaved = () => { if (!dirty) return false; nudge(); return true; };

      // Save straight away, or hold the change until the host says yes.
      function changed(focusSel) {
        normalise();
        if (L().inProgress()) dirty = JSON.stringify(draft) !== JSON.stringify(L().current());
        else { dirty = false; L().set(JSON.parse(JSON.stringify(draft))); }
        render(focusSel);
      }

      root.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        const d = b.dataset;
        if (d.preset) { const mix = draft.shuffle, turns = draft.turns; draft = L().preset(d.preset, pack); if (mix != null) draft.shuffle = mix; if (turns) draft.turns = true; return changed(`[data-preset="${d.preset}"]`); }
        if ("remix" in d) { draft.shuffle = newSeed(draft.shuffle); changed("[data-remix]"); return GN.ui.toast("New mix: fresh questions in every round."); }
        if (d.rounds) {
          if (d.rounds === "1") { const s = newSlot(); if (s) draft.rounds.push(s); }
          else draft.rounds.pop();
          return changed(`[data-rounds="${d.rounds}"]`);
        }
        if (d.count != null) { draft.rounds[+d.count].count += +d.by; return changed(`[data-count="${d.count}"][data-by="${d.by}"]`); }
        if (d.move != null) {
          const i = +d.move, j = i + +d.by, r = draft.rounds;
          [r[i], r[j]] = [r[j], r[i]];
          return changed(`[data-move="${j}"][data-by="${d.by}"]`);
        }
        if (d.remove != null) { draft.rounds.splice(+d.remove, 1); return changed(`[data-game="${Math.max(0, +d.remove - 1)}"]`); }
        if ("apply" in d) { L().set(JSON.parse(JSON.stringify(draft))); dirty = false; GN.ui.toast("New games saved. Scores are back to 0."); return render("[data-next]"); }
        if ("discard" in d) { draft = JSON.parse(JSON.stringify(L().current())); dirty = false; return render("[data-next]"); }
        if ("back" in d) return nav.back();
        if ("next" in d) {
          if (dirty) return nudge();
          return nav.next();
        }
      });
      root.addEventListener("change", (e) => {
        const t = e.target;
        if (t.dataset.game != null) {
          const i = +t.dataset.game;
          draft.rounds[i] = { game: t.value, count: Math.max(draft.rounds[i].count, 5) };
          return changed(`[data-game="${i}"]`);
        }
        if (t.matches("[data-tb]")) { draft.tiebreak = t.checked; return changed("[data-tb]"); }
        // Jokers switch on or off straight away, without starting the scores again.
        if (t.matches("[data-jk]")) {
          draft.jokers = t.checked;
          GN.jokers.setEnabled(t.checked);
          return GN.ui.toast(t.checked ? "Jokers on: each team can double one round." : "Jokers off: every round scores normally.");
        }
        // Take turns switches on or off straight away too.
        if (t.matches("[data-tt]")) {
          draft.turns = t.checked;
          L().setTurns(t.checked);
          return GN.ui.toast(t.checked ? "Taking turns: each question goes to one team, in order." : "Every team answers every question.");
        }
        if (t.matches("[data-mix]")) { if (t.checked) draft.shuffle = newSeed(); else delete draft.shuffle; return changed("[data-mix]"); }
      });

      // Another window (the host's) changed the line-up: show it, unless we're mid-edit.
      const unsub = GN.store.subscribe((s, prev) => {
        if (s.lineup !== prev.lineup && !dirty) { draft = JSON.parse(JSON.stringify(L().current())); render(); }
      });
      normalise();
      render();
      renderNights();
      return () => { unsub(); GN.setupUnsaved = null; };
    }
  };
})();
