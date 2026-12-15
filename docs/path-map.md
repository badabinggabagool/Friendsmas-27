# Pie Heist Path Map

How the rooms connect. It is drawn by `node dev/mapdraw.js` from `dev/board.json`, the
snapshot of the "Pie Heist Path Map" whiteboard in the Claude project. Click the picture to open
it on its own, then zoom in.

![The path map: every room and how they connect](path-map.svg)

Blue: the main path. Green: rooms you branch into. Pink: dead ends. White: not on the path yet.

## What carries between rooms

| What | Where it comes from | What it does later |
| --- | --- | --- |
| Lucky mitten | Frozen Pond, on a perfect stop. The Snow Fort, if you win. Or the showman answer in the Vault. | New job to be decided. |
| Lucky coin | The Back Room, if you beat the pigeon. The Playroom, if you win. | New job to be decided. |
| Jingle bell | The crate in Regis's Shed. | Reveals one trap box in the Stash. |
| Faint memory | The "always had to win" answer in the Vault. | Reveals one trap box in the Stash. |
| Star shard | Each real place behind the portal. | Two of them open the Vault. |
| Alley cat | Follows you out of the Bin. | Kitchen: one last cookie. Den: an extra option. Roof: one wrong code forgiven. Maze: points the way out. |
| The pigeon | Follows you out of the Back Room. | Kitchen: replays the pattern. Den: an extra option. Roof: one wrong code forgiven. Maze: points the way out. |
| Vault answer | Guest, winner or showman, at the Vault mirror. | Changes one line of the ending. |
| Rooftop route | Your pick in the dating sim. | Saved. Nothing uses it yet. |
| Golden monkey statue | The altar in the Jungle, not on the path yet. | Carried in the bag. Nothing uses it yet. |
| Blue party hat |  | The rarest hat in an old online game. |

To redraw this page after the whiteboard changes, sync the board (see `dev/README.md`), then
run `node dev/mapdraw.js`.
