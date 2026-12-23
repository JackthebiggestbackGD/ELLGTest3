const pool = [
  { name: "Dragon Knight", rarity: "SSR", rate: 0.05 },
  { name: "Shadow Assassin", rarity: "SR", rate: 0.25 },
  { name: "Town Guard", rarity: "R", rate: 0.70 }
];

let state = JSON.parse(localStorage.getItem("gachaSave")) || {
  gems: 1600,
  pity: 0,
  inventory: []
};

function save() {
  localStorage.setItem("gachaSave", JSON.stringify(state));
  document.getElementById("gems").innerText = state.gems;
  document.getElementById("pity").innerText = state.pity;
  document.getElementById("inventory").innerHTML = state.inventory
    .map(item => `<div class="card ${item.rarity}">${item.name} (${item.rarity})</div>`)
    .join("");
}

function addGems() {
  state.gems += 1600;
  save();
}

function pull(times) {
  const cost = times * 160;
  if (state.gems < cost) return alert("Not enough gems!");
  state.gems -= cost;

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  for (let i = 0; i < times; i++) {
    state.pity++;
    let rolledItem;

    // Hard pity at 50 pulls
    if (state.pity >= 50) {
      rolledItem = pool.find(item => item.rarity === "SSR");
      state.pity = 0;
    } else {
      const rand = Math.random();
      let cumulative = 0;
      for (const item of pool) {
        cumulative += item.rate;
        if (rand <= cumulative) {
          rolledItem = item;
          break;
        }
      }
      if (rolledItem.rarity === "SSR") state.pity = 0;
    }

    state.inventory.push(rolledItem);
    resultsDiv.innerHTML += `<div class="card ${rolledItem.rarity}">${rolledItem.name}</div>`;
  }
  save();
}

save();const pool = [
  { name: "Dragon Knight", rarity: "SSR", rate: 0.05 },
  { name: "Shadow Assassin", rarity: "SR", rate: 0.25 },
  { name: "Town Guard", rarity: "R", rate: 0.70 }
];

let state = JSON.parse(localStorage.getItem("gachaSave")) || {
  gems: 1600,
  pity: 0,
  inventory: []
};

function save() {
  localStorage.setItem("gachaSave", JSON.stringify(state));
  document.getElementById("gems").innerText = state.gems;
  document.getElementById("pity").innerText = state.pity;
  document.getElementById("inventory").innerHTML = state.inventory
    .map(item => `<div class="card ${item.rarity}">${item.name} (${item.rarity})</div>`)
    .join("");
}

function addGems() {
  state.gems += 1600;
  save();
}

function pull(times) {
  const cost = times * 160;
  if (state.gems < cost) return alert("Not enough gems!");
  state.gems -= cost;

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  for (let i = 0; i < times; i++) {
    state.pity++;
    let rolledItem;

    // Hard pity at 50 pulls
    if (state.pity >= 50) {
      rolledItem = pool.find(item => item.rarity === "SSR");
      state.pity = 0;
    } else {
      const rand = Math.random();
      let cumulative = 0;
      for (const item of pool) {
        cumulative += item.rate;
        if (rand <= cumulative) {
          rolledItem = item;
          break;
        }
      }
      if (rolledItem.rarity === "SSR") state.pity = 0;
    }

    state.inventory.push(rolledItem);
    resultsDiv.innerHTML += `<div class="card ${rolledItem.rarity}">${rolledItem.name}</div>`;
  }
  save();
}

save();
