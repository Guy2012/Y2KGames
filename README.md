# Y2K

A static game menu. Works on GitHub Pages — upload the contents of this folder to the repo root.

Run locally (needs a web server, not double-click): `python3 serve.py` → http://localhost:8000

## Add a game
1. Copy `games/_template` to `games/my-game` (lowercase, no spaces).
2. Put the game's files inside. Main page = `index.html`.
3. Edit `games/my-game/game.json` (title, description, tags, controls).
4. Drop an icon in the folder named `icon.png` (or `.svg` / `.jpg` / `.webp`). No icon = colored letter tile.
5. Run `python3 tools/update_games.py` (or add `"my-game"` to `games/games.json` by hand).

Details for every field are in `games/_template/README.txt`.
Folders starting with `_` are hidden from the menu.

## Layout
- `index.html` — menu · `play.html` — game page (wraps any game in an iframe)
- `js/menu.js`, `js/play.js`, `js/common.js` — site code, no per-game edits needed
- `assets/` — site icon/logo (swap `logo.png`, `favicon.png`, `apple-touch-icon.png` to rebrand)
