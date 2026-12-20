# Pacing audit — how long the night actually is

Round 471. Two independent audits of the 51-room playthrough (71 rooms, ten diamonds),
done the same night and reconciled here. No game files changed.

- **Audit A (model from the artifact):** every room's words counted from script.js
  (narration/dialogue/labels, typical-path fraction per room), interactions and timers
  counted from code. Reading 120 wpm + 1.2s per text beat, discrete click 2.5s,
  vote 12s, diamond choice 18s, 6s handoff + Continue per room.
  Result: **~90 min** typical, 86–95 across diamond choices.
- **Audit B (instrumented play):** two full Playwright playthroughs (always choice 1,
  always choice 3) plus the ten choice-2 middles standalone — all 71 rooms timed —
  with simulated human delays ledgered per room. Reading 130 wpm, decisions 2–18s by
  size, click 1.2s, handoff 6s/room, casual-skill retries itemized.
  Result: **73:48 and 75:10** for the two paths.

## Reconciled headline

**A typical first run with 14 people: about 1 hour 20 minutes** of rooms, plus
title/ending/credits (~3 min). A brisk couch that reads fast and votes by acclamation:
~1h10. A chatty, exploratory couch that taps hotspots and argues every vote: 1h35 is
easy, 1h45 possible without anything going wrong. Diamond picks swing the night by
only ~5–9 min; nobody accidentally chooses a much longer evening.

Why the audits differ by ~15 min, and why the truth sits between: B measured real
forced waits and real text volume, so its mechanical rooms are trustworthy; but its
small-vote allowance (2–6s) is optimistic for fourteen people converging out loud,
and its bot assists (shortest-path maze, solve-aimed shots) shave exploration rooms.
A's per-click and per-vote allowances capture the shout-and-execute latency of a real
couch, but it double-counts some continuous play and assumes every beat gets its
full laugh pause. Per room, B runs a median 0.70× A; 31 of 71 rooms agree within
25%, and the disagreements are systematic (model generosity), not random — which is
what makes the reconciled range credible. Reading is ~45% of the night either way
(~4,200–4,650 words shown per run); forced waiting is only ~7–9%. The game almost
never makes fourteen people sit idle — the clock is reading and deliberation, which
the couch controls.

The rulebook's 2–3 min/room describes almost no actual room (median ~1:15–1:25,
mean ~1:30; only 7 rooms per path break 2 min, only the finale with lifelines breaks
4). The ~90-minute night the rulebook guessed at is real, but it's carried by room
count, not room length. If every room really ran 2.5 min, the night would be 2h10.

## Chapters (reconciled ranges)

| Chapter | Rooms | Time |
|---|---|---|
| Opening quest (previously→rooftop) | 9 | ~11–16 min |
| Childhood (triviaroom→shadows) | 6 | ~8–10 min |
| Teens (bells→chairs) | 6 | ~9–12 min |
| Young host (middle, pilot, ask) | 3 | ~4–5 min |
| Marriage (dance→seating) | 3 | ~4–5 min |
| Fame (corpse→portrait) | 6 | ~9–12 min |
| Long night (rerun→goodroom) | 3 | ~5 min |
| Endgame spine (portal.again→frost) | 15 | ~19–27 min |

## Energy curve

The night is front-light, middle-breathing, back-heavy. The opening quest is brisk
for its size. Young-host and marriage are genuine breathers (~4–5 min each) between
heavier blocks — protect them. Fame is the second peak. The endgame spine is the
night: 15 linear rooms, roughly a quarter to a third of runtime, no choices, and the
most text/puzzle-dense stretch (vault, speech, gallery, wings back-to-back) with the
fewest breathers, arriving exactly when a party is tiredest. It sustains better than
feared — stash, coatcheck, marquee, porch, angel are short — but vault→speech→gallery
is three reading rooms in a row with no vote to wake the couch up.

**Intermission:** the natural break is after the long night / before portal.again —
story-wise it's the threshold, pacing-wise it's ~55–60 min in with the spine ahead.
Second choice: after the pilot/ask (end of young host), ~40 min in. Put drinks there,
not in the spine.

## Drags (long, low interaction density — where 14 people go quiet)

1. **previously** — the extreme. Auto-unrolls ~128s if left alone; Continue is live
   from the start, so a couch that doesn't know that watches a tapestry. Both audits
   assumed partial watching; a polite first-time couch could sit through all of it.
2. **mmo (FriendScape)** — longest non-finale room by model (3:24 A / 1:23 B; truth
   ~2–3 min with menu fumbling), 16 beats, walking time. Spike with no climax excuse.
3. **machine** — seven save/delete votes in a row; long because the couch must
   converge seven times, and it's a diamond middle 2.7× its sibling darkroom.
4. **warmup** — six sign votes, 14 beats; a 3-min room hiding as a diamond middle.
5. **blizzard** — 14 beats, six prompter picks; watcher-dense, so it drags less
   than it measures, but it spikes +1.7 min over its neighbors mid-fame.
6. **snowfort / alley / jungle** — flight-settle and exploration time; the real
   watch-the-screen stretches in the opening.
7. **gallery** — 17 beats of labels, one per step; cumulative reading wall.
   (Also: B hit a live pageerror stepping painting-to-painting at human speed.)

Not drags despite measuring slow: deadair (silence is the game), dance and mixtape
(enforced waits where watchers have a job — step on the ONE, shout at the DJ),
finale (vote-dense; lifelines cost +2:31 and are worth it).

## Spikes (neighbor jumps)

Intended: marquee→finale (climax), finale→porch (denouement), goodroom→portal.again
(threshold). Unintended: bells-middle→mmo and corpse-middle→blizzard — 3-min rooms
dropped between 1–1.5 min neighbors with no story-climax reason. Drops that feel
like deflation: mmo→mixtape, vault→stash. Castle battle (playroom) is the biggest
single wildcard in the game: forced time measured 26–95s across runs depending on
how shots land; the room runs 1:10–2:50.

## Diamond choices

Ten choices cost ~6 min a night all-in (~36s each: reading the previews plus
deliberation) — about 8% of runtime, and they earn it; it's the couch's loudest
recurring job. Preview labels are honest enough to choose quickly. Three diamonds
are pacing-lopsided: rerun (machine ~3 min vs darkroom ~1.2), flake (survey vs
star), mixtape (warmup hiding as a middle). Pond (0:25–0:36) is so short its
choice feels weightless next to shed/snowfort.

## Reading load

No single-line walls — longest displayed line ~28 words; the tightening worked.
Walls are cumulative: finale (~226 typical words, 353 with all lifelines), vault
(~184–221), gallery, mmo, blizzard, warmup, portal/alley. Beats with no interaction
between them cluster in talk sequences (void, triviaroom, rooftop VN, finale).

## Recommendations, ranked by impact

1. **Breathe in the spine.** One vote or shout moment inside vault→speech→gallery,
   or trim gallery labels. Cheapest energy fix in the game.
2. **Teach previously's Continue.** A "press when ready" affordance after the first
   scene, so the tapestry is a choice, not a sentence.
3. **Rebalance the three lopsided diamonds** (rerun, flake, mixtape) — trim machine
   to five messages or move warmup out of the middle slot. Choice shouldn't secretly
   be a length decision.
4. **Soften the mmo and blizzard spikes** — trim beats/votes, or accept and warn
   nobody; they're mid-chapter, so a trim beats a move.
5. **Cap castle variance** — fewer max rounds or faster settle; 26–95s forced swing
   is luck, not pacing.
6. **Fix the gallery pageerror** B found at human stepping speed, and card's
   invisible ink threshold (Fold disabled with no counter; keyboard drawing
   focus-dependent) and ask's eaten early presses — all three read as "broken"
   to a couch and stall the room.
7. **Protect the breathers** (young host, marriage, pond/truck/angel interstitials)
   in future rounds; don't let tightening or additions flatten the curve.
8. **Update the rulebook's room rule** to ~1–2 min typical, 3 max, ~80 min night —
   so future rounds pace against reality.

## Per-room times (all 71; B = mean of its visits)

| Room | Audit A (model) | Audit B (played) | Reconciled range |
|---|---|---|---|
| previously | 1:48 | 0:46 | 0:46–1:48 |
| void | 1:48 | 1:21 | 1:21–1:48 |
| snowman | 1:00 | 0:57 | 0:57–1:00 |
| pond | 0:36 | 0:25 | 0:25–0:36 |
| snowfort | 1:30 | 1:01 | 1:01–1:30 |
| shed | 1:30 | 0:49 | 0:49–1:30 |
| alley | 2:18 | 1:15 | 1:15–2:18 |
| truck | 0:48 | 0:22 | 0:22–0:48 |
| jungle | 1:54 | 1:10 | 1:10–1:54 |
| portal | 2:36 | 1:50 | 1:50–2:36 |
| rooftop | 2:06 | 1:56 | 1:56–2:06 |
| triviaroom | 1:48 | 1:22 | 1:22–1:48 |
| commercial | 1:12 | 0:37 | 0:37–1:12 |
| mobile | 1:06 | 0:56 | 0:56–1:06 |
| name | 1:18 | 1:16 | 1:16–1:18 |
| playroom | 1:36 | 2:00 | 1:36–2:00 |
| flake | 1:18 | 0:54 | 0:54–1:18 |
| star | 1:00 | 0:44 | 0:44–1:00 |
| survey | 2:36 | 1:39 | 1:39–2:36 |
| card | 1:24 | 0:53 | 0:53–1:24 |
| shadows | 1:06 | 1:25 | 1:06–1:25 |
| bells | 1:06 | 0:59 | 0:59–1:06 |
| paperroute | 1:24 | 1:13 | 1:13–1:24 |
| lawn | 1:42 | 1:44 | 1:42–1:44 |
| antenna | 1:24 | 1:22 | 1:22–1:24 |
| mmo | 3:24 | 1:23 | 1:23–3:24 |
| mixtape | 1:12 | 0:58 | 0:58–1:12 |
| prom | 1:54 | 1:17 | 1:17–1:54 |
| drive | 2:12 | 2:27 | 2:12–2:27 |
| warmup | 3:06 | 1:49 | 1:49–3:06 |
| chairs | 1:24 | 1:32 | 1:24–1:32 |
| knot | 0:54 | 0:50 | 0:50–0:54 |
| rehearsal | 1:00 | 0:40 | 0:40–1:00 |
| cuecards | 2:00 | 1:24 | 1:24–2:00 |
| pilot | 2:00 | 1:47 | 1:47–2:00 |
| ask | 1:12 | 1:11 | 1:11–1:12 |
| dance | 1:18 | 1:03 | 1:03–1:18 |
| couch | 1:06 | 1:11 | 1:06–1:11 |
| faucet | 1:42 | 0:59 | 0:59–1:42 |
| birthday | 1:24 | 1:12 | 1:12–1:24 |
| seating | 1:24 | 2:04 | 1:24–2:04 |
| corpse | 1:54 | 0:51 | 0:51–1:54 |
| contract | 1:48 | 0:52 | 0:52–1:48 |
| elevator | 1:48 | 1:14 | 1:14–1:48 |
| deadair | 1:18 | 0:48 | 0:48–1:18 |
| blizzard | 3:18 | 2:13 | 2:13–3:18 |
| themesong | 1:06 | 1:04 | 1:04–1:06 |
| signing | 1:18 | 1:22 | 1:18–1:22 |
| hundred | 2:00 | 1:17 | 1:17–2:00 |
| bigboard | 1:54 | 2:22 | 1:54–2:22 |
| portrait | 1:12 | 0:43 | 0:43–1:12 |
| rerun | 2:06 | 2:12 | 2:06–2:12 |
| machine | 3:06 | 1:31 | 1:31–3:06 |
| darkroom | 1:12 | 1:12 | 1:12–1:12 |
| still | 1:42 | 0:56 | 0:56–1:42 |
| goodroom | 1:06 | 0:52 | 0:52–1:06 |
| portal.again | 2:24 | 1:19 | 1:19–2:24 |
| maze | 2:00 | 1:14 | 1:14–2:00 |
| vault | 2:48 | 2:30 | 2:30–2:48 |
| stash | 1:12 | 0:43 | 0:43–1:12 |
| ledge | 1:54 | 1:16 | 1:16–1:54 |
| greenroom | 1:24 | 0:50 | 0:50–1:24 |
| speech | 2:18 | 2:17 | 2:17–2:18 |
| gallery | 2:24 | 1:38 | 1:38–2:24 |
| wings | 1:12 | 1:18 | 1:12–1:18 |
| coatcheck | 1:12 | 1:13 | 1:12–1:13 |
| marquee | 1:12 | 0:43 | 0:43–1:12 |
| finale | 3:30 | 3:02 | 3:02–3:30 |
| porch | 1:06 | 0:46 | 0:46–1:06 |
| angel | 1:00 | 0:40 | 0:40–1:00 |
| frost | 1:12 | 0:36 | 0:36–1:12 |
