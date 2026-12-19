# Workshop log

A running log of the workshop rounds on the branch `claude/final-answer-workshop-4boirc`: each round
improves something, adds a room, or ties a loose room into the story. Nothing here is on `main` yet.

## Round 1: The Finale (Dec 17, 2026)

**What changed.** The Finale was a placeholder ("The big finale plays here, with music"). It is now
a real room: Regis's own game show with the chairs turned around. The Christmas Spirit, the boy in
the red coat, hosts from Regis's desk, and Regis stands at the contestant's podium. There is one
question, "What do you want?", and the three classic lifelines, each usable once:

- **50:50** knocks out two answers, always leaving the first one and the starred one.
- **Ask the audience** brings up the house lights: the dark seats turn into everyone from tonight
  (the snowman bouncer, the yeti, the fort snowmen, the goose, the penguin, the macaw, the jaguar,
  the laundromat ghost, and the cat or pigeon if one came along). Their votes show as bars, and the
  line under them asks the real room to shout its answer.
- **Phone a friend** has one number saved, Home, and Joy picks up.

Every answer is allowed. Picking one gets "Is that your final answer?", with Final answer or Let me
think. Locking it in lights his answer orange and the starred one green on the board, the way the
real show does, and the Spirit has a different line for each answer. Then the GRAND PRIZE envelope
from the Stash opens on a place card with his name on it in crayon, whatever he chose. The ending
card now shows that place card instead of the envelope, and the ending's first line follows on from
it.

**Why.** The storybook's last beat is "one lifeline is left: phone a friend, and the whole room
plays the last round together." The finale is the one moment every player is waiting for, and it
was empty. This version pays off the envelope from the Stash, the snowman's money-or-love question,
the "Be nice" voice (the Spirit), Joy, and the seat at the table, and it gives the party a loud,
shared last question.

**Rules check.** One goal (answer one question), about two minutes, nobody loses, help after 30
seconds, the watchers get a job (shouting during Ask the audience), same controls as the Trivia
Room, all words in `script.js` under `[finale]`.

**Still open for M.** The rooftop and Joy's faces are untouched; Joy's phone line uses her neutral
face. The path map whiteboard still labels The Finale "Finale with music, placeholder"; its title
is unchanged, so the map check is fine, and the label can change at the next map sync.

## Round 2: FriendScape joins the path (Dec 17, 2026)

**What changed.** FriendScape, the old online game, was built but only opened from the room
select. It now comes right after the Playroom, as the next memory: the Playroom is Regis as a
small kid being told "Be nice", and FriendScape is Regis at fourteen, up at two in the morning on
the family computer, where a cold newbie called Tiny Tim 07 needs a fire and someone to pull a
cracker with. Its opening line now says so. When it ends, Continue goes on to the portal room.

The choice carries forward. Whether Regis lets the newbie keep the blue party hat or takes it is
kept in `S.mmo`, and in the Finale, when the house lights come up for Ask the audience, the
newbie is in the seats: holding up a GL Final Answer!!! sign in the party hat if he kept it, or
just waving if he didn't. The audience row closes up to make room for him and for the cat or the
pigeon.

The `[mmo]` section moved in `script.js` to sit after `[playroom]`, so the script stays in play
order. The room select's "Not on the path yet" group is hidden while it has no rooms. The checks
now play FriendScape by keyboard in every full game (letting him keep the hat in the phone and
tablet runs, taking it in the laptop run), and Continue is checked to lead on to the portal room.

**Why.** It was the one room not attached to anything. It is the clearest "small kindness" beat in
the game, which is the storybook's ladder idea, and it sits between "nice is for people who lose"
and the mirror in the vault, so the order now reads: told to be nice, gets a chance to be, then
sees who he was.

**Still open for M.** The path map whiteboard needs two arrows, Playroom to FriendScape and
FriendScape to the portal room, so the map check fails on this branch until the map is synced.
I didn't write to the whiteboard, since it describes main and this is still off main.

## Round 3: The Void becomes the opening scene (Dec 17, 2026)

**What changed.** The Void was a placeholder with one line. It is now a short playable opening:
Regis is smoke in the dark, and five wisps of him drift round the screen. Catch one (click, tap,
or Tab and Enter, or a number key) and he gets back a piece of his memory of losing last year
(the buzzer, his tie going grey, the prize money still on the board, the friends not looking at
the money, then smoke), and a little more of him shows in the middle. With all of him back, a
voice in the dark, the Christmas Spirit, says "There you are" and offers him one more shot at a
grand prize. Regis is sure that means money, and falls toward the glow where the Snowman Bouncer
waits. M's opening line ("Where am I? The last thing I remember is losing to that contestant.")
is kept as the first line.

If nobody catches anything for 30 seconds, the wisps slow down and drift closer, with a line
saying so. With reduced motion they stay still. The number of wisps follows the number of
`memory` lines in the script.

**Why.** The storybook's first beat is the void, and the game opened on two placeholders in a
row. This gives the party a first thing to do together in the first minute (everyone can point
at a wisp), and it plants the grand prize the Finale pays off: the Spirit's offer in the dark is
the same envelope Regis opens at the end, and it holds a place card, not money.

**Still open for M.** Previously on Friendsmas, the recap video, is untouched.

## Round 4: the Trivia Room gets a stage (Dec 17, 2026)

**What changed.** The Trivia Room showed an empty frame that said "Background image goes here". It
now draws its own stage, matching its story: a red curtain, one podium under one spotlight, the
Christmas Spirit behind the podium with his cards, Regis on the floor in front of the podium he
calls his own, and footlights along the edge. The board over the stage shows a question mark, then
a green tick or a red cross after the answer.

The picture slot still works: write a path in the room's `background` in `index.html` and that
picture takes the place of the drawn stage, as before.

**Why.** It was the one room on the path with no picture at all, right in the middle of the run.

## Round 5: the ending gets its table (Dec 17, 2026)

**What changed.** The ending card showed Regis and the envelope side by side. It now shows the
table the whole story points at: a warm room with snow at the window, a wreath and a string of
lights, the friends round a long table with a pie in the middle, and everyone from tonight
squeezed in with them (the snowman bouncer, the yeti, the goose). The Christmas Spirit watches
from the doorway. At the near end a chair is pulled out with the place card on its seat, and
Regis stands beside it. The cat or the pigeon sits on the table if one came along (the script
already says the cat takes the chair next to his and the pigeon deals everyone in), and the
newbie from FriendScape has a seat, in the party hat if Regis let him keep it.

**Why.** The storybook's last beat is Regis in a room full of his friends. The words got there; the
picture didn't. The friends are drawn as plain, generic people so nobody's real face is guessed at.

**Still open for M.** Joy isn't at the table, since her look is M's to set (the storybook says she
is there at the end). The row has no gap, so she would take the place of one of the generic friends.

## Round 6: the boy in the red coat has been following you (Dec 17, 2026)

**What changed.** Before the Trivia Room, the Christmas Spirit only talks in the Void, and then
Regis asks "Why does he look familiar?". Now he has been there all night, if you look. In four
pictures a small face peeks out for a moment: in at the shed window behind Regis's reflection,
up on the alley's fire escape in the rain, leaning out from behind the portal ring, and crouched
behind the gift boxes in the vault, shaking one next to his ear. He ducks now and then. Tap him
and the narrator gets one line, then he's gone for good. Nothing needs him and nothing is locked
behind him. At the Finale he says how many times you caught him, just before the question: once,
twice, three times, or all four ("The window, the fire escape, the ring, the boxes...").

**Why.** It gives watchers on the couch a job ("there! the window!"), it makes "why does he look
familiar?" pay off, and it's a small reason to look closely at pictures that are already there.

**How to change it.** The four places are in `PEEK` near the top of the point-and-click code; the
lines are `peek:` in `[shed]`, `[alley]`, `[portal]` and `[vault]`, and the four `seen:` lines in
`[finale]`. Taking a `peek:` line out doesn't hide him, so move or delete the room in `PEEK` too.

## Round 7: the Snowman Bouncer gets his night (Dec 17, 2026)

**What changed.** The first real room after the Void was one small snowman sprite on an empty
stage. Now it's a picture: deep snow under a starry sky with snow coming down, Regis standing in
the hole he made when he landed, a velvet rope on two brass posts, and the snowman in his
sunglasses beside it with a guest list on a clipboard. Past the rope you can see the frozen pond
(the next room) and a little house with every window lit, which is where the night is headed.
When Regis answers, the rope drops into the snow, and if he says "the love" the snowman lowers his
sunglasses and you see his eyes, as the script already says he does.

**Why.** It's the first room people play, and it sets up the next two: the pond and the lights on
the far side are in the picture before they are in the story.

**How to change it.** `snowmanSvg()` in index.html. Nothing in the script changed.

## Round 8: the Frozen Pond, with Regis on the ice (Dec 17, 2026)

**What changed.** The pond was a bar with a sliding marker and nothing else. Now there's a picture
above the bar: the pond at night, the lit house from the bouncer's picture up close on the far
side, and the bar's thin ice (dark and cracked), thick ice (pale and solid) and gold strip drawn
across the pond in the same places. Regis skates back and forth in step with the marker, so you
are really stopping him. The lucky mitten hangs on a post at the far edge from the start, so you
can see what the gold strip is for. After the stop he's on the far bank: holding the mitten up, or
just across with the mitten still on its post, or dripping next to a hole in the ice. The bar's
thick ice is now pale blue to match the picture, instead of pine green.

**Why.** It's the second room people play, and the stakes (the mitten, the cold water) were only
in the words.

**How to change it.** `pondSvg()` and `POND` in index.html. Nothing in the script changed.

## Round 9: the Stash, with snow in Regis's face (Dec 17, 2026)

**What changed.** The three gift boxes were three sprites in a row. Now there's a picture: the
vault's corner up close, the candle from the desk behind, and Regis standing behind his three
boxes on the rug. Open a trap and the lid is off, a spent spring sticks up, and he gets a splat of
snow across his face (a second trap adds a second splat). A box the jingle bell or the faint
memory gives away rattles in the picture. The prize box lets the gold envelope float up, with a
couple of sparkles. The buttons under the picture keep each box's colour and label, and work the
same way as before (tap, or keys 1 to 3).

**Why.** "Snowball to the face" was the funniest line in the room and the only one you didn't see.

**How to change it.** `stashSvg()` and `SPLATS` (where the snow lands) in index.html. Nothing in
the script changed.

## Round 10: the golden monkey statue comes back (Dec 17, 2026)

**What changed.** The statue Regis takes from the jungle altar was never seen again after the
truck's photo pointed at it. Now, if it's in the bag at the Finale, Ask the audience adds one line:
the jaguar down the row has spotted it sticking out of the bag, and doesn't vote, just stares. And
at the ending it sits on the table as a centrepiece, in front of the snowmen.

**Why.** Small payoffs like this make the night feel like one story: what you did in the jungle is
still with you in the studio and at the table.

**Not touched.** The lucky mitten and the lucky coin still have no job, since M is deciding theirs.

**How to change it.** `audience.monkey` in `[finale]`; the statue's place in `endingSvg()`.

## Round 11: roll the credits (Dec 17, 2026)

**What changed.** The ending has a second button, Roll the credits. It rolls tonight's cast up the
screen like the end of a TV show: Regis as the contestant, the Christmas Spirit as the host, Joy,
then everyone from the night, with lines that only show for what happened in this run (the cat as
your plus-one or the pigeon as the dealer, the Jackpot King and his very firm handshake or the
dancer and her drink, the golden monkey statue as itself, the newbie in the blue party hat as your
biggest fan). Special thanks go to everyone on the couch who spotted the boy in the red coat, with
how many of the four they caught, and to the studio audience. Back returns to the ending.

**Why.** A game show ends with credits, and it's a last look back at the whole night that's a
little different every time. It gives the room something to cheer at.

**How to change it.** The `[credits]` section in script.js: a name, then ` | `, then the part. Only
characters from the game are credited, nobody real.

## Round 12: your companion tags along (Dec 17, 2026)

**What changed.** The cat or the pigeon you picked up in the alley now shows up in the pictures of
the rooms that follow: the cat sits on the truck's loading ramp or the pigeon perches on a crate,
the pigeon sits on the portal room's locker or the cat waits beside it, and in the vault the pigeon
roosts on the picture frame or the cat curls up on the rug.

**Why.** The game asks you to choose a companion and then mostly forgot to show them. Seeing them
next to you makes the choice feel like it counted.

**How to change it.** The `buddySvg({...})` call near the end of `truckSvg()`, `hubSvg()` and
`vaultSvg()`: each gives the spot and size for the cat and for the pigeon.

## Round 13: your number is called (Dec 17, 2026)

**What changed.** In the Waiting Room behind the portal, the ticket Regis takes (number 9,412) now
goes in his bag. If he still has it at the Finale, the Christmas Spirit stops just before the
question: "Now serving ticket number 9,412." Regis: "That's me. I've been holding this all night."
The Spirit: "Thank you for waiting." The credits then thank the snowmen in the waiting room, who
are still waiting.

**Why.** The dead ends behind the portal were jokes with nothing to take away. This one now pays
off at the very end, and it lands on the night's theme: Regis has been waiting a long time for
his turn.

**How to change it.** `[items]` ticket and ticket.hint, `[finale]` ticket (one line per tap, in
order), and `[credits]` waiting. The `item: 'ticket'` on the Waiting Room in `DEST` is what puts it
in the bag.

## Round 14: the macaw talks (Dec 17, 2026)

**What changed.** In the Jungle, the scarlet macaw "has heard all about you", and now it proves it.
Tap it a second time and it shrieks back whatever Regis said when he woke up in the truck ("OW.
SOME HANDSHAKE," if the Jackpot King knocked him out, and so on for the bin, the pigeon's door and
the dancer's drink). Tap it again and it leans in and whispers "IS THAT YOUR FINAL ANSWER?" After
that it turns its back on you.

**Why.** A parrot repeating you is a cheap laugh that lands with a room full of people, it rewards
poking at things, and it reminds everyone where this night is heading.

**How to change it.** The `parrot.` lines in `[jungle]`.

## Round 15: a new room, Commercial Break (Dec 17, 2026)

**What changed.** A new room on the main path, between the Trivia Room and the Playroom. When the
Christmas Spirit's stage goes dark, a TV flickers on: "We'll be right back after these messages."
It's an ad for Jackpot King Moving and Storage ("We move anything. Pianos. Safes. Grown men in gold
ties. No questions asked."), with the Jackpot King in his gold suit giving a thumbs up beside his
truck, and a reward poster for the golden monkey statue. If the statue is in Regis's bag, he
thinks "It's in my bag. It's right here in my bag." The small print says the King is not
responsible for jaguars.

A Skip ad button counts down in the corner. When it's ready and you press it, it jumps to another
corner ("Skip ad?", "Really?", "Fine.") before it finally lets you skip. Watch the ad to the end
or skip it: both go on to the Playroom.

**Why.** It's a game show, so it gets a commercial break. It also ties up a loose end: the truck's
crates had a photo of the monkey statue circled in red, and now we know why. And chasing a Skip
button round the screen is something the whole room can shout at.

**How to change it.** The `[commercial]` section in script.js (the King's voice tag is `king` in
`[voices]`). The countdown is `COMMERCIAL.skipAfter` in index.html, and the picture is
`commercialSvg()`.

**Still to do outside the code.** The path map whiteboard doesn't have this room yet, or the
Waiting Room's ticket from round 13. The map check lists both. I didn't write to the whiteboard.

## Round 16: two small loose ends (Dec 17, 2026)

**What changed.** Your cat or pigeon now shows up in the Stash too: the cat keeps watch by the wall,
and the pigeon perches on Regis's hand while he picks a box. And the credits thank tonight's
sponsor, Jackpot King Moving and Storage, "for moving the show along".

**How to change it.** The `buddySvg({...})` call in `stashSvg()`, and `sponsor` in `[credits]`.

## Round 17: two cameos and a wanted poster (Dec 17, 2026)

**What changed.** Two of the portal's quick looks now get a line in the credits, but only if Regis
went through that door: "Doug | whichever one he was" for the office party, and "A ghost | as a
fitted sheet" for the laundromat. And down in the maze, at the end of one long corridor on the way
through, the Jackpot King's REWARD poster for the golden monkey statue is nailed to the wall,
stained and torn at one corner. It's the same poster as in the ad, so the King is looking for that
monkey everywhere.

**How to change it.** `party` and `laundro` in `[credits]`. The poster is `poster()` in
`buildMazeArt()`, and the wall it hangs on is `'7,8,N': 7` in `faces`.

## Round 18: a new room, The Pilot (Dec 17, 2026)

**What changed.** A new room right after FriendScape. Years pass again: Regis is twenty-two, in a
church basement that smells like coffee, hosting the first night of his very first show on a local
cable channel. The prize wheel is a pizza box on a broom handle, painted by hand, under a bedsheet
banner that says SPIN TO WIN!

Three contestants come up one at a time: Mrs. Abernathy, who drove through the snow with her hazard
lights on; Gus, the church janitor, filling in for a no-show; and Tess, eight, standing on a phone
book. Each gets one spin. Hold Spin (or Space) while the power bar rises and falls, then let go.
More power spins it further, so a steady hand can aim, and the couch can yell "now!".

The prizes are a pie (his dinner), five dollars (the last bill in his wallet), a hug, a song, a
toy "new car", a mystery box with a note that says YOU WERE GREAT, and a high five, painted over
the wedge that used to say BANKRUPT, "because nobody should go home with nothing." SPIN AGAIN gives
the same person another go. If a prize comes up twice, the second time has its own line (no second
pie, so Regis promises one by Tuesday). At the end the camera's light clicks off, and Regis thinks,
"I'd forgotten I used to do it like that." The credits list each contestant and what they won.

**Why.** It's the storybook's "mirror" beat: who Regis was before the greed, when he hosted because
he loved the room. It sits in the run of memories after the Playroom (a kid) and FriendScape (a
teenager), and it's the opposite of the Stash, where grown-up Regis rigged his own boxes so nobody
could beat him.

**How to change it.** The `[pilot]` section in script.js: the names, intros, wedge labels, every
prize line and the ending. The wedges' order and the spin's feel are in `PILOT` in index.html, and
the picture is `pilotSvg()`.

**Still to do outside the code.** The path map whiteboard doesn't have this room yet. The map check
lists it with the Commercial Break and the ticket.

## Round 19: The Pilot comes back later (Dec 17, 2026)

**What changed.** The first show doesn't stay in the past. In the Vault, the pizza-box prize wheel
leans in the corner on its broom handle: "Somebody kept it all these years. The high five is still
painted over BANKRUPT." (It's an extra thing to tap, not one of the three memories.) And in the
Finale, when the house lights come up for Ask the audience, Mrs. Abernathy, Gus and Tess are sitting
at the very end of the row, "clapping before anyone has even answered."

**Why.** It makes "somebody lives here" in the Vault a little warmer, and it gives the Finale's
crowd three faces who cheered for Regis back when he was still nice.

**How to change it.** `wheel` in `[vault]` and `audience.pilot` in `[finale]`.

## Round 20: something lives in the bin (Dec 17, 2026)

**What changed.** Digging in the alley's garbage bin used to be one tap and done. Now you look
straight down into it: two green eyes blink up out of the pile and sink back down, and you tap
pieces of garbage off the top to get to them. There are five things to find, each with a line:
yesterday's paper ("HOST STILL MISSING... they used the good picture"), a pizza box with a prize
wheel drawn on the lid in marker, a takeout carton with an unopened fortune cookie, a scratch ticket
with two jackpots and a lemon, and a fish skeleton. After three, the pile slides and the alley cat
is sitting on what's left like it's a throne. Then the bin goes into the truck as before.

**Why.** The bin was the one way out of the alley with nothing to do in it. Now it plants things
from later in the night: the newspaper says how long Regis has been gone, the pizza box comes before
The Pilot, and the ticket before the Jackpot King.

**How to change it.** The lines are in `[bin]`, and `headline` is the newspaper's big print. How
many pieces come off before the cat does is `BIN.lift` in index.html.

## Round 21: a crayon drawing in the maze (Dec 17, 2026)

**What changed.** Partway through the maze, at the end of a short corridor on the way out, someone
has drawn on the wall in crayon, low down where a small boy could reach: the Friendsmas table, four friends in four
colours with their arms up, and one white chair pushed back on its own at the end, under a yellow
star. The wax skips on the stone, so the lines have gaps. In the Vault, the crayon drawing on the
wall now ends "You've seen it before, scrawled on a wall in the maze, at about the height of a
small boy."

**Why.** The boy in the red coat is following Regis all night, and the Vault's drawing is the
heart of the "guest" answer. Seeing it first in the maze, with no words, lets players work out
who drew it before the Vault says so.

**How to change it.** The drawing is `crayon()` in `buildMazeArt()`, and where it hangs is the
`'3,6,N'` entry in the maze's `faces`. The Vault line is `drawing` in `[vault]`.

## Round 22: a look around the truck (Dec 17, 2026)

**What changed.** The back of the truck used to be one page and Continue. Now the truck is moving:
the crates (and the cat or pigeon) rock with the road, and you can look around before you press
Wait it out. The roll-up door, the swinging bulb, the monkey photo ("STILL MISSING. BRING IT HOME."),
a clipboard with the job sheet ("Pick up: one man in a gold tie, Chicago... Paid in full. The line
for who paid is blank.") and the crates, which are all empty, each have a line. The cat or the
pigeon gets one too.

**Why.** It ties the alley to the Commercial Break: the Jackpot King's moving company really did
move "grown men in gold ties, no questions asked", and somebody paid for it. Who paid is left open
on purpose, for you to decide or leave a mystery.

**How to change it.** The lines are in `[truck]`: `story` while it drives, `arrive` at the end.

## Round 23: a name over the door (Dec 17, 2026)

**What changed.** The Shed's story says it has "your name over the door", but the picture didn't
show one. Now a brass plate reading REGIS hangs over the back door, and tapping it says "Somebody
keeps it shiny. It isn't you."

**Why.** The picture now matches the words, and it's one more hint, early on, that somebody has
been looking after Regis's things (the Vault: "Somebody lives here").

**How to change it.** `plate.name` and `plate` in `[shed]`.

## Round 24: a new room, The Green Room (Dec 17, 2026)

**What changed.** A new room between the Stash and the Finale. Behind the gift boxes is a door with
a gold star: Regis's dressing room, bulbs round the mirror, a rack of gold ties, and a note taped to
the glass in red crayon: "YOU'RE ON IN FIVE. THEY WILL WANT TO SEE YOU." In the mirror he has
almost faded away. Drag over his reflection to rub the powder puff on, and he comes back a few
pixels at a time; the Powder button does it in dabs, from the top down, for keyboards. Two lines
come in as he fills in, and when he's all there, someone small knocks on the door: "Places." Then
the Finale's lights come up.

**Why.** The story's last beat is Regis ending up "solid again" at the Friendsmas table. This is
the step before it: the showman's version of solid, made of powder, good for one more show. It
also gives the boy in the red coat one more quiet appearance (the crayon note, the knock) right
before he hosts the Finale. The cat sits by the tie rack, or the pigeon perches on top of it.

**How to change it.** The words are in `[greenroom]`. How far a rub reaches, how big a dab is, and
when the two lines and the end come in are in `MAKEUP` in index.html. The path map whiteboard
doesn't have this room yet; it's yours to add when you next sync the board.

## Round 25: hair and makeup in the credits (Dec 17, 2026)

**What changed.** The credits' Special thanks now always include "Hair and makeup | one powder
puff, worked very hard", for the Green Room.

**How to change it.** `makeup` in `[credits]`.

## Round 26: one more thing after the credits (Dec 17, 2026)

**What changed.** After "See you next Friendsmas." the credits keep rolling a little further, to a
picture of the pizza-box prize wheel from The Pilot. Just as the roll stops, it spins round by
itself and lands on AGAIN!: "Later, in the empty vault, the pizza-box wheel ticks round once, all by
itself, and stops on AGAIN!" (With reduced motion it's already stopped.) The bin's pizza box now
says AGAIN! too, to match the wheel's own label.

**Why.** A small after-credits sting that says "next year" without saying it.

**How to change it.** `sting` in `[credits]`. When it spins is the 30s delay on `.sting__spin` in
index.html, to go with the 34s roll.

## Round 27: half a reflection on the pond (Dec 17, 2026)

**What changed.** While Regis skates across the Frozen Pond, his reflection skates along under him,
upside down in the ice, faint and patchy, with a pixel missing here and there. The Green Room's
story now remembers it: "Out on the pond, the ice only showed half of you. In the mirror you are
barely there at all."

**Why.** Regis starts the night as smoke in the Void and ends it powdering himself back into view.
The pond is the first quiet hint, early on, that he isn't all there yet, and the Green Room pays it
off.

**How to change it.** Which pixels are missing is the sum in `pondReflection()` in index.html; how
faint it is, is the opacity next to it in `pondSvg()`. The Green Room's words are `story` in
`[greenroom]`.

## Round 28: a new room, The Big Board (Dec 17, 2026)

**What changed.** A new room right after The Pilot. Years later, it's Regis's thousandth show: a
real suit, a tie of real gold thread, a gold podium marked 1000, and behind him the Big Board,
twelve numbered tiles hiding six prizes. Turn over two at a time to find the pairs (a miss costs
nothing, and the audience groans on cue). Each pair is a prize and then the night it cost him: the
new car taped the night he was meant to drive everyone to the lake, the trip for two on a friend's
birthday, eight new chairs nobody ever sat in. When the board is clear the lights flash, he turns
round to tell somebody, and the stage is empty.

**Why.** The memories ran teens (FriendScape) and twenty-two (The Pilot), then jumped to the maze.
This is the missing middle: the top of his career, the one the Finale asks him about, and the
reason the grand prize is a seat at a table. It also answers the Pilot's joke wedge: there's a
real NEW CAR this time, and it's the saddest prize on the board.

**How to change it.** The words are in `[bigboard]`, right after `[pilot]`. Which prizes are on the
board and their pictures are `MATCH.prizes` and `MATCH_ICONS` in index.html, and how long a miss
stays up is `MATCH.back`. The path map whiteboard doesn't have this room yet; it's yours to add
when you next sync the board.

## Round 29: the Big Board's trophy turns up in the Vault (Dec 17, 2026)

**What changed.** The Vault has a new shelf over the desk with the Best Host trophy from the Big
Board on it. Tap it: "Your Best Host trophy, on a shelf by itself. Somebody keeps it polished.
Taped under it, in red crayon: BEST AT WHAT?" Like the prize wheel in the corner, it isn't one of
the three memories. The credits' Special thanks now also include "Prizes on the Big Board | paid
for in full".

**Why.** The Vault already keeps the wheel from his first show; now it keeps the trophy from his
biggest one too, and the boy in the red coat (whose crayon is red everywhere else) has left his
question on it.

**How to change it.** `trophy` in `[vault]` and `prizes` in `[credits]`. The shelf is drawn in
`vaultSvg()`, and its tap area is the `trophy` entry in `VAULT_HOTS`.

## Round 30: the Snowman Bouncer's guest list (Dec 17, 2026)

**What changed.** The clipboard on the snowman's stick arm can be tapped. "You lean over to read
the guest list. There's only one line on it, and it's your name. Next to it, somebody has crossed
out HOST and written CONTESTANT, in red crayon."

**Why.** It's the first room after the Void, and the Finale is the night's last turn of the screw:
Regis at the contestant's podium. This hints at it right at the door, in the boy's red crayon,
the same as the Green Room's note and the Vault's trophy.

**How to change it.** `list` and `list.label` in `[snowman]`. Its tap area is in `GAMES.bouncer`.

## Round 31: one fan at the thousandth show (Dec 17, 2026)

**What changed.** When the Big Board is clear and the stage is empty, a light now finds one person
at the very back of the audience, still clapping: Mrs. Abernathy, the first contestant from The
Pilot, in her good cardigan. "She came to all thousand. You never once looked up." She's drawn in
the audience row, lit, and her name comes from The Pilot's first contestant.

**Why.** It joins the two show rooms into one story, first night to thousandth, and gives the
Big Board's empty stage a small answer: somebody was there all along, and he never looked.

**How to change it.** `fan` in `[bigboard]` ({name} is The Pilot's first `name`). It only shows if
The Pilot was played this run. Her picture is the end of `matchSvg()`.

## Round 32: a new room, Both Hands (Dec 17, 2026)

**What changed.** A new room between the Stash and the Green Room, built from the storybook's
fourth beat ("The test"). Regis has the GRAND PRIZE envelope at last, and the vault floor cracks
open on the dark of the Void. Whoever has been with him goes over the edge: the alley cat hangs on
by its claws, the pigeon turns out never to have been able to fly ("That's why he took up cards"),
and if nobody came along, it's the boy in the red coat, who doesn't call for help, just looks at
him. Reach down, and one hand isn't enough, because the other won't open. Pull one-handed and they
slip a little further (they never fall). Let go of the envelope, and it tumbles into the dark and
the money in it goes up in smoke: "This time, it isn't you." Then two pulls with both hands bring
them up. The cat sits on his foot, the pigeon says "We never speak of this", and the boy smiles
for the first time tonight: "You let go of it." The envelope turns up by the door, flat and light,
which is why there's no money in it at the Finale.

**Why.** The storybook's outline has five beats, and this was the one not in the game yet: "At the
top he must choose between the grand prize and a friend in trouble. He picks the friend, and this
time the money turns to smoke instead of him." Here the choice is made with the controls, not a
menu: the only way forward is to open your hand.

**Still open for M.** It's a first draft of a beat the storybook still calls a draft. The friend in
trouble could be someone else (the storybook's open questions include his wife), and whether the
player can refuse is yours to decide; right now nobody can lose and the only way on is to let go.

**How to change it.** The words are in `[ledge]`. How far they slip and how many pulls it takes are
in `RESCUE` in index.html. The path map whiteboard doesn't have this room yet.


## Round 33: the Finale remembers Both Hands

**What changed.** Letting go of the envelope in Both Hands now carries on. At the Finale, just
before the question, the Christmas Spirit tells the audience: "Earlier tonight, with the grand
prize in his hand, our contestant opened it and let it go. That has never once happened on this
show." And in the credits, whoever Regis pulled up gets a stunt credit: "The alley cat, stunts",
"The pigeon, stunts, and no flying", or "The boy in the red coat, stunts".

**Why.** The new room was the turn of the whole story, but nothing after it knew it had happened.
Now the host, who has watched Regis grab at every prize all night, is the one who notices.

**How to change it.** The host's lines are `letgo` in `[finale]`; the credits are `stunts.cat`,
`stunts.pigeon` and `stunts.boy` in `[credits]`. `S.letGo` is set when the rescue ends.

## Round 34: the drawing on the wall

**What changed.** The ending's picture now has the child's crayon drawing of the Friendsmas table,
the one from the maze and the Vault, taped to the wall. In the Vault its empty chair is a grey
scribble; here somebody has drawn a purple figure in it. The ending's text gets a last line: "On
the wall by the door hangs a child's crayon drawing of this same table. The empty chair in it isn't
empty anymore. Somebody has drawn you in, in purple."

**Also fixed.** The door in the ending stopped in mid-air halfway down the wall, and the Christmas
Spirit floated in it. The door now reaches the floor and he stands in it.

**Why.** The drawing turns up twice on the way (deep in the maze and in the Vault) with one chair
pushed back, and nothing ever paid it off. Now the last picture answers it.

**How to change it.** The line is `drawing` in `[ending]`. The drawing is near the top of
`endingSvg()`.

## Round 35: the yeti is actually there

**What changed.** The Ice Cave's words promise "a yeti asleep with a star shard for a night light"
who "hugs his pillow a little tighter", but the picture only had a dark tunnel and a brown smudge.
Now the yeti is in it: asleep on his side in blue striped pajamas and a nightcap with a pompom, one
arm round his pillow, eyes shut, his snores drifting out of the tunnel, and the star shard glowing
gold by his head. The frozen fish in the wall also got wide eyes and an open mouth, since the words
say it looks "as surprised as you are".

**Why.** A picture that leaves out what the words describe reads as a mistake. He's the same yeti
who turns up in the Finale's audience and at the ending's table in his nightcap.

**How to change it.** All of it is in `caveSvg()` in index.html. No words changed.

## Round 36: the goose only holds a grudge if you earned it

**What changed.** The Finale's audience and the credits always called the goose "still mad at you",
even in a run where Regis never went near it. Now the shed remembers whether you woke it
(`S.goose`). If you did, nothing changes. If you let it sleep, the audience line becomes "the goose,
who slept through your whole visit to the shed and is somehow mad at you anyway", and its credit
reads "slept through it, mad anyway".

**Why.** "Still" promised a history the player might not have had. The fix keeps the joke and makes
it land either way.

**How to change it.** `goose.bit` and `goose.slept` in `[finale]` and in `[credits]`. The goose's
credit now comes after the yeti's.

## Round 37: the yeti you may never have met

**What changed.** The portal takes Regis to two of its three real places, so in some runs he never
sees the Ice Cave. The Finale's audience and the credits still named "a yeti in pajamas" as if he
had. Now, if he skipped the cave, the audience has "a yeti in pajamas you have never met", and the
credit reads "A yeti, in pajamas, never met you, came anyway". If he did go, nothing changes. The
yeti keeps his seat at the ending's table either way.

**Why.** Same kind of slip as the goose: the cast list assumed a path the player might not have
taken. Leaning into it makes the audience feel like a party that grew, not a recap that got it wrong.

**How to change it.** `yeti.met` and `yeti.stranger` in `[finale]` and in `[credits]`.

## Round 38: Joy's credit and the phone call

**What changed.** The credits always billed Joy "on the rooftop, and on the phone", but Phone a
friend is one of three lifelines and nobody has to use it. Now the Finale remembers whether Regis
called home (`S.phoned`). If he did, the credit is as before; if not, it's just "on the rooftop".

**Why.** Same slip as the goose and the yeti: a credit for a scene the player may not have seen.
Joy's own lines and faces are untouched.

**How to change it.** `joy` and `joy.rooftop` in `[credits]`.

## Round 39: the snowmen saw you fall in

**What changed.** If Regis goes through the thin ice on the Frozen Pond, the Snow Fort right after
it notices: "The middle snowman points at your dripping trousers. 'Did you fall in the pond? He fell
in the pond!' The other two laugh so hard one of them loses his nose." Crossing safely changes
nothing.

**Why.** Losing the pond cost nothing and was forgotten the moment you left. Now it costs a little
dignity, which is the right price in a game about a man who can't stand being laughed at.

**How to change it.** `soaked` in `[snowfort]`. The pond sets `S.soaked` on thin ice.

## Round 40: the party hat goes back

**What changed.** If Regis took the blue party hat from the newbie in FriendScape, the ending now
gives it back. The kid is at the table, and the ending says: "Halfway down the table sits the kid
from FriendScape. You find the blue party hat in your pocket and put it on his head. He doesn't say
anything. He doesn't have to." The picture shows the hat on his head, and it leaves Regis's bag. If
Regis let him keep it, nothing changes: he's already wearing it.

**Why.** Taking the hat was the one unkind choice in the game with nothing after it but the
FriendScape line about a cold head. Everything else Regis grabbed tonight he has to let go of in
the end, so this one should be too, and it should be his own hands that do it.

**How to change it.** The line is `hat` in `[ending]`. The hat is drawn by `timHat()`.

## Round 41: the statue goes back to the jungle

**What changed.** If Regis still has the golden monkey statue from the jungle at the end, he no
longer keeps it as a centrepiece. The ending now says: "On your way in, you set the golden monkey
statue on the windowsill outside. By the time the pie is cut it's gone, and two yellow eyes blink
once in the dark." The picture has the jaguar's eyes in the window instead of the statue on the
table, and the statue leaves his bag. The credits still list it, "as itself".

**Why.** The jaguar stares at the statue all through the Finale's audience, and the Jackpot King
wants it back in his ad. The ending is about Regis letting go of things, so the last thing he
grabbed in the jungle goes home too, and he's the one who sets it down.

**How to change it.** The line is `monkey` in `[ending]`.

## Round 42: the chest that bites

**What changed.** The Starlit Roof's words say a chest in the snow "bites your finger, then pops
open anyway", but the picture had a flat blue box with a star on it, the same size as the shed in
the distance, so it read like another building. Now it's a proper treasure chest sitting on the
roof in front: wood, gold bands and a lock, snow on its lid, and the lid open a crack on two rows
of little white teeth with gold light coming out between them.

**Why.** The picture should show the joke the words tell.

**How to change it.** In `roofSvg()` in index.html. No words changed.

## Round 43: a kitchen made of gingerbread

**What changed.** The Gingerbread Kitchen was drawn as a plain brown kitchen. Now the walls are
gingerbread dough with spice dots, the rail is a line of white icing with drips and gumdrops on
top, there's an icing zigzag over the window, and the star in the oven is a gingerbread star with
the shard's gold showing through. The cookie jar's lid has the "smudged fingerprints" the words
mention: small ones.

**Why.** The words promise all of it, and the picture should match them.

**How to change it.** In `kitchenSvg()` in index.html. No words changed.

## Round 44: the man in the mirror looks like smoke

**What changed.** In the Vault, the mirror's words say the man in it is "a little see-through at
the edges, like smoke", but the picture drew Regis solid and bright. Now his reflection is half
see-through, and specks of smoke drift off his edges. It sets up the Green Room, where he's faded
almost away in another mirror.

**Why.** The picture should match the words, and the fade is the whole point of that moment.

**How to change it.** In `vaultSvg()` in index.html, the `v.mirror` line. No words changed.

## Round 45: the pigeon has a tell

**What changed.** Higher or lower in the Back Room was pure luck. Now the pigeon peeks at the next
card before he deals it, and his fedora gives it away: tipped back when the next card beats or ties
the one on the table, pulled down over his eye when it's lower. The story says he peeks and that
Regis, after years of reading contestants, knows a tell when he sees one. It doesn't say which way
the hat means what, so working it out is the game. The lamp over the table also got a bulb and a
warmer cone of light.

**Why.** A game show host reading a card sharp is a better fight than a coin toss, and it makes
the pigeon's line about never letting anybody win land differently if you beat him 2–0.

**How to change it.** `PIGEON_TELL` and `backRoomSvg()` in index.html, and `tell` in `[backroom]`
in script.js. The picture's description also says where his hat is, for screen readers.

## Round 46: a look around Club Jackpot

**What changed.** The club's words promise a man in a gold suit waving you toward the VIP room
and a dancer at the bar holding out a drink with your name on it, but neither was in the picture,
and all you could do was pick a button. Now the bar is on the left, with bottles and the dancer
holding out a glass, and the Jackpot King stands by a gold VIP door on the right. Before you pick,
you can tap three things: the glass (your name, in lipstick, in a place you've never been), the
money in the air (play money with the King's face on it) and the King himself, who wears a tiny
golden monkey on his lapel and was hoping you'd come.

**Why.** It ties the club into the rest of the King's thread: the job sheet in the truck that says
someone ordered "one man in a gold tie", the monkey statue in the jungle and the reward poster in
the commercial. The club now sets all of that up instead of only knocking Regis out.

**How to change it.** `CLUB_HOTS`, `BAR_DANCER` and `clubSvg()` in index.html, and the `look.`
lines in `[club]` in script.js.

## Round 47: the vine doesn't hold

**What changed.** In the jungle, the vine has always said it "looks strong enough to hold a grown
game show host", but nothing ever came of it. Now, if you looked at the vine before taking the
statue, a third button joins Run and Wait: Climb the vine. Halfway up, the knot comes undone, and
Regis slides back down onto his bottom, face to face with the jaguar. From there it plays on as if
he had waited.

**Why.** The vine was a promise the room never kept. Now it pays off, as a joke on the line that
set it up, without adding a new ending to keep track of.

**How to change it.** `climb` and `vined` in the jungle's code in index.html, and `climb` and
`climbed` in `[jungle]` in script.js.

## Round 48: nobody reads the hat

**What changed.** If you beat the pigeon in the Back Room without losing a hand, he takes his
fedora off and looks into it, like it let him down: "Nobody reads the hat. Thirty years, nobody
reads the hat." Lose one hand along the way and he doesn't say it.

**Why.** Round 45 gave the pigeon a tell. A player who spots it should get a nod for it.

**How to change it.** `read` in `[backroom]` in script.js; it's added after `won` in `backRoom()`
in index.html when the house has nothing.

## Round 49: "We'll see"

**What changed.** The Snowman Bouncer's question, the money or the love, used to be forgotten as
soon as the rope dropped, though he answers the love with "We'll see." Now the Finale remembers.
Say the love at the rope and pick the starred answer at the Finale, and after the envelope the
snowman bouncer, down the row, lowers his sunglasses and gives one slow nod: seen. Say the money at
the rope and the money again at the Finale, and he snorts "Honest, at least." just like he did at
the rope. Anything else, and he keeps quiet.

**Why.** The first question in the game and the last one are the same question. Now they know
about each other.

**How to change it.** `S.rope` is set in `GAMES.bouncer` and read in `GAMES.finale`, in
index.html. The lines are `rope.money` and `rope.love` in `[finale]` in script.js.

## Round 50: you can see him nod

**What changed.** When the snowman bouncer's "Seen." line plays at the end of the Finale (Round
49), the picture shows it too: a little light comes up on him in the dark audience, with his
sunglasses lowered and his eyes showing.

**Why.** The line says he lowers his sunglasses, so the picture should show it.

**How to change it.** `snowmanNod` in `finaleHead()` and the `nod` check in `finaleSvg()`, in
index.html. No words changed.

## Round 51: a new room, The Warm-Up

**What changed.** A new room between FriendScape and The Pilot. Regis is nineteen, in a borrowed
blazer, crouched just out of shot at a game show hosted by a silver-haired legend named Monty
Silver. His job is the signs: Applause, Laugh, Aww and Quiet. Monty says six lines (a welcome, a
joke about his wife, a contestant's grandmother turning ninety-one, the last question, a correct
answer, goodnight), and for each one you hold up a sign. The audience in the picture does what
the sign says, right or wrong: they clap, they bob with laughter, they tilt their heads, they go
dark. Hold up the wrong one and the room does it anyway, and Monty's eyes find you. At the end the
floor manager takes the signs back and tells you what she saw, and on his way out Monty says you've
got a face for this and somebody ought to put it on camera. Three years later, Regis hosts The
Pilot.

**Why.** The game jumped from Regis the gamer to Regis the host with nothing between. This is the
night he learned the one trick that made him good at it: watch the audience, not the host.

**How to change it.** `[warmup]` in script.js has every word: the lines and their right signs
(`line` and `cue`, in pairs), what the room does for each sign (`right.` and `wrong.`), the three
endings and the farewell. Monty's name tag is `monty` in `[voices]`. The picture is `warmupSvg()`
and the play is `GAMES.cue` in index.html; `WARMUP` sets how many right signs each ending needs.

## Round 52: the next rooms remember the signs

**What changed.** After The Warm-Up, The Pilot's opening adds one line about the signs. If you got
five or six right: "Nobody down here holds up signs. You don't need them. You watch the folding
chairs." If not, you'll have to watch the folding chairs yourself, like the floor manager said.
And Monty Silver now gets a credit at the end, "who said somebody ought to put you on camera".

**Why.** A new room shouldn't sit on its own. The Warm-Up is where Regis learns to watch the
audience; The Pilot is the first night he has to do it with nobody's help.

**How to change it.** `signs.read` and `signs.learn` in `[pilot]`, and `monty` in `[credits]`, in
script.js. `S.warmup` is set in `GAMES.cue` and read in `GAMES.wheel` and `screenCredits()`.

## Round 53: Monty's eyes find you

**What changed.** In The Warm-Up, hold up the wrong sign and Monty's smile stays put while his eyes
slide over to you in the corner, just like the line says. The audience's laughter now shows too
(little shakes beside the heads that bob), and an "aww" warms the whole crowd's colour.

**Why.** The laugh and the aww barely changed the picture, and the wrong-sign line promised a look
the picture didn't give.

**How to change it.** `warmupSvg()` in index.html. No words changed.

## Round 54: the sign in the vault

**What changed.** The vault now has the APPLAUSE sign from The Warm-Up, propped against the wall on
its stick next to the pizza-box wheel. Tap it: "The APPLAUSE sign from Monty Silver's show, the
night you were nineteen. You took it home on your last night as the sign kid. You never once needed
it again." Like the wheel and the trophy, it isn't one of the three memories.

**Why.** The vault keeps one thing from each part of his career: the wheel from his first show,
the trophy from his thousandth. Now it has something from before he was a host at all.

**How to change it.** `sign` in `[vault]` in script.js. The sign is drawn in `vaultSvg()`, and its
tap area is in `VAULT_HOTS`, in index.html.

## Round 55: Monty comes to the Finale

**What changed.** When the house lights come up in the Finale, Monty Silver is sitting at the far
end of the audience row, after the three contestants from The Pilot: silver hair, navy collar, the
same big smile.

**Why.** He's the one who said somebody ought to put Regis on camera. He should get to see how it
turned out.

**How to change it.** `monty` in `finaleHead()`, and the line that adds him to the row in
`finaleSvg()`, in index.html. No words changed.

## Round 56: the key on the wrong thing

**What changed.** In the shed, hold up the brass key and tap something that isn't the door, and you
get a line instead of the thing's usual one. The window: the man in the glass tries his key on
you. The brass plate: the key doesn't fit your own name. The crate isn't locked; it's a crate. The
rug: you put the key back out of habit. The goose has two, asleep and after it bites. The key
stays held up, so the door is still one tap away.

**Why.** Trying the key on everything is the first thing anybody does in a point-and-click room.
Before, the game quietly ignored that it was in your hand.

**How to change it.** The `key.on.` lines in `[shed]` in script.js. The check is one line at the
top of `tap` in `GAMES.shed`, in index.html.

## Round 57: a new room, The Rerun

**What changed.** A new room right after The Big Board. Two old TVs on a cart, side by side: one
playing The Pilot, one playing the thousandth show, both staged the same way. It's spot the
difference. There are five, and you can find each on either screen: the pizza-box wheel became a
board of lights, the brown suit became real gold thread, the pie on the podium became a car, a bare
bulb became a lit APPLAUSE sign, and five people leaning in became a whole country you can't make
out. Each one gets a gold outline and a line. Tap something that didn't change and you're told so;
after three misses in a row, the next one glints. When you've found all five, both tapes end the
same way, with Regis waving and saying "See you next week!", and only one of him is looking at the
people.

**Why.** The Pilot and The Big Board are two ends of the same career, played back to back. This
puts them next to each other and asks the player to notice what changed, which is the whole game's
question in one picture.

**How to change it.** `[rerun]` in script.js has every word. `RERUN` in index.html says where the
TVs sit, where each difference is on a screen, and how many misses before the hint. The pictures
are `rerunScreen()` (one screen, early or late) and `rerunSvg()` (the cart, both TVs and the gold
outlines); the play is `GAMES.diff`.

## Round 58: one face in the crowd

**What changed.** In The Rerun, when you find the audience, a small light comes up at the back of
the thousandth show's crowd, on Mrs. Abernathy, The Pilot's first contestant, in her good cardigan.
The line adds: "Except one, way at the back, in her good cardigan. Mrs. Abernathy. She's in both."

**Why.** The Big Board already says she came to all thousand shows. The Rerun is where you can
finally see it: the one face in the big crowd you can make out is someone from the basement.

**How to change it.** `found.audience.fan` in `[rerun]` in script.js ({name} is the first
`name` in `[pilot]`). The light and her face are drawn in `rerunScreen()` in index.html.

## Round 59: Monty gets a line in the Finale

**What changed.** Round 55 sat Monty Silver at the end of the Finale's audience row, but Ask the
audience didn't mention him. Now it does: "In the last seat sits Monty Silver, still silver, the man
who said somebody ought to put you on camera. He doesn't vote. He's watching your face." The Pilot's
contestants' line now says "At the end of the row" instead of "At the very end", since Monty is
past them.

**Why.** The picture and the words should agree about who is in the room.

**How to change it.** `audience.monty` in `[finale]` in script.js; it's added in `GAMES.finale`
when `S.warmup` is set.

## Round 60: the floor manager shows up

**What changed.** At the end of The Warm-Up, the floor manager who takes the signs back is in the
picture now: headset, little mic, black crew shirt, the stack of signs under her arm, standing next
to Regis in the corner.

**Why.** She's the one who tells him the trick that makes his career ("Watch the people"), and she
was only ever words.

**How to change it.** The `st.manager` part of `warmupSvg()` in index.html. No words changed.

## Round 61: one tape in your pocket

**What changed.** When both tapes in The Rerun run out, they pop out of the machines and there's
room in his pocket for one. Take Episode 1 (the church basement, in his own handwriting) or
Episode 1000 (the thousandth show). The ending remembers which: the first goes on the friends'
shelf by the board games, the last stays in his coat pocket all night.

**Why.** The Rerun asked what changed between the two shows but never asked which Regis he'd
rather be. Now it does, and the ending answers back.

**How to change it.** The `choose`, `keep.` and `kept.` lines in `[rerun]` and the `tape.` lines in
`[ending]` of script.js; `S.tape` and the `#rmore` button in index.html.

## Round 62: the tape is in the picture

**What changed.** The ending's picture now has a shelf by the door with the friends' board games
on it. If Regis kept Episode 1 in The Rerun, the tape sits on that shelf with its handwritten
label. If he kept Episode 1000, it pokes out of his coat pocket.

**Why.** Round 61's ending line says where the tape went; now you can see it.

**How to change it.** The shelf and tape lines in `endingSvg()` in index.html. No words changed.

## Round 63: archive footage, courtesy of

**What changed.** The credits' special thanks open with an "Archive footage" line when Regis kept a
tape in The Rerun: Episode 1 on loan from the friends' shelf, or Episode 1000 on loan from a coat
pocket.

**Why.** Every other choice tonight gets a credit; the tape was the one that didn't.

**How to change it.** `tape.first` and `tape.last` in `[credits]` of script.js.

## Round 64: around the table

**What changed.** The ending's picture can be tapped. Everyone at the friends' table has a last
line: the Snowman Bouncer with his sunglasses up, the yeti (who either met you in the Ice Cave or
didn't), the goose (mad at you either way), the kid from FriendScape, the cat or the pigeon, and
the Christmas Spirit in the doorway. The friends take turns with their own lines, and the window,
the crayon drawing, the shelf, the pie and your empty chair each have one too. What they say
follows what happened tonight.

**Why.** The ending gathers everyone Regis met and then only described them. Now you can go round
the table and hear from each of them before rolling the credits.

**How to change it.** The `at.` lines in `[ending]` of script.js. The tap spots are in
`endingHots()` in index.html.

## Round 65: bloopers

**What changed.** The credits end with a Bloopers section built from your own run: going through
the ice on the Frozen Pond ("take two, in dry socks"), waking the goose, wrong signs in The Warm-Up,
snowballs to the face in the Stash, and wrong turns ("cut for time"). A clean run gets "No bloopers
tonight: the editors find this suspicious." The roll is four seconds longer to make room.

**Why.** It's a TV show, and every TV show ends with the outtakes. The mistakes are part of the
night too, and this way they get a laugh instead of a scolding.

**How to change it.** The `bloopers` and `blooper.` lines in `[credits]` of script.js. The Stash
now counts snowballs in `S.snowballs`.

## Round 66: new room, Ask a Hundred

**What changed.** A new room between the Playroom and FriendScape. Regis is nine, on the
living-room carpet, much too close to the TV, playing along with Monty Silver's survey show:
"We asked a hundred people: what makes a good party?" Five answers hide on the board (Friends,
Food, Music, Games, Decorations) and you guess from eight. The other three are Winning, A big
prize and Money, and nobody said any of them; each is a strike and a big red X. Three strikes and
Monty turns the rest over himself. Either way, the kid stands up at the end, holds his hairbrush
like a microphone and says Monty's sign-off with him.

**Why.** It's a game show the whole room can shout answers at, which suits a party. It also sets
up the whole night: the wrong answers are exactly what grown-up Regis spent his life chasing, and
the sign-off is the one he hears in person ten years later in The Warm-Up.

**How to change it.** The words are in `[survey]` in script.js. The answers' numbers and which
ones are on the board are in `SURVEY` in index.html; the picture is `surveySvg()`.

## Round 67: he knows this show

**What changed.** After Ask a Hundred, The Warm-Up's story adds that Regis knows Monty Silver's
show by heart, from answering it on the carpet and saying the sign-off into a hairbrush. The
strikes he got there show up in the credits' bloopers ("one big red X, shouted at the TV from the
carpet").

**Why.** The new room and The Warm-Up are ten years apart with the same host. Now the second one
knows about the first.

**How to change it.** `survey` in `[warmup]` and `blooper.survey` in `[credits]` of script.js.

## Round 68: thirty-nine

**What changed.** If Ask a Hundred was played and Regis picks the starred answer in The Finale,
the card adds one more line: he thinks of the top answer on that Saturday-night board, friends,
thirty-eight out of a hundred, and makes it thirty-nine.

**Why.** The survey room asked what makes a good party, and the top answer was friends. The
Finale asks Regis the same thing about himself. This joins the two answers.

**How to change it.** `survey` in `[finale]` of script.js.

## Round 69: a microphone, just in case

**What changed.** After Ask a Hundred, the ending's picture has a hairbrush standing on the shelf
by the door, handle down. Tap the shelf and its line adds: "And a hairbrush, handle down, in case
anyone needs a microphone."

**Why.** The kid in the survey room said Monty's sign-off into a hairbrush. Now the brush made it
to the table too, where there's finally a room of people to host.

**How to change it.** `at.shelf.brush` in `[ending]` of script.js; the picture is in
`endingSvg()`.

## Round 70: the show's name on the board

**What changed.** In Ask a Hundred, the empty red strip over the survey board now reads ASK A
HUNDRED, in gold on red, like a real game show's board.

**Why.** It was a blank stripe that looked like a missing piece. The name comes from the room's
title in script.js, so renaming the show renames the board.

**How to change it.** `title` in `[survey]` of script.js; the board is drawn in `surveySvg()`.

## Round 71: new room, Five Minutes to Air

**What changed.** A new room right before The Pilot. Regis is twenty-two, five minutes from his
very first show, and he drops the six index cards with his opening down the church basement's
stairs. You put them back in order: hello, who he is, where we are, the prizes, the wheel, then
meeting the contestants. The right card gets read out loud; a card picked too soon gets read to
the empty folding chairs, with a hint about which card goes before it. The clock on the wall moves
from five to eight to eight o'clock as the cards come back, and the coffee urn from his opening joke
is in the corner. Then his roommate calls "Thirty seconds!", and The Pilot starts thirty seconds
later instead of "years later".

**Why.** It's a new kind of game for the party (putting things in order, which a whole room can
argue about), and it makes the Pilot's opening night feel like a real night with nerves in it.
Nothing is lost by a wrong pick, so nobody gets stuck.

**How to change it.** The words are in `[cuecards]` in script.js, and The Pilot's `story.cards`.
The order and where the cards land are in `CUE` in index.html; the picture is `cueSvg()`.

## Round 72: read to the folding chairs

**What changed.** Cue cards read too soon in Five Minutes to Air now show up in the credits'
bloopers: "Five Minutes to Air | 3 cue cards read to the folding chairs in the wrong order".

**Why.** Every other room where you can slip up already had a blooper. This keeps the new room in
step.

**How to change it.** `blooper.cue` in `[credits]` of script.js.

## Round 73: the tie, straight this time

**What changed.** After Five Minutes to Air, the Green Room's second step adds: "You straighten the
tie without being told. Somebody told you once, thirty seconds before your first show, and it
stuck."

**Why.** His roommate's last words before The Pilot were that his tie was crooked. Decades later,
before his last show, he fixes it himself.

**How to change it.** `tie` in `[greenroom]` of script.js.

## Round 74: the list at the top of script.js

**What changed.** The list of sections at the top of script.js now names every section in the
order you'll find them, including Ask a Hundred, The Warm-Up, Five Minutes to Air, The Rerun and
the credits, which it had been missing.

**Why.** That list is how you find your way around the file when you write lines. It had fallen
behind the rooms.

**How to change it.** The comment block at the top of script.js.

## Round 75: the same handwriting

**What changed.** After Five Minutes to Air, the scorched cue card in the Vault adds: "It's the
same handwriting as the six cards you dropped down the basement stairs, only neater. You never
dropped a card again."

**Why.** The Vault keeps something from each of his old shows: the wheel, the trophy, the APPLAUSE
sign. The cue card was already there, so it carries the new room instead of adding more clutter.

**How to change it.** `recipe.cue` in `[vault]` of script.js.

## Round 76: the roommate and the urn get credits

**What changed.** After Five Minutes to Air, the credits add "Your roommate | as the floor manager,
thirty seconds to air" to the cast, and "The coffee urn in the corner | for sponsoring the first
show" to the special thanks.

**Why.** Both turn up in the new room (the urn is the sponsor in Regis's opening joke), and the
credits thank everyone else who was there that night.

**How to change it.** `roommate` and `urn` in `[credits]` of script.js.

## Round 77: a look around the basement

**What changed.** In Five Minutes to Air, the doorway at the top of the stairs, the wall clock, the
ON AIR sign, the folding chairs and the coffee urn can each be tapped for a line, before or while
the cards are picked up. Looking around doesn't count as picking a card.

**Why.** The other point-and-click rooms (the shed, Club Jackpot, the truck) let you poke at
what's drawn. This room had a detailed picture and nothing to touch in it; now each thing in it
says a little about that first night (the first audience in the hall, the fast clock, the sign
the roommate wired up).

**How to change it.** The `at.` lines in `[cuecards]` of script.js; the tap areas are `CUE.hots`
in index.html.

## Round 78: the blue box comes back

**What changed.** In Both Hands, the gift boxes by the wall are now the same three as in the Stash
just before: green, blue and plum, in that order, each with its lid off. Before, only two were
drawn (green and plum), and they looked shut.

**Why.** It's the same vault a moment later. Opening all three in the Stash and then seeing two
closed ones was a small continuity slip.

**How to change it.** The box line near the top of `rescueSvg()` in index.html.

## Round 79: new room, The Blizzard Show

**What changed.** A new room between The Pilot and The Big Board. Regis is thirty-four, it's show
number five hundred, and a blizzard has shut the city down: the audience is three people in their
coats, the loading door is stuck open, and snow is blowing onto the teleprompter. Each of six lines
scrolls up with one word iced over, and the buttons offer the right word and two that look like it
under the ice (show, snow, shoe; car, cat, cart; round, mound, hound...). Pick before the bar runs
out. A wrong word is read out on the air exactly as picked, with its own reaction; running out of
time makes Regis wing it. The ending changes with how many lines the ice got, and the old roommate
from Five Minutes to Air is still the floor manager.

**Why.** His career jumped straight from the church basement to the thousandth show. This fills the
middle years with a working night, not a glamorous one, and adds a new kind of play: reading against
a clock. It also leans into the winter all around the game.

**How to change it.** All the words are in `[blizzard]` of script.js. The order of the lines, the
time per line and the front row are `BLIZZ` in index.html; the picture is `blizzardSvg()`.

## Round 80: the Blizzard Show in the credits

**What changed.** After The Blizzard Show, the cast list adds "Three people in their coats | the
whole studio audience, show five hundred", and each line the ice got shows up in the bloopers:
"The Blizzard Show | 2 lines read through the ice, live, to a snowed-in city".

**Why.** Every other room that can go wrong has its blooper, and the credits thank everyone who
was there. Three people braved a blizzard to sit in the front row; they get billed.

**How to change it.** `coats` and `blooper.storm` (with `.one`) in `[credits]` of script.js.

## Round 81: she was there the night of the blizzard

**What changed.** At the end of The Big Board, when the light finds the first contestant from The
Pilot at the back of the audience ("She came to all thousand"), a line now follows if you played
The Blizzard Show: "Even the night of the blizzard. She was the one in the red hat." The first of
the three people in coats at show five hundred wears a red hat.

**Why.** It turns a picture detail from the new room into the payoff of the Big Board's best moment:
the audience of three on the worst night of his career had her in it.

**How to change it.** `fan.storm` in `[bigboard]` of script.js; the hats are `BLIZZ.people` in
index.html.

## Round 82: a look around the Blizzard Show

**What changed.** In The Blizzard Show, the loading door, the 500 sign, the camera with its
teleprompter, and the front row can each be tapped for a line. Looking around doesn't stop the
clock on the teleprompter.

**Why.** Same as the basement in Five Minutes to Air: the picture has things in it worth poking,
and each line adds a little to the night (the stuck door, the sign ordered before the snow, three
people who came anyway).

**How to change it.** The `at.` lines in `[blizzard]` of script.js; the tap areas are `BLIZZ.hots`
in index.html.

## Round 83: the red hat in the Finale's audience

**What changed.** When the house lights come up in the Finale and The Pilot's three contestants are
at the end of the row, the first of them now wears the red knit hat from the front row of The
Blizzard Show, and the audience line adds that she has kept it on.

**Why.** It follows the Big Board's reveal (she was the one in the red hat) through to the last
room, as a picture as well as a line.

**How to change it.** `audience.hat` in `[finale]` of script.js; the hat is `abernathyHat` in
`finaleHead()` in index.html.

## Round 84: the blizzard's blooper, reworded

**What changed.** The Blizzard Show's blooper in the credits now reads "2 lines lost to the ice,
live, to a snowed-in city" instead of "read through the ice".

**Why.** A line that ran out of time was never read at all, and "read through the ice" also
sounded like a success. "Lost to the ice" covers both a wrong word and a line that scrolled away.

**How to change it.** `blooper.storm` (and `.one`) in `[credits]` of script.js.

## Round 85: a snapshot in the Vault

**Why.** The Blizzard Show had echoes in the credits, the Big Board and the finale crowd, but
none in Regis's own room. Now, after that show, a small snapshot of the three people in coats
hangs by the trophy shelf, with a note on the back.

**How to change it.** `vault.photo` in `[vault]` of script.js; the picture is drawn in
`vaultSvg()`, and its hotspot is the `photo` entry in `VAULT_HOTS`.

## Round 86: a look around the living room

**Why.** Ask a Hundred had nothing to tap but the answers. Now the living room can be looked
around like the other rooms: the lamp, the picture on the wall, the TV's knobs, and a new
crayon drawing on the carpet beside Regis. The drawing is a man behind a desk and a long
table of people looking at him, which sets up the drawing of the table in the Vault, years later.

**How to change it.** The `at.` lines in `[survey]` of script.js; the spots are `SURVEY.hots`, and
the drawing is drawn in `surveySvg()`.

## Round 87: he picked the desk

**Why.** The crayon drawing on the living-room carpet in Ask a Hundred (a man behind a desk, a
long table of people, and a boy who "hasn't decided yet which one is you") now gets its answer
in the Vault: after Ask a Hundred, the drawing of the table there adds that he picked the desk.

**How to change it.** `drawing.kid` in `[vault]` of script.js.

## Round 88: a tap that wiped out the ending

**Why.** In five rooms, a spot in the picture could still be tapped after the room had ended, and
its line replaced how the room ended: the score and Monty's sign-off in Ask a Hundred, the count
in Five Minutes to Air and The Blizzard Show, the bouncer's answer at the Snowman Bouncer's rope,
and the jungle's chase and the lake, where the macaw and the vine kept talking. Now those rooms
drop their spots when they end (the jungle's bird and vine go quiet once Regis starts running),
the way the Shed, the Vault and The Rerun already did. The `play` check now taps every spot left
at the end of each room and fails if the ending text changes.

**How to change it.** Each room's `draw()` in index.html picks its spots; the jungle's taps are in
`GAMES.jungle`.

## Round 89: he touches the channel knob

**Why.** A small surprise in Ask a Hundred. Tap the TV's knobs a second time and nine-year-old
Regis breaks his own rule: the screen flips for a second to the Jackpot King's ad, crown and gold
suit, the same ad that cuts in a few rooms earlier, still running all those years ago. Then it's
back to Monty, and a third tap leaves the knob alone. The `play` check also presses 1 to 3 at
the end of every room now, to make sure no leftover key can change how a room ended.

**How to change it.** `at.knobs.again` and `at.knobs.done` in `[survey]` of script.js; the ad on the
screen is drawn in `surveySvg()` when `st.flip` is set.

## Round 90: new room, The Wings

**Why.** A new kind of play, and a scene the ending was missing. Between the Green Room ("Places.")
and The Finale ("The lights come up..."), Regis steps into the dark wings. A row of nine stage lights
hangs over the empty podium, on an old board wired in a hurry: each switch flips its own light and
the two beside it. Turn all nine on. It's a small logic puzzle, the only one of its kind in the
game; working along the row from left to right always gets there. If it drags on, a note in red
crayon names a switch to try. When the row is full: "Last Friendsmas, the lights went out on you.
This time you turned them on yourself." That's a callback to the Vault's flashback, where the lights
went out and he faded into smoke.

**How to change it.** The words are in `[wings]` in script.js. In index.html, `WINGS` sets how many
switches start wrong and when the note appears; the picture is `wingsSvg()`.

## Round 91: his lights, still on

**Why.** The Finale opens with "The lights come up", and now they're the ones Regis turned on
himself in The Wings: its story adds a line about them, and its picture has the same row of
nine lights along the top of the stage.

**How to change it.** `lights` in `[finale]` of script.js; the row is drawn at the top of `finaleSvg()`.

## Round 92: The Wings in the credits

**Why.** Every room that leaves a mark gets one in the credits. After The Wings, the thanks list
the lighting ("nine lights on one board, wired in a hurry"), and if Regis flipped switches he didn't
need to, the bloopers count them.

**How to change it.** `lighting`, `blooper.wings` and `blooper.wings.one` in `[credits]` of
script.js. `S.lights` now keeps the extra flips, not the total.

## Round 93: tap the lights themselves

**Why.** In The Wings, the obvious thing to tap is a light, not a button under the picture. Now
each of the nine lights in the rig can be tapped too, and it flips its switch, just like the
board.

**How to change it.** The spots are made in `GAMES.lights` (`spots()`), one over each light's
column.

## Round 94: Regis at the board

**Why.** The Wings had nobody in it. Now Regis stands in the dark by the curtain at the old
lighting board, dim at first and brighter as each light comes on, so the picture shows him
coming out of the dark, not just the stage.

**How to change it.** `wingsSvg()` in index.html; `picture` and `picture.done` in `[wings]`.

## Round 95: The Finale, cut by about 40%

**Why.** The last room should hit, not read. Every line is shorter: the opening is four short
sentences, the audience lines are one beat each, and the Spirit's reveals end on "Open your
envelope." Same lines, same order, same jokes.

**How to change it.** `[finale]` in script.js.

## Round 96: new room, The Speech

**Why.** A new kind of play, and a quiet one before the big finish. Right after the Green Room,
taped to the mirror, is the speech Regis wrote for when he wins: 43 words of bragging on a card
that fits twelve. Tap words to cut them, then read what's left. Hidden in the bragging, word by word,
is an erasure poem: "Thank you, I missed you. Can I stay?" After 30 seconds, red crayon circles
those words. Whatever he reads comes back at the end: tap his chair at the table and he gives the
speech. If it was the poem, somebody answers, "You can stay."

The Green Room and The Wings were trimmed in the same pass, and the "Places." knock moved to the
end of The Speech.

**How to change it.** `[speech]` in script.js (the card's lines, the poem, the replies);
`at.chair.speech` and `at.chair.poem` in `[ending]`. In index.html, `SPEECH` sets the word limit
and the hint time; the card is `speechSvg()`. The checks know the new room (`PLAYERS.speech`).

## Round 97: The Blizzard Show, trimmed

**Why.** Each line used to arrive with a paragraph of reaction. Now the opening is three sentences
and every reaction is one beat, so the clock and the ice carry the room. The jokes stay.

**How to change it.** `[blizzard]` in script.js.

## Round 98: new room, The First Dance

**Why.** The game had never shown Regis and Joy together, and nothing in it played music. Between
The Pilot and The Blizzard Show is his wedding night, after the band has gone home: a tall window
with snow outside, the cake, a music box, and the two of them as silhouettes in one pool of light.
The music box plays an original waltz, made by the page itself (no sound files). Step on the ONE
of each bar as a gold ring closes in: a step on time throws gold at their feet and warms the
light; a step off the beat puffs a little grey smoke. The song plays to the end either way.

It has almost no words on purpose. One line in, two lines out: "The music box winds down. She
doesn't let go yet." Then: "Years later, you bought her a gold one. It played a different song."

**How to change it.** `[dance]` in script.js. In index.html, `DANCE` holds the tempo, the timing
window and the tune (one bar per line, as note numbers); the picture is `danceSvg()` and the couple
`danceCouple()`. `S.dance` keeps how many steps landed, for later rooms.

## Round 99: FriendScape, trimmed

**Why.** The chat jokes were already short; the narration around them wasn't. The opening is now
four quick sentences, the how-to lines are one step each, and the two endings are a line apiece.

**How to change it.** `[mmo]` in script.js.


## Round 100: Joy at the table, and a shorter ending

**Why.** The ending had everyone from the night except Joy, who is in the rooftop, the phone call and the wedding waltz. Now she stands at the end of the table by the door, off her night shift, snow in her pink hair, and she has a tap line. If Regis called her at the Finale she mentions it; if he danced well, her foot keeps the waltz under the table. The ending's words also went from about 695 to about 540.

**How to change it.** Her lines are `at.joy`, `at.joy.phoned` and `at.joy.dance` in `[ending]` in script.js. Her picture is the "Joy, just off her night shift" block in `endingSvg()` in index.html, and the 12-step cutoff is in `endingLine()`.


## Round 101: credits for the new rooms

**Why.** The Speech and The First Dance happened but the credits didn't know. Now the music box and the index card get a thank-you, and missed waltz steps show up as bloopers ("3 stepped-on toes"). The longest blooper lines were also cut down to fit one line each.

**How to change it.** `musicbox`, `card` and `blooper.dance` in `[credits]` in script.js; the conditions are in `screenCredits()` in index.html.


## Round 102: The Pilot, trimmed

**Why.** The church-basement show is one of the warmest rooms, and the warmth was getting buried. Every wheel line is now one or two short sentences; the room went from about 660 words to about 520.

**How to change it.** All in `[pilot]` in script.js.


## Round 103: the lucky mitten and the lucky coin find a home

**Why.** Both lucky items were picked up and then never mattered. Now they close out at the ending table. Joy is wearing one red mitten; if Regis has the lucky one, he gives it back ("So that's where it went"), and her other hand turns red in the picture. The lucky coin turns up baked into the pie, like the coin in a Christmas pudding.

**How to change it.** `at.joy.mitten` and `at.pie.coin` in `[ending]` in script.js. In index.html, `screenWin()` sets `S.mittenBack` and `S.coinPie` and takes both items out of the bag; the mittens are drawn in Joy's block in `endingSvg()`.


## Round 104: Ask a Hundred, trimmed

**Why.** Monty's answers and the living-room details said each joke twice. Now each says it once; the room went from about 520 words to about 410.

**How to change it.** All in `[survey]` in script.js.


## Round 105: Five Minutes to Air, trimmed

**Why.** The dropped cue cards room explained each wrong card at length. Now each one is a quick quip; the room went from about 510 words to about 415.

**How to change it.** All in `[cuecards]` in script.js.


## Round 106: new room, The Answering Machine

**Why.** Between the rerun of his thousandth show and the portal, Regis goes home. The machine has seven messages from the friends, one Friendsmas a year, and you save or delete each one. The words do very little: the picture does the rest. Along the bottom, the tape is laid out as seven waveforms, each as long as its message, so you can watch the invitations shrink year by year, down to one word ("Saturday."), until the last one comes back a little longer: "We're still saving you a seat." Saved ones turn gold, deleted ones go flat, and the red number ends on how many he kept. That last message is the seat waiting for him at the ending.

**How to change it.** The words are in `[machine]` in script.js (keep the messages getting shorter, and change "count" if you add one). The picture is `machineSvg()` and the room is `GAMES.machine` in index.html; it sits after `rerun` in `ROOMS`. Its credit is `machine` in `[credits]`.


## Round 107: the saved seat

**Why.** The last message on the answering machine is "We're still saving you a seat." Now, after that room, tapping your chair at the ending says they really did. It pays off whether he saved the message or deleted it.

**How to change it.** `at.chair.saved` in `[ending]` in script.js; `endingLine()` in index.html picks it (The Speech's line still wins if he gave one).


## Round 108: The Vault, trimmed

**Why.** Every keepsake in the vault told its whole backstory. Now each is a line or two and lets the object do the talking (the wheel, the trophy with BEST AT WHAT? taped under it). About 495 words down to about 390.

**How to change it.** All in `[vault]` in script.js.


## Round 109: Both Hands, trimmed

**Why.** The crack in the vault floor is the turning point of the night, and it reads harder with fewer words. About 420 words down to about 375, with the boy's "You let go of it" left on its own.

**How to change it.** All in `[ledge]` in script.js.


## Round 110: Both Hands, redrawn

**Why.** The crack in the vault floor is the turning point, and its picture was mostly empty wall. Now it's clearly the same vault: the crayon drawing, the trophy and the pizza-box wheel are still there, under one bare bulb. Cracks run out across the floor from the edges, smoke comes up through the gap, and the envelope glows in his fist until he lets it go.

**How to change it.** `rescueSvg()` in index.html.


## Round 111: The Shed, redrawn

**Why.** The shed was a few boxes on a blank wall. Now it feels lived in and a little spooky at night: moonlight slants from the window across the floor, a saw, a trowel and a coiled hose hang on nails, there's a shelf of flowerpots, a paint can and an old lantern over the goose, the goose sleeps on a bed of straw, and a cobweb hangs in the corner. Nothing you tap moved.

**How to change it.** `shedSvg()` in index.html.


## Round 112: TO: ME

**Why.** A small joke that says a lot about Regis without a word of dialogue: every box in the Stash now has a gift tag in his own writing that reads TO: ME. The bare bulb from Both Hands hangs over the rug too, so the two vault rooms look like the same place. The story line lost a few words.

**How to change it.** The tag's words are `tag` in `[stash]` in script.js (keep it tiny). The tags and the bulb are in `stashSvg()` in index.html.


## Round 113: the music box at the ending

**Why.** The First Dance ends with "Years later, you bought her a gold one. It played a different song." Now, after that room, the old wooden music box from the wedding sits open on the friends' shelf, with a tiny dancer on top. Tap it and Joy's line says she brought it, and it plays the first four bars of their waltz, the same tune from the dance.

**How to change it.** `at.musicbox` in `[ending]` in script.js. In index.html the box is drawn in `endingSvg()`, its tap spot is in `endingHots()`, and the tap that plays it is in `screenWin()`; `dancePlay()` now takes how many bars to play.


## Round 114: The Big Board, trimmed

**Why.** Each prize's cost lands harder in one line. About 375 words down to about 325, with the cardigan fan and "Every prize on that board was a night you spent here instead" kept.

**How to change it.** All in `[bigboard]` in script.js.


## Round 115: The Rerun, trimmed

**Why.** Each difference between the first show and the thousandth now says its point once. About 400 words down to about 330.

**How to change it.** All in `[rerun]` in script.js.


## Round 116: new room, The Window

**Why.** The Finale handed Regis a place card, and the ending opened with him already knocking. Between them there was no moment of looking in. Now there is, and it's nearly wordless: outside the friends' house in the snow, their window frosted over. You wipe the glass with your finger (or press Wipe), the frost creeps back where you stop, and through the clear patches you see the ending's own table, drawn from the same picture, with his chair still empty. His face shows faintly in the glass. Once enough is clear, the rest of the frost melts away.

**How to change it.** Words are in `[frost]` in script.js. In index.html, `GAMES.frost` is the room, `FROST` sets how much needs wiping and how fast it creeps back, and the picture is `frostBack()` (the room inside is `endingSvg({ outside: true })`) and `frostFront()` (the frame and sill over the frost). It sits after `finale` in `ROOMS`, so the Finale's button now says Continue and The Window's says See the ending; dev/check.js's order check knows.


## Round 117: The Warm-Up, trimmed

**Why.** Monty's jokes and the room's reactions were written out twice over. Now each lands in one breath. About 390 words down to about 315; the floor manager's "watch the people" and Monty's "somebody ought to put it on camera" stay.

**How to change it.** All in `[warmup]` in script.js.


## Round 118: the answering machine sounds like one

**Why.** The Answering Machine was silent. Now each message starts the way they used to: a click, a little tape hiss, then the long beep. Deleting one makes a short erase sound. All of it is made in the browser, like the music box, so there are no sound files.

**How to change it.** `machineSound()` in index.html (the pitches and lengths are in `beep` and `erase`).

## Round 119: whoever came along waits outside too

**Why.** In The Window, the cat or pigeon was still sitting at the party table inside, while Regis stood out in the snow. Now it's out on the sill with him, looking in.

**How to change it.** In `index.html`, `frostFront()` has the `buddySvg` line for the sill position; `endingSvg` skips the indoor buddy when `o.outside` is set.

## Round 120: The Blizzard Show, shorter

**Why.** The room reads fast now: one beat per reaction, so the clock and the ice carry the tension. About 550 words down to about 450. The roommate and the church basement callbacks stay.

**How to change it.** `[blizzard]` in `script.js`.

## Round 121: the truck, redrawn

**Why.** The back of the truck was a dark box. Now the road outside shows up only as light: the door seams brighten and dim as the truck passes under trees, daylight spills across floorboards that run to the door, the bulb swings with the road and throws its cone with it, and dust turns in the beam. A ratchet strap and tie-down rails make it a real cargo hold. Hotspots are unchanged.

**How to change it.** `truckSvg()` in `index.html`; the motion is the `.bulbswing`, `.roadlight` and `.mote` styles, all off under reduced motion.

## Round 122: the portal room, redrawn

**Why.** The hub you see twice was the flattest picture in the game. Now the ring is cut stone with runes that take the portal's color when you tune it, specks turn inside it, its light spills across new flagstones, the torch warms its patch of wall, and the vault door has rivets, hinges and a wheel. The edges fall away into the dark. Hotspots are unchanged.

**How to change it.** `hubSvg()` in `index.html`.

## Round 123: new room, The Darkroom

**Why.** Right after The Answering Machine, the same night. The machine's red light goes out and a safelight comes on: his bathroom is a darkroom, and three blank prints wait by the tray. Each one comes up in the developer on its own, and you pull it out when it's clear (someone marked the timer in red crayon). They're the friends' Friendsmas photos from the years he missed, and in every one there's a cardboard Regis in his chair: at the table, hit by a snowball with his arm taped back on, and last year in a party hat with his own slice of pie. Too soon and a print stays ghostly, too late and it goes dark, but every one gets hung on the line. Then, through The Window, cardboard Regis has his chair; at the ending he's pinned to the wall in his party hat, retired, with a line of his own and a credit.

**How to change it.** `GAMES.darkroom`, `darkSvg()` and `darkPhoto()` in `index.html` (timing in `DARK`); words in `[darkroom]` in `script.js`. `S.darkroom` is how many prints came out clear.

## Round 124: the darkroom, heard, and its blooper

**Why.** The darkroom now sounds like one: the tray sloshes as each print goes in, the timer ticks while it develops, the tap drips now and then, and a pulled print drips onto the counter. Prints pulled too soon or too late get a line in the bloopers.

**How to change it.** `darkSound()` in `index.html`; `blooper.darkroom` in `[credits]`.

## Round 125: Rooftop, Sunset, shorter

**Why.** The dating sim keeps its stiff anime-dub voice and its best jokes (the goldfish, the ten minute walk), with the padding cut from Joy's lines, the narrator and the outro.

**How to change it.** `[rooftop]`, `[rooftop.scene]` and `[rooftop.pie]` in `script.js`.

## Round 126: the album, at the end of the credits

**Why.** After The Darkroom, the credits end with a little row of photos: the three red prints from the line, cardboard Regis in each, and then one more in full colour, captioned This year. It's tonight's table, with the real Regis by his chair and the cardboard one pinned up on the wall behind him.

**How to change it.** `creditsAlbum()` in `index.html` (the `.album` styles sit with the credits styles); `album` and `album.now` in `[credits]`.

## Round 127: the album keeps your mistakes, and a shorter playroom

**Why.** The prints in the credits album now look exactly as they came out of the tray: a ghostly one stays ghostly, a dark one stays dark. The Playroom's opening is a little shorter.

**How to change it.** `S.darkPrints` is set in `GAMES.darkroom` and read in `creditsAlbum()`; the playroom story is in `[playroom]`.

## Round 128: the party, through the glass

**Why.** The Window was silent. Now you hear the party the way you would from outside: a muffled murmur, a laugh now and then, a glass clinking, the wind on your side. The more frost you wipe away, the clearer it gets, and when the glass clears the sound opens right up and the wind drops. If you danced at the wedding, the music box at the table is playing your waltz. The party keeps going under the Continue button until you go in.

**How to change it.** `frostSound()` in `index.html`; `hear()` in `GAMES.frost` starts it on the first wipe.

## Round 129: the truck, heard

**Why.** The back of the truck now has the road under it: a low rumble that fades in like waking up, the engine leaning into hills, and every few seconds a bump with the crates rattling after it. When you wait it out, the engine dies away as the truck pulls up in the jungle.

**How to change it.** `truckSound()` in `index.html`; the bumps are scheduled in `GAMES.truck`.

## Round 130: The Blizzard Show, heard

**Why.** The storm howls through the stuck loading door, and the howl climbs as each line's time runs out, so you can hear the ice winning. Ice ticks on the glass when a new line comes up, a right word gets three people clapping in mittens, and when the show ends the wind dies down: the snow has stopped.

**How to change it.** `blizzSound()` in `index.html`; it starts on Roll camera.

## Round 131: The Pilot's wheel, heard

**Why.** The pizza-box wheel now clacks on every peg as it spins, slowing down with the wheel so you can hear where it's going to stop. A prize gets a bicycle bell; AGAIN! gets a sad kazoo.

**How to change it.** `pilotSound()` in `index.html`; the pegs are counted in `GAMES.wheel`'s spin.

## Round 132: Ask a Hundred, heard

**Why.** Played along on the carpet at nine, it now sounds like the TV it's on: a bright ding when an answer turns over and the buzzer for every big red X, both squeezed through an old set's speaker.

**How to change it.** `feudSound()` in `index.html`; it starts with the first question.

## Round 133: FriendScape, heard

**Why.** The 2 a.m. town was silent. Now it plays a music-box tune in three with a long rest between, like those games did, and everything you do makes its noise: axe thunks, a little level-up jingle, the tinderbox scratch, a fire that keeps crackling, the cracker's bang, a low sting at the ditch, two thuds and a falling tune when the player killer gets you, and a quest-complete flourish. The tune keeps going behind Continue.

**How to change it.** `mmoSound()` in `index.html`; `TUNE` and `BASS` are the town tune. It starts on your first click or key in the room.

## Round 134: the alley, redrawn

**Why.** The alley was the flattest picture left on the main path. Now there's a purple city behind the L with a radio mast blinking, bricks that aren't all the same, pink light leaking round the club sign, someone's eyes behind the door slot, the back door's light falling across the wet street, a drainpipe running over, and puddles that hold the doors and the neon, rippling in the rain. A torn poster by the bin has the same face as the one in the bin. Hotspots didn't move.

**How to change it.** `alleySvg()` in `index.html`; the ripples are `.ripple` in the CSS.

## Round 135: the Void, heard

**Why.** The first room of the game was silent. Now the dark hums once you catch your first wisp, and each piece of Regis comes back with its own sound, far off and echoing: the buzzer he hated, the swish of his tie, a ding of prize money, a swell of applause, then wind. Each catch also adds one note of a warm chord over the hum, so by the last wisp he sounds whole. The voice in the dark arrives with a little shimmer, and the fall is a long falling whistle as the hum lets go.

**How to change it.** `voidSound()` in `index.html`. `MEM` holds the five memory sounds in order and `CHORD` the notes they add.

## Round 136: the ice cave, redrawn

**Why.** The ice cave was flat blue boxes. Now the walls are big faceted slabs of ice with bubbles frozen in them, the tunnel goes back in rings lit gold from inside by the shard, the fish is frozen in a clear block still blowing bubbles, the icicles come in every length, mist lies along the floor, and the floor is a cracked mirror holding a faint upside-down yeti and the shard's glow. Warm against cold, so the shard is the first thing you see.

**How to change it.** `caveSvg()` in `index.html`. The place has nothing to tap, so nothing else changed.

## Round 137: tiptoe in the ice cave

**Why.** The real places behind the portal were one look and a free shard. In the ice cave you now have to earn it: hold Tiptoe (or Space) to creep across the ice toward the sleeping yeti, and freeze when the snoring stops. Move while he's stirring and your shoe squeaks, he mumbles, and you slide back a little. Nobody loses; it's just a held breath. You come away holding the shard up, and he hugs his pillow tighter. The cave's look line is shorter now, and the borrowing moved to the end.

**How to change it.** `TIPTOE` and `caveTiptoe()` in `index.html` (crossing time, how long he sleeps and stirs, how far you slide). Words are in `[cave]`: `creep`, `hint`, `slip` (three, in turn) and `took`. A place gets a game of its own by setting `DEST.<place>.play`. `dev/check.js` skips the walk with `tiptoeDebug.win()`.

## Round 138: the chest on the roof just wants a scratch

**Why.** The second real place behind the portal now has something to do too. The chest in the snow has little feet and keyhole eyes. Tap it and it bites (it's mostly gums). Keep going and it turns out it only wanted a scratch: its eyes go ^ ^, hearts float up, a foot thumps, and it flops open like a happy dog with the shard inside. The moon and the telescope have a line each. The roof's look line is shorter.

**How to change it.** `ROOF`, `ROOF_HOTS` and `roofChest()` in `index.html` (`ROOF.pets` is how many scratches it takes). Words are in `[roof]`: `moon`, `scope`, `bite`, `pet`, `open`, `take`, `took`.

## Round 139: ice the gingerbread star

**Why.** The third real place gets its own moment, so all three are different: tiptoe in the cave, scratch the chest on the roof, and here, ice the star. Open the oven and the gingerbread star comes out plain on a baking tray next to an icing bag. Tap its five points in any order and the icing runs from each to the next. Go round the edge and you get an outline; jump across and you draw a star inside a star. Either way the icing sets and the shard glows through the cracks. Regis snaps off a point to get it out, and eats it. The mug and the cookie jar have a line each (the fingerprints are about the height of a boy in a red coat). The look line is shorter.

**How to change it.** `ICING`, `KITCHEN_HOTS`, `icingSvg()` and `kitchenIcing()` in `index.html`. Words are in `[kitchen]`.

## Round 140: the yeti, heard

**Why.** The tiptoe game was eyes-only: you watched the Zs to know when to freeze. Now you can hear him. The yeti snores, in and then out with a rattle, off the walls of the cave, and the snoring really does stop when he stirs. Your steps tick on the ice, a slip squeaks and gets a sleepy mumble, and the shard rings when you lift it. The line under the Tiptoe button also changes to "The snoring stops. Freeze." and "Snoring again. Go.", and is read out, so it works without the picture or the sound.

**How to change it.** `tiptoeSound()` in `index.html`; `hush` and `snore` in `[cave]`.

## Round 141: the roof and the kitchen, heard

**Why.** All three real places behind the portal now have sound. On the roof the chest chomps, purrs when you scratch it, thumps a foot, pops open with a happy little rise, and licks your hand goodbye. In the kitchen the oven dings, the icing bag squeezes a little higher with each point, the icing sets with a run of bells, and the gingerbread crunches when Regis eats the point.

**How to change it.** `placeSound()` in `index.html`; `roofChest()` and `kitchenIcing()` call it.

## Round 142: the snow fort, heard

**Why.** The snowball fight is physics, so it should sound like physics. The candy-cane slingshot twangs, the fruitcake whooshes and thuds when it lands, and every piece of the fort sounds like what it's made of when something hits it: wood knocks, ice clinks, stone thuds, snowmen go soft. Things that break crack or shatter, and a snowman goes poof with a little pop as his hat flies. Hits are spaced out so a settling pile doesn't turn into a drum roll. A short tune for winning, a deflating one for running out of fruitcakes.

**How to change it.** `flingSound()` in `index.html`. It starts with your first press or key in the room.

## Round 143: The Shed, trimmed

**Why.** Regis's Shed is one of the first rooms anyone plays, and it read long. About a fifth shorter now: "Your reflection tries his on you" instead of three sentences about the man in the glass, the goose's slow look at the key down to four beats, the plate over the door down to "Your name, polished. Somebody keeps it shiny. It isn't you." Every joke stayed.

**How to change it.** `[shed]` in `script.js`.

## Round 144: The shed makes noise

**Why.** The shed was silent, and it's one of the first rooms anyone plays. Now winter leans on the boards and whistles through a gap, and the goose snores on its straw: a thin whistle in, a flutter out. The crate lid creaks and the jingle bell comes out jingling. The key clinks onto the floorboards from under the rug and jangles when you hold it up, and tinks off anything that isn't the door. The goose HONKs, flaps, and stops snoring for good. The locked door rattles. When the key finally turns, the lock clunks and the stone ring behind the door starts to hum, and keeps humming into the next screen.

**How to change it.** `shedSound()` in `index.html`, just above `GAMES.shed`. Sound starts on the first tap, as everywhere else.

## Round 145: The Vault and Both Hands, trimmed

**Why.** Small cuts in the two rooms that carry the most weight late in the game, so the big beats land faster. "You never picked a chair. You picked the desk." The envelope just "goes up in smoke." The cat "won't look at you. From a cat, that's thank you." Last Friendsmas ends on "Never one for you." No line lost its joke or its turn.

**How to change it.** `[vault]`, `[flashback]` and `[ledge]` in `script.js`.

## Round 146: Rain in the alley

**Why.** The alley is the noir room, and noir is mostly sound. Now it rains on everything, with drips plinking into the puddles and the neon buzzing. The L goes over left to right, clacking on the joints, in time with the train in the picture. Every so often two bars of blues saxophone come through the wall of the jazz club. Then each way out sounds different: the bin lid clanks, the junk rustles and the cat meows on its way out; the back door creaks and shuts the rain out to a murmur; Club Jackpot muffles the rain and a bass drum thumps through the floor until the lights go out.

**How to change it.** `alleySound()` in `index.html`, above `GAMES.alley`. `SAX` is the saxophone phrase, as MIDI note numbers and lengths in seconds. The train follows the `.train` animation (11 seconds a loop).

## Round 147: The Back Room, redrawn

**Why.** The pigeon's card room was a lamp, a table and a freezer on a flat wall. Now it's a proper noir back room. The pink of the JACKPOT sign comes in through a high window streaked with rain, and throws the pigeon's shadow big on the wall beside him, fedora and all. The shadow's hat moves with his tell, so a sharp player can read it twice. There are wood panels, a rolled-down loading door with a strip of headlight under it (the truck in his last line), a clock stopped a minute short of midnight, a KEEP SHUT sign on the freezer with frost on its handle, crates with a bottle on top, chip stacks, the pot, a shot glass and a cigar smoking in an ashtray. The felt is brightest under the bulb.

**How to change it.** `backRoomSvg()` in `index.html`. The game, the tell and the words are as they were.

## Round 148: The Gingerbread Kitchen, redrawn

**Why.** The kitchen behind the cookie rune stone was a flat brown wall with an oven on it. Now it's a storybook kitchen that somebody left in a hurry. Candy-cane posts at the edges, a gumdrop garland sagging across the top, icing piped along the rail, a snowy window with sugar-glass panes. The oven is an old black range with a chimney pipe, brass knobs, a fire under it and a wisp of smoke, because the tease says something is starting to burn. On the counter, rolled-out dough with one boy-shaped hole cut out of it. On the wall, cookie cutters on nails, and an empty nail. On the floor, small floury footprints walking off to the right. The boy in the red coat was here a minute ago, and nobody says so.

**How to change it.** `kitchenSvg()` in `index.html`. The hotspots and the icing game are as they were.

## Round 149: Chicago, trimmed

**Why.** The alley, the bin and Club Jackpot hadn't had a trim yet, and the club's lines ran longest in the game, about 25 words each. All three are about a fifth shorter now. "It's about you. They used the good picture." "Your name on the glass, in lipstick. You've never been here in your life." The Jackpot King: "Something heavy meets the back of your head. Lights out." Noir likes short sentences anyway.

**How to change it.** `[alley]`, `[bin]` and `[club]` in `script.js`.

## Round 150: The jungle goes quiet

**Why.** The jungle is the biggest picture in the game and it was silent. Now the waterfall roars behind the trees, insects swell and fall, and birds call all over the clearing: whistles, trills, a two-note call far off, a howler monkey very far away. The macaw squawks, and when it repeats what you said in the truck it does it in your voice, through a beak. The vine creaks. Then you lift the statue: stone scrapes, gold rings, and every bird stops at once. Only the leaves, rustling. Run, and you crash through them out above the lake, where the falls are far off, the water laps and a frog starts up. Wait, and the jaguar growls. Pet it and it purrs like an outboard motor, and the birds come back.

**How to change it.** `jungleSound()` in `index.html`, above `GAMES.jungle`. `BIRDS` is the list of calls; add one as a function of start time.

## Round 151: The truck and the jungle, trimmed

**Why.** The ride and the clearing read like scene directions. Now they move: "Something is moving in the leaves. Coming this way. Run, or wait?" The vine is "strong enough for a grown game show host, probably." The macaw "has said what it came to say." The jaguar, the lake and the truck all lost a few words, and none of their jokes.

**How to change it.** `[truck]`, `[jungle]`, `[jaguar]` and `[lake]` in `script.js`.

## Round 152: The last question, out loud

**Why.** The Finale is the one question the whole night builds to, and it played in silence. Now, while the question is up, a low hum that never resolves sits under a heartbeat, and every lifeline you use makes the heartbeat a little faster. 50:50 wipes two answers off with a double whoosh. Ask the Audience: the dark seats murmur and the keypads click in. Phone a friend: an old phone rings twice and somebody picks up. "Final answer?" cuts the hum with a deep hit and one long rising note (say no, and the hum comes back). The board turns over on a bright chord or a falling one. Then the envelope tears, and the house claps as the lights come up. All of it original; no borrowed TV themes.

**How to change it.** `finaleSound()` in `index.html`, above `GAMES.finale`.

## Round 153: A stale check, fixed

**Why.** The FriendScape check in `dev/check.js` still expected Continue to land in the portal room, from back when FriendScape came right before it. Rooms have moved since, so that check would have failed on a game that works. It now asks the game which room comes after FriendScape and expects that one, so it won't go stale again when rooms move.

**How to change it.** The `mmo` checks in `dev/check.js`.

## Round 154: Both Hands, out loud

**Why.** The test with the envelope is the quietest moment in the game on purpose, so its sound is mostly the dark: a draught breathing up out of the crack, and the Void's low hum from the very first room under it. The cat yowls now and then; the pigeon flaps; the boy in the red coat makes no sound at all, because he doesn't call for help. Pull one-handed and grit trickles over the edge, a long way down. Let go, and the envelope whistles away into the dark, and far below there's a small flare and one high note. Each pull with both hands strains a little higher. Then the floor grinds shut, the draught and the hum stop, and something warm plays: a purr for the cat, a coo for the pigeon, three small bells for the boy.

**How to change it.** `rescueSound()` in `index.html`, above `GAMES.rescue`.

## Round 155: The table, out loud

**Why.** The ending is the payoff of the whole night, and the room you finally walk into was silent. Now the first tap on the picture brings up the table: everyone talking over each other, forks on plates, a laugh going round now and then. Each place you tap answers in its own way. The friends laugh. The yeti grunts and passes the gravy. The goose honks, grudgingly. The window goes quiet with snow. Joy comes in with the bell on the door and a gust of cold. The cat purrs; the pigeon shuffles a deck. Your chair scrapes as you sit down, or, after The Speech, a glass gets tapped three times and the table claps for you.

Also fixed: the music box's waltz kept going after you left the ending for the credits. Now it stops with the room.

**How to change it.** `tableSound()` in `index.html`, above `screenWin()`. `SOUND` in `screenWin()` says which tap makes which sound.

## Round 156: The velvet rope, out loud

**Why.** The snowman at the rope is the first person Regis meets, and it was silent. Now there's wind over the snow, and far off, past the pond, a party in the little house: just a bass line and a kick drum, through walls and across a field. The snowman's voice is a low grunt with ice in it. Tap the guest list and a page flips and a pen runs down it. When you answer, the hook comes off the rope, brass on brass, the rope drops in the snow, and the party gets a little louder, because now you're allowed in.

**How to change it.** `bouncerSound()` in `index.html`, above `GAMES.bouncer`. `BASS` is the party's bass line.

## Round 157: The pond sings

**Why.** Real lake ice makes a strange sound when it shifts: a long, falling "pew," like a toy laser, that runs off under the surface. Now the frozen pond does that now and then while Regis skates, and his blades scrape each way across in time with the marker. Stop on the gold and the ice sparkles. Stop on thick ice for a clean sideways skid. Stop on thin ice and a crack runs out from under you, then the water, then bubbles.

**How to change it.** `pondSound()` in `index.html`, above `GAMES.timing`.

## Round 158: you can find the portal by ear

The maze had no sound at all, and its help line already said "the hum is coming from..." So now there is a hum. The portal drones low and gets louder as you close in, and it sits in the left or right speaker depending on where it is from the way you face. Headphones turn it into a real way to navigate.

Around it: your footsteps on stone with a long dungeon echo, a thud when you walk into a wall, water dripping somewhere, torches that crackle as you pass them, a door-shut sigh at each dead end, parchment when you open the map, a meow or two coos when you ask the cat or the pigeon. Stepping into the swirl lifts everything up a few notes and rings out into the vault.

## Round 159: the Big Board plays a tune nobody in the studio hears

The thousandth show was silent. Now the studio is a full house murmuring in the dark. Tiles whir and clack when they turn, and every miss gets the audience's long falling "aww".

Every pair gets the works: a ding ding, a brass stab from the band, a wave of applause. Under each round of applause, one quiet music-box note. Six pairs, six notes, falling, and together they make a little tune that sounds nothing like a game show.

When the board is clear the room roars, then drains to nothing, and the tune's last note sounds in the empty studio. If the woman from The Pilot is there, one pair of hands keeps clapping at the back, slow and a little uneven.

## Round 160: somebody really does live in the vault

The vault's story says "Somebody lives here", but the room looked like a set. Now it looks lived in: faded wallpaper with a small gold diamond pattern, the vault's riveted steel showing along the top, and a string of fairy lights pinned up across it, twinkling. The candle throws a soft circle of warm light over the desk and shelf. A mug of cocoa with a cinnamon stick sits on the desk, still steaming, as if whoever lives here just stepped out (the room "smells like cinnamon"). The mirror got a gilded frame with a small carved crest and a shadow on the floor, and the floorboards got proper joints and a baseboard.

## Round 161: the vault remembers the tune

The vault was silent. Now it has a near-silent room tone: the candle fluttering, the fairy lights ticking now and then as they cool. Picking up things that aren't memories (the wheel, the trophy, the sign) gets a soft touch.

Each of the three memories plays two notes on a music box, and they are the same notes as the hidden tune under the Big Board's applause. Three memories, six notes, the whole tune. When the sheet comes off the mirror, the music box plays it once more, slowly, with two notes missing, the way the man in the glass is missing pieces of himself.

## Round 162: the tune comes home

The six falling notes now run through the second half of the game. Under the Big Board's applause they play one at a time and nobody in the studio hears them. In the vault, the memories play them again, and the mirror plays them with holes in it.

At the window, once the frost lets go, somebody inside winds a music box and plays the tune a last time, warm and whole, with a few low notes under it. And this time it doesn't stop on the low note. Three more notes climb back up to where it started and land on a full chord. Home. If the waltz from the wedding is playing too, it waits its turn.

## Round 163: the Rerun in stereo

The two TVs were silent. Now they play one in each ear. On the left, the church basement: tape hiss and a slightly out-of-tune upright piano drifting through a few chords. On the right, the thousandth show: tape hiss and a crowd you can't count.

Each difference you find plays both versions of itself, small on the left and big on the right. The pizza-box wheel ticks to a stop while the board of lights races. A pie plate clinks, a car goes beep beep. A bare bulb buzzes, then the APPLAUSE sign clunks on and the room obeys. Five people clap, then everybody. The grin is the one thing that sounds the same in both ears at once. At the end, both tapes wind down together and pop out, and the one you keep clicks into your pocket.

## Round 164: thirteen long lines, shorter

A sweep of the longest lines left that aren't picture descriptions: the snow fort, Club Jackpot, three of the ring's side places (the retirement party, the laundromat, the waiting room), the playroom, the Big Board, the Rerun's wheel, the pigeon's goodbye, the cliff over the lake, the guest list, the truck's job sheet and the dropped cue cards. Each keeps its joke or its image and loses the words around it. About 80 words gone.

## Round 165: the stash goes ka-ching, and the room hangs on to it

The three boxes were silent. Now every box you open tears its wrapping paper. A trap lets go with a wobbling spring and a snowball splat, then little bits of snow landing. Ringing the jingle bell gets an answer: something spring-loaded rattles back. Trying to remember makes the room go quiet, then you hear the small click of wiring you did years ago.

The right box slides out its gold envelope with a cash register's ka-ching. The small room holds on to the echo a little too long, the way a win sounds when nobody's there to share it.

## Round 166: in the green room you can hear yourself come back

The dressing room was silent. Now the bulbs round the mirror buzz, the house warms up through the wall, and the powder puff makes a soft breath as you rub.

You are a chord. While you're barely there, it's one thin low note. Every bit of powder brings in another voice and opens the chord up, warmer and brighter, until all six notes ring and the reflection is solid. Then two knocks on the door: five minutes.

## Round 167: the stage lights each have a note

The wings were silent. Now every switch on the old board throws with a heavy clack, and each light it flips answers: a hot filament ping as it comes on, each light its own note from low on the left to high on the right, or a dull tick as it dies. So you can hear the row as you solve it.

Through the curtain the house gets louder the more light there is. When the last light comes on, all nine notes ring together, the house goes completely quiet, everybody out there holding their breath, and a soft drum roll builds under the Continue button.

## Round 168: you read the speech out loud

The speech room was silent. Now the mirror's bulbs buzz, a red marker squeaks through each word you cut, and a word you keep gets a little tap.

When you read it, you hear it: one short voiced blip per word, each with its own vowel, a pause at every comma and full stop, and the pitch falling as a sentence ends, like a voice heard through a wall. If you found the true speech ("Thank you, I missed you. Can I stay?"), it isn't spoken, it's sung on the hidden tune: the six falling notes, then two steps back up, and it stops there, one note short of home, on the question. The window answers it at the very end. Then a knock: places.

## Round 169: the Jackpot King has a jingle

The commercial break was silent. Now the TV flickers on with a crackle and a hum, and before the Jackpot King says a word, his own jingle plays: brass and a cheap organ, bouncy and a little too pleased with itself (an original tune). His lines come out as big, confident voice blips through a tiny TV speaker, rising on the sell.

The Skip button boops as it ducks away. Skipping cuts him off mid-word with a burst of static. Sitting through to the end gets a short reprise of the jingle. Either way the picture collapses to a dot with a falling zip, and behind you a door creaks open.

## Round 170: four hundred people do what your sign says

The Warm-Up was silent. Now you're just out of shot in Monty Silver's studio: the lights hum, and Monty's lines come out in warm, unhurried voice blips.

Every sign you hold up, the room obeys, out loud. Applause roars. Laugh is a wave of "ha ha ha" from a crowd of voices. Aww is a soft falling "aww", like one very large grandmother. Quiet goes so still that the hum of the lights gets louder. Get it wrong and the room still does it, and somebody coughs into the silence afterwards. At the end, Monty's hand lands on your shoulder.

## Round 171: five minutes to air, in the basement

The basement was silent. Now a clock ticks, a little fast, the coffee urn gurgles now and then, and boots stamp snow off upstairs. Looking around plays each thing: the stamping at the door, the urn, the clock ticking louder, the ON AIR switch flicked on and off, a metal chair scraping.

Each card swishes up off the floor. You read the right ones in quick, slightly high, nervous voice blips. A card read out of order rings round the empty folding chairs with much more echo, because there's nobody there yet to hear it. When the six are back in order, they square up in your hand and the ON AIR light's switch goes on for real.

## Round 172: wooden blocks that sound like wooden blocks

The playroom's castle battle was silent. Now the toy cannons go pop like a cork leaving a bottle, and the kid giggles after every shot of theirs. Every block that gets hit knocks with a real wooden sound, worked out from the 3D physics: harder hits are louder, bigger blocks are lower, so a tower coming down plays like a tumbling xylophone of wood. At the end a toy xylophone runs up if you win and down if you lose, and a draw gets the nap-time bell, three soft rings.

## Round 173: the rooftop gets its sunset music

The dating-sim rooftop was silent. Now there's a breeze and a slow, warm electric-piano loop (an original four-chord tune), the kind these games play under every sunset. Words type out with little blips: bright and quick for Joy, a soft hush for the narration. Picking an answer fills the hearts with a sparkle. When the pixels start creeping back in at the edges, the piano drops out and a square-wave version of the melody falls away in 8 bits.

## Round 174: the portal room hums

The stone ring now hums, with a cold wind blowing through it. Tuning a rune stone grinds it round and the ring sings that stone's note. The six stones hold the six notes of the Big Board's music box, so the tune is hiding in the portal room too. Stepping through is a rush of air; a dead end leaves the room muffled behind you until you step back.

## Round 175: the rune stones are a xylophone

The six rune stones now sing the music box notes from high to low, left to right, so running a finger along the row plays the Big Board's tune. Stones already used still hum their note, dully. Play all six in a row and the ring answers with a shiver of its own.

## Round 176: shorter room openings

Trimmed the opening line of eleven rooms: the club, playroom, snowman, snow fort, FriendScape, darkroom, both pilot openings, Big Board, dressing room and portal room. Same pictures in fewer words.

## Round 177: a speaker to hush everything

With a sound in every room now, there's a small pixel speaker at the top left of the screen. Tap it and every room goes quiet, including ones you haven't reached yet; tap again and the sound comes back. The game remembers the choice on that device.

## Round 178: the tune starts on the title screen

Tap Regis and his smoke on the title screen and a music box winds up and plays the six falling notes from the Big Board, Regis bobbing and the smoke lifting. It stops on the low note, unfinished. The same tune turns up in the Big Board, the vault, the speech, the rune stones, and only comes home at the frost window.

## Round 179: Monty Silver's audience becomes people

The warm-up's audience was rows of identical grey shapes. Now every seat holds someone different: skin tones, hair, a few woolly hats, a bald head catching the light, and the stage light on the side of each face. The house lights come up when the room reacts and drop right down for QUIET. A studio camera stands in front, its red light on while you hold up a sign.

## Round 180: the darkroom's mirror

The darkroom's opening mentions a note on the mirror, but there was no mirror. Now there is: DEVELOP ME scrawled in red crayon, the safelight caught in the glass, a little shelf under it. A pair of tongs rests on the developer tray.

## Round 181: small trims, and a note that matches its picture

Shorter lines for the cat in the bin, the truck's arrival and job sheet, and the boy peeking in the vault. The dressing room's opening now says the note is taped to the glass, which is how it's drawn.

## Round 182: the credits get their music

The credits used to roll in silence. Now they have their own piece: the six falling notes the night kept stopping on, played at last as a whole tune on a slow warm piano over soft chords, and every phrase lands home. It loops for as long as the names roll, with a music box joining in every other time round.

## Round 183: the dead ends make noise

The three dead ends behind the rune stones now sound like themselves. The waiting room: humming lights, a ticking clock, and a NOW SERVING chime that never calls you. The office party: music through the wall, a microphone tapped until it squeals, the odd delighted penguin. The laundromat: a dryer turning over, one sock thumping round in it, and something in the sheets going "ooo". Each fades in as the portal's rush dies away, and stops when you step back.

## Round 184: the dryers turn

In the laundromat, the lonely sock now goes round in its dryer, one turn for every thump you hear, and the suds in the washer next to it swirl the other way. Both stay still for players who ask their device for less motion.

## Round 185: the penguins dance

At Doug's retirement party, the two penguins from Accounts now bob along to the music you hear through the wall, half a beat apart.

## Round 186: what the memories leave in the dark

In the opening void, each piece of Regis you catch now leaves a faint afterimage behind: the buzzer, glowing red; his gold tie, greying; a row of prize tiles; and last, five friends at a table, looking at each other and not at the money. By the time he falls, the dark is full of the show he lost.

## Round 187: nine more openings, shorter

Trimmed the alley, Ask a Hundred, the warm-up, the gift boxes, the wings, the pond, the jungle, the maze's exit and the rerun TVs. Same scenes, fewer words to read before you can play.

## Round 188: the ring shivers

Play all six rune stones left to right and now you see it as well as hear it: the whole portal room flushes bright and shifts colour for a moment, as if the ring recognised the tune. Still for players who ask for less motion.

## Round 189: the friends' room gets a floor

The ending's dining room stopped at an empty dark floor. Now there are floorboards, a worn red rug with a fringe under the table, the table's shadow, and two candles flickering in the gaps between chairs.

## Round 190: snow on the title screen

Snow now falls slowly behind the title, in two layers drifting at different speeds, so the game opens on a winter night. It stays still for players who ask for less motion.

## Round 191: the speaker button, done properly

The speaker button used to pause each room's sound outright, which meant anything a room kept scheduling while paused would all play at once when sound came back. Now it turns a volume knob down in front of every room's speakers instead, so sounds carry on silently and come back smoothly.

## Round 192: the credits thank the rune stones

If somebody plays the six rune stones left to right in the portal room, the credits now remember it: "Six rune stones, who knew the tune before you did."

## Round 193: the door opens when the rope drops
- Snowman room: once the bouncer drops the rope, the little house's door opens and a fan of warm light runs across the snow to the rope.
- Fixed the snowman's stick arm, which floated a pixel off his body.

## Round 194: he turns round
- Answering machine: once the tape is done, if Regis kept even one message, the man at the window has turned round to face the room, and his gold tie shows. Delete them all and he stays turned away.

## Round 195: voices on the tape
- Answering machine: after each beep you now hear the message itself, a murmur down a phone line too small to make out, one syllable per syllable of the words. Each friend has their own pitch, and you can hear the messages get shorter until the last one is just "Saturday."

## Round 196: breath on the glass
- The Window: it's cold out there now. Every few seconds Regis's breath fogs the glass in front of his face, so the wiping feels like a real winter window.
- Once the frost lets go, he breathes one last patch onto the clean glass, low in the corner, and a finger draws a grin in it before it fades. No words.

## Round 197: a fifth peek
- The boy in the red coat now peeks in a fifth room: faint in the answering machine's night window, standing in the living room behind Regis's reflection. Tap him and a line is added under the message, so the message isn't lost.
- The Finale's host and the credits now count to five, with a new line for four.

## Round 198: sleigh bells
- Catching the boy in the red coat now makes a quick shake of sleigh bells, in all five rooms he peeks from. It goes quiet with the speaker button like everything else.

## Round 199: they're there before the music
- Fixed The First Dance: before you wound the music box, the pool of light was empty and the window had no snow, though the picture's description says Regis and Joy are dancing. Now the two of them stand in the light waiting for the music, with snow outside.

## Round 200: the goose got in
- The Blizzard Show: a goose now shelters from the storm in the stuck loading door. Nobody mentions it. ("The goose got in again," the friends say on the answering machine.)

## Round 201: the squeak
- The Window: the grin drawn in the breath on the glass now squeaks as it's drawn, two dots and a curve, under the music box.

## Round 202: feel it
- On phones that can vibrate, a few moments now buzz in the hand: the goose's bite, falling through the pond, a perfect pond stop, each step that lands in The First Dance, each pull in Both Hands (stronger each time), and the rune stones' tune. The speaker button turns the buzz off along with the sound. (iPhones don't support this, so they stay as they were.)

## Round 203: five for five
- The ending: if you caught the boy in the red coat in all five rooms, tapping the Christmas Spirit in the doorway gets its own line. He holds up five fingers and grins.

## Round 204: every tap at the table makes a sound
- The ending: the crayon drawing and cardboard Regis now rustle when tapped, and the shelf rattles like a board game box. They were the only silent taps at the table.
- If you caught the boy peeking every time, tapping the Spirit in the doorway rings his sleigh bells.

## Round 205: lights up
- Every room's picture now fades up out of the dark as you arrive, like a stage light coming on, instead of appearing all at once. Redrawing a room doesn't repeat it, and reduced motion turns it off.

## Round 206: develop me
- The Darkroom: Regis's reflection is now in the bathroom mirror, behind the crayon DEVELOP ME, barely there at first. Each print that comes out clear brings him up a little more, like a print in the tray, until after three he's plain to see.

## Round 207: empty seats
- The Big Board: once the board is clear ("You turn to tell somebody, and the stage is empty"), the audience is gone too. Every seat is empty, its back catching the flashing lights, except the one lit at the back for the woman in the cardigan, if she's there.

## Round 208: the music box remembers
- Once a browser has played the game through to the friends' table, the title screen's music box (tap Regis) no longer stops on the low note. It climbs back up and comes home, the way it does at the frost window. Debug room jumps don't count.

## Round 209: still snowing
- The pond now has the same snow falling as the bouncer's rope just before it, so the two outdoor scenes match. It stops with reduced motion, like the rest.

## Round 210: knock
- The last button, at the friends' window, no longer says "See the ending". It says Knock. Press it and you hear three knocks on their door (and feel them, on a phone that can buzz), and then the door opens on the ending. dev/check.js waits for the knocks.

## Round 211: curtain call
- Near the end of the credits, a curtain call: the snowman, the goose, whoever came along, Regis and the boy in the red coat stand in a row under a spotlight between red curtains and bow one after another, down the line and round again. With reduced motion they stand still. `creditsBow()` in index.html; words `bow` and `bow.picture` in [credits].

## Round 212: final answer?
- The Snowman Bouncer now asks Regis his own question back. After "The money" or "The love", he tips his sunglasses down: "Is that your final answer?" Final answer lifts the rope; Let me think goes back to the two options. The first room now rhymes with the Finale. Words `final`, `lock` and `rethink` in [snowman]; dev/check.js presses Final answer.

## Round 213: the door opens
- Straight after the three knocks, the ending opens the way a door does: a thin line of warm light down the middle of the picture widens over the whole table and fades. Only after the knock, not when you come back from the credits, and not with reduced motion. The ending's first line now starts there too: "The door opens."

## Round 214: pick up where you left off
- If the page reloads or the laptop dies halfway through the night, the title screen now offers "Pick up at" the room the game was in, as it stood when that room began (items, companion, choices and all). Begin still starts fresh and forgets the old game; reaching the friends' table forgets it too. Saved in this browser only, and never while debugging. Word `resume` in [title].

## Round 215: till March
- Press Let me think twice at the Snowman Bouncer and he settles in: "Take your time. I'm a snowman. I've got till March." Word `patient` in [snowman].

## Round 216: the snowman's heartbeat
- When the snowman asks "Is that your final answer?", the party behind him goes quiet and you hear two heartbeats, the same as at the Finale. Either answer brings the party back.

## Round 217: sunglasses down
- If Regis told the snowman he was here for the love, the snowman takes his bow in the curtain call with his sunglasses pushed down, the way he looked at Regis at the rope.

## Round 218: number keys at the rope
- The snowman's "final answer?" buttons now carry numbers like every other choice in the game, and 1 or 2 on a keyboard answers them.

## Round 219: the smoke is a place card now
- Once a game has been played through to the friends' table in this browser, the title screen changes too: the puff of smoke at Regis's feet is gone, and in its place is the place card with his name on it in red crayon. Same moment the title's music box learns to finish its tune.

## Round 220: the night on a clock
- A small clock now sits at the top of the screen beside the speaker. It reads eight o'clock in the first room and creeps forward a little with every room, to a minute to midnight at the friends' window. At the table, after the knock, it's midnight. Read out as "The night so far". `nightClock()` in index.html; words `clock` and `midnight` in [room].

## Round 221: twelve strikes
- Straight after the knock, while the door opens on the table, a clock somewhere across town strikes midnight, twelve soft far-off bell strokes under the table's noise. The clock at the top of the screen already says midnight. Not when you come back from the credits. `midnightChime()` in index.html.

## Round 222: four trims
- Shorter openings for the Playroom (the "years ago" goes, the clip-on tie says it), Club Jackpot (the hangar goes, the bass stays), the Darkroom (the note just says DEVELOP ME), and the Big Board's last line ("the lights go wild" goes; the empty stage lands harder without it).

## Round 223: he slips away
- Stay at the friends' table for a minute and a half and the boy in the red coat is quietly gone from the doorway. Where he stood, a plate on the step. Tap it: "The doorway's empty. On the step, his plate, licked clean." He stays gone if you go to the credits and come back. Word `at.spirit.gone` in [ending].

## Round 224: bells as he goes
- When the boy in the red coat slips away from the doorway, you hear his sleigh bells once, the same bells as every time you caught him peeking. If you're not looking at the doorway, that's your clue to look.

## Round 225: tick, tock
- At the friends' window, under the party noise through the glass, a clock on their wall ticks: a minute to midnight. Muffled by the frost at first, clearer as you wipe it away. Then the knock, and the midnight strikes.

## Round 226: left before dessert
- If the boy in the red coat slipped away from the table before you rolled the credits, his credit says so: "as the host, who left before dessert".

## Round 227: a check for picking up
- dev/check.js's order check now reloads the page in the first room and makes sure the title offers "Pick up at" that room, and that it opens there. (Not run here: this machine has no browser for the checks.)

## Round 228: a blooper at the rope
- Every Let me think at the Snowman Bouncer now makes the credits' bloopers: "The Snowman Bouncer | one round of Let me think, in the cold".

## Round 229: snow past the glass
- The friends' window at the ending now has snow falling past it, slowly, instead of eight flakes standing still. The kind you watch from in here. With reduced motion it stays still. `ENDING_SNOW` in index.html.

## Round 230: the hands sweep
- At each new room, the clock's hands now sweep forward from where they were to the new time, over a second and a half, so you see the night move on. At the knock, the last few minutes sweep to midnight. Still with reduced motion.

## Round 231: their wall clock
- The friends' room now has a small wall clock between the wreath and the shelf, both hands straight up. It's the clock you heard ticking through the frost, and you can see it through the glass at the window too.

## Round 232: there you are, again
- Play a second game in a browser that has already been to the friends' table, and the voice in the Void notices: "There you are. Again." Word `again` in [void].

## Round 233: you can feel the knocks
- When you press Knock, the window picture jolts a little with each of the three knocks, in time with the sound and the buzz. Not with reduced motion.

## Round 234: Joy takes a bow
Joy now stands between Regis and the boy in the red coat in the curtain call.

## Round 235: fewer words, early rooms
Trimmed eight lines across the snow fort, the club, the portal and the survey room.

## Round 236: fewer words, opening lines
Cut eleven more room openings and exits down, from the snow fort to the Big Board.

## Round 237: The Shadow Show
A new room between Ask a Hundred and FriendScape. Regis at eleven, Christmas Eve, in a power cut, makes shadow puppets on a bedsheet for three stuffed animals. Each hand throws half an animal, so most pairs make something odd. Get all three requests and a sleigh crosses the sheet, then the lights come back on.

## Round 238: the bear comes to dinner
After The Shadow Show, the stuffed bear sits on top of the board games at the ending table, gets a line when you look at the shelf, and a spot in the credits.

## Round 239: fewer words, middle of the night
Trimmed eight more lines: the stash, the rerun, the lake, the truck, the portal room, the wings, the pond and the bin.

## Round 240: the bear at the Finale
After The Shadow Show, the stuffed bear takes the last seat in the Finale audience, and Ask the audience gets one short line for him.

## Round 241: The Countdown
A new room between FriendScape and The Warm-Up. Regis at sixteen tapes the Friday night radio countdown off a boombox: hold Record through the songs, let go when the DJ talks. A strip along the desk shows what is coming, and the tape ends up clean, talky or mostly hiss. Three short original songs and a blippy DJ play through the little speaker.

## Round 242: the tape in the credits
After The Countdown, the credits thank the DJ if any of his talking got on your tape, or the blank tape if none did. The code guide covers the new room.

## Round 243: the toys react
In The Shadow Show, a half-and-half shadow now gets a different shrug from the front row each time, so the room never repeats itself.


## Round 244: The First Friendsmas

New room after The Warm-Up. Regis at twenty, his first apartment, six friends, six chairs and a record. Musical chairs: sit when the music stops. A friend goes to the couch each round, and if you're too slow somebody gives you their chair. The last round is one chair with everybody piled on it and a camera flash. Nobody's out at Friendsmas.


## Round 245: the snapshot

After The First Friendsmas, the photo from the pile is pinned above the shelf in the ending: seven people on one chair, washed out by the flash. Tap it: "Seven of you on one kitchen chair. It broke right after."


## Round 246: shorter openings

Trimmed the snowman's, the snow fort's, FriendScape's and the darkroom's openings, and the vault drawing.


## Round 247: The Seating Chart

New room after The First Dance. Regis at thirty, his turn to host. Seven guests behind a long table, each with one wish ("Not next to Green. We're not talking."). Tap two to swap them; anyone unhappy has a little rain cloud. When all seven are happy, the candles light and he counts the chairs. Hosts stand. He made that rule up too.


## Round 248: the chart by the door

After The Seating Chart, this year's chart is pinned by the friends' door in the ending, in Joy's writing. Eight names, one in purple. Tap it: "Yours is dead center."


## Round 249: tighter basement

Five Minutes to Air drops "You read it to" from its five early-card lines, and The Pilot and The Warm-Up lose a few words each.


## Round 250: the Friday Mix in the vault

After The Countdown, the tape is on the desk in the vault, next to the candle. Tap it and the slow song plays on the music box. If he taped the DJ: "The DJ still talks over the good part."


## Round 251: The Card

New room after Ask a Hundred. Regis at ten, a box of crayons, a red card for the class party. You draw whatever you like on the front, with the pointer or the keys. Fold it: inside, in his best letters, TO EVERYBODY. Your drawing comes back at the very end, in the credits' album: "Card art by you, age ten."


## Round 252: the lonely sock

The Laundromat was a dead end with nothing to keep. Now you leave with its lonely sock (red, white top). In the ending, seven hooks hang under the shelf: six stockings, and one hook with his name on a tag. With the sock, it hangs there. "It was a stocking all along."


## Round 253: the host, tapped

In The Seating Chart you can tap Regis himself: "Your name isn't on the chart. You're the host. Somebody has to carry the gravy."

## Round 254: new room, Five to Midnight

New room between The Finale and The Window. It's five to midnight, in the friends' front yard, seen from above. Regis lies down in the square of light from their window and makes a snow angel: hold Sweep (or Space) to raise his arms and spread his legs, let go to bring them down. Each sweep presses the shape deeper and rings a bell a step higher. After four, he stands up and only the angel is left, wings wide, with his footprints leading in. A shadow passes across the window light now and then, someone moving inside. The clock at the top reads 11:55 here.

Words: story, keys, "Again.", done. Four short lines.

## Round 255: the snow angel through the ending's window

After Five to Midnight, the ending's window shows the yard under the falling snow, with his angel in it. Tapping the window adds one line: "Out in the yard, your angel. Already filling in."

## Round 256: trims

Shorter lines in the laundromat, the truck, the maze, The Warm-Up, The Pilot, The Big Board (its ending and the fan at the back) and The Wings' ending. Same jokes, fewer words.

## Round 257: new room, Dead Air

New room between The Seating Chart and The Blizzard Show. The Christmas special, live, and the teleprompter dies with 45 seconds to the break. The only button is Say something. Press it and Regis fills the air ("And we're back!", "Folks, folks, folks."), the laugh track plays, and the audience snaps back to facing front. After three, the floor manager holds up a card: BREATHE.

The way through is to do nothing. As the quiet grows, the room comes to life on its own, one short line at a time: a cough, snow landing on the skylight, a kid standing on a seat to wave, the audience turning to each other, then somebody laughing for real. Fourteen seconds of it and the break comes: "Nobody remembers the show. Everybody remembers that." Fill every second and the break still comes, with "Nobody will remember a word of it."

The keys line ends "Or don't." That's the whole hint.

Also caught: the new sound function first had the same name as the portal's dead-end sound, which would have silently replaced it. Renamed, and checked that no function name is declared twice.

## Round 258: Dead Air in the credits

If you let the quiet be in Dead Air, the cast list adds "A kid in the front row | waving". Every press of Say something shows up in the bloopers: "Dead Air | the laugh track, 3 times".

## Round 259: what the pictures say, for screen readers

The ending's picture description now mentions the stockings (with the lonely sock, if he found it) and the snow angel through the window. The vault's mentions the Friday Mix cassette when it's there. These were added in pictures this week but never in the words read out for them. Also checked the whole page for two functions with the same name, two keyframes with the same name, or a debug hook set twice: none.

## Round 260: new room, The Bell Choir

New room between The Shadow Show and FriendScape: a rhythm room. Regis at twelve, Christmas Eve, in the church handbell choir. An original carol scrolls along the score at the top toward a gold line. The other six kids ring their own notes; Regis has two bells and twelve notes, the red ones (low bell, F) and the gold ones (high bell, J). Ring as a note reaches the line. A hit sends out a ring of light; a miss goes grey and two kids glance over. The director's arms keep time from the bottom corner. The bells are synthesized handbells in a church echo, and the held notes ring on.

Endings: every note gets one nod from the director; most notes, "The carol didn't mind. Neither did the back pew."; few notes, somebody's grandpa hums your part, loud.

## Round 261: the Bell Choir comes back at midnight

After The Bell Choir, when the far-off clock finishes striking twelve at the ending, a bell choir somewhere even further off plays the last phrase of the same carol, ending on Regis's high note. No words for it.

The credits add "The church bell choir | and the kid with two bells", and the bloopers count the notes nobody rang.

## Round 262: the kid from Dead Air at the Finale

If you let the quiet be in Dead Air, the kid who stood on a seat to wave at you is in the Finale's audience, in the middle of the row, arm up. Ask the audience adds one line: "In the middle, a kid waves. This time you wave back." (On live TV, he couldn't.)

## Round 263: your card, framed, in the ending

After The Card, the drawing you made on it hangs in the ending, in a small gold frame on the wall under the clock: your own crayon squares, shrunk down. Tap it: "The card you made at ten. TO EVERYBODY. Somebody framed it." The picture description mentions it too.

## Round 264: from the snow angel to the window

After Five to Midnight, The Window opens with him just up out of the snow: "Back on your feet, snow down your collar. Their window glows, frosted over. The place card is in your pocket." Without the angel room, its story is as before.


## Round 265: the handbell in the vault
After The Bell Choir, his high bell stands on the vault floor by the mirror. Tap it and it rings the choir's high F. "Your high bell. Property of the church. You never gave it back."

Round 265 follow-up: the vault's screen reader description now mentions the handbell.


## Round 266: new room, The Star
Regis at eight, lifted up by big hands to put the star on the tree. The hands sway, more as the arms tire ("Quick, kiddo. My arms."). Line the star up over the swinging tip and put it on. Miss and it slips into the branches. Get close and it goes on leaning by however far off you were: "Perfect," says somebody below. Nobody ever straightens it. The room behind sways a little slower than the tree, a record crackles, a picture on the wall hangs crooked too. Between The Playroom and the survey show.


## Round 267: the star, still leaning
The little gold square on top of two later trees is now the star from The Star, leaning exactly as far as you put it on at eight: the family tree in The Shadow Show three years later, and his own little tree at the first Friendsmas, where he's put it on at the same angle himself.


## Round 268: trims
Shorter openings and lines in eight places: the small boy's stage after the portal, the snow fort, the darkroom, the storybook's second panel, the pigeon's tell, the dressing room, the half-done drawing, and the survey show, which now opens out of The Star's tree lights instead of the playroom castles.


## Round 269: new room, The Rehearsal
Twenty-two, the night before the first show, at the bathroom mirror under a bare bulb. Hold Pause after "Is that your...", let go for "...final answer?". The tap drips once a beat while your reflection leans in and its eyebrows climb. Four drips is the pause that lands, and then the reflection answers: "Yes." Too quick "sounds like a receipt"; too long and the bulb starts to buzz. Between The First Friendsmas and The Cue Cards.


## Round 270: the Spirit's pause
After The Rehearsal, when the Christmas Spirit asks "Is that your final answer?" at the finale, a line follows: he holds the pause exactly as long as you do.


## Round 271: the star and the mirror in the credits
The credits now thank "A pair of big hands, holding you up" after The Star, and "Your reflection, as the first contestant" when the mirror answered in The Rehearsal. A crooked star goes in the bloopers: "The Star, 17 degrees off straight".


## Round 272: the pond, by moonlight
The frozen pond gets a low white moon, its light broken up in the ice, snow caught on the pines, and cattails poking through the banks with little caps of snow.


## Round 273: new room, The Porch Light
For once, the other side of the glass. Ten to midnight, you're one of the friends in their doorway, and the porch bulb is loose. Far down the snowy street, a small figure in a purple suit is walking towards the house. While the light's on he keeps coming; when it goes out he stops, and if it stays out too long he loses the house and drifts back. Jiggle the bulb to keep it lit. It flickers just before it goes. When he reaches the gate: "You leave the light on and go back in. Nobody asks who you were waiting for." Between The Finale and Five to Midnight; the clock reads 11:50.


## Round 274: the porch light stays on
After The Porch Light, Five to Midnight opens with the porch light still on, and the credits thank "Whoever kept the porch light on, one of the friends".


## Round 275: trims
The Cue Cards now opens "The next night", following on from The Rehearsal. Shorter lines for the vault's opening, its crayon drawing and the gift-box trap.


## Round 276: saves survive new rooms
A game saved in the browser now remembers the room by name as well as by number, so "Pick up at" still lands in the right room after rooms are added or moved (as they have been all night).


## Round 277: new room, The Knot
Where the gold tie came from. Twenty-one: Joy hands you a long thin box. "For your show." Looking down at your own shirt front, you watch her hands tie it, one step at a time (over, under, over, up, down through), then it's your turn, with arrow keys that point the way the wide end goes. A wrong step makes a bow; Joy laughs and shows you again, and after two bows a faint arrow helps. "There. Now you look like you." Between The First Friendsmas and The Rehearsal.


## Round 278: the tie in the credits

- The cast list gains "One gold tie | as itself, every night for thirty years" after you play The Knot.
- The bloopers count the bows: "The Knot | 2 bows, then a tie".
- Fixed a credits comment that had slid onto the wrong line.


## Round 279: Previously on Friendsmas, in wool
The recap was a placeholder. Now it's the Bayeux Tapestry: last Friendsmas embroidered on a long strip of linen, Latin captions stitched over each scene. Regis hosts under a Norman arch; the friends feast at a long table (with a fish, as there always is); ISTI MIRANT BVCINAM, they marvel at the buzzer as it crosses the sky like Halley's comet; he loses his temper; he takes a question card to the eye, like a certain king at Hastings; he goes up in smoke and the tie lingers. The last scene isn't finished: the caption stops halfway, the rest is pencil, and the needle still hangs on its thread. This year's cast is already in the bottom border (goose, cat, snowman, jaguar, the boy in red). It unrolls by itself with a drone and a lute phrase per scene; arrows or drag move it. Continue is there from the start.


## Round 280: new room, The Snowflake
Seven years old, the last day before the break, Mrs. Abernathy's class. The paper is folded into one thin wedge, a twelfth of a snowflake. Tap to cut (snip, hole or slit) and each scrap falls to the table. Then Unfold: the wedge opens into twelve, every cut repeated and mirrored. The whole room is Matisse's cut-outs, "drawing with scissors": a wall of flat painted paper, blue with jagged yellow stars, magenta, seaweed leaves, the snowflake held up on black paper over yellow. "Small cuts. You can always cut more. You can't cut less." The snowflake goes in the credits' album. Between The Playroom and The Star.


## Round 281: the teacher at the Pilot
After The Snowflake, The Pilot's first contestant isn't a stranger any more: "Our first contestant taught me scissors in second grade. Mrs. Abernathy!" She's already the one face in the crowd at the thousandth show, so now she's there at seven, twenty-two and forty.


## Round 282: Dead Air becomes a Rothko
The longer Regis says nothing, the more the studio gives way to a painting: a deep red ground, a field of warm orange-red floating over one of near-black, soft scumbled edges, the top one slowly breathing. He fades into it, a ghost in the colour. Say something and the studio snaps back. Hold the quiet to the break and the painting is all there is for a moment before the room returns through it.


## Round 283: trims
The truck, the bin, Both Hands, the vault, the Rerun and the jungle, cut down. "All empty. He isn't delivering. He's collecting." "Yesterday's paper: HOST STILL MISSING. It's you. They used the good picture." "A scratch ticket: JACKPOT, JACKPOT, lemon. So close."


## Round 284: new room, Still Life
Four in the morning after the thousandth show, the prints drying. The kitchen table is empty: put four things on it, from eight (a trophy, gold coins, a gold watch, the microphone, a lemon half-peeled, half a pie, a photo of the friends, a candle). As you choose, it's the brown underpainting of an old Dutch still life. Paint it, and the glazes come up in colour, the varnish yellows and cracks, and a gilded frame arrives with a brass plate: REGIS. Then the museum label: "Regis, Still Life with Trophy, Lemon, Pie and Candle. Oil on kitchen table." Three gold things: "It glows. It's cold. A museum buys it." Three warm things: "Nobody would pay for it. It hangs over the friends' couch." The microphone: "In the old paintings, this is where the skull goes." Between The Darkroom and the portal.


## Round 285: the painting in the credits
The still life you painted now hangs in the credits' album, frame and all ("Still Life, oil on kitchen table"), next to the snowflake. If the lemon went on the table, the cast list thanks "A lemon | half-peeled, as is tradition".


## Round 286: the Bell Choir's rose window
The plain arched window behind the choir is now a stained-glass rose window, dark at the start: twelve panes, one for every note Regis rings. Each note he gets lights the next pane in ruby, cobalt, emerald, amber and violet, from the bottom up. Miss one and that pane stays dark. Get all twelve and the star in the middle lights, the window glows, and its colours fall across the tablecloth.


## Round 287: the pond as a snow print
The Frozen Pond is now drawn like a Hiroshige snow print: the sky shaded down from deep indigo, a red mist band across the top, pines heavy with snow in black keylines, the house across the pond under a white roof, big round dabs of falling snow, the ice a deep blue with a fine grain, and a red-bordered title cartouche (POND) with the publisher's seal. Shorter lines too.


## Round 288: new room, The Portrait
The thousandth show, and the network has hired a painter for Regis's portrait. She only paints in Cubism. Tap a part of his face (hair, each eye, nose, mouth, tie) to turn it: from the front, from the side, or broken into a shape. Flat planes, black lines, a scrap of newspaper glued on (SHOW 1000), a microphone in pieces where a Cubist would put a guitar. "Good. Now the other side of you." Unveil it any time: all from the front, "It looks exactly like you. Nobody looks twice." Four or more from the side, "You, from every side at once. The first one that looks like you." Between The Big Board and The Rerun.


## Round 289: the portrait in the credits
The Cubist portrait you sat for goes in the credits' album, framed ("Portrait of the host, show 1000"), and the cast list thanks "The Painter | who only paints in Cubism".


## Round 290: a Van Gogh sky over the porch
The sky over the friends' street in The Porch Light is painted now, not drawn: hundreds of short thick strokes of blue that follow the wind round in swirls, stars in rings of light that pulse, a crescent moon in its halo, and the streetlamps' glow in rings too. Same sky every time (a fixed seed).


## Round 291: trims
Shorter lines at the office party, the waiting room, the commercial break, the Trivia Room and the ending table. "You put the blue party hat back on the FriendScape kid. Neither of you says a thing."


## Round 292: new room, The Mobile
The earliest memory in the game: Regis at one, Christmas, and the mobile over his crib hangs crooked. It's a Calder: black wire, a red disc, a yellow paddle, a blue moon, their shadows on the wall. Two wires, each hanging from a knot you can slide (arrows, buttons, or drag the wire). Each wire swings and settles by the weights on it, so it's a real balance puzzle. "Heavy things want the knot closer." Level them both and it turns, slow, with a music box, and from the doorway: "Look at him. Balancing everything already." Between the commercial break and The Playroom.


## Round 293: still balancing
After The Mobile, The Seating Chart's ending adds a thought: "Everything balanced. Everyone but me." The baby who balanced the mobile grew up to balance a whole table, and left himself off it.


## Round 294: the Warm-Up's signs as posters
At nineteen Regis's job is to tell four hundred people what to feel, so each sign he holds up now swings in over the picture as a Constructivist poster, the kind made to move a crowd: APPLAUSE on a red wedge through a black circle with two clapping hands, LAUGH under a huge black grin, AWW beneath a geometric heart, QUIET with a black bar across a red circle. Flat red, black and cream, the words on a slant.


## Round 295: the Big Board goes Warhol
When the thousandth show's board is clear, the twelve prizes turn into a wall of silkscreens: each one printed on a flat pop colour (hot pink, lime, orange, turquoise, lemon, violet) with the black screen a little off register. The last column has already gone grey and faded, like the right half of a Marilyn diptych. Then: "Every prize was a night spent here instead."


## Round 296: the Green Room's mirror, after Magritte
The man in the dressing-room mirror has his back to Regis, like Magritte's man who looks in a mirror and sees the back of his own head. As you powder him back into view it's hair where the face should be ("The back of your own head. He won't turn round."), until he's more than half there and he turns round: "He turns round. The tie. The shoulders. A tired face." Then: "There you are, facing yourself."


## Round 297: new room, The Contract
The moment it turned, which the game never showed. Thirty-one, the network's top floor: "The Christmas special. Live. Every year. Name your price." It plays as a comic page in Lichtenstein's style, thick lines, flat colour and printed dots, four panels coming one at a time. The phone in his pocket buzzes: FRIENDSMAS. You pick what he says ("Any night but that one?", "Double it.", "Where do I sign?"), then hold Sign while the watchers shout don't. He signs. Thought balloon: "Just this once." Then: "It wasn't once." Between The Seating Chart and Dead Air, which is that Christmas special.


## Round 298: the contract, after
After The Contract, Dead Air opens on "The first Christmas special, live, on Friendsmas night", and the Answering Machine on "Home, late. Seven Friendsmases since the top floor." The seven messages getting shorter now have a start date.


## Round 299: a Turner light in the Void
When the voice in the dark first speaks, light opens round Regis the way it does in Turner's storm paintings: a slow vortex of loose amber, white and grey-blue strokes round a blazing core, lightening everything under it and turning while the Spirit talks. At the fall it floods in.


## Round 300: new room, The Retrospective
For the three hundredth round, a room that hangs all the others. The corridor to the stage is a gallery tonight, and every picture is a night of his life, painted the way it looked, drawn fresh from what happened in this run: the tapestry (the question to the eye), the Calder over his crib, your own snowflake, the contract as a comic with the line you chose, Dead Air as a Rothko, your Cubist portrait, your still life. Gold frames, spotlights, a parquet floor, footsteps that echo. Walk along (arrows, buttons or a drag) and each label is said: "Mobile. Wire and paint. Age one." "Just This Once. Ink. Age thirty-one." At the end, an empty frame: "Untitled. Not painted yet." "That one's up to me." On the guard's chair beside it, the boy in the red coat. Between The Speech and The Wings.


## Round 301: the empty frame, filled
After The Retrospective, the last picture in the credits' album (the Friendsmas table, tonight) is captioned "Untitled (The Table). Painted tonight." The empty frame at the end of the corridor gets its picture.


## Round 302: Cue Cards Descending a Staircase
Five Minutes to Air opens on the fall itself, painted the way Duchamp painted his Nude Descending a Staircase: Regis coming down the basement stairs in seven overlapping, faceted stages in browns and ochres, the lines of the movement in dots, the six cue cards flying off along their arcs. A gallery label in the corner: "Cue Cards Descending a Staircase. Oil. The bottom step. Five minutes to air." It fades when you start picking them up.


## Round 303: a great wave of snow
In The Blizzard Show, the storm through the stuck loading door is now Hokusai's Great Wave, but snow: a wall of Prussian blue rising out of the doorway, its crest breaking into white claws that reach into the studio, spray flying, a little wave in front. The goose in the doorway doesn't care.


## Round 304: the wedding waltz floats
In The First Dance, every step that lands on the ONE lifts Regis and Joy a little further off the floor, like Chagall's lovers floating over the town, the light pool staying behind on the floorboards and the room going a little bluer. Out of the window, a Chagall town: crooked roofs, one house upside down in the sky, a fiddler on a roof. Dance it well and the last thing you hear is "Somewhere in there your feet left the floor. Neither of you noticed."


## Round 305: the labels know
The Retrospective's wall labels now go by how each night went in this run. "Snowflake. Paper. Age seven. 9 cuts, no two alike." Dead Air is "Fourteen Seconds" if you held the quiet, "Forty-Five Seconds of Talking" if you didn't. The portrait is "From Every Side", or "Exactly like him. Nobody looks twice." The still life is "On loan to a museum" if you painted gold, "On loan from the friends' couch" if you painted warm.


## Round 306: the grand prize, gilded
At the Finale, once your answer is locked in, the GRAND PRIZE envelope fills the screen as Klimt would have gilded it: gold leaf, spirals like his Tree of Life, little mosaics of black, white and red, eyes and rings, a red wax seal. Open it and the flap folds back, the seal goes, and what slides out is a plain white card with REGIS on it in red crayon. The gold fades away and the room comes back.

## Round 307: trims at the start
The Void and the Snowman Bouncer, cut down, since they're the first words anyone reads. "You're smoke, and bits of you are drifting off. Catch them." "I don't answer questions. I ask them. I'm the HOST." "One name on the guest list: yours. Somebody's crossed out HOST and written CONTESTANT, in red crayon."

## Round 308: the Answering Machine, after Hopper
The apartment was navy on navy. Now it's painted like Edward Hopper's night rooms: a green wall, one hanging lamp throwing a hard-edged wedge of yellow down the wall and floor, a cream window frame, and the lamp again in the black glass, repeated smaller and smaller out over the city, the way the ceiling lights repeat in the window of Automat. The tape lies on a dark runner so the waveforms still read. Messages, the boy in the glass, and the man turning round are unchanged.

## Round 309: a print left in too long solarizes
In the Darkroom, a print pulled too late used to be a red print under a black wash. Now it solarizes, the accident Lee Miller and Man Ray made famous when someone switched on the light mid-develop: it goes grey and silver, the snow and the white plates flip dark, the shadows stay, and the middle tones glow. Done with an SVG tone curve (feComponentTransfer), so it only shows properly in a real browser. New line: "Too long. It goes dark, then strange, every edge glowing silver. Man Ray would've kept it. You keep it."

## Round 310: trims, longest lines
Eleven of the longest lines left, shortened: the Green Room, the cave, the Big Board ("Every prize cost a Friendsmas."), the Wings, the blizzard, the survey drawing, the maze, both jaguar endings, the stash, the Jackpot King.

## Round 311: the Speech becomes A Humument
The Speech was always an erasure poem, so once it's read the cue card now turns into a page of Tom Phillips's A Humument: everything Regis cut is painted over in thin bands of sage, ochre, rose and slate, with a few painted moons, and the words he kept sit in little islands of bare paper joined in reading order by thin white rivers through the paint. Find the hidden poem and it reads down the page like a path. speechHumument() in index.html.

## Round 312: The First Friendsmas, in Matisse red
Regis's first apartment was a flat purple box. Now it's painted after Matisse's Harmony in Red: one red for the whole wall, the same blue vine and flower basket running all over it, an ochre floor, and taped up (not framed, he's twenty) a poster of Matisse's Dance: five orange figures holding hands in a ring on a green hill. Below it, seven friends go round the chairs. chairsDance() in index.html.

## Round 313: Five to Midnight, in Monet's snow
The front yard was one flat pale blue. Now the snow is painted the way Monet painted it in The Magpie: hundreds of broken strokes of lilac, blue, cream and pink, gold where their window's light falls, and every hollow violet: the angel, the footprints, the window's cross. Monet's magpie sits in the corner, black and white with a long blue-green tail, watching him.

## Round 314: a Van Eyck mirror in the shed
Between the shed door and the goose hangs the convex mirror from the Arnolfini Portrait, spiked frame and all. In the glass, the whole shed bent round, Regis small in the middle, and someone smaller in red behind him. Above it, Van Eyck's own wall signature with the name changed: "Regis fuit hic." Tap it: "Regis was here. You don't remember that either." Tap again: "Behind you, someone smaller, in red. You turn. Nobody." The key works on it too: "A tiny you holds up a tiny key." shedMirror() in index.html.

## Round 315: The Countdown, seen like Kandinsky
While a song plays on the radio, shapes now drift up off the boombox's speakers and fade on the wall, the way Kandinsky said he saw music. Each song has its own set: the bubblegum one is yellow triangles and red dots (his yellow was a trumpet), the slow one is deep blue circles inside circles (his cello), the one with guitars is red and black zigzags, triangles and a checkerboard. The DJ makes no shapes at all, so the wall goes quiet when he talks, which is also when you should let go of Record. mixKandinsky() in index.html.

## Round 316: three new frames in The Retrospective
The gallery now hangs three more nights, each drawn by its own room from how this run went: "Harmony in Seven Chairs" (the First Friendsmas in Matisse red), "Seven New Messages" (the Hopper apartment, with as many messages gold as he saved; "Message Deleted" if he kept none), and "The Speech" (the cue card painted over as A Humument, showing exactly the words he read; titled "Can I Stay?" if he found the poem). Eleven frames now, still ending on the empty one.

## Round 317: the Shadow Show, for a moment, Lotte Reiniger
When a hand shadow comes out right, for the second while the toy is pleased, the blocky shadow on the sheet becomes the one an eleven-year-old imagines he's making: a fine black paper silhouette in the style of Lotte Reiniger's The Adventures of Prince Achmed, lace cut into it (the goose's feathers, the rabbit's ears and whiskers, the reindeer's dappled coat and curling antlers), with her black vines curling in round the edge of the light. Then the next ask, and it's two hands again. SHADOW_FINE and shadowVines() in index.html.

## Round 318: the Wings, in Degas pastel
Degas drew the ballet from the wings, the stage light in pastel. Now each stage light you turn on throws a beam made of chalk strokes running away from the lamp, apricot, rose and cream with the odd stroke of his green-blue, thickest near the lamp. The curtain's edge is rubbed in with reds that warm toward coral as the row fills.

## Round 319: the Seating Chart ends as the Last Supper
Solve the seating chart and the dining room turns into Leonardo's Last Supper: the walls fall back in one-point perspective toward the middle seat, dark hangings down both sides, a coffered ceiling, three windows with blue hills, the middle one right behind whoever sits dead center. Sky asked for dead center. New line: "Sky, dead center, the window glowing behind like a halo. Insufferable." Regis still stands at the end with the gravy. seatingSupper() in index.html.

## Round 320: the Rehearsal mirror, after Rockwell
In Norman Rockwell's Triple Self-Portrait, the painter has pinned the masters' self-portraits to his canvas: the people he means to be. Regis at twenty-two has done the same with his bathroom mirror: a signed photo of Monty Silver tucked in one corner, a strip torn from the TV listings (ASK A HUNDRED, WEEKNIGHTS 7:30) in the other, and low down, a note in red crayon he didn't write: PAUSE. It's the hint, from the same hand as every other red crayon note tonight. rehClippings() in index.html.

## Round 321: the magpie follows, and two credits
Monet's magpie from Five to Midnight now follows Regis to The Window: it sits on the snowy sill with the cat or the pigeon, if one came along. The credits add two cast lines when you've seen them: "Sky | dead center, as requested" and "A magpie | on loan from Monet". The Darkroom blooper now reads "a little too ghostly, or a little too Man Ray". magpieSvg() in index.html.

## Round 322: the new rooms' state in the save
A tidy-up, no new content: the state the newer rooms keep (the snowflake's cuts, the mobile, the contract, the portrait and its sides, the still life, the gallery) now starts out empty in both the first load and New Game, like every older room's does. Before, a fresh game simply didn't have those keys, which worked but made saved games and the debug view inconsistent.

## Round 323: new room, The Exquisite Corpse
After the seating chart, the same night, Joy folds a sheet of paper in three for the Surrealists' parlour game. You draw the head (your face, a TV, a trophy or a microphone), the sheet folds over so nobody sees, Joy draws the middle in pink pencil with her arm round it like a test, Sky does the legs in blue felt pen, already laughing. Unfold it: whatever you drew on top, they drew the rest of you, the purple suit, the gold tie, one leg kicked high in striped socks. "A TV on top. Underneath, your suit, your gold tie, your legs mid-kick. They drew you anyway." Then: "I drew the top. They drew the rest. Sounds about right." Short, one choice, between The Seating Chart and The Contract. dev/check.js has a player for it.

## Round 324: the Exquisite Corpse, framed and credited
The Retrospective hangs the exquisite corpse between the Matisse room and the comic, drawn again with the head you picked, framed as it was found on the tablecloth: "Exquisite Corpse. Pen, pencil and felt tip. Age thirty. Three artists, one subject." The credits add "Joy and Sky | the rest of you, from the neck down."

## Round 325: Both Hands, on the Sistine ceiling
The moment Regis lets the envelope fall and reaches with both hands, the vault's ceiling becomes, for a moment, a cracked fresco of Michelangelo's Creation of Adam: his arm coming in from the right in the purple sleeve, white cuff and gold cufflink, one finger out, and from the left whoever is hanging on, limp-wristed like Adam: the boy's small hand in its red sleeve, the cat's paw with one toe out, or the pigeon's longest feather. A finger's width apart; with the first pull, they touch, with a little light where they meet. rescueCreation() in index.html.

## Round 326: draw the head yourself
The Exquisite Corpse gets a fifth choice: Draw it yourself. A dashed box marks the top third of the sheet, and you draw a head there with your finger or the mouse (Start again wipes it). Joy folds it under "before you can fix the ears", and when you unfold it, your scribble sits on top of Joy's suit and Sky's dancing legs: "They knew who it was." Your drawing is kept, so the frame in The Retrospective shows your own head. The four ready-made heads stay for keyboards and for anyone who doesn't want to draw.

## Round 327: the album keeps the corpse, and the solarized prints
The credits' photo album now has the exquisite corpse in it, as you made it ("Exquisite corpse, by you, Joy and Sky"), your own scribble included if you drew the head. The Darkroom's prints in the album now come out the way they did on the line: a print left in too long is solarized there too, not just blacked out. Also fixed a doubled attribute in Sky's movement lines that a strict SVG reader refused, and checked every room's picture, and the new art's finished states, against an XML parser: all clean.

## Round 328: the Star, after Giotto
When the star goes on, the living-room wall behind the tree turns into the vault of Giotto's chapel in Padua: deep ultramarine scattered with eight-pointed gold stars. And the star on the tree grows the fiery tail Giotto painted on the Star of Bethlehem in his Adoration of the Magi, the year after he saw Halley's comet: ochre, orange and red, streaming up and away. starGiotto() and starComet() in index.html.

## Round 329: the comet stays
After The Star, every later tree in the game (the Shadow Show's, the First Friendsmas's) has its star leaning the way he put it on at eight, as before, and now with a small wisp of Giotto's comet tail behind it.

## Round 330: the vault mirror, wrapped like a Christo
The tall mirror in the vault was under a flat dust sheet. Now it's wrapped the way Christo and Jeanne-Claude wrapped the Reichstag: silver cloth falling in long folds, bunched on the floor, tied round with blue rope and knotted where the ropes cross. It still stirs once all three memories are found. "A tall mirror, wrapped in silver cloth and roped shut, like a Christo. Not yet." Then: "You untie the rope and the cloth slides off." vaultWrapped() in index.html.

## Round 331: a Lautrec poster on the credits
The credits now open with the show's poster, after Toulouse-Lautrec's posters for Aristide Bruant: flat yellow, Regis in profile as one big purple shape with a black swoop of hair and a grin, a microphone in his hand, and his gold tie thrown over his shoulder in one stroke the way Bruant wore his red scarf. FINAL ANSWER across the top in red, REGIS across the bottom. creditsPoster() in index.html.
The credits roll used to take 38 seconds whatever was in it; with the poster, the new cast lines and the bigger album it would have sped up. Now it keeps a reading pace (about 30 pixels a second, never under 38 seconds).

## Round 332: The Knot, on a page of Leonardo's notebooks
Looking down at his shirt front, the dark floor below is gone: Regis is standing on a page from Leonardo's notebooks. Old paper with foxing, a sepia study of a hand holding the tie's two ends (hatched left-handed, top left to bottom right, as Leonardo did), little diagrams of the knot loop by loop down the margin, and notes in Leonardo's mirror writing: Joy's own words, "Over. Under. Up. Down through.", backwards. knotLeonardo() in index.html.

## Round 333: the Last Supper in the gallery
The Retrospective hangs the seating chart as it came out in your run, Leonardo's room and all: "The Last Seating Chart. Tempera on drywall. Age thirty." The Seating Chart now keeps the finished seating (S.seatingRow) so the painting shows your arrangement.

## Round 334: furniture music in The Retrospective
Erik Satie wrote "furniture music": music meant to be ignored, like the furniture in a room. The gallery now has some, very quiet, from somewhere else in the building: an original slow waltz on a far-off piano, two soft chords swaying and a few notes over them, going round for as long as you walk the wall, under the echoing footsteps. It stops when you leave.

## Round 335: a nod to John Cage
Dead Air was always a piece about silence. Hold the quiet to the break and, under "Fourteen seconds of dead air, your longest ever", a new line: "Not quite four minutes thirty-three. A start." (John Cage's silent piece runs 4'33".) Nothing changes if he filled the air.

## Round 336: two more faces in the Finale's audience
When you Ask the audience, the house lights now also find the Painter in the aisle, "sketching you from three sides at once" (after The Portrait), and Sky holding up a sign, "a drawing of your legs, mid-kick" (after The Exquisite Corpse).

## Round 337: the Stash, and the game show doors
Three boxes, one prize, and something in your bag shows you one trap: it's the old game-show puzzle about three doors. Now, after the bell or the memory gives a trap away: "Two boxes left. Monty Silver would get a whole segment out of this." Also ran each of the newer rooms through to its end in the headless browser (still life, portrait, mobile, wings, answering machine, speech, star, gallery, corpse, tapestry): every one finishes with Continue and no errors.

## Round 338: Christina's World over the TV
The little print on the living-room wall in Ask a Hundred, "a little white house in a green field", is now Andrew Wyeth's Christina's World: a grey house at the top of a dry field and a girl in pink in the grass, looking up at it. Tap it: "A house at the top of a field, and a girl in the grass looking up at it. It came with the frame." He's nine. It's the whole game in one picture, and he won't see it for thirty years.

## Round 339: reduced motion, checked
Went through the newer animations for people who've asked their device for less motion. All of them already stood still (the Klimt envelope, the Turner light, the Van Gogh stars, the poster drop, the Rothko fade, the snow-angel shadow) except the Duchamp cue cards, which faded in and out; now they just appear and go.

## Round 340: the code guide catches up
docs/code-guide.md now mentions every piece of art added in this workshop under its room (Leonardo's notebook in The Knot, the Rockwell clippings, the Last Supper, Degas pastel, Giotto's comet, Reiniger silhouettes, Kandinsky shapes, the Matisse room, the Creation of Adam, the Van Eyck mirror, the Christo wrap) and a closing note for the rest, so the next person to open the code can find them.

## Round 341: the Star in the gallery
The Retrospective hangs the treetop at eight, Giotto's blue and comet and all, with the star at the angle you put it on: "The Star. Tempera and tinsel. Age eight." Or, if it went on crooked, "The Star, Slightly Off."

## Round 342: exit through the gift shop
Past the empty frame and the boy on the guard's chair, the gallery now ends the way every museum does (and the way Banksy titled his film): a black sign on the wall, EXIT THROUGH THE GIFT SHOP, with an arrow pointing on to the stage door.

## Round 343: the pond breaks like a woodblock
The thin-ice ending was just a dark rectangle. Now the ice round the hole goes into a star of seven cracks, each one cut straight and bent once, the way a Hiroshige carver would draw it, with two plates of ice tipped up in the black water and one ripple. Fits the snow print the pond already is.

## Round 344: the Rerun, after Nam June Paik
When you find the last difference, the two TVs stop being two. The picture becomes a wall of sets stacked to the ceiling, every show in between: each tube a different colour, each one the same grin, Episode 1 bottom left, 1000 top right, and a pink neon line wandering up through all of them (it reads a bit like a ratings chart, which is the joke). Then the tapes pop out as before. New alt text: rerun.picture.wall.

## Round 345: a satisfied customer, after Lichtenstein
On the jaguar line the Commercial Break cuts to a testimonial: one big Roy Lichtenstein panel, yellow sky in red Ben-Day dots, a woman with blue hair, dotted skin and one perfect tear. Caption: SATISFIED CUSTOMER. Balloon: I DIDN'T ASK ABOUT THE JAGUAR. The next line cuts back to the King. The skip button keeps working through it. Words in [commercial] panel.*.

## Round 346: Bruegel's skaters behind the bouncer
Out on the far pond behind the snowman, a few tiny skaters now, the way Bruegel fills the ice behind his Hunters in the Snow: a pair holding hands, one leaning into a turn, one down, a small one being towed. Two crows on the pine tops, one crossing the sky. Nobody mentions them. The alt text does.

## Round 347: trims
Six more on-screen lines cut down: the warm-up joke, the King's jaguar line, the Big Board, the portal room and the Playroom openings, and Monty's sign-off in the living room.

## Round 348: the Trivia Room gets real questions
The Trivia Room still had its placeholder note and one question about Santa. Now it's three, getting less easy. Santa's suit stays (the "wrong side of the podium" joke). Then: How many Friendsmases have you missed? Seven, the same seven the answering machine holds; a wrong guess gets "Don't worry. You'll hear about every one." Then: Who are you without the show? The right answer is "I'll get back to you," and the boy says "Good. Get back to me by midnight." dev/check.js's edit test now adds its extra question after the first one, so it still comes next.

## Round 349: the last question, in a de Chirico square
For the third question ("Who are you without the show?") the curtain is gone. The stage stands in an empty piazza out of Giorgio de Chirico: green evening sky going gold, an arcade running off into the distance, a red tower with its pennant, a little train smoking on the horizon, and shadows much too long. The boy's and the podium's reach all the way to Regis, and a statue nobody can see throws one in from the edge. The board keeps the tick or cross from the question before. triviaSvg(mark, deep) / triviaPiazza().

## Round 350: the boy remembers
If you answered "I'll get back to you" in the Trivia Room, the Finale's host brings it up before the last question: "You said you'd get back to me. It's nearly midnight." New save field S.backTo (in both S defaults), set on the Trivia Room's last question.

## Round 351: the testimonial gets its organ
When the Commercial cuts to the satisfied customer, a soap-opera organ plays under the King's voice: dun, dun, DUNNN, through the same little TV speaker. commercialSound().sting.

## Round 352: Las Meninas at the back of the Finale
The Finale's back wall now has Velázquez's two quiet tricks. An open door with warm light and a stair beyond, someone paused on the step holding the curtain back, looking in. And a small dark mirror holding two faint figures, whoever's watching all this. It sets up the door that opens at midnight without saying so.

## Round 353: the code guide catches up again
docs/code-guide.md now mentions this afternoon's additions: the Trivia Room's three questions, de Chirico piazza and S.backTo, the Lichtenstein testimonial and its organ, the Paik wall, the pond's crack star, the Bruegel skaters and the Las Meninas door.

## Round 354: the TV wall in the gallery
The Retrospective gets a frame between the portrait and the apartment: the Rerun's Paik wall of TVs, drawn again by rerunWall(). Label: "One Thousand Episodes. Cathode tubes. Same grin throughout." If he kept the Episode 1 tape: "The artist kept the first." Alt text updated. Fifteen frames now.

## Round 355: the shows in between
The Rerun's TV wall can be tapped now, before you pick a tape. Each tap brings up one of the shows in between, a line each: Episode 7, you still thanked the crew by name. Episode 388, you had the flu, same grin. Episode 640, your dad called that night, you called back in March. Episode 999, you don't remember it, you were there. Then the choice again. Words in [rerun] "wall".

## Round 356: the wall clicks on
Each tap on the Rerun's TV wall now sounds like a set clunking on: a click, a breath of static, and a small far-off laugh. rerunSound().wall.

## Round 357: the Trivia Room gets a sound
It was the one room left silent. triviaSound(): an empty theatre's low hum, a bright two-note ding for a right answer and a flat buzz for a wrong one, and when the stage gives way to the de Chirico square for the last question, the hum turns to wind and a train whistles two notes a long way off.

## Round 358: the satisfied customer comes back
If you watched the Commercial Break as far as the testimonial, the woman with blue hair is in the Finale's audience when you ask it: "In row three, a woman with blue hair dabs at one perfect tear. She didn't ask." New save field S.customer.

## Round 359: the waiting room goes on forever
The portal's beige waiting room (yours is 9,412, now serving 4) has a doorway now, and through it the same room again, after George Tooker's The Waiting Room: booths running back to a vanishing point, a little snowman waiting in every one. The clock with no hands hangs over the door.

## Round 360: Golconda over the office party
The portal's office retirement party has a window now: a calm blue afternoon over brick buildings, and rows of penguins in ties hanging in the air, after Magritte's Golconda. Nobody at the party has noticed. One of them might be Doug.

## Round 361: two more names in the credits
After the testimonial: "Satisfied Customer | a woman with blue hair, who didn't ask." After "I'll get back to you" in the Trivia Room: "The Christmas Spirit | who got his answer by midnight."

## Round 362: code guide, again
docs/code-guide.md now covers rounds 354 to 361: the TV wall's lines and sound and its gallery frame, the Trivia Room's sound, S.customer, and the two portal dead ends' new pictures.

## Round 363: an Escher down a wrong turn
In The Maze, one torch down a wrong turn is now a framed print after Escher's Ascending and Descending: a building whose rooftop is a square of stairs that climbs all the way round and ends where it began, a small figure on every flight. Face 9 in the maze's faces, drawn by escher() in buildMazeArt().

## Round 364: trims
Five more openings cut down: FriendScape, the Darkroom, Club Jackpot, the Green Room and Ask a Hundred.

## Round 365: the jaguar, surprised
The jaguar's entrance now nods to Henri Rousseau's Surprised!, which the jungle already looks like: "A jaguar steps out of the leaves, wide-eyed, like a Rousseau that just got surprised." Its rolling, startled pupils were already doing the work.

## Round 366: a Grandma Moses in the church basement
The Pilot's wood panelling has a small raffle painting now, in the manner of Grandma Moses: a snowy village seen from a hill, a red church, a pond full of skaters, a sleigh, everybody small and out together. Somebody's great-aunt painted it. Alt text mentions it.

## Round 367: Weegee's flashbulb
Tap the L over the Chicago alley and its lights strobe across it: for most of a second the whole picture goes to hard black and white, flashbulb bright, like one of Weegee's night photographs (CSS .weegee, off under reduced motion). The line: "The L rattles over and the alley goes white, like a crime photo. Nobody up there is looking down." I couldn't watch the animation here; it's plain CSS filters, so it should be fine in Chrome.

## Round 368: Vermeer's afternoon on The Card's desk
The desk in The Card now sits in a slab of soft afternoon light from a window off to the left, the way Vermeer lets light into a room, with the window's cross falling in faint shadow across the paper. It's laid over everything at low strength, so the crayon still reads clearly.

## Round 369: a vanitas over the Stash
Over the three boxes marked TO: ME now hangs a small Dutch vanitas: a skull in a paper party hat, a stack of gold coins, a candle just snuffed with its last smoke, a pocket watch. The old painters' warning about money and time, at the exact moment Regis is about to grab last year's prize.

## Round 370: code guide
docs/code-guide.md covers rounds 363 to 369 too: the Escher print in the Maze, the Pilot's Grandma Moses, the Weegee flash, the Card's Vermeer light and the Stash's vanitas.

## Round 371: the rooftop route finally counts
S.route (the rooftop's festival, train or pie) was saved and never used. Now Joy's line at the ending table picks it up: a goldfish in a bag ("One goldfish. Don't make it weird."), a look at her watch ("Last train's at one. You're walking me."), or the first slice saved ("You said pie. I remembered."). It sits between her usual line and the mitten. The path map's whiteboard still says nothing uses the route; that table needs updating on M's board.

## Round 372: the gift shop
Walk on past the Retrospective's empty frame and, once: "The gift shop's shut. In its window, a mug with your face on it, looking slightly too pleased." Pays off the EXIT THROUGH THE GIFT SHOP sign. gallery.shop.

## Round 373: Caravaggio's dark in the truck
The back of the truck already had one bare bulb and a cone of light. Now everything the bulb doesn't reach falls away into black at the edges, the way Caravaggio lets it, and the crates' edges nearest the light catch a warm rim. Subtle; the hotspots don't move.

## Round 374: Keith Haring on the club wall
Club Jackpot's back wall has two neon dancers on it now, one pink, one ice blue, in Keith Haring's line: fat outlines, arms up, little ticks round them to say they're moving. Haring drew on club walls; these dance whether anyone looks or not.

## Round 375: Pigeons Playing Poker
Over the door in the pigeon's Back Room, a cheap print of the famous dogs-playing-poker painting, only it's pigeons: three round a green table under a hanging lamp, two in hats, one with a card tucked under his wing. Somebody here thinks it's a portrait.

## Round 376: one flash, not three
The Weegee flash in the alley (round 367) strobed three times in under a second, which is the edge of what's safe for people sensitive to flashing light. Now it's a single flash that fades back out of black and white over a second.

## Round 377: solid at the edges
S.known was set in the Vault, when Regis remembers who he is, and never read again — the same loose end as S.route in round 371. Now the Green Room picks it up: once he's powdered back into view, if he came through the Vault, the done line ends "In the vault you were see-through at the edges. Not now." The two mirrors answer each other. greenroom.known.

## Round 378: the wheel spins twice
Two real errors the check tour had been reporting. The Pilot soft-locked on the second contestant: startCharge calls snd.wake(), and pilotSound never defined one, so every spin after the first threw and the wheel never turned. It has a wake now, like the other sound objects. And svgDisc drew NaN rects for any fractional radius — the last row's middle sits outside the disc, so the square root went negative; twelve rooms were quietly logging console errors. Clamped. Every room in the select now opens clean.
