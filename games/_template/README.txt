HOW TO ADD A GAME
=================
1. Copy this whole _template folder and rename the copy (lowercase, no spaces):
       games/_template  ->  games/my-game
2. Put your game's files in that folder. Its main page must be index.html
   (or set "entry" in game.json to a different file name).
3. Edit game.json (see below).
4. Drop an icon in the folder named icon.png  (also works: icon.svg, icon.jpg, icon.webp)
5. Run:  python3 tools/update_games.py
   (or just add "my-game" to games/games.json by hand)

Folders starting with an underscore (like this one) are never shown in the menu.

game.json fields
----------------
title        required   Name shown on the card
description  optional   One-line blurb
tags         optional   List, e.g. ["Arcade","Puzzle"]. Each tag becomes a filter button.
author       optional   Credit line on the game page
entry        optional   Main file. Default: index.html
icon         optional   Icon file name. Default: auto-detects icon.png / .svg / .jpg / .webp
aspect       optional   Game frame shape, e.g. "16/9" (default) or "4/3"
controls     optional   List of {"action": "...", "keys": ["..."]} for the controls box

No icon? A colored tile with the first letter of the title is used automatically.
Best icon size: 640x400 (16:10), but any image works.
