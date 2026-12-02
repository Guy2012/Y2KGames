// Builds the game menu from games/games.json. No edits needed to add games.
const grid = document.getElementById("grid");
const search = document.getElementById("q");
const empty = document.getElementById("empty");
const chipsEl = document.getElementById("chips");
let GAMES = [], activeTag = "All";

function render() {
  const q = search.value.trim().toLowerCase();
  const list = GAMES.filter(g =>
    (activeTag === "All" || g.tags.includes(activeTag)) &&
    (!q || (g.title + " " + g.description + " " + g.tags.join(" ")).toLowerCase().includes(q))
  );
  grid.innerHTML = list.map(g => `
    <a class="card" href="play.html?g=${encodeURIComponent(g.id)}">
      <div class="thumb"><img data-game="${g.id}" alt=""></div>
      <div class="body">
        <h3>${Y2K.esc(g.title)}</h3>
        <p>${Y2K.esc(g.description)}</p>
        <div class="tags">${g.tags.map(t => `<span class="tag">${Y2K.esc(t)}</span>`).join("")}</div>
      </div>
    </a>`).join("");
  Y2K.attachIcons(grid, list);
  empty.classList.toggle("show", list.length === 0);
}

function buildChips() {
  const tags = ["All", ...new Set(GAMES.flatMap(g => g.tags))];
  chipsEl.style.display = tags.length > 2 ? "" : "none";
  chipsEl.innerHTML = tags.map(t => `<button class="chip${t === activeTag ? " on" : ""}" data-t="${Y2K.esc(t)}">${Y2K.esc(t)}</button>`).join("");
}

chipsEl.addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  activeTag = b.dataset.t; buildChips(); render();
});
search.addEventListener("input", render);

Y2K.loadGames().then(g => { GAMES = g; buildChips(); render(); })
  .catch(() => { empty.textContent = "Couldn't load games. Open the site through a web server (see README)."; empty.classList.add("show"); });
