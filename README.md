# Friendsmas 2027: Final Answer

A homemade party game for the Friendsmas get-together. You play Regis, last year's money-hungry
game show host, through one continuous run of rooms: trivia, a frozen pond, a snow fort slingshot,
a point-and-click shed, a portal to other places, a dating sim, a commercial break, a castle battle,
a Saturday night on the carpet guessing what a hundred people said, an old online game, a night holding up the APPLAUSE signs at somebody else's show, his opening's cue cards dropped down a basement's stairs, the prize wheel from his very first show, a music-box waltz on his wedding night, a teleprompter icing over in a blizzard at his five hundredth, a matching board from his
thousandth, two old TVs playing his first show and his thousandth side by side, seven messages on an answering machine, three Friendsmas photos coming up in a darkroom, a 3D maze, a vault full of memories, a crack in the floor where he has to let go of
the prize to save a friend, a dressing room where he powders himself back into view, a speech too long for its card, a row of stage lights on a board wired in a hurry, and a game
show finale where Regis is the contestant, and then a frosted window to wipe clear and look in. Nobody can really lose, and the whole room plays along.

It runs in any web browser, fully offline. Nothing to install.

## How to play it

- **Easiest:** download `download/friendsmas-final-answer.html` and double-click it. That one file
  holds the whole game.
- **From this folder:** download the repository (green **Code** button, then **Download ZIP**),
  unzip it, and open `index.html` in a browser. Keep the folders next to it, because the page
  loads `script.js`, `lib/` and `art/` from there.

## What's in here

| Path | What it is |
| --- | --- |
| `index.html` | The game: all the code and styles. |
| `script.js` | Every word the game shows, room by room, in play order. Edit the words here without touching code; the notes at the top explain how. |
| `fonts/` | The game's three fonts (Jersey 20, Pixelify Sans, Zen Maru Gothic), saved from Google Fonts so the game needs no internet. Each is free under the SIL Open Font License, included beside it. |
| `lib/cannon-es.js` | The physics library behind the castle battle and the snow fort (MIT licence, kept as is). |
| `art/` | Joy's faces for the dating sim. The game uses four so far: neutral, smile, pout and blush. The other 21, like `cheeky.webp`, are ready but not in the game yet. |
| `extra images/` | The full-size originals of those 21 faces, as transparent PNGs. |
| `dev/` | Tools for checking and packaging the game. `dev/README.md` explains each one. |
| `download/friendsmas-final-answer.html` | The whole game in one file, made from the files above with `node dev/bundle.js download/friendsmas-final-answer.html`. |
| `docs/code-guide.md` | A map of the code: where each room and system lives, and the house rules for changing it. |
| `docs/storybook.md` | The story: Regis's arc, the outline the game is moving to, and open questions. |
| `docs/room-rulebook.md` | The eleven rules every room follows, a new-room checklist and a room card. |
| `docs/path-map.md` | The path map as a picture: every room and how they connect, then what carries between rooms. |

Any room can be opened on its own from the **Rooms** select in the game: press the key left of 1.

## Changing it

- **Words:** edit `script.js`, save, and reload the page.
- **Checks:** `node dev/check.js` tours every room and confirms nothing broke. It needs Node.js
  and Playwright; setup is in `dev/README.md`.
- **One-file copy:** after a change, run `node dev/bundle.js download/friendsmas-final-answer.html`
  to rebuild the download.

## Where the rest lives

This copy was taken on 2026-12-12 from the "Friendsmas Pie Heist" artifact in the Friendsmas 2027
Claude project. Some things stay in Claude and aren't in this repository:

- The design conversations: "Simple multiplayer game ideas" (where the game was built),
  "Friendsmas prize redemption design", "Regis Christmas Carol plot" and
  "Space station cockpit pixel art".
- The "Pie Heist Path Map" whiteboard. `dev/board.json` holds a snapshot of it, and
  `docs/path-map.md` shows that snapshot as a picture.
- Screenshots and work-in-progress pieces from those chats, already folded into `index.html`.
