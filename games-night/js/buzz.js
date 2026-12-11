/*
 * Phone buzzers. Each team scans a QR code on the TV and gets one big buzzer on a phone
 * (one phone per team, so the team answers together). The first buzz to reach the TV
 * wins: the timer stops and the TV shows that team. The host marks it Correct (the
 * round's points, then the answer) or Wrong (that team is locked out for the question,
 * and the buzzers open again for everyone else).
 *
 * It uses the same free connection service as the phone remote (PeerJS), under its own
 * code, so a player's link can never control the show or see the answers: the TV only
 * ever sends players the team names, the scores and whether the buzzers are open.
 *
 * Buzzers open by themselves on every question of the quiz, flag, word scramble and
 * music rounds. Turn-based rounds (Category Bank, mini games, tie-breaker, Name 5)
 * don't use them.
 */
(function () {
  const S = () => GN.store.get();
  const set = (p) => GN.store.set(p);
  const PREFIX = "ugn-p-";
  const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const KINDS = ["quiz", "scramble", "music"];
  // A second buzz this soon after the first is shown on the TV as "just ahead of…".
  const CLOSE_MS = 1000;

  const libs = {};
  function load(src) {
    if (!libs[src]) {
      libs[src] = new Promise((ok, fail) => {
        const el = document.createElement("script");
        el.src = src;
        el.onload = ok;
        el.onerror = () => { delete libs[src]; fail(new Error("Couldn't load " + src)); };
        document.head.appendChild(el);
      });
    }
    return libs[src];
  }
  function newCode() {
    const bytes = new Uint8Array(5);
    (window.crypto || window.msCrypto).getRandomValues(bytes);
    return [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join("");
  }
  function setBuzzers(patch) {
    const b = S().buzzers;
    if (Object.keys(patch).every((k) => JSON.stringify(b[k]) === JSON.stringify(patch[k]))) return;
    GN.store.set((s) => ({ buzzers: { ...s.buzzers, ...patch } }));
  }
  const teamOf = (id) => S().teams.find((t) => t.id === id);
  const esc = (s) => GN.esc(s);

  const B = (GN.buzz = {
    link(code) { return `${location.origin}${location.pathname}?play=${code || S().buzzers.code}`; },
    enable() { setBuzzers({ enabled: true, code: S().buzzers.code || newCode(), status: "starting" }); },
    disable() { setBuzzers({ enabled: false, status: "off", teams: {} }); },
    newCode() { takenTries = 0; setBuzzers({ code: newCode(), status: "starting", teams: {} }); },

    // Does this round use the buzzers?
    usesBuzzers(round) { return !!round && KINDS.includes(round.kind) && !round.turns; },
    // This question's buzzes: who buzzed first, and which teams are locked out.
    state() { return S().show.buzz || { first: null, out: [], close: null, right: false }; },
    // A question is on and nobody has the buzz: the next buzz wins.
    isOpen() {
      const s = S(), st = B.state();
      if (!s.buzzers.enabled || s.screen !== "play" || s.show.phase !== "question" || s.show.timesUp) return false;
      if (!B.usesBuzzers(GN.game.round())) return false;
      return !st.first && s.teams.some((t) => !st.out.includes(t.id));
    },
    // Somebody buzzed and the host hasn't said right or wrong yet.
    pending() {
      const s = S(), st = B.state();
      return !!(s.buzzers.enabled && st.first && !st.right && s.screen === "play" && s.show.phase === "question");
    },

    // A team's phone buzzed (runs in the TV window, which hears the phones).
    // Answers "first", "late", "out" or "closed".
    buzz(teamId) {
      if (!teamOf(teamId)) return "closed";
      const st = B.state();
      if (st.first) {
        if (st.first.team === teamId) return "first";
        if (!st.close && !st.out.includes(teamId) && Date.now() - st.first.at < CLOSE_MS) {
          set((s) => ({ show: { ...s.show, buzz: { ...st, close: { team: teamId, ms: Date.now() - st.first.at } } } }));
        }
        return "late";
      }
      if (st.out.includes(teamId)) return "out";
      if (!B.isOpen()) return "closed";
      const s = S(), t = s.timer, sh = s.show;
      // Pick the clock up again after a wrong answer, if it was going (or had been started).
      const resume = t.running || (t.left > 0 && t.left < t.duration);
      GN.game.pause();
      if (sh.clip && (sh.clip.playing || sh.clip.pending)) GN.game.stopClip(false);
      set((s2) => ({ show: { ...s2.show, buzz: { first: { team: teamId, at: Date.now(), resume }, out: st.out, close: null, right: false } } }));
      GN.sound.play("buzzIn");
      return "first";
    },
    // Host: the team that buzzed got it right. The round's points, then the answer.
    correct() {
      const st = B.state(), round = GN.game.round();
      if (!st.first || st.right || !round) return false;
      GN.game.award(st.first.team, GN.game.points(round));
      set((s) => ({ show: { ...s.show, buzz: { ...st, right: true } } }));
      GN.game.reveal();
      return true;
    },
    // Host: wrong. That team is out for this question; everyone else can buzz again.
    wrong() {
      const st = B.state();
      if (!st.first || st.right) return false;
      const out = [...st.out, st.first.team];
      set((s) => ({ show: { ...s.show, buzz: { first: null, out, close: null, right: false } } }));
      GN.sound.play("minus");
      if (st.first.resume && S().show.phase === "question" && !S().show.timesUp) GN.game.startTimer();
      return true;
    },
    // Host: clear this question's buzzes (everyone can buzz again).
    reset() {
      set((s) => ({ show: { ...s.show, buzz: null } }));
      return true;
    },

    async qr(text) {
      await load("vendor/qrcode.js");
      const q = window.qrcode(0, "M");
      q.addData(text);
      q.make();
      return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    },

    // What a player's phone is told: no questions, no answers.
    view() {
      const s = S(), st = B.state(), round = GN.game.round();
      const active = s.screen === "play" && B.usesBuzzers(round) && ["question", "reveal"].includes(s.show.phase);
      return {
        title: s.pack.title,
        enabled: s.buzzers.enabled,
        teams: s.teams.map((t) => ({ id: t.id, name: t.name, colour: GN.colourHex(t.colour), score: t.score })),
        active,
        label: active ? GN.game.itemLabel(round, s.show.item) : round && s.screen === "play" ? round.name : "",
        phase: s.show.phase,
        open: B.isOpen(),
        first: st.first ? st.first.team : null,
        right: !!st.right,
        out: st.out,
        points: round ? GN.game.points(round) : 0
      };
    }
  });

  /* ---------- "Phone buzzers" box: host controls and Settings ---------- */
  B.panel = function (el) {
    let key = "";
    function render() {
      if (!el.isConnected) { unsub(); return; }
      const s = S(), b = s.buzzers;
      const k = JSON.stringify([b, s.teams.map((t) => [t.id, t.name, t.colour])]);
      if (k === key) return;
      key = k;
      if (!b.enabled) {
        el.innerHTML = `<p class="host__muted">Each team buzzes in from a phone: scan the QR code on the TV, pick your team, and the first buzz wins. Connecting needs the internet.</p>
          <button type="button" class="hbtn hbtn--big" data-bz="on">Turn on phone buzzers</button>`;
        return;
      }
      const status = {
        starting: "Starting… (the TV window sets this up; keep it open)",
        ready: "Ready: teams scan the code on the TV",
        offline: "Can’t reach the internet. Retrying… (number keys still score as usual)",
        busy: "Another TV window already has the buzzers. Close it, or make a new code.",
        error: "Couldn’t start the buzzers. Check the internet, then switch them off and on."
      }[b.status] || "Starting…";
      el.innerHTML = `
        <p class="rm-status${b.status === "ready" ? " is-ok" : b.status === "starting" ? "" : " is-warn"}">${status}</p>
        <ul class="bz-teams">${s.teams.map((t) => {
          const n = (b.teams || {})[t.id] || 0;
          return `<li style="--team:${GN.colourHex(t.colour)}" class="${n ? "is-on" : ""}"><span class="bz-teams__dot"></span>${esc(t.name)}<small>${n ? (n > 1 ? n + " phones" : "✓ phone") : "no phone yet"}</small></li>`;
        }).join("")}</ul>
        <div class="rm-qr" data-qr aria-label="QR code for the team buzzers"></div>
        <p class="rm-code">Code <b>${esc(b.code)}</b></p>
        <p class="rm-link"><a href="${esc(B.link(b.code))}" target="_blank" rel="noopener">${esc(B.link(b.code))}</a></p>
        <div class="hclip__row">
          <button type="button" class="hbtn" data-bz="copy">Copy link</button>
          <button type="button" class="hbtn" data-bz="new">New code</button>
          <button type="button" class="hbtn" data-bz="off">Turn off</button>
        </div>
        <p class="host__muted">The TV shows this code before each round. One phone per team (if two join the same team, either can buzz). Players never see the answers.</p>`;
      const box = el.querySelector("[data-qr]");
      B.qr(B.link(b.code)).then((svg) => { box.innerHTML = svg; }).catch(() => { box.textContent = "QR code unavailable: type the link instead."; });
    }
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bz]");
      if (!btn) return;
      const a = btn.dataset.bz;
      if (a === "on") B.enable();
      if (a === "off") B.disable();
      if (a === "new") B.newCode();
      if (a === "copy") {
        const link = B.link();
        (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(
          () => GN.ui.toast("Link copied."),
          () => GN.ui.toast(link, 10000));
      }
    });
    const unsub = GN.store.subscribe(render);
    render();
  };

  /* The buzz box under "Now playing" in the host controls: who buzzed, Correct / Wrong. */
  B.hostBox = function (el) {
    let key = "";
    function render() {
      if (!el.isConnected) { unsub(); return; }
      const s = S(), st = B.state(), round = GN.game.round();
      const on = s.buzzers.enabled && s.screen === "play" && B.usesBuzzers(round) && ["question", "reveal"].includes(s.show.phase);
      const k = JSON.stringify([on, st, s.show.phase, s.show.timesUp, s.teams.map((t) => [t.id, t.name])]);
      if (k === key) return;
      key = k;
      el.hidden = !on;
      if (!on) { el.innerHTML = ""; return; }
      const first = st.first && teamOf(st.first.team);
      const outs = st.out.map(teamOf).filter(Boolean);
      const pts = GN.game.points(round);
      let head;
      if (first && st.right) head = `<p class="hbz__who" style="--team:${GN.colourHex(first.colour)}">✓ ${esc(first.name)} got it (+${pts})</p>`;
      else if (first) {
        const close = st.close && teamOf(st.close.team);
        head = `<p class="hbz__who" style="--team:${GN.colourHex(first.colour)}">🔔 ${esc(first.name)} buzzed first</p>
          ${close ? `<p class="host__muted">${esc(close.name)} buzzed ${st.close.ms < 10 ? "a split second" : (st.close.ms / 1000).toFixed(2) + "s"} later</p>` : ""}
          <div class="hclip__row">
            <button type="button" class="hbtn hbtn--ok hbtn--big" data-bzh="correct">Correct (+${pts})</button>
            <button type="button" class="hbtn hbtn--danger hbtn--big" data-bzh="wrong">Wrong: lock them out</button>
          </div>
          <p class="host__muted">Keys on the TV: C correct · W wrong</p>`;
      } else if (s.show.phase === "question" && !s.show.timesUp && outs.length >= s.teams.length) head = `<p class="hbz__who">Every team is out. Reveal the answer when you’re ready.</p>`;
      else if (B.isOpen()) head = `<p class="hbz__who is-open">Buzzers open</p>`;
      else head = `<p class="hbz__who is-closed">Buzzers closed</p>`;
      el.innerHTML = `<p class="host__k">Phone buzzers</p>${head}
        ${outs.length ? `<p class="host__muted">Locked out: ${outs.map((t) => esc(t.name)).join(", ")}</p>` : ""}
        ${(st.first || outs.length) && !st.right ? `<div><button type="button" class="hbtn" data-bzh="reset">Clear buzzes (everyone can buzz again)</button></div>` : ""}`;
    }
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bzh]");
      if (btn) B[btn.dataset.bzh]();
    });
    const unsub = GN.store.subscribe(render);
    render();
  };

  /* ---------- The TV window: the hub the phones talk to ---------- */
  let peer = null, peerCode = "", conns = new Set(), sendTimer = 0, retry = 0, takenTries = 0, startingFor = "";

  function countPhones() {
    const teams = {};
    conns.forEach((c) => { if (c._team) teams[c._team] = (teams[c._team] || 0) + 1; });
    setBuzzers({ teams });
  }
  function sendView() {
    clearTimeout(sendTimer);
    sendTimer = setTimeout(() => {
      const msg = { type: "view", view: B.view() };
      conns.forEach((c) => { try { if (c.open) c.send(msg); } catch (e) { /* ignore */ } });
    }, 30);
  }
  function handle(conn, msg) {
    if (!msg || typeof msg !== "object") return;
    conn._seen = Date.now();
    if (msg.type === "ping") return;
    if (msg.type === "hello") { try { conn.send({ type: "view", view: B.view() }); } catch (e) { /* ignore */ } return; }
    if (msg.type === "join") {
      conn._team = teamOf(msg.team) ? msg.team : null;
      countPhones();
      return;
    }
    if (msg.type === "buzz") {
      const team = teamOf(msg.team) ? msg.team : conn._team;
      if (team && team !== conn._team) { conn._team = team; countPhones(); }
      const result = team ? B.buzz(team) : "closed";
      try { conn.send({ type: "buzzed", id: msg.id, result }); } catch (e) { /* ignore */ }
    }
  }
  async function startHub() {
    const b = S().buzzers;
    if (peer && peerCode === b.code && !peer.destroyed) return;
    if (startingFor === b.code) return;
    stopHub();
    startingFor = peerCode = b.code;
    setBuzzers({ status: "starting" });
    try { await load("vendor/peerjs.min.js"); } catch (e) { startingFor = ""; setBuzzers({ status: "error" }); return; }
    startingFor = "";
    if (!S().buzzers.enabled || S().buzzers.code !== peerCode) return;
    const me = (peer = new window.Peer(PREFIX + peerCode, { debug: 0 }));
    const mine = () => peer === me;
    peer.on("open", () => { if (!mine()) return; retry = 0; takenTries = 0; setBuzzers({ status: "ready" }); });
    peer.on("connection", (conn) => {
      conn.on("open", () => { if (!mine()) return; conn._seen = Date.now(); conns.add(conn); sendView(); });
      conn.on("data", (msg) => handle(conn, msg));
      const gone = () => { if (conns.delete(conn)) countPhones(); };
      conn.on("close", gone);
      conn.on("error", gone);
    });
    peer.on("disconnected", () => {
      if (!mine() || peer.destroyed) return;
      setBuzzers({ status: "offline" });
      setTimeout(() => { if (peer && !peer.destroyed && peer.disconnected) peer.reconnect(); }, Math.min(15000, 2000 * ++retry));
    });
    peer.on("error", (err) => {
      if (!mine()) return;
      const code = peerCode;
      const again = (ms) => setTimeout(() => { if (S().buzzers.enabled && S().buzzers.code === code) { stopHub(); startHub(); } }, ms);
      if (err.type === "unavailable-id") {
        // Right after a reload the service still remembers this TV for a few seconds.
        if (++takenTries > 12) { setBuzzers({ status: "busy" }); return; }
        setBuzzers({ status: "starting" });
        again(5000);
      } else if (["network", "server-error", "socket-error", "socket-closed"].includes(err.type)) {
        setBuzzers({ status: "offline" });
        again(Math.min(20000, 3000 * ++retry));
      }
    });
  }
  function stopHub() {
    conns.forEach((c) => { try { c.close(); } catch (e) { /* ignore */ } });
    conns.clear();
    const p = peer;
    peer = null;
    peerCode = "";
    if (p) { try { p.destroy(); } catch (e) { /* ignore */ } }
  }

  /* What the TV shows: the join card before a round, and the banner when a team buzzes. */
  function tvOverlay() {
    const join = document.createElement("aside");
    join.className = "bz-join";
    join.setAttribute("aria-label", "Join the buzzers");
    join.hidden = true;
    const banner = document.createElement("div");
    banner.className = "bz-banner";
    banner.setAttribute("role", "status");
    banner.hidden = true;
    const pill = document.createElement("div");
    pill.className = "bz-pill";
    pill.hidden = true;
    document.body.append(join, banner, pill);
    let joinKey = "", bannerKey = "", pillKey = "";
    function render() {
      const s = S(), b = s.buzzers, st = B.state();
      // Before the show and between rounds: how to join.
      const showJoin = b.enabled && b.code && (["title", "teams", "setup", "rules", "order"].includes(s.screen) || (s.screen === "play" && ["intro", "standings"].includes(s.show.phase) && !s.show.board));
      const jk = showJoin ? JSON.stringify([b.code, b.teams, s.teams.map((t) => [t.id, t.name, t.colour])]) : "";
      if (jk !== joinKey) {
        joinKey = jk;
        join.hidden = !showJoin;
        if (showJoin) {
          join.innerHTML = `<div class="bz-join__qr" data-qr></div>
            <div class="bz-join__txt"><p class="bz-join__h">Buzz in from your phone</p>
              <p class="bz-join__sub">One phone per team. Scan, then pick your team.</p>
              <p class="bz-join__code">Code <b>${esc(b.code)}</b></p>
              <ul class="bz-join__teams">${s.teams.map((t) => `<li style="--team:${GN.colourHex(t.colour)}" class="${(b.teams || {})[t.id] ? "is-on" : ""}">${(b.teams || {})[t.id] ? "✓ " : ""}${esc(t.name)}</li>`).join("")}</ul></div>`;
          const box = join.querySelector("[data-qr]");
          B.qr(B.link(b.code)).then((svg) => { box.innerHTML = svg; }).catch(() => { box.textContent = B.link(b.code); });
        }
      }
      // A team has the buzz.
      const first = B.pending() && teamOf(st.first.team);
      const bk = first ? JSON.stringify([first.id, first.name, first.colour, st.close]) : "";
      if (bk !== bannerKey) {
        bannerKey = bk;
        banner.hidden = !first;
        if (first) {
          const close = st.close && teamOf(st.close.team);
          banner.style.setProperty("--team", GN.colourHex(first.colour));
          banner.innerHTML = `<p class="bz-banner__eyebrow">Buzzed first</p><p class="bz-banner__name">${esc(first.name)}</p>
            ${close ? `<p class="bz-banner__close">${st.close.ms < 10 ? "Just" : (st.close.ms / 1000).toFixed(2) + "s"} ahead of ${esc(close.name)}</p>` : ""}`;
          banner.classList.remove("is-in");
          void banner.offsetWidth;
          banner.classList.add("is-in");
        }
      }
      // During a question: buzzers open, and who's locked out.
      const round = GN.game.round();
      const showPill = b.enabled && s.screen === "play" && s.show.phase === "question" && B.usesBuzzers(round) && !first && !s.show.board;
      const outs = showPill ? st.out.map(teamOf).filter(Boolean) : [];
      const open = showPill && B.isOpen();
      const pk = showPill ? JSON.stringify([open, outs.map((t) => t.id)]) : "";
      if (pk !== pillKey) {
        pillKey = pk;
        pill.hidden = !showPill || (!open && !outs.length);
        pill.innerHTML = `${open ? `<span class="bz-pill__dot"></span> Buzzers open` : outs.length >= s.teams.length ? "Every team is out" : "Buzzers closed"}
          ${outs.map((t) => `<span class="bz-pill__out" style="--team:${GN.colourHex(t.colour)}">${esc(t.name)} out</span>`).join("")}`;
      }
    }
    GN.store.subscribe(render);
    render();

    // C = correct, W = wrong, while a team has the buzz.
    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !B.pending()) return;
      if (e.target.matches && e.target.matches("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector("dialog[open]")) return;
      const k = e.key.toLowerCase();
      if (k !== "c" && k !== "w") return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (k === "c") B.correct(); else B.wrong();
    }, true);
  }

  if (GN.role === "show") {
    window.addEventListener("pagehide", stopHub);
    GN.store.subscribe((s, prev) => {
      const b = s.buzzers, p = prev && prev.buzzers;
      if (b.enabled && (!p || !p.enabled || p.code !== b.code || !peer)) startHub();
      if (!b.enabled && peer) stopHub();
      if (conns.size) sendView();
    });
    window.addEventListener("load", () => { if (S().buzzers.enabled) startHub(); });
    // A phone that has gone quiet no longer counts.
    setInterval(() => {
      let dropped = false;
      conns.forEach((c) => { if (Date.now() - (c._seen || 0) > 15000) { conns.delete(c); dropped = true; try { c.close(); } catch (e) { /* ignore */ } } });
      if (dropped) countPhones();
    }, 5000);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tvOverlay); else tvOverlay();
  }

  /* ---------- A player's phone: ?play=CODE ---------- */
  if (GN.role !== "player") return;

  const TEAM_KEY = "gn.player.team";
  let conn = null, phonePeer = null, view = null, myTeam = "", buzzes = 0, waiting = false, result = "", resultFor = "";
  let wake = null, backoff = 0, pingTimer = 0, retryTimer = 0, started = false, picking = false;
  try { const saved = JSON.parse(localStorage.getItem(TEAM_KEY) || "null"); if (saved && saved.code === GN.playCode) myTeam = saved.team; } catch (e) { /* ignore */ }

  const stage = () => document.getElementById("stage");
  function send(msg) { try { if (conn && conn.open) { conn.send(msg); return true; } } catch (e) { /* ignore */ } return false; }
  function vibrate(p) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) { /* ignore */ } } }
  async function keepAwake() {
    try { if ("wakeLock" in navigator && !wake && document.visibilityState === "visible") { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); } } catch (e) { /* not allowed */ }
  }
  function chooseTeam(id) {
    myTeam = id;
    picking = false;
    try { localStorage.setItem(TEAM_KEY, JSON.stringify({ code: GN.playCode, team: id })); } catch (e) { /* ignore */ }
    send({ type: "join", team: id });
    vibrate(10);
    render();
  }
  // Whatever happened to the last buzz belongs to that question only.
  const questionKey = (v) => v ? [v.label, v.phase === "question"].join("|") : "";

  function render(note) {
    const el = stage();
    if (!view) {
      el.innerHTML = `<div class="rm"><p class="eyebrow">Phone buzzer</p><h1 class="rm__title">Connecting…</h1>
        <p class="rm__msg">${note || `Code <b>${esc(GN.playCode)}</b>. Keep this page open.`}</p></div>`;
      return;
    }
    const team = view.teams.find((t) => t.id === myTeam);
    if (!team || picking) {
      el.innerHTML = `<div class="rm bz-pick"><p class="eyebrow">${esc(view.title)}</p><h1 class="rm__title">Pick your team</h1>
        <p class="rm__msg">One phone per team. Whoever holds it buzzes for everyone.</p>
        <div class="bz-pick__list">${view.teams.map((t) => `<button type="button" class="bz-pick__team" style="--team:${t.colour}" data-team="${esc(t.id)}">${esc(t.name)}</button>`).join("")}</div></div>`;
      return;
    }
    if (resultFor !== questionKey(view)) { result = ""; resultFor = ""; }
    const firstTeam = view.first && view.teams.find((t) => t.id === view.first);
    const out = view.out.includes(team.id);
    let state, big, msg;
    if (!view.enabled) { state = "off"; big = "Off"; msg = "The host has switched the buzzers off."; }
    else if (view.first === team.id && view.right) { state = "right"; big = "Correct!"; msg = `+${view.points} for ${esc(team.name)}`; }
    else if (view.first === team.id) { state = "first"; big = "You’re first!"; msg = "Give your answer to the host."; }
    else if (out) { state = "out"; big = "Locked out"; msg = "Wrong answer: you’re out for this question."; }
    else if (firstTeam && view.phase === "question" && !view.right) { state = "late"; big = "Too late"; msg = `${esc(firstTeam.name)} buzzed first.`; }
    else if (view.open) { state = "open"; big = waiting ? "…" : "Buzz"; msg = result === "closed" ? "Not open yet." : "Tap the moment you know it."; }
    else if (view.active && view.phase === "question") { state = "closed"; big = "Wait"; msg = "Buzzers are closed for this question."; }
    else { state = "wait"; big = "Get ready"; msg = view.active ? "Next question coming up." : "The buzzer wakes up when a question is on."; }
    el.innerHTML = `<div class="bz-phone is-${state}" style="--team:${team.colour}${firstTeam && state === "late" ? `;--other:${firstTeam.colour}` : ""}">
      <header class="bz-phone__top"><span class="bz-phone__team">${esc(team.name)}</span><span class="bz-phone__score">${team.score}</span></header>
      <p class="bz-phone__label">${esc(view.label || view.title)}</p>
      <button type="button" class="bz-phone__btn" data-buzz ${state === "open" && !waiting ? "" : "aria-disabled=\"true\""}><span>${big}</span></button>
      <p class="bz-phone__msg">${msg}</p>
      <button type="button" class="bz-phone__change" data-change>Change team</button>
    </div>`;
  }

  function buzz() {
    if (!view || !view.open || waiting || !myTeam) return;
    const id = ++buzzes;
    if (!send({ type: "buzz", id, team: myTeam })) { banner("Not connected. Reconnecting…"); return; }
    waiting = true;
    vibrate(25);
    render();
    setTimeout(() => { if (waiting && buzzes === id) { waiting = false; render(); } }, 4000);
  }
  function banner(text) {
    let el = document.querySelector(".rm-banner");
    if (!text) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.className = "rm-banner"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = text;
  }

  function connect() {
    if (conn && conn.open) return;
    if (started) banner("Reconnecting to the TV…");
    const open = () => {
      conn = phonePeer.connect(PREFIX + GN.playCode, { reliable: true });
      const timer = setTimeout(() => { if (!conn.open) fail("timeout"); }, 12000);
      conn.on("open", () => {
        clearTimeout(timer); backoff = 0; banner(""); started = true;
        conn.send({ type: "hello" });
        if (myTeam) conn.send({ type: "join", team: myTeam });
        keepAwake();
      });
      clearInterval(pingTimer);
      pingTimer = setInterval(() => send({ type: "ping" }), 5000);
      conn.on("data", (msg) => {
        if (!msg || typeof msg !== "object") return;
        if (msg.type === "view") {
          const was = view && view.first;
          view = msg.view;
          if (view.first && view.first === myTeam && was !== myTeam) vibrate([60, 40, 60]);
          if (!picking || !document.querySelector(".bz-pick")) render();
        } else if (msg.type === "buzzed" && msg.id === buzzes) {
          waiting = false;
          result = msg.result;
          resultFor = questionKey(view);
          render();
        }
      });
      conn.on("close", () => fail("closed"));
      conn.on("error", () => fail("error"));
    };
    if (phonePeer && !phonePeer.destroyed && phonePeer.open) return open();
    if (phonePeer) { try { phonePeer.destroy(); } catch (e) { /* ignore */ } }
    phonePeer = new window.Peer({ debug: 0 });
    phonePeer.on("open", open);
    phonePeer.on("error", (err) => fail(err.type));
  }
  function fail(why) {
    if ((conn && conn.open) || retryTimer) return;
    const wait = Math.min(15000, 1500 * 2 ** backoff++);
    const msg = why === "peer-unavailable"
      ? "Can’t find the show. Check the TV is on with the phone buzzers switched on."
      : "Can’t reach the TV. Check this phone is online.";
    if (!view) render(`${msg} Trying again in ${Math.round(wait / 1000)} seconds.`);
    else banner(msg + " Retrying…");
    retryTimer = setTimeout(() => { retryTimer = 0; connect(); }, wait);
  }

  B.startPhone = async function () {
    document.body.classList.add("is-player");
    document.title = "Buzzer · Games Night";
    render();
    const el = stage();
    // pointerdown, not click: every millisecond counts.
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest("[data-buzz]")) { e.preventDefault(); buzz(); }
    });
    el.addEventListener("keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && e.target.closest("[data-buzz]")) { e.preventDefault(); buzz(); }
    });
    el.addEventListener("click", (e) => {
      const t = e.target.closest("[data-team]");
      if (t) { chooseTeam(t.dataset.team); return; }
      if (e.target.closest("[data-change]")) { picking = true; render(); }
    });
    try { await load("vendor/peerjs.min.js"); } catch (err) {
      render("The buzzers need the internet to connect.");
      return;
    }
    connect();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { keepAwake(); if (!conn || !conn.open) connect(); } });
    window.addEventListener("online", () => { if (!conn || !conn.open) connect(); });
    window.addEventListener("pagehide", () => { try { conn && conn.close(); phonePeer && phonePeer.destroy(); } catch (e) { /* ignore */ } });
  };
})();
