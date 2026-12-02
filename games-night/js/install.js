/*
 * The app on a phone, tablet or computer: "Add to home screen" and the welcome guide.
 *
 * Chrome, Edge and Android can install it with one button (the browser offers it through
 * "beforeinstallprompt"). iPhones and iPads can't: there it's Share → Add to Home Screen,
 * so the guide shows those steps instead. Once installed it opens full screen from the
 * home screen and works offline.
 */
(function () {
  const WELCOMED = "gn.welcome.v1";
  let deferred = null;

  const standalone = () => !!((window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches)) || navigator.standalone);
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    document.dispatchEvent(new CustomEvent("gn:install-change"));
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    GN.ui && GN.ui.toast("Installed. Games Night is on your home screen now.");
    document.dispatchEvent(new CustomEvent("gn:install-change"));
  });

  // One dialog for both the install steps and the welcome guide.
  let dlg = null;
  function dialog() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.className = "settings guide";
    dlg.setAttribute("aria-labelledby", "guide-title");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest("[data-guide-close]")) dlg.close();
      if (e.target.closest("[data-guide-install]")) I.install();
    });
    dlg.addEventListener("close", () => { try { localStorage.setItem(WELCOMED, "1"); } catch (e) { /* ignore */ } });
    return dlg;
  }
  function open(html) {
    const d = dialog();
    d.innerHTML = `<div class="settings__inner guide__inner">${html}</div>`;
    if (!d.open) d.showModal();
    const first = d.querySelector("[data-autofocus]");
    if (first) first.focus();
  }
  const close = `<button class="bar__btn" type="button" data-guide-close title="Close (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="sr">Close</span></button>`;

  function stepsHTML() {
    if (isIOS()) return `
      <ol class="guide__steps">
        <li><b>Open this page in Safari</b> (on newer iPhones, Chrome works too).</li>
        <li>Tap the <b>Share</b> button <span class="guide__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4M5 11v9h14v-9"/></svg></span> at the bottom (or top) of the screen.</li>
        <li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>
      </ol>`;
    if (/Android/i.test(navigator.userAgent)) return `
      <ol class="guide__steps">
        <li>Open the browser menu <b>⋮</b> (top right).</li>
        <li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>
      </ol>`;
    return `
      <ol class="guide__steps">
        <li>In Chrome or Edge, click the <b>install</b> icon at the right of the address bar (or open the menu and choose <b>Install</b>).</li>
        <li>Safari on a Mac: <b>File → Add to Dock</b>.</li>
      </ol>`;
  }

  const I = (GN.install = {
    installed: standalone,
    // "installed" · "button" (one-tap install) · "steps" (do it from the browser's menu)
    kind: () => (standalone() ? "installed" : deferred ? "button" : "steps"),
    async install() {
      if (deferred) {
        const e = deferred;
        deferred = null;
        e.prompt();
        try { await e.userChoice; } catch (err) { /* ignore */ }
        if (dlg && dlg.open) dlg.close();
        document.dispatchEvent(new CustomEvent("gn:install-change"));
        return;
      }
      I.showSteps();
    },
    showSteps() {
      open(`
        <header class="settings__head"><h2 id="guide-title" class="settings__title">Add to your <em>home screen</em></h2>${close}</header>
        <p class="guide__lead">Games Night then opens full screen like an app, straight from your home screen, and works without the internet.</p>
        ${stepsHTML()}
        <div class="set-reset__btns guide__btns"><button type="button" class="btn btn--small" data-guide-close data-autofocus>Got it</button></div>`);
    },
    // The welcome guide: what this is and how a night goes, in three steps.
    welcome() {
      const canInstall = I.kind() !== "installed";
      open(`
        <header class="settings__head"><h2 id="guide-title" class="settings__title">Welcome to <em>Games Night</em></h2>${close}</header>
        <p class="guide__lead">A game show for friends and family. One screen for everyone to watch, and you as the host.</p>
        <ol class="guide__how">
          <li><span class="guide__n">1</span><b>Teams</b><span>Pick 2 to 8 teams, give them names and colours.</span></li>
          <li><span class="guide__n">2</span><b>Games</b><span>Choose how many rounds and the game for each, or tap a ready-made night.</span></li>
          <li><span class="guide__n">3</span><b>Play</b><span>Press <b>Next</b>: Space on a keyboard, or the big button at the bottom of a phone. Tap a team's score to give points.</span></li>
        </ol>
        <p class="guide__tip"><b>Got a TV?</b> Plug in the laptop and press <kbd>F</kbd> for full screen. Press <kbd>H</kbd> for the host controls in a second window: they show the answers, the TV doesn't.</p>
        <div class="set-reset__btns guide__btns">
          <button type="button" class="btn" data-guide-close data-autofocus>Let's play</button>
          ${canInstall ? `<button type="button" class="btn btn--ghost" data-guide-install>Add to home screen</button>` : ""}
        </div>`);
    },
    // First visit only, on the big screen.
    welcomeOnce() {
      let seen = true;
      try { seen = !!localStorage.getItem(WELCOMED); } catch (e) { /* ignore */ }
      if (!seen && !navigator.webdriver) setTimeout(() => { if (!GN.settings.isOpen()) I.welcome(); }, 900);
    }
  });
})();
