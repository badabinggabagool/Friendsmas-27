# Pie Heist Path Map

How the rooms connect. It is drawn by `node dev/mapdraw.js` from `dev/board.json`, the
snapshot of the "Pie Heist Path Map" whiteboard in the Claude project. Click the picture to open
it on its own, then zoom in.

![The path map: every room and how they connect](path-map.svg)

Blue: the main path. Green: rooms you branch into. Pink: dead ends. White: not on the path yet.

## What carries between rooms

| What | Where it comes from | What it does later |
| --- | --- | --- |
| Lucky mitten | Frozen Pond, on a perfect stop. Or the bandit answer in the Vault. | Blocks the next lost heart. |
| Lucky coin | The Back Room, if you beat the pigeon. | Blocks the next lost heart. |
| Jingle bell | The crate in Regis's Shed. | Reveals one trap box in the Stash. |
| Matchbook | One of the six bags Inside the Bin. | Reveals one trap box in the Stash. |
| Faint memory | The planner answer in the Vault. | Reveals one trap box in the Stash. |
| Star shard | Each real place behind the portal. | Two of them open the Vault. |
| Alley cat | Follows you out of the Bin. | Kitchen: a cookie and a heart back. Den: an extra option. Roof: one wrong code forgiven. Pulls you up at a game over. |
| The pigeon | Follows you out of the Back Room. | Kitchen: replays the pattern. Den: an extra option. Roof: one wrong code forgiven. Pulls you up at a game over. |
| A heart back | Kitchen cocoa. The deep-dish slice in the Bin. The guest answer in the Vault. | Refills one of your three hearts. |
| Vault answer | Guest, planner or bandit. | Changes one line of the ending. |
| Rooftop route | Your pick in the dating sim. | Saved. Nothing uses it yet. |
| Golden monkey statue | The altar in the Jungle, not on the path yet. | Carried in the bag. Nothing uses it yet. |
| Blue party hat |  | The rarest hat in an old online game. |

To redraw this page after the whiteboard changes, sync the board (see `dev/README.md`), then
run `node dev/mapdraw.js`.
