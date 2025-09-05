const startBtn = document.getElementById("startReflex");
const resetBtn = document.getElementById("resetReflex");
const reflexResult = document.getElementById("reflexResult");
const resultsBody = document.getElementById("resultsBody");
const clearBtn = document.getElementById("clearResults");

let startTime = 0;
let waiting = false;
let readyToClick = false;
let timer;

// Charger l’historique au démarrage
let results = JSON.parse(localStorage.getItem("reflexResults")) || [];
renderTable();

// Lancer un test
startBtn.addEventListener("click", () => {
  if (readyToClick) {
    const reaction = Date.now() - startTime;
    reflexResult.textContent = `⏱ Temps : ${reaction} ms`;

    // Ajouter au tableau
    results.push(reaction);
    localStorage.setItem("reflexResults", JSON.stringify(results));
    renderTable();

    startBtn.style.background = "#222";
    startBtn.textContent = "START";
    readyToClick = false;
    waiting = false;
    return;
  }

  if (waiting) return;

  reflexResult.textContent = "Prépare-toi...";
  startBtn.style.background = "orange";
  startBtn.textContent = "WAIT...";
  waiting = true;

  timer = setTimeout(() => {
    startBtn.style.background = "green";
    startBtn.textContent = "CLICK!";
    startTime = Date.now();
    readyToClick = true;
    waiting = false;
  }, 2000 + Math.random() * 3000);
});

// Reset en cours
resetBtn.addEventListener("click", () => {
  clearTimeout(timer);
  startBtn.style.background = "#222";
  startBtn.textContent = "START";
  reflexResult.textContent = "Temps : 0 ms";
  waiting = false;
  readyToClick = false;
});

// Effacer l’historique
clearBtn.addEventListener("click", () => {
  results = [];
  localStorage.removeItem("reflexResults");
  renderTable();
});

// Affichage du tableau
function renderTable() {
  resultsBody.innerHTML = "";
  results.forEach((time, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${index + 1}</td><td>${time} ms</td>`;
    resultsBody.appendChild(row);
  });
}
