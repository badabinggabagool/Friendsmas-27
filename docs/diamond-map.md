# Ten diamonds, mapped

Round 467 · stage 1: survey and design only. No game code changed.

Jimbo's pattern, ten times: five rooms become a diamond. Room 1 (the anchor) ends by
offering three options; each option is one of rooms 2, 3 and 4 (the middles); whichever
middle the room picks, play converges on room 5. A playthrough does 3 of the 5 rooms and
the couch feels the choice.

## The count

First, a correction to the brief: `ROOMS` (index.html:799–875) holds **71 rooms**, not 67.
Ten diamonds each save 2 rooms a run (3 middles played as 1), so:

- **Before: 71 rooms a playthrough. After: 51.** Twenty rooms skipped a run, thirty
  middles in total, every room still in the game and still reachable — two of every
  three middles are simply not remembered *this* run.
- The endgame spine stays linear and untouched: `portal.again` through `frost`
  (rooms 56–70, fifteen rooms).
- No portal room is ever a middle. Both portal visits (9 and 56) stay on the spine,
  so both star shards are always earned.

The ten diamonds tile the pre-endgame almost perfectly as consecutive quintuples
(anchor, three middles, converge = five rooms in a row). Two rooms do double duty:
`chairs` is diamond 5's converge and diamond 6's anchor, and `blizzard` is diamond 8's
converge and diamond 9's anchor. The rooms outside any diamond are the spine:
`previously`, `void`, `truck`, `jungle`, `portal`, `rooftop`, `ask`, `portrait`, and
the fifteen endgame rooms.

## The headline from the dependency survey

**There are no hard requirements anywhere in the game.** No later room breaks, gates or
goes incoherent in code if an earlier room is skipped. This is by design already: the
room select (Backquote) can jump anywhere, so every room already has to survive arriving
with empty state, and it does. Concretely:

- Every `S.` field a room sets is read later only behind a guard — `S.x ? … : ''`,
  `S.x != null ? … : …`, a `.concat(S.x ? […] : [])` in the credits
  (index.html:1709–1781), a conditional clause in the Finale's audience line
  (index.html:16722–16735), a conditional hotspot or picture detail in the ending
  (index.html:1311–1317, 1451), or a story-variant line with the plain story as fallback
  (e.g. `S.contract ? words('deadair.story.contract') : t.story`, index.html:9458).
- Items are never required. The only item *use* is the Stash's optional trap-reveal
  tool (bell or memory, index.html:16208–16211); with neither, the room says so
  (`stash.nothing`) and the boxes still open. The mitten, coin, monkey, party hat,
  ticket and sock only change ending/Finale/credits lines, all guarded.
- The companion (`S.buddy`, set in the alley) is read in the truck, portal, maze,
  vault, ledge and wings — every read has a no-companion fallback (the boy in the red
  coat goes over the edge instead, index.html:11894; the maze hint just has no name,
  index.html:15479). The alley is a converge room anyway, so the buddy is always met.
- Shards gate nothing. `SHARDS_NEEDED` (2) is only the HUD stars
  (index.html:886, 1046–1048) and the debug arrival state. Nothing checks the count.

So "safely skippable" splits into two questions, and the map below answers both per
middle:

1. **Code:** does skipping break or orphan anything? For all thirty middles: no.
2. **Story:** does skipping lose a pivot, or leave a picture of a night that didn't
   happen? For five middles: yes, flagged ⚠ below with the reason. These are the
   honest cost of ten diamonds — the fame and long-night chapters are pivot-dense
   (contract, deadair, blizzard, bigboard, rerun, machine, darkroom, goodroom in
   fourteen rooms), so two diamonds there cannot avoid middling some pivots. The
   framing ("which one do you remember?") is what makes that a feature: the unpicked
   nights are the ones he can't face tonight, and a second run remembers different ones.

One more non-conditional pattern to know about: **the Gallery hangs its fifteen
paintings whether or not their rooms were played**, drawing defaults for unplayed ones
(a generic snowflake, index.html:7401; the contract signed "where", :7402; a default
portrait face, :7404; a default still life, :7405; the answering machine with every
message saved, :7417) and generic labels when the field is unset
(index.html:7486–7500). Nothing breaks; the retrospective just shows a life, not only
tonight. Recommendation: leave it — see "Open decisions".

## The full running order, and what each room carries

Class: **A** anchor, **M** middle, **C** converge, **—** spine (always played).
"Sets" is what the room writes to `S` (index.html:1020 is the full state); "read later"
is where that state is consumed. Every read listed is conditional or has a fallback,
per the headline above. Finale = the audience lifeline and talk lines; ending = the
friends'-table picture, hotspots and lines; credits = cast/bloopers/thanks.

| # | Room (id · type) | Class | Sets | Read later |
|---|---|---|---|---|
| 0 | Previously on Friendsmas (previously · tapestry) | — | — | Gallery tapestry painting |
| 1 | The Void (void · void) | — | — | premise: the grand-prize offer the Finale pays off |
| 2 | The Snowman Bouncer (snowman · bouncer) | A1 | `S.rope` love/money, `S.rethinks` | Finale rope lines, ending snowman, credits blooper |
| 3 | The Frozen Pond (pond · timing) | M1 | mitten (perfect only), `S.soaked`, peeked | ending mitten-to-Joy, snowfort soaked line, credits |
| 4 | The Snow Fort (snowfort · fling) | M1 | `S.snowfort`, mitten if not held | Finale fort snowmen, credits (default line if unplayed) |
| 5 | Regis's Shed (shed · shed) | M1 | bell item, `S.goose`, peeked | Stash tool (optional), Finale/ending/credits goose (slept fallback) |
| 6 | Chicago. Night. (alley · alley) | C1 | `S.buddy`, `S.truck`, coin item | truck, portal, maze, vault, ledge, wings, Finale, ending, credits; coin to ending pie |
| 7 | The Back of a Truck (truck · truck) | — | — (reads buddy/truck, fallbacks) | transport to the jungle |
| 8 | The Jungle (jungle · jungle) | — | `S.jaguar`, `S.macaw`, monkey item | commercial line, Finale, ending, credits |
| 9 | The Portal Room (portal · portal) | — | shard, `S.visited`, `S.detours`, `S.runes`, dead-end items (ticket/sock), `S.kitchen`/`S.chest` | HUD stars, Finale, ending, credits |
| 10 | Rooftop, Sunset (rooftop · dating) | — | `S.route` | ending Joy line. Joy is his wife: pivot, spine |
| 11 | Trivia Room (triviaroom · triviaroom) | A2 | `S.backTo` | Finale talk, credits. "Who are you without the show?": pivot |
| 12 | Commercial Break (commercial · commercial) | M2 | `S.customer` | Finale audience, credits; reads monkey item if held |
| 13 | The Mobile (mobile · balance) | M2 | `S.mobile` (age one) | seating line, Finale, credits; Gallery painting always hangs |
| 14 | The Name (name · name) | M2 | `S.name` (age five) | Finale audience, credits |
| 15 | The Playroom (playroom · castle) | C2 | `S.playroom`, coin if not held | Finale crown kid, credits. "Be nice": pivot |
| 16 | The Snowflake (flake · scissors) | A3 | `S.flake` (age seven) | Gallery painting (default cuts if unplayed), pilot intro, ending |
| 17 | The Star (star · star) | M3 | `S.star` (age eight) | Gallery label/painting, angel tree-top, credits |
| 18 | Ask a Hundred (survey · feud) | M3 | `S.survey`, strikes (age nine) | warmup line, vault drawing line, Finale survey line, ending brush, credits |
| 19 | The Card (card · crayon) | M3 | `S.card` (age ten) | ending framed card and drawing |
| 20 | The Shadow Show (shadows · shadows) | C3 | `S.shadows` (age eleven) | Finale front row (bear/duck/elephant), ending shelf, credits |
| 21 | The Bell Choir (bells · bells) | A4 | `S.bells` (age twelve) | maze/vault handbell, Finale director/grandpa, ending, credits |
| 22 | The Paper Route (paperroute · paperroute) | M4 | `S.paperroute` (age thirteen) | Finale, ending, credits |
| 23 | The Lawn (lawn · lawn) | M4 | `S.lawn` (age fourteen) | Finale Mrs. Osei, credits |
| 24 | The Antenna (antenna · antenna) | M4 | `S.antenna` (age fifteen) | Finale parents, credits |
| 25 | FriendScape (mmo · mmo) | C4 | `S.mmo`, partyhat item | Finale/ending Tim, credits. Pivot |
| 26 | The Countdown (mixtape · mixtape) | A5 | `S.mixtape` (age sixteen) | maze/vault cassette, credits |
| 27 | The Last Song (prom · prom) | M5 | `S.prom` (age seventeen) | Finale Sky, credits |
| 28 | The Drive Home (drive · drive) | M5 | `S.drive` (age eighteen) | Finale back row, credits |
| 29 | The Warm-Up (warmup · cue) | M5 | `S.warmup` (age nineteen) | pilot line, Finale Monty, credits |
| 30 | The First Friendsmas (chairs · chairs) | C5/A6 | `S.chairs` (age twenty) | Finale six friends, ending snapshot, credits. Pivot |
| 31 | The Knot (knot · knot) | M6 | `S.knot` (age twenty-one) | credits only |
| 32 | The Rehearsal (rehearsal · pause) | M6 | `S.rehearsal` (age twenty-two) | Finale mirror/pause lines, credits |
| 33 | Five Minutes to Air (cuecards · cards) | M6 | `S.cue` | pilot story variant, greenroom tie line, vault recipe line, Finale roommate, credits |
| 34 | The Pilot (pilot · wheel) | C6 | `S.pilot` contestants | bigboard, rerun, Finale contestants, frost, credits. Pivot: first show, painted-over BANKRUPT |
| 35 | The Ask (ask · ask) | — | `S.ask` | Finale Joy, credits. Proposal: spine |
| 36 | The First Dance (dance · dance) | A7 | `S.dance` | ending music box/Joy, frost waltz, credits. Wedding: pivot |
| 37 | The Couch (couch · couch) | M7 | `S.couch` | Finale moving crew, credits |
| 38 | The Faucet (faucet · faucet) | M7 | `S.faucet` | credits only |
| 39 | The Surprise (birthday · birthday) | M7 | `S.birthday` (age twenty-nine) | Finale birthday crew, credits |
| 40 | The Seating Chart (seating · seating) | C7 | `S.seating`, `S.seatingRow` (age thirty) | ending chart, Gallery painting (default row if unplayed), credits. Hosting, no chair for him: pivot |
| 41 | The Exquisite Corpse (corpse · corpse) | A8 | `S.corpse`, `S.corpseLines` | Finale, ending, Gallery painting (default head if unplayed), credits |
| 42 | The Contract (contract · comic) | M8 | `S.contract` (age thirty-one) | deadair/machine story variants (fallbacks exist), Gallery painting (default "where"), credits |
| 43 | The Elevator (elevator · elevator) | M8 | `S.elevator` | Finale elevator row, credits |
| 44 | Dead Air (deadair · quiet) | M8 | `S.deadair` | Gallery Rothko (always hangs; label varies), Finale waving kid, credits |
| 45 | The Blizzard Show (blizzard · prompter) | C8/A9 | `S.storm`, `S.dog` (show 500) | bigboard hat, maze/vault photo, Finale hat/dog, credits |
| 46 | The Theme Song (themesong · themesong) | M9 | `S.themesong` (show 501) | Finale humming audience, credits |
| 47 | The Signing (signing · signing) | M9 | `S.signing` | Finale kid with napkin, credits |
| 48 | The Hundred (hundred · hundred) | M9 | `S.hundred` (shows 900–999) | Finale counter, credits |
| 49 | The Big Board (bigboard · match) | C9 | `S.bigboard` (show 1000) | Finale board line, ending chair line, credits. Pivot: what a thousand cost |
| 50 | The Portrait (portrait · cubist) | — | `S.cubist`, `S.portrait` | Gallery painting (default face if unplayed), Finale painter, ending, credits |
| 51 | The Rerun (rerun · diff) | A10 | `S.tape` first/last | ending shelf/pocket tape, Gallery label, credits. First vs thousandth: pivot |
| 52 | The Answering Machine (machine · machine) | M10 | `S.machine`, peeked | Gallery painting (all-saved default), ending chair line, credits |
| 53 | The Darkroom (darkroom · darkroom) | M10 | `S.darkroom`, `S.darkPrints` | ending cardboard Regis and album, credits |
| 54 | Still Life (still · still) | M10 | `S.still` | Gallery painting (default four if unplayed), ending, credits lemon |
| 55 | A Good Room (goodroom · goodroom) | C10 | `S.goodroom` chair/plant/soup | ending table, credits. No prize in it: the realisation, pivot |
| 56 | The Portal Room again (portal.again · portal) | — | second shard, visited/detours/items as room 9 | HUD, Finale, ending, credits |
| 57 | The Maze (maze · maze) | — | `S.detours` | ending tally, credits; reads buddy/bells/mixtape/storm, all guarded |
| 58 | The Vault (vault · vault) | — | `S.known`, `S.self`, memory/mitten item | greenroom line, ending, Stash tool; reads survey/cue/buddy, guarded |
| 59 | The Stash (stash · stash) | — | `S.snowballs`; consumes bell/memory tool | credits blooper |
| 60 | Both Hands (ledge · rescue) | — | `S.letGo` | Finale talk, credits. The test: pivot |
| 61 | The Green Room (greenroom · makeup) | — | — (reads known/cue, guarded) | — |
| 62 | The Speech (speech · speech) | — | `S.speech`, `S.speechPoem` | ending chair line, Gallery painting, credits |
| 63 | The Retrospective (gallery · gallery) | — | `S.gallery` | ending |
| 64 | The Wings (wings · lights) | — | `S.lights` | Finale lights, credits |
| 65 | The Coat Check (coatcheck · coatcheck) | — | `S.coatcheck` | ending coat, credits |
| 66 | The Marquee (marquee · marquee) | — | `S.marquee` | ending, credits |
| 67 | The Finale (finale · finale) | — | `S.final`, `S.phoned` | ending Joy, credits |
| 68 | The Porch Light (porch · porch) | — | `S.porch` | credits |
| 69 | Five to Midnight (angel · angel) | — | `S.angel` | ending window, frost story variant, credits |
| 70 | The Window (frost · frost) | — | — (reads dance/angel/buddy, guarded) | knock, then the ending |

Story pivots, for the record: void (the offer), snowman (love or money at the rope),
alley (the companion), portal ×2 (the shards), rooftop (Joy), triviaroom (the question),
playroom ("be nice"), mmo (Tim), chairs (first Friendsmas), pilot (first show), ask and
dance (the marriage), seating (hosting, no chair), blizzard (five hundred), bigboard
(a thousand, and what they cost), rerun (first against thousandth), goodroom (no
prize), and the whole endgame. Every one of those is an anchor, a converge or spine —
none is a middle. The five ⚠ middles below are the next tier down.

## The ten diamonds

Prompt ideas are one line in the game's voice; labels are honest previews — place, age
or object, no outcome spoiled. "Why it can be skipped" is the dependency justification:
what the middle sets, and proof its payoffs are conditional. ⚠ marks a middle whose
code is safe but whose story cost is real.

### 1 · Opening quest — snowman → pond / snowfort / shed → alley

Anchor: the rope, love or money. Converge: Chicago, where the companion is met.
Framing: three ways through the snow to the city. The couch shouts a route.

- Prompt: *"Which way through the snow?"*
- Labels: **The frozen pond** · **A snow fort** · **Your own shed**
- pond: mitten only on a perfect crossing (index.html:12791) and the snowfort and
  vault both re-offer it, so the ending's mitten-to-Joy survives two of three routes
  and is guarded anyway; `S.soaked` only adds a snowfort line and a credits blooper.
- snowfort: `S.snowfort` only picks which fort-snowmen line the Finale and credits
  use, with a default credit if unplayed (index.html:1708, 16729).
- shed: the bell is one of two optional Stash tools (the vault's memory is the other;
  neither is required, index.html:16208–16211); `S.goose` has a "slept" fallback in
  the Finale, ending and credits. Skipping the shed means the goose was never woken,
  which the fallbacks already say.

### 2 · First memories — triviaroom → commercial / mobile / name → playroom

Anchor: the Spirit's question. Converge: the playroom, "be nice." Framing: the Spirit
offers starting points; the flashbacks begin wherever the couch points. This is the one
diamond whose middles span present and past — the commercial break is the show
interrupting, which is its joke anyway.

- Prompt: *"Where do we start, then?"*
- Labels: **A word from our sponsor** · **Age one: over the crib** · **Age five: a gift tag**
- commercial: `S.customer` is Finale/credits only; its monkey-statue line is spliced
  in only if the statue is in the bag (index.html:3049), so skipping it loses a
  callback, nothing structural.
- mobile: `S.mobile` adds a seating-chart line (guarded, index.html:5194), a Finale
  mobile overhead and a credit. ⚠ minor: the Gallery's mobile painting hangs
  regardless, level and turning, with its generic label.
- name: `S.name` is Finale/credits only (Dad, tag in his wallet, by the vote).

### 3 · Childhood — flake → star / survey / card → shadows

Anchor: age seven, the snowflake (played every run; its cuts hang in the Gallery).
Converge: age eleven, his first audience. Framing: which Christmas he remembers next;
the age ladder is the menu, and skipping ages is the point — nobody remembers every one.

- Prompt: *"Which Christmas, then?"*
- Labels: **Age eight: the top of the tree** · **Age nine: the carpet, Saturday night** ·
  **Age ten: crayons, for the class party**
- star: `S.star` leans the Gallery's star and the angel room's tree-top, both with
  unplayed defaults (index.html:5513, 7495), plus credits.
- survey: `S.survey` adds a warmup line, a vault drawing line, the Finale's top-answer
  line and the ending's hairbrush — all guarded (index.html:4771, 15983, 16776).
  Note the warmup line only fires if the couch also picks warmup in diamond 5; the
  guards compose.
- card: `S.card` is the ending's framed card and wall drawing, both conditional
  hotspots (index.html:1314, 1451). Unpicked, the wall has the tapestry's table only.

### 4 · Early teens — bells → paperroute / lawn / antenna → mmo

Anchor: age twelve, the bell choir (its handbell echoes in the maze and vault).
Converge: FriendScape and Tim. Framing: the years of earning and holding things up
for other people; pick one.

- Prompt: *"And after twelve?"*
- Labels: **Age thirteen: dawn, five porches** · **Age fourteen: July, a mower** ·
  **Age fifteen: rabbit ears, Saturday night**
- paperroute / lawn / antenna: each sets one field read only by the Finale audience
  line and the credits, all guarded (index.html:16732, 1731–1733). The lawn's
  lemonade-before-money beat is thematic, but the theme is carried by the converge
  (Tim, the cracker) and the pilot either way.

### 5 · Late teens — mixtape → prom / drive / warmup → chairs

Anchor: age sixteen, taping the countdown (the cassette echoes in the maze and vault).
Converge: age twenty, the first Friendsmas. Framing: which night he keeps.

- Prompt: *"Which night do you keep?"*
- Labels: **Age seventeen: the DJ booth** · **Age eighteen: a borrowed car, past
  midnight** · **Age nineteen: holding the signs**
- prom / drive: one field each, Finale and credits only, guarded.
- warmup: `S.warmup` adds a pilot line (guarded, index.html:9766), Monty in the
  Finale audience and credits. ⚠ minor story cost: Monty Silver is introduced here,
  and unpicked he is only a name on posters and in the rehearsal mirror frame. The
  pilot still plays clean without him.

### 6 · Young host — chairs → knot / rehearsal / cuecards → pilot

Anchor: the first Friendsmas (also diamond 5's converge). Converge: the first show.
Framing: the run-up to air; three ways to spend the night before, broadly.

- Prompt: *"And the night before?"*
- Labels: **Age twenty-one: a gold tie, in a box** · **Age twenty-two: a bathroom
  mirror** · **Five minutes to air: basement stairs**
- knot: `S.knot` is credits only. ⚠ minor: Joy giving him the tie is skipped, but he
  wears it in every picture regardless; the knot is an origin the game never checks.
- rehearsal: `S.rehearsal` adds the Finale's mirror and pause lines and a credit, all
  guarded (index.html:16732, 16751). ⚠ story cost, the largest in the early game:
  this is where "Is that your… final answer?" and the pause come from. Unpicked, the
  Finale's pause still lands — it just has no origin scene this run.
- cuecards: `S.cue` picks story variants in the pilot, greenroom and vault, each with
  the plain line as fallback (index.html:9765, 9943, 15984), plus Finale roommate and
  credits. The cleanest middle in this diamond.

### 7 · Marriage — dance → couch / faucet / birthday → seating

Anchor: the wedding-night waltz. Converge: age thirty, hosting, no chair for him.
Framing: married life, pick a room of the apartment (and one dark house).

- Prompt: *"Married life. Pick a room."*
- Labels: **Third floor, no elevator** · **Night kitchen, a drip** · **Twenty-nine: a dark house**
- couch / birthday: one field each, Finale and credits only, guarded.
- faucet: `S.faucet` is credits only. The safest middle in the game.

### 8 · Fame, the signing years — corpse → contract / elevator / deadair → blizzard

Anchor: the exquisite corpse, the night he hosted (the hinge from Friendsmas to fame).
Converge: show five hundred in a blizzard. Framing: the years the show ate; which
floor, which night.

- Prompt: *"Fame, then. Which floor?"*
- Labels: **Thirty-one: the top floor** · **Going down: four stops** · **Live: a dark teleprompter**
- contract: ⚠ story pivot as a middle — he signs away Friendsmas night. Code is
  ready for its absence: deadair and machine both have plain story lines with the
  contract variants layered on only if played (index.html:9458, 10590), and the
  credit is conditional. ⚠ also the Gallery: the contract painting hangs anyway,
  signed "where" (index.html:7402). If the couch picks deadair without the contract,
  the special is simply live and unexplained, which the fallback line handles.
- elevator: `S.elevator` is Finale and credits only, guarded.
- deadair: ⚠ story cost: the quiet, and the kid who waves, are skipped; the Finale
  kid and credits are guarded, and the Gallery's Rothko hangs regardless with its
  generic label (index.html:7486–7491).

### 9 · Fame, the counting years — blizzard → themesong / signing / hundred → bigboard

Anchor: show five hundred (also diamond 8's converge). Converge: show one thousand.
Framing: how he counts the years between.

- Prompt: *"Count them how?"*
- Labels: **Show 501: through the wall** · **A mall table, a line out the door** ·
  **Shows 900 to 999**
- themesong / signing / hundred: one field each, Finale and credits only, guarded.
  The cleanest diamond in the set: anchor and converge are the two numbered pivots,
  and every middle is a fame vignette interchangeable with the others.

### 10 · The long night — rerun → machine / darkroom / still → goodroom

Anchor: first show against thousandth, side by side. Converge: the good room with no
prize in it, then the portal again. Framing: home that night; three lights in a dark
apartment, pick which one he stands in. All three middles are the same night, so the
choice is where he looks, not what happened.

- Prompt: *"Home that night. Which light?"*
- Labels: **A red light, blinking** · **A red light, a bathroom** · **Four in the
  morning: a kitchen table**
- machine: ⚠ story pivot as a middle — seven messages, getting shorter, "We're still
  saving you a seat." Code-safe: the Gallery machine painting defaults to all-saved
  (index.html:7417), the ending chair line and credits are guarded. It also holds one
  of the five peeks; unpicked, the boy is simply caught one fewer time.
- darkroom: ⚠ story pivot as a middle — "They brought me anyway. Every year." Code-
  safe: ending cutout/album and credits are guarded (index.html:1316, 1638).
- still: `S.still` is Gallery (default four if unplayed, index.html:7405), ending
  and credits only. The clean middle here.

### The flags, in one place

No middle breaks code. The middles whose payoff is **not purely conditional** — a
picture or line appears anyway, with a default — are:

| Middle | What appears anyway | Where |
|---|---|---|
| mobile | Gallery mobile painting, level, generic label | index.html:7397–7400, 7486–7500 |
| star | Gallery star painting; angel tree-top star | index.html:7412, 5513 |
| contract | Gallery contract painting, signed "where" | index.html:7402 |
| deadair | Gallery Rothko painting, generic label | index.html:7403, 7491 |
| machine | Gallery machine painting, every message saved | index.html:7417 |
| still | Gallery still life, default four things | index.html:7405 |
| snowfort / shed | credits/finale default lines (fort snowmen; goose slept) | index.html:1708, 1710, 16735 |

And the middles that are **story pivots** (code-safe, thematically load-bearing):
rehearsal (diamond 6), contract and deadair (diamond 8), machine and darkroom
(diamond 10). Warmup and knot are minor versions of the same thing.

Rejected alternative for the fame/long-night stretch, for the record: anchoring on
contract and rerun instead (contract → elevator/deadair/blizzard → themesong;
themesong → signing/hundred/bigboard → portrait; rerun → machine/darkroom/still →
goodroom) keeps the contract every run but middles blizzard and bigboard — two
numbered pivots — and leaves themesong and portrait as weak anchor/converge. The map
above trades the contract for keeping 500 and 1000 on the spine. If Jimbo would
rather never skip the signing, that swap is the one to make, at the cost of the
bigboard.

## Mechanism implications

How the game moves today, and where a choice hooks in:

- **One choke point.** `S.room` indexes `ROOMS`. Every room ends through `ui.finish`
  (index.html:1275), which shows the outcome and a Continue button wired to `ui.next`
  (index.html:1270): test room → room select; last room → ending; otherwise
  `S.room++` and play. Nothing else advances the run. Diamonds only need to change
  what `ui.next` does in two cases.
- **Save/resume.** At each room's start, the whole `S` is saved to localStorage
  `final-answer-run` with `S.at` set to the room's id (index.html:1260); the title
  screen resumes by id, so saves survive rooms being added or moved
  (index.html:1223–1225). A save taken at a middle resumes at that middle, and
  leaving it must jump to the converge — which the diamond table alone determines,
  no saved state needed. A save at an anchor replays the anchor, then offers the
  choice again. The choice screen itself is never saved (saves happen at room
  starts), so quitting mid-choice resumes at the anchor: acceptable, and arguably
  kind. Old saves have no diamond field; default it on load.
- **Night clock.** The HUD clock is `S.room / (ROOMS.length - 1)` mapped onto
  8:00 PM–11:59 PM (index.html:1060), with angel/porch/win pinned. Under diamonds
  the index jumps: picking the third middle advances the clock two rooms at once
  (about seven minutes), and leaving any middle jumps two more. The hands already
  sweep forward from the last reading, so jumps animate as time passing — which is
  true in fiction: unremembered years still passed. Zero-code option: keep it.
  Alternative: base the clock on rooms actually played out of 51, for even steps.
- **HUD.** Shards appear once `S.room >= FIRST_PORTAL` (index.html:1046); diamonds
  never move the portal, so this is unchanged. There is no visited-rooms display —
  `S.visited` is portal destinations only — so skipped middles leave no HUD trace.
  Item and companion chips are already conditional.
- **Room select / debug.** Backquote opens the select (index.html:1037); it lists
  `ROOMS` in order plus branches and test rooms (index.html:2111–2136), and
  `debugGo` fabricates arrival state (shards by portal count, buddy/bag options).
  Recommendation: in debug (`S.debug`), `ui.next` stays linear `S.room++`, so the
  select remains a tour of all 71 rooms in order and finishing a middle in debug
  goes to the next room, not the converge. Optionally tag middles in the select
  list ("one of three") — cosmetic.
- **TEST_ROOMS** is empty (index.html:882) and test rooms bypass `ui.next` to the
  select; diamonds don't interact with them.
- **Words.** Prompts and labels belong in script.js, a new `[diamonds]` section, so
  Jimbo can reword without code. Note the script check requires every script line to
  be used and every asked-for line to exist, so the section and the `words()` calls
  land together.
- **Checks.** `dev/check.js` will need stage-2 updates, not this round: the `play`
  section drives three full games room by room and the `order` section asserts each
  room flows straight into the next — both must learn to click a diamond choice
  (and ideally cover different middles across the three playthroughs, the way they
  already cover different alley/jungle exits). The `text` baseline will gain the
  choice screens. `map` (path map / board.json) should eventually draw the diamonds.

## Recommended mechanism (minimal, data-driven)

One table beside `ROOMS`, keyed by room id so reordering breaks loudly rather than
silently, plus two branches in `ui.next`. All ten diamonds are consecutive
quintuples, but naming the rooms explicitly keeps the table honest if rooms move.

```js
/* Ten diamonds: after the anchor, the couch picks one of three middles;
   every middle converges on the same next room. Words in [diamonds]. */
const DIAMONDS = [
  { anchor: 'snowman',   middles: ['pond', 'snowfort', 'shed'],          converge: 'alley' },
  { anchor: 'triviaroom', middles: ['commercial', 'mobile', 'name'],      converge: 'playroom' },
  { anchor: 'flake',     middles: ['star', 'survey', 'card'],             converge: 'shadows' },
  { anchor: 'bells',     middles: ['paperroute', 'lawn', 'antenna'],      converge: 'mmo' },
  { anchor: 'mixtape',   middles: ['prom', 'drive', 'warmup'],            converge: 'chairs' },
  { anchor: 'chairs',    middles: ['knot', 'rehearsal', 'cuecards'],      converge: 'pilot' },
  { anchor: 'dance',     middles: ['couch', 'faucet', 'birthday'],        converge: 'seating' },
  { anchor: 'corpse',    middles: ['contract', 'elevator', 'deadair'],    converge: 'blizzard' },
  { anchor: 'blizzard',  middles: ['themesong', 'signing', 'hundred'],    converge: 'bigboard' },
  { anchor: 'rerun',     middles: ['machine', 'darkroom', 'still'],       converge: 'goodroom' }
];
const diamondAfter = id => DIAMONDS.find(d => d.anchor === id);
const diamondFrom  = id => DIAMONDS.find(d => d.middles.includes(id));
const roomIndex    = id => ROOMS.findIndex(r => r.id === id);
```

In `screenPlay`, `ui.next` becomes, in order: test room → select (unchanged); debug →
`S.room++` (linear tour, unchanged feel); current room is a middle → jump to its
converge; current room is an anchor → show the choice instead of advancing; last room
→ ending; otherwise `S.room++`. Order matters for the two shared rooms: `chairs` and
`blizzard` are converges first (arrived at from a middle) and anchors when left, and
the checks above handle that naturally because "is a middle" is tested on the room
being left, not the room being entered.

The choice screen reuses the play shell: keep the anchor's scene, put the prompt in
the dialog box, and render the three labels with the existing `choiceButtons` helper
(numbered buttons, number keys 1–3, index.html:15736) in its three-across style.
Picking one records `S.diamonds[anchor] = middleId` (new field in both state
literals, index.html:1020 and `newRun`; default `|| {}` for old saves), sets
`S.room` to the middle, and plays. Recording the picks costs nothing now and leaves
the door open to a credits line ("the nights he remembered") later.

A dev check worth adding with the mechanism: every diamond's five rooms are
consecutive in `ROOMS`, no middle is a portal, middle sets are disjoint, and a room
is an anchor/converge at most twice (the two shared hinges). That keeps future room
insertions from quietly breaking a diamond.

## Open decisions for stage 2

1. **The five story-pivot middles** (rehearsal, contract, deadair, machine,
   darkroom): accept as "nights he doesn't remember this run," or take the rejected
   fame tiling above to protect the contract at the bigboard's expense?
2. **Gallery defaults:** leave the fifteen paintings hanging with generic labels for
   unplayed rooms (a life, not just tonight), or hang only what was played?
3. **Night clock:** keep index-based (jumps read as time passing, zero code) or
   played-count-based (even steps out of 51)?
4. **Choice voice:** prompts above mix narrator and Spirit. One voice throughout —
   the Spirit offering memories — probably reads better; the words are Jimbo's to
   settle in `[diamonds]`.
5. **Credits for the picks:** name the remembered nights, or let the unpicked stay
   unmentioned?

Playthrough count, once more: **71 rooms today, 51 with ten diamonds** — the same
beginning, the same endgame, twenty fewer rooms a night, and ten moments where the
couch chooses which Regis they get.
