// Pack Data
const packs = [
  {
    title: "5,000 Discord Members!",
    sub: "FREE • 10 CARDS",
    desc: "10 cards • Free, one time",
    rate: "30%",
    cost: 0,
    count: 10,
    icon: "😈",
    theme: ""
  },
  {
    title: "Demon Pack",
    sub: "800 GEMS • 5 CARDS",
    desc: "5 cards • High Demon drop rate",
    rate: "45%",
    cost: 800,
    count: 5,
    icon: "👹",
    theme: "demon-theme"
  },
  {
    title: "Zeronium Booster",
    sub: "1600 GEMS • 10 CARDS",
    desc: "10 cards • Guaranteed Epic+",
    rate: "60%",
    cost: 1600,
    count: 10,
    icon: "📦",
    theme: ""
  }
];

// Geometry Dash Card Pool
const cardPool = [
  { name: "Persistence", rarity: "Extreme", left: "1/25 left", icon: "👿", rate: 0.08 },
  { name: "Thinking Space II", rarity: "Extreme", left: "1/15 left", icon: "🌌", rate: 0.07 },
  { name: "Valheim", rarity: "Insane", left: "1/25 left", icon: "😈", rate: 0.15 },
  { name: "Destruction", rarity: "Insane", left: "84/500 left", icon: "🔥", rate: 0.20 },
  { name: "Exasperation", rarity: "Hard", left: "1/77 left", icon: "😡", rate: 0.25 },
  { name: "Dark Matter", rarity: "Hard", left: "4/20 left", icon: "🔮", rate: 0.25 }
];

let currentPackIndex = 0;
let isSignUpMode = false;
let currentUser = localStorage.getItem("gd_currentUser") || null;

function getUsers() {
  return JSON.parse(localStorage.getItem("gd_users")) || {};
}

function saveUser(userObj) {
  const users = getUsers();
  users[currentUser] = userObj;
  localStorage.setItem("gd_users", JSON.stringify(users));
  updateUI();
}

// Render Featured Row on Home Screen
function renderFeatured() {
  const row = document.getElementById("featured-row");
  row.innerHTML = cardPool.map(card => `
    <div class="gd-card ${card.rarity}">
      <div class="card-banner">${card.icon}</div>
      <div>
        <div class="card-title">${card.name}</div>
        <div class="card-sub">${card.left} • ${card.rarity}</div>
        <span class="live-badge">Live</span>
      </div>
    </div>
  `).join("");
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
      ? user.collection.map(c => `
          <div class="gd-card ${c.rarity}">
            <div class="card-banner">${c.icon}</div>
            <div class="card-title">${c.name}</div>
            <div class="card-sub">${c.rarity}</div>
          </div>
        `).join("")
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
    user.collection.push(chosen);
  }

  saveUser(user);

  const resultsBox = document.getElementById("pull-results-box");
  resultsBox.classList.remove("hidden");
  document.getElementById("pull-cards").innerHTML = pulled.map(c => `
    <div class="gd-card ${c.rarity}">
      <div class="card-banner">${c.icon}</div>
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
