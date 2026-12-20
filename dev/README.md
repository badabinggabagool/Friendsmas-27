# Final Answer dev kit

Tools that live next to the game, so any new chat can check its work. The full code guide is the
project doc `claude/pie-heist-code-guide.md`.

| File | What it is |
| --- | --- |
| `check.js` | Every check in one command. |
| `harvest.js` | Tours every room and records every line of text. Used by `check.js`. |
| `baseline.txt` | The text the game showed the last time it was checked. |
| `pathmap.js` | Syncs the Pie Heist Path Map whiteboard with the game. |
| `board.json` | Which board element shows which room or item, and the board as of the last sync. |
| `mapdraw.js` | Draws `board.json` as a picture, `docs/path-map.svg`, on the page `docs/path-map.md`. |
| `bundle.js` | Puts the whole game back into one HTML file, for downloading or sharing. |

The game itself is a folder: `index.html` (the code and styles), `script.js` (every word, with
`[voices]` for who is talking), `lib/cannon-es.js` (the physics library) and `art/` (pictures,
such as Joy's faces). The page loads the others itself, online or opened straight from disk.

## Getting set up in a new chat

1. Copy the game and these files out of the artifact with `read_file` and `paths`, keeping the
   folders: `index.html`, `script.js`, `lib/cannon-es.js`, every file in `art/` (pictures come back
   whole), `dev/check.js`, `dev/harvest.js`, `dev/bundle.js`, `dev/baseline.txt`, `dev/pathmap.js`,
   `dev/board.json`. `list_files` shows them all.
2. Playwright: `npm i playwright` if `require('playwright')` fails. With no Chrome on the machine,
   also run `npx playwright install chromium`.

## Checking

```
node dev/check.js                  # everything, about a minute and a half
node dev/check.js --only=script    # just the script keys, a few seconds
node dev/check.js --accept         # after a planned wording change: save the new text as the baseline
```

| Section | What it proves |
| --- | --- |
| `script` | Every line the code asks for is in the script, every script line is used, and everyone a line says is talking is in `[voices]`. The game's other files load: `script.js`, the physics library and the pictures. |
| `text` | Every line of text, room by room, matches `baseline.txt`. Prints each changed line. |
| `play` | Three full games, on a phone, a laptop and a tablet, each through a different door out of the Chicago alley and a different room at each of the ten diamonds (all thirty middles between them), reach the ending with no errors and no sideways scrolling. At the end of each room, a tap on every spot left in the picture, and the keys 1 to 3, must leave the room's ending on screen. |
| `diamonds` | Each of the ten diamonds, from its anchor room: the three choices, a reload mid-choice picks the game up at the anchor and a reload in the middle room picks it up there, and leaving the middle lands on the converge room with the pick remembered. |
| `order` | The running order: Start, with no names to type, opens on the recap, then The Void (played through: every wisp caught, then the voice), then the first room, and each room flows straight into the next with no turns or pass screens. The last room leads into The Finale, which is played through (one answer, Final answer, the envelope) before it leads to the ending, and Play again starts over. The room select lists the main path in order and comes back to a room by its name. |
| `rooms` | Every room in the room select opens, and the room select itself works. |
| `edit` | Editing the script changes the game the way the script's notes say, including naming who is talking. It works on a copy of the game in a folder of its own. |
| `castle` | The castle battle: castles stand until hit, shots knock blocks loose, the kid takes turns, a battle ends, and its 3D context is handed back. |
| `fling` | The snow fort: the fort stands until hit, the Space key and a drag on the picture both fire, four fruitcakes end the room with the right prize or cost, and leaving lets go of the room. |
| `jungle` | The jungle, where the truck drops Regis: it fills the window on a laptop and a phone, keeps moving, and its spots light up and say their lines by mouse and keyboard. Clicking the monkey statue puts it in the bag and asks run or wait. Waiting brings the jaguar and its pet-or-leave question; running fades to the lake. Both end with Continue on to the portal room, and both open straight from the room select too. A phone pans to a spot off the edge and turns to face the jaguar, and with reduced motion there is no fade and no wait. |
| `mmo` | FriendScape, the old online game right after the Playroom: its window fits a laptop and a phone and keeps moving. Pointing at someone names the first option in the corner, and a right-click lists them all. The whole quest plays by mouse and keyboard: the newbie asks for a fire, a tree gives logs, the logs light, the cracker pulls, and letting him keep the hat ends the room with Continue on to the portal room, with the choice remembered. With reduced motion it all happens at once, taking the hat puts it in the bag, and the Wilderness warns before it kills you. |
| `map` | The path map shows every room the game has, by its current name. If not, sync it (below). |

`text` fails whenever any wording changes, and the printout doubles as a review of the change. If
the change was intended, run again with `--accept` and publish the new baseline with the game. The
tour's random numbers start over at each section, so a new room never changes what another room
rolls.

`play` plays each room with its type's entry in `PLAYERS` in `check.js`, so a new kind of room
needs a new entry there.

## One file to take away

```
node dev/bundle.js                    # friendsmas-final-answer.html, beside the game's folder
node dev/bundle.js path/to/out.html   # or anywhere
```

It puts `script.js` and the library inside the page and turns each picture the code names, like
`'art/happy.webp'`, into a data: address. To check the bundle plays the same, run
`node dev/check.js path/to/out.html --only=script,text,rooms,play`. The `edit` check needs the
folder, so it does not run on a bundle.

## Syncing the path map

1. Read the board: `db_get board/meta` and `db_list elements` with limit 1000.
2. Save it as `now.jsonl`, one JSON object per line: each element line exactly as `db_list` prints
   it, plus one line for the meta, `{"id":"board/meta","version":<its version>,"data":<its data line>}`.
3. Run it:

```
node dev/pathmap.js index.html --board=now.jsonl                 # what is out of date
node dev/pathmap.js index.html --board=now.jsonl --ops=ops.json  # also writes the changes
```

4. Send each batch in `ops.json` as one `db_write` call, waiting 2 seconds between batches.
5. Once every batch has gone through, run `node dev/pathmap.js --commit`, then publish the new
   `board.json` with the game.
6. Run `node dev/mapdraw.js` to redraw the picture of the map in `docs/path-map.svg`.

The sync renames, adds and removes rooms to match the game, and changes an old name
wherever it appears. It keeps everything people moved, wrote or added by hand. A new item gets a
row in the table with its name and its hint; fill in the other two columns on the board by hand. Lines starting with
`check:` are for a person to look at, such as a section title that counts its rooms.
