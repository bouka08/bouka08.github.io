const button = document.getElementById("blatButton");
const sound = document.getElementById("blatSound");
const itemsDiv = document.getElementById("items");
const resultDiv = document.getElementById("result");
const casino = document.getElementById("casino");
const overlay = document.getElementById("overlay");
const wonItemDiv = document.getElementById("wonItem");
const closeOverlay = document.getElementById("closeOverlay");

const itemsList = [
  { name: "AK-47", class: "ak" },
  { name: "AWP", class: "awp" },
  { name: "Knife", class: "knife" },
  { name: "Grenade", class: "grenade" },
  { name: "Pistol", class: "pistol" },
  { name: "Golden Skin", class: "gold" },
  { name: "Flashbang", class: "flash" },
  { name: "Desert Eagle", class: "deagle" },
  { name: "Glock-18", class: "glock" },
  { name: "Smoke", class: "smoke" },
  { name: "M4A4", class: "m4" },
  { name: "Scout", class: "scout" }
];

function spinRoulette() {
  itemsDiv.style.transition = "none";
  itemsDiv.style.transform = "translateX(0)";
  itemsDiv.innerHTML = "";
  resultDiv.textContent = "";

  const sequence = [];
  for (let i = 0; i < 80; i++) {
    const item = itemsList[Math.floor(Math.random() * itemsList.length)];
    const div = document.createElement("div");
    div.className = `item ${item.class}`;
    div.textContent = item.name;
    itemsDiv.appendChild(div);
    sequence.push(item);
  }

  const itemWidth = 150;
  const winningIndex = sequence.length - (Math.floor(Math.random() * 10) + 1);
  const winningItem = sequence[winningIndex];
  const offset = -(winningIndex * itemWidth) + casino.clientWidth / 2 - itemWidth / 2;

  setTimeout(() => {
    itemsDiv.style.transition = "transform 4s cubic-bezier(0.33, 1, 0.68, 1)";
    itemsDiv.style.transform = `translateX(${offset}px)`;
  }, 100);

  setTimeout(() => {
    const allItems = itemsDiv.querySelectorAll(".item");
    allItems[winningIndex].classList.add("winner");

    wonItemDiv.textContent = winningItem.name;
    overlay.classList.remove("hidden");
  }, 4200);
}

button.addEventListener("click", () => {
  try {
    sound.currentTime = 0;
    sound.play();
  } catch (e) {
    console.warn("Impossible de jouer le son :", e);
  }
  spinRoulette();
});

closeOverlay.addEventListener("click", () => {
  overlay.classList.add("hidden");
  wonItemDiv.textContent = "";
});
