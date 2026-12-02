// Shared helpers: loading game manifests and finding icons.
// You normally never need to edit this file.
const Y2K = {
  // Loads games/games.json, then each game's game.json. Bad entries are skipped.
  async loadGames() {
    const list = await (await fetch("games/games.json", { cache: "no-cache" })).json();
    const ids = Array.isArray(list) ? list : list.games || [];
    const out = await Promise.all(ids.map(id => Y2K.loadGame(id).catch(() => {
      console.warn("Y2K: could not load games/" + id + "/game.json");
      return null;
    })));
    return out.filter(Boolean);
  },
  async loadGame(id) {
    if (!/^[\w-]+$/.test(id)) throw new Error("bad id");
    const res = await fetch("games/" + id + "/game.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("missing");
    const m = await res.json();
    const base = "games/" + id + "/";
    return {
      id, base,
      title: m.title || id,
      description: m.description || "",
      tags: m.tags || [],
      author: m.author || "",
      aspect: m.aspect || "16/9",
      controls: m.controls || [],
      url: base + (m.entry || "index.html"),
      // If "icon" is set use only that; otherwise try the usual file names.
      iconCandidates: (m.icon ? [m.icon] : ["icon.png", "icon.svg", "icon.jpg", "icon.jpeg", "icon.webp", "icon.gif"]).map(f => base + f)
    };
  },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
  // Colored letter tile used when a game has no icon.
  placeholder(title) {
    let h = 0; for (const c of title) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `<div class="thumb ph" style="background:linear-gradient(135deg,hsl(${h} 65% 42%),hsl(${(h + 50) % 360} 70% 32%))">${Y2K.esc(title.trim().charAt(0).toUpperCase())}</div>`;
  },
  // Tries each icon file in turn; swaps in the placeholder if none exist.
  attachIcons(root, games) {
    root.querySelectorAll("img[data-game]").forEach(img => {
      const g = games.find(x => x.id === img.dataset.game);
      let i = 0;
      img.onerror = () => {
        i++;
        if (i < g.iconCandidates.length) img.src = g.iconCandidates[i];
        else img.parentElement.outerHTML = Y2K.placeholder(g.title);
      };
      img.src = g.iconCandidates[0];
    });
  }
};
