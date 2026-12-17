# Final Answer code guide

A one-page map of the Friendsmas 2027 game code for any chat that works on it. Read this first, then open only the parts of the game you need.

## Where everything lives

- **The game:** the artifact "Friendsmas Pie Heist" (slug `dbfa268d-5427-4c5a-9b6c-98e91aea3aaf`, https://claude.ai/artifact/UAVk2rdeVBmULDF48gst1c). The game is a folder: `index.html` (the code and styles), `script.js` (every word), `lib/cannon-es.js` (the physics library), `art/` (pictures: Joy's faces, four of them in the game so far) and a `dev/` folder of tools. The page loads the others itself, online or opened straight from disk. For one file to download or share, run `node dev/bundle.js` (see "Checking and publishing").
- **Story and rules:** the docs "Friendsmas 2027 Storybook" and "Pie Heist Room Rulebook".
- **Path map:** the whiteboard "Pie Heist Path Map" (slug `486e8d32-83f6-46e0-809b-f0240e5a0b5f`), kept in step with the game by `dev/pathmap.js`. On GitHub, `docs/path-map.md` shows it as a picture, drawn from the snapshot in `dev/board.json` by `dev/mapdraw.js`.

## One continuous run

The game has no players, names, turns or pass screens. M decided this on 2026-11-17. Start goes straight into the first room, each room's Continue button leads straight into the next, and the last one leads to the ending. Don't add player names, turn numbers or "pass the controller" back in, in code or in the script.

## The main character is Regis

Regis is the game show host in the gold tie, and he is the one you play. The script calls him "you". Last Friendsmas the friends beat him and he faded into smoke (the title screen), and the game follows him from the void. He knows who he is from the start; the vault's mirror shows him fading, and its flashback replays last Friendsmas. In FriendScape his username is "Final Answer" (`mmo.username`).

## Starting a session

1. A chat's workspace starts empty. Copy every file out of the game artifact with `read_file` and `paths`, keeping the folders (`list_files` shows them): `index.html`, `script.js`, `lib/cannon-es.js`, everything in `art/` (pictures come back whole), and `dev/README.md`, `dev/check.js`, `dev/harvest.js`, `dev/bundle.js`, `dev/baseline.txt`, `dev/pathmap.js` and `dev/board.json`.
2. Run `node dev/check.js`. It takes about 110 seconds and should pass all 90 checks before you change anything. Setup notes are in `dev/README.md`.
3. `index.html` is about 340 KB, so search it for the marker you need from the list below rather than reading it all. Never print `lib/cannon-es.js` (one very long minified line) or the pictures.

## The other files

| File | What it is |
| --- | --- |
| `script.js` | **The script.** Every word the game shows, as `key: text` lines in `[sections]`, in play order, as plain text wrapped in one line of code at the very top and one at the very bottom. Its header explains the format. `[voices]`, first, lists who can talk (see the house rules). |
| `lib/cannon-es.js` | cannon-es, the physics library behind the castle battle and the snow fort, minified, with its MIT licence. Never edit or print it. |
| `art/neutral.webp`, `art/happy.webp`, `art/pouting_blush.webp`, `art/flustered_blush.webp` | Joy, the dating sim's character, one picture per face (the code calls them neutral, smile, pout and blush): M's own art cut out of its white background. `VN_FACES` names them, `vnArt()` places them where she stands, and the CSS shows the current face. To swap one, cut the new picture out the same way and keep the same size and pose (1008 x 1792 source, shown 252 x 448 in the painting). |
| The other 21 pictures in `art/` | More of Joy's faces, named by emotion, like `art/cheeky.webp` and `art/angry_blush.webp`, and not in the game yet. Each comes from the transparent PNG of the same name in `extra images/` (1008 x 1792), resized to 800 x 1422 like the four above and saved as WebP at quality 80 with exact transparency, about 190 KB each. Their first cut-out punched small holes where the white-background originals have near-white gaps (just inside the hair's edge, along her fingers and down some strands); on 2026-12-12 those were filled in both the PNGs and the WebPs, and the gaps beside loose strands stay see-through. The originals are in git history, before commit 2f3d807. To give Joy one, add it to `VN_FACES` and to the CSS rule that shows the current face (search for `data-f~=`), add its name to the faces listed in the script's notes, and start a line with `joy.` and that name. Every picture in `VN_FACES` goes into the one-file download, about 250 KB each. |

## index.html, top to bottom

| Search for | What it is |
| --- | --- |
| `<style>` | All the CSS. |
| `<script src=` | Where the page loads `script.js` and the library, before the game's own code. |
| `reading the script` | `SCRIPT` (read from `SCRIPT_TEXT`, which `script.js` sets), `words()`, `wordList()`, `wordAt()`, `plural()` and `roomWords()`. |
| `who is talking` | `VOICES` (from the script's `[voices]`), `voiceOf(text)`, `sayIn(box, text)`, and `sayMore(box, text)`, which adds a second line, with its own voice, under the first. |
| `const ROOMS = [` | The running order, one room after another from Start to the ending: `{ id, type }`, where `type` names the room's mini-game in `GAMES`. Each room's words come from the script section named by its `id`. It opens with the placeholders Previously on Friendsmas and The Void, and The Finale comes last. |
| `const TEST_ROOMS = [` | Rooms that are built but not on the path yet, the same shape as `ROOMS`. They open from the room select and play like any room. |
| `const ITEMS` | Items. Pixel sprites sit around here too, as rows of letters drawn with `spr()`. |
| `let S = ` | Game state: which room (`room`, its place in `ROOMS`), items, shards, visited places, companion (`buddy`), vault answer (`self`), dating route, detours. There are no hearts: nobody can lose. |
| `function screenPlay` | The room screen and its `ui` toolkit: `say`, `scene`, `controls`, `title`, `finish`, `next`. A room's `kind` line shows above its title. |
| `function screenArena` | The Controller Room, a test stage off the path. |
| `function debugRooms` | The room select. Every room has an `id`, and branch rooms have `from`. Tests and the path map find rooms by these ids. |
| `function pixelKit` | The pixel-art painting kit behind the jungle and the lake: seeded noise, dithered color ramps, leaves, ferns, clumps and rope. The same seed paints the same picture every time. |
| `function lakeArt` | The lake seen from a cliff, where the jungle's Run choice leads. |
| `function jaguarFrames` | The jaguar, drawn on purpose like a quick job in MS Paint: shaky outlines, three frames that wobble, and pupils (placed in `JAGUAR`) that roll. `drawJaguar` in `GAMES.jungle` adds a blink now and then, happy eyes and floating hearts once it is petted, and a stare once it is left alone. |
| `GAMES.<type>` | One mini-game per room type: `placeholder` (a stand-in frame with the title, for a room or scene that is still to come), `bouncer` (the Snowman Bouncer: he asks money or love, Regis thinks it over, and either answer lets you through), `trivia` (one question; no room on the path uses it now), `triviaroom` (the Christmas Spirit hosts: the story, then the `talk` lines one tap at a time, then the questions; a wrong answer costs nothing), `timing`, `shed`, `alley` (three ways out, each ending in the back of the truck: the bin, the back room, and the club door into Club Jackpot, drawn by `clubSvg()`, where Regis follows the Jackpot King or has the dancer's drink. Each way sets `S.truck`), `truck` (the back of the truck, drawn by `truckSvg()`: Regis's first line there comes from `S.truck`, so it says how he got in, and the narrator's line under it takes him to the jungle), `portal` (with the `DEST` places behind it, each one quick look: its picture, one line and the way out; a real place hands over its star shard through `leave()`, and a dead end leads back to the portal room), `dating` (`VN_FACES`, `vnLine`, `VN_CHOICES`; the rooftop is drawn by `vnArt()`; Joy's name tag comes from `[voices]`), `maze` (a dark dungeon drawn by `buildMazeArt()`: three looks of wall that change as you get deeper, a flagstone floor and slab ceiling, and light that fades with distance. Single wall faces listed in `faces` carry a DEAD END board, Regis's portrait or a flickering torch, and a torch's flame stays bright at any distance), `vault` (with `flashback()`), `castle` (the Playroom castle battle, tuned in `CASTLE` and drawn by `castleRenderer()`), `fling` (the Snow Fort slingshot game, tuned in `FLING` and `FLING_STUFF`, with the fort laid out in `FORT`, held flat to 2D and drawn on a plain canvas), `stash`, `mmo` (FriendScape: see below) and `jungle` (the full-screen jungle, painted pixel by pixel by `jungleArt()` from a fixed seed, with its clickable spots in `JUNGLE_SPOTS`. Clicking the monkey statue puts it in the bag and asks run or wait. Run fades to the lake. Wait brings the jaguar out of the leaves, drawn on an overlay canvas at twice the picture's size, and asks pet or leave it alone. Every ending finds a stone ring that leads on to the portal room). |
| `FRIENDSCAPE` | Near the end, after the jungle: the old online game. Its pieces: `MMO` (numbers to tune: walking speed, chopping time, camera, fog), `MMO_MAP` (the town in letters, north at the top, with a key above it), `MMO_PEOPLE` and `MMO_YOU` (who stands where, wearing what) and `MMO_ICONS` (the bag's pictures). Then a small 3D kit: `MX` (3 x 4 matrices), `mmoMesh()` (shapes made of flat, sunlit faces: box, cylinder, blob) and `mmoRenderer()`, which fills triangles into a low-resolution picture with a depth buffer, fog that fades to black and 16-bit colour banding, and remembers what was drawn at each pixel, so pointing picks the right person or tree. `mmoWorld()` builds the town once into `MMO_WORLD`, and `GAMES.mmo` is the room itself. |

## FriendScape, the old online game

A room not on the path yet, in the style of online games around 2005: a town of polygons under a black sky, drawn by `mmoRenderer()` on a plain canvas (no WebGL), inside a stone frame with a chat box, a minimap, the bag and a friends list. Click the ground to walk (paths go square by square round trees and houses), click someone or something for the first option on its list, right-click or press and hold for Choose Option, and turn the camera with the arrow keys or a drag. The corner line names whatever the mouse, or the keyboard, is on.

- **The quest:** a newbie (`tim`) is cold. Chop one of his trees (logs, a Woodcutting level), light the logs from the bag (a fire, a Firemaking level), and he comes over to it. Use the Christmas cracker on him and he gets a blue party hat, then offers it to you: keeping it adds him to your friends list; taking it puts the hat (`partyhat`) in the game's bag. Both end on a Quest complete scroll and Continue.
- **The Wilderness**, north of the ditch, warns first, then the player killer (`pker`) wins every time: "Oh dear, you are dead!", and you wake by the Christmas tree with all your things.
- **Players are voices.** Each player is in `[voices]` under their username, and their lines start with their name. What they type can start with the old chat effects (a colour like `flash1:`, then a move like `wave:`), which the room draws over their heads and strips from the chat box. `{you}` and `{tim}` fill in usernames. Players nobody clicks still chatter, from the script's `chat` list.
- **Keyboard:** every person, the trees by the newbie, the Christmas tree and the ditch have an invisible button that Tab reaches; one off screen turns the camera toward it. Enter does the first option, Shift+F10 opens the menu, the number keys answer questions.
- **Reduced motion:** walking, chopping and the fight happen at once, and nothing wanders or chatters.
- **The checks' handle:** `mmoDebug` (`state`, `over`, `speed`, `spot(id)`, `place`, `look`). Every visit starts with every tree standing.

## House rules for the code

- **No player text in code.** Add `key: text` to the room's section of the script and show it with `words('section.key', { placeholders })`. Three things stay in code on purpose: debug and Controller Room text, labels for screen readers, and words painted into pictures.
- `words()` returns raw text, so wrap it in `esc()` inside HTML attributes. `script.js` can't contain a backtick, `${` or `</script`.
- **Who is talking.** A line's words can start with a name from the script's `[voices]` and a colon: `regis:` (Regis out loud), `regis.thinks:` (his thoughts, in italics for now), `joy.smile:` (Joy, with a face). No name is the narrator. M plans three kinds of text: Regis's thoughts, a narrator, and characters talking; how each looks is still to be decided, and it lives in one place. Show every line with `ui.say(text)` (or `sayIn(box, text)` for another box), never by writing to `#dialog` directly, so the name tag and the box's `data-voice` and `data-how` always follow. Style a voice in the CSS by `.dialog[data-voice="..."]` and `[data-how="..."]`. Giving the narrator a name in `[voices]` puts it over every line with no name. A new character needs a line in `[voices]`; the `script` check fails on a name that is missing there. When text is joined (`t.lose + hurt()`), the first line's voice speaks for all of it.
- **Pictures** go in `art/`, and the code names them by path in quotes, like `'art/happy.webp'`, so the bundler can put them inside the one-file version.
- **New room on the main path:** add `{ id, type }` to `ROOMS` where it happens, and an `[id]` section with `kind` (the small line above the title), `title`, `story` and its outcomes. For a room or scene that is still to come, use the type `placeholder`. Trivia questions are blocks of `question`, then `option` lines (a `*` marks the right one), then `right` and `wrong`. A new room *type* also needs an entry in `PLAYERS` in `dev/check.js`.
- **New place behind the portal:** add it to `DEST` (rune, glyph, colors and `svg`, its picture) and give it a section with `title`, `tease` and `look`, the one line you get inside. A dead end also gets `dead: true`. Since 2026-12-17 every place is a quick look on purpose, with nothing to tap and no mini-game: you walk in, read one chunk of text and leave.
- **New room inside another room:** also add it to `debugRooms()` with an `id` and `from`, so the tests can reach it and the map shows it.
- **Room not on the path yet:** add `{ id, type }` to `TEST_ROOMS` and give it a script section like any room's. The room select lists it under "Not on the path yet", the map gives it a white block, and finishing it goes back to the room select. To place it, move the entry into `ROOMS`.
- **A scene inside a room that is not on the path yet:** add it to the same room select group with `from`, `test` (the room's id), `jump: { branch }` and `edge` (the words on the button that leads there). The room reads `debugJump.branch` to open straight into that scene. The map puts it in a column to the left of its room, with an arrow named after the button.
- **Full-screen rooms** add `full-mode` to `#app` and `stage--<name>` to the stage: the picture sits fixed behind everything and the title and dialog float over it, as in the jungle. On a narrow screen the jungle's picture can be dragged sideways, and it pans to a spot that gets keyboard focus, or to the jaguar when it appears.
- **Small moving parts in a scene picture** (twinkling stars, a stirring dust sheet, a flickering candle, snores, steam, jingling icicles): wrap them in a `<g>` with the class `twinkle`, `stir`, `flicker`, `snore`, `steam` or `jingle`. They are CSS animations, all switched off for reduced motion. Give the class its own `<g>`, never one with a `transform` attribute (as `svgSprite()` makes), or the animation replaces it.
- A room can redraw its picture after a tap (to show what changed): `drawScene()` keeps keyboard focus on the spot that was just used.
- **No sound yet.** On 2026-11-19 M asked for no sound anywhere in the game for now, so don't add any, not even short beeps.
- A 3D room uses WebGL. If a browser has it turned off, offer a way past instead of a dead screen, the way the Playroom does with its skip button. FriendScape is the exception: it draws its 3D itself on a plain canvas, so it works everywhere.
- The Playroom and the Snow Fort share the aim-and-fire controls (`.aimpad`, `.aimfire` with its power bar, `.aimkeys`, `.aimhint` and `.touchhint`). Physics rooms start every piece asleep, so nothing settles or creeps before the first shot, and wake whatever rests on a piece that moves or breaks. Each has a debug handle (`castleDebug`, `flingDebug`) that the checks use to aim, shoot and fast-forward.
- Follow the Rulebook: every room ends with `ui.finish(text)`, mistakes cost items or detours and never the run, and dead ends are fair.
- **Names say what things are.** Pictures are drawn with `svgRect` (a rectangle, with an optional opacity), `svgText`, `svgDisc`, `svgSprite` and `spriteCells`, in the colours of `PALETTE`, and `svgScene` wraps a picture. `S` is the game state and `$` finds one element on the page. Give a local variable a name of its own rather than one a global already has: until 2026-11-21 one-letter names like `R` and `T` meant different things in different rooms. Room types are named after their room (`shed`, `vault`, `stash`) or their game (`trivia`, `maze`).
- `$` and `esc` are defined after `ROOMS` and `ITEMS`, so code that runs as the page loads, above them, can't use them.

## Checking and publishing

- `node dev/check.js` runs every check. `--only=script,text` runs a few of them.
- The `text` check fails on any change of wording and prints each changed line. That printout is the review. If the change was planned, run it again with `--accept`.
- The text tour restarts its fixed random numbers at each section, so adding a room to the tour never changes what another room rolls.
- To publish: run `list_files` on the game artifact for its version, then `publish_files` with `base_version` and every changed file: `index.html`, `script.js`, any new or changed picture in `art/`, and any changed `dev/` files. Always include a new `baseline.txt` or `board.json`. Afterwards, compare the sha256 of each file in `list_files` with your local copy.
- **One file for M:** `node dev/bundle.js out.html` puts the whole game back into a single HTML file that works on its own (about 1.4 MB). Check it with `node dev/check.js out.html --only=script,text,rooms,play`, then send that file.

## The path map

- When rooms or names change, the `map` check fails. To sync: `db_get board/meta` and `db_list elements`, save them as `now.jsonl`, run `node dev/pathmap.js index.html --board=now.jsonl --ops=ops.json`, send each batch with `db_write`, then run `--commit` and publish `dev/board.json`. `dev/README.md` has the details.
- After a sync, run `node dev/mapdraw.js`. It redraws `docs/path-map.svg`, the picture of the board that `docs/path-map.md` shows on GitHub.
- Rooms on the main path are blue blocks with no numbers; the arrows show the order.
- The sync only follows the game. It keeps anything people moved, wrote or added by hand. Read its `check:` lines, which flag things for a person to decide. A new item gets a table row with its name and hint, and the other two columns need filling in.
- For any other change to the whiteboard, read its type's instructions first (`describe_type`).
