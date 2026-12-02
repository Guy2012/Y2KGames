// Add a game here and it shows up in the menu automatically.
// For a playable game: set `url` to its page. Leave `url` out for a "coming soon" card.
const GAMES = [
  {
    id: "slope",
    title: "Slope",
    blurb: "Roll down an endless neon slope. Dodge the red blocks, don't fall off.",
    url: "games/slope/",
    tags: ["Arcade", "3D"],
    art: "slope"
  },
  { id: "soon-1", title: "Coming soon", blurb: "More games on the way.", tags: ["Puzzle"] },
  { id: "soon-2", title: "Coming soon", blurb: "More games on the way.", tags: ["Action"] }
];

const ART = {
  slope: `
  <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1b2a4a"/></linearGradient>
      <linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ddc97"/><stop offset="1" stop-color="#0f6b4a"/></linearGradient>
      <radialGradient id="bl" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9fb4c9"/></radialGradient>
    </defs>
    <rect width="320" height="200" fill="url(#sk)"/>
    <polygon points="140,70 180,70 300,200 20,200" fill="url(#tr)"/>
    <g stroke="#0b1020" stroke-opacity=".35" stroke-width="1.5">
      <line x1="150" y1="70" x2="90" y2="200"/><line x1="160" y1="70" x2="160" y2="200"/><line x1="170" y1="70" x2="230" y2="200"/>
      <line x1="146" y1="95" x2="174" y2="95"/><line x1="138" y1="125" x2="182" y2="125"/><line x1="124" y1="165" x2="196" y2="165"/>
    </g>
    <polygon points="168,118 186,118 189,134 165,134" fill="#ff4d5e"/>
    <polygon points="165,134 189,134 191,142 163,142" fill="#b82738"/>
    <circle cx="150" cy="168" r="14" fill="url(#bl)"/>
  </svg>`
};

const grid = document.getElementById("grid");
const search = document.getElementById("q");
const empty = document.getElementById("empty");
const chipsEl = document.getElementById("chips");
let activeTag = "All";

function render() {
  const q = search.value.trim().toLowerCase();
  const list = GAMES.filter(g =>
    (activeTag === "All" || g.tags.includes(activeTag)) &&
    (!q || g.title.toLowerCase().includes(q) || g.blurb.toLowerCase().includes(q) || g.tags.join(" ").toLowerCase().includes(q))
  );
  grid.innerHTML = list.map(g => {
    const live = !!g.url;
    const thumb = live
      ? `<div class="thumb">${ART[g.art] || ""}</div>`
      : `<div class="thumb"><span>Soon</span></div>`;
    const tags = g.tags.map(t => `<span class="tag">${t}</span>`).join("") + (live ? `<span class="tag live">Play</span>` : "");
    const inner = `${thumb}<div class="body"><h3>${g.title}</h3><p>${g.blurb}</p><div class="tags">${tags}</div></div>`;
    return live
      ? `<a class="card" href="${g.url}">${inner}</a>`
      : `<div class="card soon">${inner}</div>`;
  }).join("");
  empty.classList.toggle("show", list.length === 0);
}

function buildChips() {
  const tags = ["All", ...new Set(GAMES.filter(g => g.url).flatMap(g => g.tags))];
  chipsEl.innerHTML = tags.map(t => `<button class="chip${t === activeTag ? " on" : ""}" data-t="${t}">${t}</button>`).join("");
}

chipsEl.addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  activeTag = b.dataset.t; buildChips(); render();
});
search.addEventListener("input", render);
buildChips(); render();
