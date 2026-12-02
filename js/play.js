// Game page: play.html?g=<folder-name>. Wraps any game in the site frame.
const main = document.getElementById("main");
const id = new URLSearchParams(location.search).get("g") || "";

function notFound() {
  document.title = "Not found — Y2K";
  main.innerHTML = '<div class="msg">Game not found. <a href="./" style="color:var(--accent)">Back to all games</a></div>';
}

Y2K.loadGame(id).then(g => {
  document.title = g.title + " — Y2K";
  const keys = c => c.keys.map(k => `<kbd>${Y2K.esc(k)}</kbd>`).join("");
  main.innerHTML = `
    <div class="crumbs">
      <a class="back" href="./">← All games</a>
      <div class="actions">
        <a class="btn" href="${Y2K.esc(g.url)}" target="_blank" rel="noopener">Open in new tab</a>
        <button class="btn" id="fs">Fullscreen</button>
      </div>
    </div>
    <div class="stage" id="stage" style="aspect-ratio:${Y2K.esc(g.aspect)}">
      <iframe src="${Y2K.esc(g.url)}" allow="fullscreen; autoplay; gamepad; clipboard-write" title="${Y2K.esc(g.title)}"></iframe>
    </div>
    <div class="meta">
      <div>
        <h1>${Y2K.esc(g.title)}</h1>
        ${g.description ? `<p>${Y2K.esc(g.description)}</p>` : ""}
        ${g.author ? `<p class="by">Credit: ${Y2K.esc(g.author)}</p>` : ""}
      </div>
      ${g.controls.length ? `<div class="how"><h2>Controls</h2><ul>${g.controls.map(c => `<li><span>${Y2K.esc(c.action)}</span><span>${keys(c)}</span></li>`).join("")}</ul></div>` : ""}
    </div>`;
  document.getElementById("fs").onclick = () => {
    const s = document.getElementById("stage");
    (s.requestFullscreen || s.webkitRequestFullscreen).call(s);
  };
}).catch(notFound);
