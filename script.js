// Generates a unique Geometry Dash level screenshot SVG for each level
function makeGDArt(primary, secondary, shapeType) {
  let shapes = "";
  if (shapeType === "matrix") {
    shapes = `
      <rect width="400" height="550" fill="#041508"/>
      <g fill="#22c55e" font-family="monospace" font-size="22" font-weight="bold" opacity="0.55">
        <text x="20" y="40">1 0 1 1 0 1 0 0 1 1 0</text>
        <text x="20" y="80">0 1 0 0 1 0 1 1 0 0 1</text>
        <text x="20" y="120">1 1 0 1 0 0 1 0 1 1 0</text>
        <text x="20" y="160">0 0 1 0 1 1 0 1 0 0 1</text>
        <text x="20" y="200">1 0 1 1 0 0 1 0 1 0 1</text>
        <text x="20" y="240">0 1 0 0 1 1 0 1 0 1 0</text>
        <text x="20" y="280">1 1 0 1 0 0 1 0 1 1 0</text>
      </g>
      <polygon points="150,290 175,230 200,290" fill="#000" stroke="#4ade80" stroke-width="3"/>
      <polygon points="200,290 225,230 250,290" fill="#000" stroke="#4ade80" stroke-width="3"/>
      <rect x="75" y="235" width="52" height="52" fill="#22c55e" stroke="#fff" stroke-width="3"/>
      <rect x="87" y="248" width="10" height="10" fill="#000"/>
      <rect x="107" y="248" width="10" height="10" fill="#000"/>
    `;
  } else if (shapeType === "spikes") {
    shapes = `
      <rect width="400" height="550" fill="${primary}"/>
      <circle cx="200" cy="180" r="110" fill="${secondary}" opacity="0.35"/>
      <polygon points="80,310 110,240 140,310" fill="#111" stroke="#fff" stroke-width="3"/>
      <polygon points="140,310 170,240 200,310" fill="#111" stroke="#fff" stroke-width="3"/>
      <polygon points="200,310 230,240 260,310" fill="#111" stroke="#fff" stroke-width="3"/>
      <polygon points="260,310 290,240 320,310" fill="#111" stroke="#fff" stroke-width="3"/>
      <line x1="0" y1="312" x2="400" y2="312" stroke="#fff" stroke-width="4"/>
    `;
  } else if (shapeType === "portal") {
    shapes = `
      <rect width="400" height="550" fill="${primary}"/>
      <ellipse cx="230" cy="210" rx="45" ry="110" fill="none" stroke="${secondary}" stroke-width="14"/>
      <ellipse cx="230" cy="210" rx="25" ry="85" fill="none" stroke="#fff" stroke-width="4"/>
      <polygon points="100,220 155,195 155,245" fill="${secondary}" stroke="#fff" stroke-width="3"/>
      <line x1="40" y1="220" x2="95" y2="220" stroke="#fff" stroke-width="5" stroke-dasharray="10,8"/>
    `;
  } else {
    shapes = `
      <rect width="400" height="550" fill="${primary}"/>
      <rect x="60" y="130" width="90" height="90" transform="rotate(15 105 175)" fill="none" stroke="${secondary}" stroke-width="6"/>
      <rect x="210" y="160" width="110" height="110" transform="rotate(-12 265 215)" fill="none" stroke="#fff" stroke-width="4" opacity="0.6"/>
      <circle cx="200" cy="210" r="35" fill="${secondary}"/>
    `;
  }
  const svg = `<svg xmlns="http://w3.org" viewBox="0 0 400 550">${shapes}</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// Pack Data
const packs = [
  { title: "5,000 Discord Members!", sub: "FREE • 10 CARDS", desc: "10 cards • Free, one time", rate: "30%", cost: 0, count: 10, icon: "😈", theme: "" },
  { title: "Demon Pack", sub: "800 GEMS • 5 CARDS", desc: "5 cards • High Demon drop rate", rate: "45%", cost: 800, count: 5, icon: "👹", theme: "demon-theme" },
  { title: "Zeronium Booster", sub: "1600 GEMS • 10 CARDS", desc: "10 cards • Guaranteed Epic+", rate: "60%", cost: 1600, count: 10, icon: "📦", theme: "" }
];

// Geometry Dash Level Card Pool
const cardPool = [
  {
    id: 1, levelId: "78912345", name: "Silent Clubstep II", rarity: "Extreme", left: "1/10 left",
    song: "Clubstep", creator: "TheRealSailent", date: "Mar 2022", downloads: "8.8K", points: "556.5K",
    serial: "UNV 0001", series: "Series 2", odds: "1 in 2.1M", pts: "134.2K pts", stars: 5, rate: 0.05,
    image: makeGDArt("#041508", "#22c55e", "matrix")
  },
  {
    id: 2, levelId: "44521980", name: "Persistence", rarity: "Extreme", left: "1/25 left",
    song: "At the Speed of Light", creator: "Zeronium", date: "Aug 2021", downloads: "142K", points: "410.2K",
    serial: "UNV 0014", series: "Series 1", odds: "1 in 850K", pts: "98.5K pts", stars: 5, rate: 0.10,
    image: makeGDArt("#3b0722", "#ec4899", "spikes")
  },
  {
    id: 3, levelId: "91044312", name: "Thinking Space II", rarity: "Extreme", left: "1/15 left",
    song: "Creo - Dimension", creator: "Hideki", date: "Nov 2023", downloads: "64.1K", points: "490.0K",
    serial: "UNV 0007", series: "Series 2", odds: "1 in 1.4M", pts: "112.0K pts", stars: 5, rate: 0.10,
    image: makeGDArt("#170b3b", "#8b5cf6", "portal")
  },
  {
    id: 4, levelId: "65320194", name: "Valheim", rarity: "Insane", left: "1/25 left",
    song: "F-777 - Deadlocked", creator: "Riot", date: "Jan 2022", downloads: "215K", points: "280.4K",
    serial: "UNV 0032", series: "Series 1", odds: "1 in 420K", pts: "64.8K pts", stars: 4, rate: 0.20,
    image: makeGDArt("#240b36", "#d946ef", "blocks")
  },
  {
    id: 5, levelId: "51209843", name: "Destruction", rarity: "Insane", left: "84/500 left",
    song: "Waterflame - Endgame", creator: "Cyclic", date: "May 2020", downloads: "530K", points: "195.0K",
    serial: "UNV 0108", series: "Series 1", odds: "1 in 150K", pts: "41.2K pts", stars: 4, rate: 0.25,
    image: makeGDArt("#3b0a0a", "#ef4444", "spikes")
  },
  {
    id: 6, levelId: "33891204", name: "Dark Matter", rarity: "Hard", left: "4/20 left",
    song: "Xtrullor - Supernova", creator: "KrmaL", date: "Sep 2019", downloads: "890K", points: "120.8K",
    serial: "UNV 0219", series: "Series 1", odds: "1 in 50K", pts: "22.4K pts", stars: 3, rate: 0.30,
    image: makeGDArt("#09192f", "#38bdf8", "portal")
  }
];

let currentPackIndex = 0;
let isSignUpMode = false;
let currentUser = localStorage.getItem("gd_currentUser") || null;
let inspectedCard = null;

function getUsers() {
  return JSON.parse(localStorage.getItem("gd_users")) || {};
}

function saveUser(userObj) {
  const users = getUsers();
  users[currentUser] = userObj;
  localStorage.setItem("gd_users", JSON.stringify(users));
  updateUI();
}

function renderFeatured() {
  const row = document.getElementById("featured-row");
  row.innerHTML = cardPool.map(card => `
    <div class="gd-card ${card.rarity}" onclick="openInspectModal(${card.id})">
      <div class="card-banner"><img src="${card.image}" alt="${card.name}"></div>
      <div>
        <div class="card-title">${card.name}</div>
        <div class="card-sub">${card.left} • ${card.rarity}</div>
        <span class="live-badge">Live</span>
      </div>
    </div>
  `).join("");
}

function openInspectModal(cardId) {
  const card = cardPool.find(c => c.id === cardId) || cardPool[0];
  inspectedCard = card;

  document.getElementById("inspect-bg-img").src = card.image;
  document.getElementById("inspect-title").innerText = card.name;
  document.getElementById("inspect-song").innerText = card.song;
  document.getElementById("inspect-creator").innerText = card.creator;
  document.getElementById("inspect-date").innerText = card.date;
  document.getElementById("inspect-downloads").innerText = card.downloads;
  document.getElementById("inspect-points").innerText = card.points;
  document.getElementById("inspect-serial").innerText = card.serial;
  document.getElementById("inspect-series").innerText = card.series;

  let starsHtml = "";
  for (let i = 0; i < card.stars; i++) starsHtml += "<span>★</span>";
  document.getElementById("inspect-stars").innerHTML = starsHtml;

  document.getElementById("meta-series").innerText = card.series;
  document.getElementById("meta-odds").innerText = card.odds;
  document.getElementById("meta-pts").innerText = card.pts;
  document.getElementById("gdbrowser-link").href = `https://gdbrowser.com{card.levelId}`;

  let ownedCount = 0;
  if (currentUser) {
    const user = getUsers()[currentUser];
    ownedCount = user.collection.filter(c => c.name === card.name).length;
  }
  document.getElementById("meta-owned-status").innerText = ownedCount > 0 ? `Owned (${ownedCount}x)` : "Missing";
  document.getElementById("meta-versions").innerText = ownedCount > 0 ? "1/3 versions owned" : "0/0 versions owned";

  const pills = document.querySelectorAll(".pill-btn");
  selectVariant("Special", pills[2]);

  document.getElementById("inspect-modal").classList.remove("hidden");
}

function closeInspectModal(e) {
  if (!e || e.target.id === "inspect-modal") {
    document.getElementById("inspect-modal").classList.add("hidden");
  }
}

function selectVariant(variantName, btnEl) {
  document.querySelectorAll(".pill-btn").forEach(b => {
    b.classList.remove("active");
    b.innerText = b.innerText.replace("✓ ", "");
  });
  if (btnEl) {
    btnEl.classList.add("active");
    btnEl.innerText = "✓ " + variantName;
  }

  document.getElementById("inspect-variant-label").innerText = variantName;
  document.getElementById("meta-variant").innerText = variantName;

  const frame = document.getElementById("inspect-card-frame");
  frame.className = "showcase-card";
  if (variantName === "Holo") frame.classList.add("holo-glow");
  else if (variantName === "Full art") frame.classList.add("fullart-glow");
}

function copyCardShare() {
  if (!inspectedCard) return;
  navigator.clipboard?.writeText(`${window.location.origin} - ${inspectedCard.name} (${inspectedCard.serial})`);
  alert(`Copied share link for ${inspectedCard.name}!`);
}

function toggleSongPreview() {
  if (!inspectedCard) return;
  alert(`♪ Now previewing Newgrounds track: "${inspectedCard.song}"`);
}
// Carousel Switching
function changePack(dir) {
  currentPackIndex = (currentPackIndex + dir + packs.length) % packs.length;
  const p = packs[currentPackIndex];
  const prev = packs[(currentPackIndex - 1 + packs.length) % packs.length];
  const next = packs[(currentPackIndex + 1) % packs.length];

  document.getElementById("pack-title").innerText = p.title;
  document.getElementById("pack-sub").innerText = p.sub;
  document.getElementById("pack-icon").innerText = p.icon;
  document.getElementById("detail-title").innerText = p.title;
  document.getElementById("detail-desc").innerText = p.desc;
  document.getElementById("detail-rate").innerText = p.rate;

  const activeCard = document.getElementById("active-pack");
  activeCard.className = "pack-card active-pack " + p.theme;

  document.getElementById("prev-pack").innerHTML = `<div class="pack-art">${prev.icon}</div><p>${prev.title}</p>`;
  document.getElementById("next-pack").innerHTML = `<div class="pack-art">${next.icon}</div><p>${next.title}</p>`;
  updateUI();
}

// Navigation Tabs
function switchTab(tabName, el) {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
  if (el) el.classList.add("active");

  document.getElementById("tab-home").classList.add("hidden");
  document.getElementById("tab-collection").classList.add("hidden");
  document.getElementById("tab-placeholder").classList.add("hidden");

  if (tabName === "home") {
    document.getElementById("tab-home").classList.remove("hidden");
  } else if (tabName === "collection") {
    document.getElementById("tab-collection").classList.remove("hidden");
  } else {
    document.getElementById("placeholder-title").innerText = tabName.charAt(0).toUpperCase() + tabName.slice(1);
    document.getElementById("tab-placeholder").classList.remove("hidden");
  }
}

// Auth Modal Controls
function openAuthModal() {
  if (currentUser) {
    if (confirm(`Signed in as ${currentUser}. Sign out?`)) {
      currentUser = null;
      localStorage.removeItem("gd_currentUser");
      updateUI();
    }
    return;
  }
  document.getElementById("auth-modal").classList.remove("hidden");
}

function closeAuthModal() {
  document.getElementById("auth-modal").classList.add("hidden");
}

function toggleAuthMode(e) {
  e.preventDefault();
  isSignUpMode = !isSignUpMode;
  document.getElementById("modal-title").innerText = isSignUpMode ? "Create a GD Gacha Account" : "Sign in to GD Gacha";
  document.getElementById("modal-submit").innerText = isSignUpMode ? "Sign Up" : "Sign In";
  document.getElementById("toggle-text").innerText = isSignUpMode ? "Already have an account?" : "Don't have an account?";
  document.getElementById("toggle-link").innerText = isSignUpMode ? "Sign in" : "Sign up";
}

function submitAuth(e) {
  e.preventDefault();
  const username = document.getElementById("auth-username").value.trim();
  const password = document.getElementById("auth-password").value;
  const users = getUsers();

  if (isSignUpMode) {
    if (users[username]) return alert("Username already exists!");
    users[username] = { password, gems: 1600, collection: [], claimedFree: false };
    localStorage.setItem("gd_users", JSON.stringify(users));
  } else {
    if (!users[username] || users[username].password !== password) {
      return alert("Invalid username or password. Click 'Sign up' if you need an account!");
    }
  }

  currentUser = username;
  localStorage.setItem("gd_currentUser", username);
  closeAuthModal();
  updateUI();
}

// Update UI Based on Sign-in State
function updateUI() {
  const authBtn = document.getElementById("auth-btn");
  const gemDisplay = document.getElementById("gem-display");
  const mainOpenBtn = document.getElementById("main-open-btn");
  const sideBtns = document.querySelectorAll(".side-feature button");
  const pack = packs[currentPackIndex];

  if (currentUser) {
    const user = getUsers()[currentUser];
    authBtn.innerText = `👤 ${currentUser}`;
    gemDisplay.classList.remove("hidden");
    document.getElementById("gems").innerText = user.gems;
    document.getElementById("col-count").innerText = user.collection.length;

    mainOpenBtn.innerText = pack.cost === 0 ? "Open Free Pack" : `Open Pack (${pack.cost} Gems)`;
    sideBtns[0].innerText = "Open Booster (1600 Gems)";
    sideBtns[1].innerText = "Trade 3 Cards";

    document.getElementById("inventory-grid").innerHTML = user.collection.length
      ? user.collection.map(c => {
          const fullData = cardPool.find(item => item.name === c.name) || cardPool[0];
          return `<div class="gd-card ${fullData.rarity}" onclick="openInspectModal(${fullData.id})">
            <div class="card-banner"><img src="${fullData.image}" alt="${fullData.name}"></div>
            <div class="card-title">${fullData.name}</div>
            <div class="card-sub">${fullData.rarity} • Click to inspect</div>
          </div>`;
        }).join("")
      : "<p style='color:#9ca3af'>No cards yet. Open a pack on the Home tab!</p>";
  } else {
    authBtn.innerText = "👤 Sign in";
    gemDisplay.classList.add("hidden");
    document.getElementById("col-count").innerText = "0";
    mainOpenBtn.innerText = "Sign in to open";
    sideBtns[0].innerText = "Sign in to open";
    sideBtns[1].innerText = "Sign in to trade";
  }
}

// Pack Opening & Actions
function handleAction(type) {
  if (!currentUser) return openAuthModal();
  const user = getUsers()[currentUser];

  if (type === "trade") {
    if (user.collection.length < 3) return alert("You need at least 3 cards in your collection to trade in!");
    user.collection.splice(0, 3);
    user.gems += 500;
    saveUser(user);
    return alert("Traded 3 cards for 500 Gems!");
  }

  const pack = type === "booster" ? packs[2] : packs[currentPackIndex];

  if (pack.cost === 0 && user.claimedFree) {
    return alert("You already claimed the one-time Free Discord Pack! Switch packs with the arrows.");
  }
  if (user.gems < pack.cost) {
    return alert("Not enough Gems! Go to Collection to claim free Gems.");
  }

  user.gems -= pack.cost;
  if (pack.cost === 0) user.claimedFree = true;

  const pulled = [];
  for (let i = 0; i < pack.count; i++) {
    const rand = Math.random();
    let sum = 0;
    let chosen = cardPool[cardPool.length - 1];
    for (const card of cardPool) {
      sum += card.rate;
      if (rand <= sum) {
        chosen = card;
        break;
      }
    }
    pulled.push(chosen);
    user.collection.push({ id: chosen.id, name: chosen.name, rarity: chosen.rarity });
  }

  saveUser(user);

  const resultsBox = document.getElementById("pull-results-box");
  resultsBox.classList.remove("hidden");
  document.getElementById("pull-cards").innerHTML = pulled.map(c => `
    <div class="gd-card ${c.rarity}" onclick="openInspectModal(${c.id})">
      <div class="card-banner"><img src="${c.image}" alt="${c.name}"></div>
      <div class="card-title">${c.name}</div>
      <div class="card-sub">${c.rarity}</div>
    </div>
  `).join("");
}

function addFreeGems() {
  if (!currentUser) return openAuthModal();
  const user = getUsers()[currentUser];
  user.gems += 1600;
  saveUser(user);
}

renderFeatured();
updateUI();
