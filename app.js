const APP_KEY = "pro-efootball-state-v1";
const currentMonth = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date());
const initialState = {
  user: null,
  activePage: "home",
  profileName: "RisingStar",
  notifications: true,
  sound: false,
  updates: [
    {
      id: "weekly-08",
      title: "Weekly Update 08",
      date: "Dec 16, 2026",
      version: "v1.0.8",
      notes: "Fresh weekly challenges, updated community events and performance improvements.",
      status: "Available",
    },
    {
      id: "weekly-07",
      title: "Weekly Update 07",
      date: "Dec 9, 2026",
      version: "v1.0.7",
      notes: "New weekly challenge lineup and minor fixes based on player feedback.",
      status: "Installed",
    },
  ],
  rankings: [
    { name: "GoalMachine", points: 2480, wins: 42 },
    { name: "TikiTakaPro", points: 2310, wins: 39 },
    { name: "RisingStar", points: 2195, wins: 36 },
    { name: "BlueStriker", points: 2010, wins: 34 },
    { name: "CaptainAce", points: 1940, wins: 31 },
    { name: "FastWinger", points: 1805, wins: 29 },
    { name: "CleanSheet", points: 1720, wins: 27 },
  ],
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_KEY) || "null");
    return saved ? { ...structuredClone(initialState), ...saved } : structuredClone(initialState);
  } catch (error) {
    console.error("Could not load saved app state.", error);
    return structuredClone(initialState);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(APP_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function initials(name) {
  return name.slice(0, 2).toUpperCase();
}

function navigate(page) {
  state.activePage = page;
  saveState();
  render();
}

function login(role) {
  const nameInput = document.querySelector("#player-name");
  const dataConfirmed = document.querySelector("#data-confirmation").checked;
  const name = nameInput.value.trim();
  if (!name) return showToast("Enter a player name to continue.");
  if (!dataConfirmed) return showToast("Confirm you have a 1 GB mobile-data bundle to continue.");
  state.user = { name, role };
  state.profileName = name;
  state.activePage = "home";
  saveState();
  render();
}

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function loginView() {
  return `
    <main class="login-screen">
      <section class="login-card">
        <div class="brand"><span class="brand-mark">P</span><span>PRO EFOOTBALL</span></div>
        <span class="eyebrow">Your football community</span>
        <h1>Play. Climb.<br />Make your mark.</h1>
        <p>Join weekly updates, compete for a place in the monthly top five, and follow the community.</p>
        <div class="form">
          <div class="field">
            <label for="player-name">Player name</label>
            <input id="player-name" maxlength="24" autocomplete="nickname" placeholder="Choose a name" />
          </div>
          <label class="check-row">
            <input id="data-confirmation" type="checkbox" />
            <span>I have a 1 GB mobile-data bundle for this app. This confirmation is not checked with my carrier.</span>
          </label>
          <button class="button" data-action="login-player">Enter as player</button>
          <button class="button secondary login-role" data-action="login-admin">Enter admin demo</button>
        </div>
        <p class="footer-note">Prototype sign-in only. No account is created and mobile data is not verified.</p>
      </section>
    </main>
  `;
}

function topBar() {
  return `
    <header class="topbar">
      <a class="brand" href="#" data-action="navigate" data-page="home"><span class="brand-mark">P</span><span>PRO EFOOTBALL</span></a>
      <button class="profile-button" aria-label="Open settings" data-action="navigate" data-page="settings">${escapeHtml(initials(state.profileName))}</button>
    </header>
  `;
}

function navigation() {
  const items = [
    ["home", "⌂", "Home"],
    ["rankings", "↗", "Rankings"],
    ["updates", "⟳", "Updates"],
    ["settings", "⚙", "Settings"],
  ];
  return `<nav class="bottom-nav" aria-label="Main navigation"><div class="nav-inner">${items.map(([page, icon, label]) => `
    <button class="nav-button ${state.activePage === page ? "active" : ""}" data-action="navigate" data-page="${page}">
      <span class="nav-icon">${icon}</span>${label}
    </button>`).join("")}</div></nav>`;
}

function newestUpdate() {
  return state.updates[0];
}

function homeView() {
  const update = newestUpdate();
  const position = state.rankings.findIndex((player) => player.name.toLowerCase() === state.profileName.toLowerCase()) + 1;
  return `
    <main>
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">The season is yours</span>
          <h1>Welcome back,<br />${escapeHtml(state.profileName)}.</h1>
          <p>Build your form, take on the community and earn your place among this month's top five.</p>
          <button class="button" data-action="navigate" data-page="rankings">View monthly rankings <span aria-hidden="true">→</span></button>
        </div>
        <div class="hero-mark" aria-hidden="true">P</div>
      </section>
      <div class="grid">
        <article class="card stat-card"><span class="eyebrow">Your points</span><div class="stat-value">${position ? state.rankings[position - 1].points.toLocaleString() : "0"}</div><span class="stat-label">Monthly leaderboard points</span></article>
        <article class="card stat-card"><span class="eyebrow">Your position</span><div class="stat-value">${position ? `#${position}` : "—"}</div><span class="stat-label">This month · ${currentMonth}</span></article>
        <article class="card stat-card"><span class="eyebrow">Award places</span><div class="stat-value">Top 5</div><span class="stat-label">Recognized at month end</span></article>
      </div>
      <div class="section-heading"><h2>Latest weekly update</h2><button class="button ghost small-button" data-action="navigate" data-page="updates">All updates</button></div>
      ${update ? updateCard(update, true) : `<div class="card empty">No updates published yet.</div>`}
      <div class="section-heading"><h2>Top of the table</h2><button class="button ghost small-button" data-action="navigate" data-page="rankings">Full rankings</button></div>
      ${rankingTable(5)}
      <p class="footer-note">Pro eFootball is an independent community app and is not affiliated with Konami or eFootball™.</p>
    </main>
  `;
}

function updateCard(update, compact = false) {
  const installed = update.status === "Installed";
  return `
    <article class="card update-card">
      <div>
        <div class="update-meta"><span class="badge">${escapeHtml(update.version)}</span><span class="muted small">${escapeHtml(update.date)}</span></div>
        <h3>${escapeHtml(update.title)}</h3>
        <p>${escapeHtml(update.notes)}</p>
      </div>
      <button class="button ${installed ? "secondary" : ""} small-button" data-action="install-update" data-id="${escapeHtml(update.id)}">${installed ? "Installed" : compact ? "Get update" : "Install"}</button>
    </article>
  `;
}

function rankingTable(limit = state.rankings.length) {
  const players = [...state.rankings].sort((a, b) => b.points - a.points);
  return `
    <div class="card panel table-wrap">
      <table>
        <thead><tr><th>Rank</th><th>Player</th><th>Points</th><th class="hide-mobile">Wins</th><th class="award-col">Award</th></tr></thead>
        <tbody>${players.slice(0, limit).map((player, index) => `
          <tr>
            <td class="rank ${index < 5 ? "top" : ""}">${String(index + 1).padStart(2, "0")}</td>
            <td><span class="player-cell"><span class="avatar">${escapeHtml(initials(player.name))}</span>${escapeHtml(player.name)}${player.name.toLowerCase() === state.profileName.toLowerCase() ? ' <span class="badge neutral">YOU</span>' : ""}</span></td>
            <td class="points">${player.points.toLocaleString()}</td>
            <td class="hide-mobile">${player.wins}</td>
            <td class="award-col">${index < 5 ? '<span class="award">★ Top 5</span>' : '<span class="muted">—</span>'}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function rankingsView() {
  return `
    <main>
      <section class="page-intro"><span class="eyebrow">Compete together</span><h1>Monthly rankings</h1><p>Play for points all month. The five highest-ranked players receive an award when the month closes.</p></section>
      <div class="card period-bar"><span class="period-label">${currentMonth}</span><span class="badge gold">★ Awards for top 5</span></div>
      ${rankingTable()}
      <aside class="award-note"><span class="award">★</span><span><strong>Monthly awards</strong><br />The top five are recognized at the end of each month. Award type and delivery are not configured in this prototype.</span></aside>
      <p class="footer-note">Demo leaderboard data only. Player scores are not connected to real matches.</p>
    </main>
  `;
}

function updatesView() {
  const adminPanel = state.user.role === "admin" ? `
    <section class="card panel">
      <div class="section-heading" style="margin-top:0"><h2>Publish an update</h2><span class="badge gold">Admin demo</span></div>
      <div class="admin-warning">Demo publishing only: this saves a local notice on this device. It does not distribute app code, notify players, verify admin identity, or collect payment.</div>
      <form class="form" id="publish-form">
        <div class="grid">
          <div class="field"><label for="update-title">Update title</label><input id="update-title" maxlength="48" required placeholder="Weekly Update 09" /></div>
          <div class="field"><label for="update-version">Version</label><input id="update-version" maxlength="16" required placeholder="v1.0.9" /></div>
        </div>
        <div class="field"><label for="update-notes">What's new?</label><textarea id="update-notes" maxlength="500" required placeholder="Describe this week's changes"></textarea></div>
        <button class="button" type="submit">Publish weekly update</button>
      </form>
    </section>
    <div class="section-heading"><h2>Published updates</h2><span class="muted small">Admin controls</span></div>
  ` : `
    <div class="section-heading"><h2>Available updates</h2><span class="badge">New update every week</span></div>
  `;
  return `
    <main>
      <section class="page-intro"><span class="eyebrow">Always moving forward</span><h1>Weekly updates</h1><p>Fresh community content and improvements, released by the app admin each week.</p></section>
      ${adminPanel}
      <section class="update-list">${state.updates.map((update) => updateCard(update)).join("")}</section>
      ${state.user.role !== "admin" ? '<p class="footer-note">Weekly notices in this prototype do not download or install app binaries.</p>' : ""}
    </main>
  `;
}

function settingsView() {
  return `
    <main>
      <section class="page-intro"><span class="eyebrow">Make it yours</span><h1>Settings</h1><p>Manage your profile and app preferences.</p></section>
      <section class="card panel" style="margin-bottom:15px">
        <div class="section-heading" style="margin-top:0"><h2>Profile</h2><span class="badge neutral">${state.user.role === "admin" ? "Admin demo" : "Player"}</span></div>
        <form class="form" id="profile-form">
          <div class="field"><label for="profile-name">Player name</label><input id="profile-name" maxlength="24" value="${escapeHtml(state.profileName)}" required /></div>
          <button class="button secondary" type="submit">Save profile</button>
        </form>
      </section>
      <section class="settings-list">
        <div class="card setting-row"><div><strong>Update notifications</strong><p>Get a reminder when a weekly update is posted.</p></div><button class="switch ${state.notifications ? "on" : ""}" aria-label="Toggle update notifications" aria-pressed="${state.notifications}" data-action="toggle-setting" data-setting="notifications"></button></div>
        <div class="card setting-row"><div><strong>Sound effects</strong><p>Play sounds for in-app interactions.</p></div><button class="switch ${state.sound ? "on" : ""}" aria-label="Toggle sound effects" aria-pressed="${state.sound}" data-action="toggle-setting" data-setting="sound"></button></div>
        <div class="card setting-row"><div><strong>1 GB data reminder</strong><p>Carrier data bundle confirmation is shown at sign-in.</p></div><span class="badge neutral">Reminder only</span></div>
      </section>
      <button class="button ghost" style="margin-top:22px" data-action="logout">Sign out</button>
      <p class="footer-note">This prototype stores profile and settings on this device only. Real accounts, secure admin access, data-provider checks, leaderboard integrity and award delivery require a backend.</p>
    </main>
  `;
}

function render() {
  const root = document.querySelector("#app");
  if (!state.user) {
    root.innerHTML = loginView();
    return;
  }
  const pages = { home: homeView, rankings: rankingsView, updates: updatesView, settings: settingsView };
  const page = (pages[state.activePage] || homeView)();
  root.innerHTML = `<div class="shell">${topBar()}${page}</div>${navigation()}`;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "navigate") navigate(button.dataset.page);
  if (action === "login-player") login("player");
  if (action === "login-admin") login("admin");
  if (action === "toggle-setting") {
    const setting = button.dataset.setting;
    state[setting] = !state[setting];
    saveState();
    render();
  }
  if (action === "logout") {
    state.user = null;
    saveState();
    render();
  }
  if (action === "install-update") {
    const update = state.updates.find((item) => item.id === button.dataset.id);
    if (!update || update.status === "Installed") return;
    update.status = "Installed";
    saveState();
    render();
    showToast("Update marked as installed. No app files were downloaded.");
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "publish-form") {
    event.preventDefault();
    const title = document.querySelector("#update-title").value.trim();
    const version = document.querySelector("#update-version").value.trim();
    const notes = document.querySelector("#update-notes").value.trim();
    if (!title || !version || !notes) return showToast("Fill in all update details before publishing.");
    state.updates.unshift({
      id: `update-${Date.now()}`,
      title,
      version,
      notes,
      date: new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date()),
      status: "Available",
    });
    saveState();
    render();
    showToast("Update notice published on this device.");
  }
  if (event.target.id === "profile-form") {
    event.preventDefault();
    const name = document.querySelector("#profile-name").value.trim();
    if (!name) return showToast("Player name cannot be empty.");
    state.profileName = name;
    state.user.name = name;
    saveState();
    render();
    showToast("Profile saved.");
  }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch((error) => {
      console.error("Service worker registration failed.", error);
    });
  });
}

render();
