#!/usr/bin/env python3
"""Rebuilds games/games.json from every folder in games/ that has a game.json.
Folders starting with _ are skipped. Run from anywhere:  python3 tools/update_games.py"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "games"
ids = sorted(p.name for p in root.iterdir()
             if p.is_dir() and not p.name.startswith(("_", ".")) and (p / "game.json").exists())
(root / "games.json").write_text(json.dumps({"games": ids}, indent=2) + "\n")
print("games.json updated:", ", ".join(ids) or "(none)")
