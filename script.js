const FLAGS = {
  Uruguay: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><g fill="#0038a8"><rect y="4.4" width="60" height="4.4"/><rect y="13.3" width="60" height="4.4"/><rect y="22.2" width="60" height="4.4"/><rect y="31.1" width="60" height="4.4"/></g><rect width="22" height="22" fill="#fff"/><circle cx="11" cy="11" r="5" fill="#fcd116"/></svg>`,
  Italy: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/></svg>`,
  Germany: `<svg viewBox="0 0 60 40"><rect width="60" height="13.33" fill="#000"/><rect y="13.33" width="60" height="13.33" fill="#dd0000"/><rect y="26.66" width="60" height="13.34" fill="#ffce00"/></svg>`,
  "West Germany": `<svg viewBox="0 0 60 40"><rect width="60" height="13.33" fill="#000"/><rect y="13.33" width="60" height="13.33" fill="#dd0000"/><rect y="26.66" width="60" height="13.34" fill="#ffce00"/></svg>`,
  Brazil: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#009b3a"/><polygon points="30,5 54,20 30,35 6,20" fill="#fedf00"/><circle cx="30" cy="20" r="8" fill="#002776"/></svg>`,
  England: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect x="26" width="8" height="40" fill="#cf142b"/><rect y="16" width="60" height="8" fill="#cf142b"/></svg>`,
  Argentina: `<svg viewBox="0 0 60 40"><rect width="60" height="13.33" fill="#74acdf"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#74acdf"/><circle cx="30" cy="20" r="4.2" fill="#f6b40e"/></svg>`,
  France: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef1435"/></svg>`,
  Spain: `<svg viewBox="0 0 60 40"><rect width="60" height="10" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/><rect y="30" width="60" height="10" fill="#aa151b"/></svg>`
};

const TOURNAMENTS = [
  { year: 1930, winner: "Uruguay", host: "Uruguay", runnerUp: "Argentina", score: "4–2", topScorer: "Guillermo Stábile (8)", bestPlayer: "José Nasazzi (Retrospective)", captain: "José Nasazzi", manager: "Alberto Suppici", players: ["José Nasazzi", "José Andrade", "Pedro Cea", "Héctor Castro", "Héctor Scarone", "Enrique Ballestrero", "Pablo Dorado"] },
  { year: 1934, winner: "Italy", host: "Italy", runnerUp: "Czechoslovakia", score: "2–1 (a.e.t.)", topScorer: "Oldřich Nejedlý (5)", bestPlayer: "Giuseppe Meazza (Retrospective)", captain: "Gianpiero Combi", manager: "Vittorio Pozzo", players: ["Gianpiero Combi", "Giuseppe Meazza", "Angelo Schiavio", "Raimundo Orsi", "Luis Monti", "Giovanni Ferrari", "Eraldo Monzeglio"] },
  { year: 1938, winner: "Italy", host: "France", runnerUp: "Hungary", score: "4–2", topScorer: "Leônidas (7)", bestPlayer: "Giuseppe Meazza (Retrospective)", captain: "Giuseppe Meazza", manager: "Vittorio Pozzo", players: ["Giuseppe Meazza", "Silvio Piola", "Gino Colaussi", "Aldo Olivieri", "Alfredo Foni", "Pietro Rava", "Giovanni Ferrari"] },
  { year: 1950, winner: "Uruguay", host: "Brazil", runnerUp: "Brazil", score: "2–1 (Final Round)", topScorer: "Ademir (9)", bestPlayer: "Zizinho (Retrospective)", captain: "Obdulio Varela", manager: "Juan López", players: ["Obdulio Varela", "Juan Schiaffino", "Alcides Ghiggia", "Roque Máspoli", "Schubert Gambetta", "Óscar Míguez", "Julio Pérez"] },
  { year: 1954, winner: "West Germany", host: "Switzerland", runnerUp: "Hungary", score: "3–2", topScorer: "Sándor Kocsis (11)", bestPlayer: "Ferenc Puskás (Retrospective)", captain: "Fritz Walter", manager: "Sepp Herberger", players: ["Fritz Walter", "Helmut Rahn", "Max Morlock", "Toni Turek", "Hans Schäfer", "Ottmar Walter", "Horst Eckel"] },
  { year: 1958, winner: "Brazil", host: "Sweden", runnerUp: "Sweden", score: "5–2", topScorer: "Just Fontaine (13)", bestPlayer: "Didi (Retrospective)", captain: "Hilderaldo Bellini", manager: "Vicente Feola", players: ["Pelé", "Garrincha", "Didi", "Vavá", "Nílton Santos", "Djalma Santos", "Mário Zagallo", "Gilmar"] },
  { year: 1962, winner: "Brazil", host: "Chile", runnerUp: "Czechoslovakia", score: "3–1", topScorer: "Garrincha, Vavá, Sánchez, Albert, Ivanov, Jerković (4)", bestPlayer: "Garrincha (Retrospective)", captain: "Mauro Ramos", manager: "Aymoré Moreira", players: ["Garrincha", "Pelé", "Vavá", "Amarildo", "Didi", "Mário Zagallo", "Djalma Santos", "Nílton Santos"] },
  { year: 1966, winner: "England", host: "England", runnerUp: "West Germany", score: "4–2 (a.e.t.)", topScorer: "Eusébio (9)", bestPlayer: "Bobby Charlton (Retrospective)", captain: "Bobby Moore", manager: "Alf Ramsey", players: ["Bobby Moore", "Bobby Charlton", "Geoff Hurst", "Gordon Banks", "Alan Ball", "Martin Peters", "Nobby Stiles", "Jack Charlton"] },
  { year: 1970, winner: "Brazil", host: "Mexico", runnerUp: "Italy", score: "4–1", topScorer: "Gerd Müller (10)", bestPlayer: "Pelé (Retrospective)", captain: "Carlos Alberto", manager: "Mário Zagallo", players: ["Pelé", "Jairzinho", "Rivellino", "Tostão", "Gérson", "Carlos Alberto", "Clodoaldo", "Félix"] },
  { year: 1974, winner: "West Germany", host: "West Germany", runnerUp: "Netherlands", score: "2–1", topScorer: "Grzegorz Lato (7)", bestPlayer: "Johan Cruyff (Retrospective)", captain: "Franz Beckenbauer", manager: "Helmut Schön", players: ["Franz Beckenbauer", "Gerd Müller", "Sepp Maier", "Paul Breitner", "Berti Vogts", "Wolfgang Overath", "Uli Hoeneß"] },
  { year: 1978, winner: "Argentina", host: "Argentina", runnerUp: "Netherlands", score: "3–1 (a.e.t.)", topScorer: "Mario Kempes (6)", bestPlayer: "Mario Kempes", captain: "Daniel Passarella", manager: "César Luis Menotti", players: ["Mario Kempes", "Daniel Passarella", "Ubaldo Fillol", "Osvaldo Ardiles", "Leopoldo Luque", "Daniel Bertoni", "Alberto Tarantini"] },
  { year: 1982, winner: "Italy", host: "Spain", runnerUp: "West Germany", score: "3–1", topScorer: "Paolo Rossi (6)", bestPlayer: "Paolo Rossi (Golden Ball)", captain: "Dino Zoff", manager: "Enzo Bearzot", players: ["Paolo Rossi", "Dino Zoff", "Marco Tardelli", "Gaetano Scirea", "Bruno Conti", "Antonio Cabrini", "Claudio Gentile"] },
  { year: 1986, winner: "Argentina", host: "Mexico", runnerUp: "West Germany", score: "3–2", topScorer: "Gary Lineker (6)", bestPlayer: "Diego Maradona (Golden Ball)", captain: "Diego Maradona", manager: "Carlos Bilardo", players: ["Diego Maradona", "Jorge Valdano", "Jorge Burruchaga", "Nery Pumpido", "Oscar Ruggeri", "José Luis Brown", "Sergio Batista"] },
  { year: 1990, winner: "West Germany", host: "Italy", runnerUp: "Argentina", score: "1–0", topScorer: "Salvatore Schillaci (6)", bestPlayer: "Salvatore Schillaci (Golden Ball)", captain: "Lothar Matthäus", manager: "Franz Beckenbauer", players: ["Lothar Matthäus", "Andreas Brehme", "Jürgen Klinsmann", "Rudi Völler", "Bodo Illgner", "Jürgen Kohler", "Pierre Littbarski"] },
  { year: 1994, winner: "Brazil", host: "United States", runnerUp: "Italy", score: "0–0 (3–2 pen)", topScorer: "Hristo Stoichkov & Oleg Salenko (6)", bestPlayer: "Romário (Golden Ball)", captain: "Dunga", manager: "Carlos Alberto Parreira", players: ["Romário", "Bebeto", "Dunga", "Cláudio Taffarel", "Cafu", "Aldair", "Jorginho", "Branco"] },
  { year: 1998, winner: "France", host: "France", runnerUp: "Brazil", score: "3–0", topScorer: "Davor Šuker (6)", bestPlayer: "Ronaldo (Golden Ball)", captain: "Didier Deschamps", manager: "Aimé Jacquet", players: ["Zinedine Zidane", "Didier Deschamps", "Fabien Barthez", "Lilian Thuram", "Marcel Desailly", "Laurent Blanc", "Thierry Henry", "Emmanuel Petit"] },
  { year: 2002, winner: "Brazil", host: "South Korea / Japan", runnerUp: "Germany", score: "2–0", topScorer: "Ronaldo (8)", bestPlayer: "Oliver Kahn (Golden Ball)", captain: "Cafu", manager: "Luiz Felipe Scolari", players: ["Ronaldo", "Rivaldo", "Ronaldinho", "Cafu", "Roberto Carlos", "Marcos", "Lúcio", "Gilberto Silva"] },
  { year: 2006, winner: "Italy", host: "Germany", runnerUp: "France", score: "1–1 (5–3 pen)", topScorer: "Miroslav Klose (5)", bestPlayer: "Zinedine Zidane (Golden Ball)", captain: "Fabio Cannavaro", manager: "Marcello Lippi", players: ["Fabio Cannavaro", "Gianluigi Buffon", "Andrea Pirlo", "Marco Materazzi", "Alessandro Del Piero", "Francesco Totti", "Gennaro Gattuso", "Fabio Grosso"] },
  { year: 2010, winner: "Spain", host: "South Africa", runnerUp: "Netherlands", score: "1–0 (a.e.t.)", topScorer: "Thomas Müller (5)", bestPlayer: "Diego Forlán (Golden Ball)", captain: "Iker Casillas", manager: "Vicente del Bosque", players: ["Andrés Iniesta", "Xavi Hernández", "Iker Casillas", "David Villa", "Carles Puyol", "Sergio Ramos", "Gerard Piqué", "Sergio Busquets"] },
  { year: 2014, winner: "Germany", host: "Brazil", runnerUp: "Argentina", score: "1–0 (a.e.t.)", topScorer: "James Rodríguez (6)", bestPlayer: "Lionel Messi (Golden Ball)", captain: "Philipp Lahm", manager: "Joachim Löw", players: ["Manuel Neuer", "Philipp Lahm", "Thomas Müller", "Toni Kroos", "Mario Götze", "Miroslav Klose", "Bastian Schweinsteiger", "Mats Hummels"] },
  { year: 2018, winner: "France", host: "Russia", runnerUp: "Croatia", score: "4–2", topScorer: "Harry Kane (6)", bestPlayer: "Luka Modrić (Golden Ball)", captain: "Hugo Lloris", manager: "Didier Deschamps", players: ["Kylian Mbappé", "Antoine Griezmann", "N'Golo Kanté", "Paul Pogba", "Hugo Lloris", "Raphaël Varane", "Olivier Giroud", "Benjamin Pavard"] },
  { year: 2022, winner: "Argentina", host: "Qatar", runnerUp: "France", score: "3–3 (4–2 pen)", topScorer: "Kylian Mbappé (8)", bestPlayer: "Lionel Messi (Golden Ball)", captain: "Lionel Messi", manager: "Lionel Scaloni", players: ["Lionel Messi", "Emiliano Martínez", "Julián Álvarez", "Ángel Di María", "Enzo Fernández", "Alexis Mac Allister", "Rodrigo De Paul", "Nicolás Otamendi"] },
  { year: 2026, winner: "Spain", host: "Canada / Mexico / USA", runnerUp: "Argentina", score: "1–0 (a.e.t.)", topScorer: "Kylian Mbappé (10)", bestPlayer: "Rodri (Golden Ball)", captain: "Rodri", manager: "Luis de la Fuente", players: ["Rodri", "Lamine Yamal", "Pau Cubarsí", "Unai Simón", "Nico Williams", "Dani Olmo", "Pedri"] }
];

const normalizeCountry = (c) => (c === "West Germany" ? "Germany" : c);

// Inject green football pitch background layers automatically if missing
const pitchBg = document.querySelector(".pitch-bg") || (() => {
  const el = document.createElement("div");
  el.className = "pitch-bg";
  document.body.prepend(el);
  return el;
})();

if (!document.querySelector(".pitch-lines")) {
  const lines = document.createElement("div");
  lines.className = "pitch-lines";
  lines.setAttribute("aria-hidden", "true");
  document.body.prepend(lines);
}

if (!document.querySelector(".floodlights")) {
  const lights = document.createElement("div");
  lights.className = "floodlights";
  lights.setAttribute("aria-hidden", "true");
  document.body.prepend(lights);
}

// Subtle parallax on pitch stripes as you move the mouse
window.addEventListener("pointermove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * -18;
  const y = (e.clientY / window.innerHeight - 0.5) * -12;
  pitchBg.style.setProperty("--px", `${x.toFixed(1)}px`);
  pitchBg.style.setProperty("--py", `${y.toFixed(1)}px`);
});

// Title Tally Filter Bar
const tally = {};
TOURNAMENTS.forEach((t) => {
  const key = normalizeCountry(t.winner);
  tally[key] = (tally[key] || 0) + 1;
});

const tallyBar = document.getElementById("tallyBar");
let activeCountry = "All";

function renderTally() {
  const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  tallyBar.innerHTML =
    `<button class="tally-btn ${activeCountry === "All" ? "active" : ""}" data-country="All">All Champions <span class="tally-count">${TOURNAMENTS.length}</span></button>` +
    sorted
      .map(
        ([country, count]) =>
          `<button class="tally-btn ${activeCountry === country ? "active" : ""}" data-country="${country}">${country} <span class="tally-count">${count}</span></button>`
      )
      .join("");

  tallyBar.querySelectorAll(".tally-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCountry = btn.dataset.country;
      renderTally();
      renderGrid();
    });
  });
}

const archiveGrid = document.getElementById("archiveGrid");
const searchInput = document.getElementById("searchInput");

function renderGrid() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = TOURNAMENTS.filter((t) => {
    const matchCountry = activeCountry === "All" || normalizeCountry(t.winner) === activeCountry;
    const matchQuery =
      !q ||
      String(t.year).includes(q) ||
      t.winner.toLowerCase().includes(q) ||
      t.host.toLowerCase().includes(q) ||
      t.topScorer.toLowerCase().includes(q) ||
      t.bestPlayer.toLowerCase().includes(q) ||
      t.captain.toLowerCase().includes(q) ||
      t.players.some((p) => p.toLowerCase().includes(q));
    return matchCountry && matchQuery;
  });

  if (!filtered.length) {
    archiveGrid.innerHTML = `<div class="empty">No tournaments match your search. Try another year, country, best player, or scorer.</div>`;
    return;
  }

  archiveGrid.innerHTML = filtered
    .map(
      (t) => `
    <article class="card" data-year="${t.year}">
      <div class="card-banner">
        <span class="year-badge">${t.year}</span>
        <div class="flag-box">${FLAGS[t.winner] || ""}</div>
      </div>
      <div class="card-body">
        <div class="winner-name">${t.winner}</div>
        <div class="meta">Host: ${t.host} &bull; Runner-up: ${t.runnerUp}</div>
        <div class="card-badges">
          <span class="score">Final: ${t.score}</span>
          <span class="best-player-pill">Best Player: ${t.bestPlayer}</span>
          <span class="scorer-pill">Top Scorer: ${t.topScorer}</span>
        </div>
        <div class="players-preview"><strong>Key Players:</strong> ${t.players.slice(0, 4).join(", ")}...</div>
      </div>
    </article>`
    )
    .join("");

  archiveGrid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => openModal(Number(card.dataset.year)));
  });
}

// Modal Controls
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

function openModal(year) {
  const t = TOURNAMENTS.find((item) => item.year === year);
  if (!t) return;

  document.getElementById("modalFlag").innerHTML = FLAGS[t.winner] || "";
  document.getElementById("modalSub").textContent = `${t.year} FIFA World Cup Champion`;
  document.getElementById("modalTitle").textContent = t.winner;
  document.getElementById("modalStats").innerHTML = `
    <div class="stat-box"><div class="stat-label">Host Nation</div><div class="stat-val">${t.host}</div></div>
    <div class="stat-box"><div class="stat-label">Final Score</div><div class="stat-val">${t.score} vs ${t.runnerUp}</div></div>
    <div class="stat-box"><div class="stat-label">Best Player Award</div><div class="stat-val">${t.bestPlayer}</div></div>
    <div class="stat-box"><div class="stat-label">Top Scorer</div><div class="stat-val">${t.topScorer}</div></div>
    <div class="stat-box"><div class="stat-label">Captain</div><div class="stat-val">${t.captain}</div></div>
    <div class="stat-box"><div class="stat-label">Manager</div><div class="stat-val">${t.manager}</div></div>
  `;
  document.getElementById("modalPlayers").innerHTML = t.players
    .map((p) => `<span class="player-chip">${p}</span>`)
    .join("");

  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

searchInput.addEventListener("input", renderGrid);

renderTally();
renderGrid();