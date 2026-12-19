/* The game's words, read by index.html: see the notes below. */ const SCRIPT_TEXT = String.raw`
# ===========================================================================
#  FRIENDSMAS 2027: FINAL ANSWER. THE SCRIPT
#  Every word the game shows is in here, room by room, in play order.
#  Change the words, save, and reload the page. No code needed.
#  This file is wrapped in code on its very first line and its very last
#  line. Leave those two lines alone, and never type a backtick (the key
#  left of 1) anywhere in the words.
#
#  The main character is Regis, the game show host in the gold tie, who faded
#  into smoke at the end of last year's game. The words call him "you", and
#  the title screen says from the start that you are Regis.
#
#  [shed]         starts a section. Each room or screen has its own.
#  window: ...    is one line. Change the words after the colon as much as
#                 you like. The name before the colon is how the game finds
#                 the line, so leave that part alone.
#  {name}         words in curly brackets are filled in by the game: a
#                 number, an item, a route. Keep them, but move them around
#                 freely.
#  The same name on several lines makes a list. The game shows them in
#  order, or picks the one it needs.
#  option: *Six   in trivia, a star marks the right answer.
#  regis: ...     a name from [voices] (just below) and a colon at the start
#                 of the words says who is talking. No name: the narrator.
#  #              starts a note, like this one. The game skips notes.
#
#  Each room's section starts with "kind" (the small line above its title)
#  and "title" (its heading).
#  If the game ever shows something like [shed.window], that line is missing
#  here, or its name is spelled differently.
#
#  Sections: voices (who can talk), then in play order: title, room, items,
#  previously, void, snowman, pond, snowfort, shed, alley, bin, backroom,
#  club, companions, truck, jungle, jaguar, lake, portal, places, kitchen,
#  cave, roof, waiting, party, laundro, rooftop, rooftop.scene,
#  rooftop.festival, rooftop.train, rooftop.pie, triviaroom, commercial,
#  playroom, survey, mmo, warmup, cuecards, pilot, dance, blizzard, bigboard, rerun,
#  machine, darkroom, portal.again, maze, vault, flashback, stash, ledge, greenroom, speech, wings,
#  finale, frost, ending, credits.
# ===========================================================================

[voices]
# Who can talk. Any line's words can start with one of these names and a colon:
#     window: regis: Somebody should really clean this window.
#     window: regis.thinks: Who keeps a goose in a shed?
#     door: joy.smile: Locked? Try the rug.
# Words with no name are the narrator's. A word after the dot says how they talk: "thinks"
# for what Regis thinks but does not say out loud, or a face for Joy (neutral, smile, pout or
# blush). The words after each name below are the name tag shown over the line; leave them
# empty for no tag. To add someone, give them a line here.
narrator:
regis: Regis
regis.thinks: Regis (thinking)
joy: Joy
# The Christmas Spirit hosts the Trivia Room. His name tag is a placeholder.
spirit: The Christmas Spirit
# The players in FriendScape, the old online game. Each tag is a username.
tim: Tiny Tim 07
rich: Mr Moneybags
doubler: Trust Me 99
pker: Pk3r Pure
bot: Xq7vbz2k
fisher: Afk Andy
# The Jackpot King, in his own TV commercial ([commercial]).
king: The Jackpot King
# The legend who hosts the show in The Warm-Up ([warmup]).
monty: Monty Silver
# Regis's second-grade teacher, in The Snowflake.
abernathy: Mrs. Abernathy
# The painter in The Portrait.
painter: The Painter

[title]
# The title screen. "top" is always the small line at the top of a screen.
top: Friendsmas 2027 · prototype
heading: Final Answer
story: Last Friendsmas, the friends beat Regis, the game show host in the gold tie, and he faded into smoke. You are Regis.
start: Begin
# Only if a game in this browser stopped part way through: picks it up at the start of the room it was in.
resume: Pick up at {room}
# Read out for the picture of Regis and his smoke, which plays a few notes of a music box when tapped.
tune: Regis and his smoke. Tap for a tune
# The same, once this browser has seen a game through to the friends' table: the smoke is now his place card.
tune.home: Regis and his place card. Tap for a tune

[room]
# The button at the end of every room, and on the last one (the friends' window), which knocks on their door.
next: Continue
last: Knock
# The little speaker at the top of the screen, which hushes every room's sound or brings it back.
sound.on: Sound on
sound.off: Sound off
# The small clock at the top of the screen, read out: the night runs from eight o'clock in the first room to a minute to midnight at the window.
clock: The night so far: {time}
# What the clock says at the friends' table.
midnight: midnight

[items]
# Things you can carry. The name shows in the bag at the top of the screen,
# and the hint shows when you point at it.
mitten: Lucky mitten
mitten.hint: A little extra luck, for when you need it
coin: Lucky coin
coin.hint: Heavy, gold and lucky
bell: Jingle bell
bell.hint: Might come in handy later
memory: Faint memory
memory.hint: Reveals one trap in the last room
monkey: Golden monkey statue
monkey.hint: Taken from an altar deep in the jungle
partyhat: Blue party hat
partyhat.hint: The rarest hat in an old online game
ticket: Ticket 9,412
ticket.hint: From the waiting room behind the portal. Hold on to it
sock: Lonely sock
sock.hint: Red, with a white top. A little big for a foot

[previously]
# The game opens with it, right after Start: last year's Friendsmas, stitched like the Bayeux
# Tapestry. It unrolls by itself, one scene at a time. Each scene has a Latin caption, stitched
# along its top ("latin"), and the English ("gloss"), said under the picture when the scene comes
# round. In the last caption, the words after | are only pencilled in, not stitched yet.
# Continue is there from the start. Tuned in TAPESTRY in index.html.
kind: Recap, in wool
title: Previously on Friendsmas
story: Last Friendsmas, embroidered. Somebody had a lot of time.
latin.1: HIC REGIS SPECTACVLVM AGIT
gloss.1: Here Regis hosts. He was very good. He'd like that noted.
latin.2: HIC AMICI PRANDIVM FACIVNT
gloss.2: Here the friends eat. Nobody reads the rules.
latin.3: ISTI MIRANT BVCINAM
gloss.3: These people marvel at the buzzer.
latin.4: HIC REGIS IRATVS EST
gloss.4: Here Regis loses his temper. Then the lead.
latin.5: HIC REGIS QVAESTIONE PERCVSSVS EST
gloss.5: Here Regis takes a question to the eye. Historians still argue which one.
latin.6: HIC REGIS IN FVMVM ABIIT
gloss.6: Here Regis goes up in smoke. The tie stays a moment longer.
latin.7: ET HIC |REGIS REDIT
gloss.7: And here the stitching stops. Somebody still has to do the rest.
back: ◀ Back
on: On ▶
keys: It unrolls by itself. Arrows or drag to move along.
# A tap on the bottom border, where this year's cast is already stitched in.
border: In the border, already: a goose, a cat, a snowman. Nobody ever reads the border.
# What the picture shows, for screen readers.
picture: A long strip of embroidered linen, like the Bayeux Tapestry, telling last Friendsmas in scenes with Latin captions

[void]
# Right after the recap: where the game begins. Regis drifts as smoke in the dark where last
# year's game left him. Wisps of him float around the screen, and catching one gives him back a
# "memory", in order. There is one wisp for each "memory" line. Once he is all back, a voice in
# the dark talks, one "talk" line at a time, and "win" drops him toward the first room.
kind: Opening scene
title: The Void
story: regis.thinks: Where am I? The last thing I remember is losing to that contestant.
goal: You're smoke, and bits of you are drifting off. Catch them.
wisp: Wisp of smoke
# The line under the picture. {n} is how many wisps you have caught, {total} how many there are.
count: {n} of {total} pieces back
memory: regis.thinks: The buzzer. Loud, and sure of itself. I hated that buzzer.
memory: regis.thinks: My tie. My beautiful gold tie, going grey at the edges.
memory: regis.thinks: The prize money, still on the board. Still mine, nearly.
memory: regis.thinks: Their faces at the last answer. Not one of them was looking at the money.
memory: regis.thinks: And then smoke. Just smoke, and the dark.
# After about 30 seconds: the wisps slow down and drift in closer.
help: The smoke slows down, like it wants to be caught.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
talk: spirit: There you are.
talk: regis: Who said that? Show yourself! Do you know who I am?
talk: spirit: Better than you do. One more game, Regis. One more shot at a grand prize.
talk: regis.thinks: A grand prize. Money. It has to be money.
# Instead of the first "talk" line, if this browser has already played a game through to the friends' table.
again: spirit: There you are. Again.
win: You snap back together, gold tie and all, and fall. Down, toward a faint white glow.

[snowman]
# A question with no wrong answer. The snowman asks, "more" is the button that moves on,
# "think" is what Regis thinks about it, then the two answers. Each "option" has a "reply",
# in the same order. Either one lets you through.
# "kind" is the small line above the title, and "title" is the room's heading.
kind: A question
title: The Snowman Bouncer
story: You drop into deep snow. A snowman in sunglasses guards a velvet rope. "Here for the money, or for the love?"
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
think: regis.thinks: I don't answer questions. I ask them. I'm the HOST.
option: The money
option: The love
# After either option, he asks Regis's own question back. "rethink" goes back to the two options.
final: He tips his sunglasses down. "Is that your final answer?"
lock: Final answer
rethink: Let me think
# Instead of "think", once Regis has gone back to think twice.
patient: He leans on the rope. "Take your time. I'm a snowman. I've got till March."
reply: He snorts. "Honest, at least." He lifts the rope and waves you through.
reply: He lowers his sunglasses and looks at you for a long moment. "We'll see." He lifts the rope.
# The guest list on his clipboard, which you can tap in the picture: its name for screen readers, then what it says.
list.label: Guest list
list: One name on the guest list: yours. Somebody's crossed out HOST and written CONTESTANT, in red crayon.

[pond]
# Stop the marker on the thick ice. The gold strip in the middle earns a lucky mitten.
# Thin ice costs nothing.
kind: Timing
title: The Frozen Pond
story: A frozen pond between you and the lights. Stop the marker on thick ice.
legend.thin: Thin ice
legend.thick: Thick ice
legend.perfect: Perfect
stop: Stop!
# "win" is thick ice, "perfect" is the gold strip, "lose" is thin ice.
win: Solid ice. You glide across like you meant to.
perfect: Dead center. On a post at the far edge, a lucky mitten. Like someone left it for you.
lose: Crack. Splash. You wade out soaked and shivering.

[snowfort]
# A slingshot game seen from the side, after Angry Birds and Crush the Castle. Four
# fruitcakes to knock down all three snowmen in the fort. A snowman falls apart when it is hit
# hard, tips over, or falls. A win brings a lucky mitten. Losing costs nothing. However it
# ends, Regis has the last word ("after").
kind: Slingshot
title: The Snow Fort
story: Three snowmen behind a fort. "You host game shows? Play for once." At your feet, a candy-cane slingshot and four fruitcakes nobody wanted.
# Added to the story if Regis went through the ice on the Frozen Pond.
soaked: The middle snowman points at your wet trousers. "He fell in the pond!" One laughs so hard he loses his nose.
first: Knock all three snowmen down.
again: Next fruitcake.
keys: Drag back on the picture and let go, or aim with the up and down keys and hold Space.
touch: Drag back on the picture and let go.
fire: Fling
# After a shot, while there are fruitcakes left.
miss: Thud. The fruitcake sinks into the snow, and the snowmen snicker.
hit: The fort shakes, but no snowman falls.
down.one: One snowman down!
down: That knocks down {n} snowmen at once!
# After two shots that knock nobody down. From then on the dotted line shows the whole flight.
help: The dotted line now shows the whole flight.
# How it ends. A first win adds the coin line, then a line about any fruitcakes left over.
win: The last snowman falls apart, and the fort is yours.
win.mitten: One of them leaves behind a lucky mitten.
spare.one: You still have one fruitcake. Nobody wants it.
spare: You still have {n} fruitcakes. Nobody wants them.
lose: Out of fruitcakes. The snowmen climb out and pelt you with snowballs until you leave.
# Said out loud by Regis after the win or the loss, under the line above.
after: regis: Motherfuckers, where's my money?

[shed]
# Point and click. Find the key under the rug and use it on the door. The goose bites, but
# nothing is lost.
kind: Point and click
title: Regis's Shed
story: A shed with your name over the door. You don't remember it. The back door is locked, and something sleeps in the corner.
hand: In hand
hand.empty: Nothing yet
key: Brass key
key.ready: (ready)
key.up: You hold up the key. Tap what you want to use it on.
key.down: You put the key away.
# The key, held up and tapped on something that isn't the door. "goose" is while it's still asleep,
# "goose.awake" once it has bitten you.
key.on.window: You try the key on the window. Your reflection tries his on you.
key.on.plate: The key doesn't fit your own name. That feels like it means something.
key.on.crate: The crate isn't locked. It's a crate.
key.on.rug: Out of habit, you slide the key back under the rug. Then out again.
key.on.goose: One eye opens. Looks at the key. Looks at you. Closes.
key.on.goose.awake: You show the goose the key. The goose shows you its beak. You call it even.
# What each thing says when tapped. ".again" lines are for the second tap.
window: Your reflection in the glass. Gold tie, perfect hair. Still got it.
# The boy in the red coat, peeking in at the window (only if you tap his face; see PEEK in index.html).
peek: Behind your reflection, for half a second: a small face in a glowing red coat. You blink. Just the moon.
crate: A jingle bell on a faded ribbon. It tugs at something. Into the bag it goes.
crate.again: Only packing straw left.
rug: A brass key under the rug, right where you always kept it. You don't remember how you know that.
rug.again: Nothing else under there but dust.
goose: HONK! The guard goose bites.
goose.again: The goose stares at you. It will let this slide. Once.
door: Locked tight. There must be a key somewhere in here.
door.hint: Locked. Tap the brass key below, then tap the door.
# The brass plate over the back door: what it says, and its line when tapped.
plate.name: REGIS
plate: Your name, polished. Somebody keeps it shiny. It isn't you.
# The round mirror between the door and the goose (Van Eyck's, from the Arnolfini Portrait). "sign"
# is written over it, small, in old-fashioned letters: the painter's own signature, with the name changed.
mirror.sign: Regis fuit hic
mirror: A round mirror. Over it, in curly old letters: Regis fuit hic. Regis was here. You don't remember that either.
mirror.again: In the glass, the whole shed, bent round. You, small, in the middle. Behind you, someone smaller, in red. You turn. Nobody.
key.on.mirror: You hold the key up to the mirror. A tiny you holds up a tiny key.
win: The key turns. Behind the door, a stone ring hums with violet light. You lean in. The fog leans back.

[alley]
# A rainy back alley in Chicago. Look around, then pick the bin, the back door or the club door.
kind: Noir
title: Chicago. Night.
story: The fog lets go. Chicago, a back alley, rain like it's paid by the drop. A bin, a back door, a club door. Pick one.
train: The L rattles overhead and shakes the rain sideways. Nobody up there is looking down.
escape: A fire escape, slick with rain. Up is not the way out.
# The boy in the red coat, up on the fire escape (only if you tap his face).
peek: A kid in a red coat on the fire escape, no umbrella. He waves. The L thunders past, and when it's gone, so is he.
sign: The sign says JAZZ. About half the letters mean it.
bin: A garbage bin, lid not quite shut. Something inside shifts its weight.
door: A back door, open a crack. Warm light, a bass line, something frying. Doors like that are open for a reason.
club: A steel door under a JACKPOT sign. The bass comes through the wall like a heartbeat. Nobody's checking names tonight.
choice.bin: Dig into the bin
choice.door: Enter the back door
choice.club: Enter the club

[bin]
# Inside the bin: you dig through the garbage, one piece at a time, until the alley cat sits up,
# climbs out and decides you belong to it. It follows you for the rest of the night.
title: Inside the Bin
story: Wet garbage. Two green eyes blink up at you, and sink. Tap the garbage to dig.
# Printed across the top of the newspaper in the bin. Keep it short.
headline: HOST MISSING
# One line for each piece of garbage you lift off the pile.
paper: Yesterday's paper: HOST STILL MISSING. It's you. They used the good picture.
box: A pizza box with a wheel drawn on the lid. One slice says AGAIN! You don't know why that hurts.
carton: A fortune cookie. "You will make a friend tonight. You will not get a say."
ticket: A scratch ticket: JACKPOT, JACKPOT, lemon. So close.
fish: A fish skeleton, picked clean with real care. Whatever lives here eats well.
# Added after a piece of garbage, until the cat comes out.
dig: Something shifts underneath.
eyes: The eyes blink, slowly, and sink deeper. Dig.
eyes.near: The eyes are right there. Something purrs. Not a friendly purr. Yet.
# When enough has come off the pile.
found: The pile slides. A thin grey cat, on the garbage like a throne. It sniffs your tie. You're its now.
# Added at the end: how you end up in the truck.
out: Then the whole bin lifts. Two men in gold jackets heave it into a truck. You, the cat, everything.

[backroom]
# Behind the back door: higher or lower against a pigeon in a fedora. First to two.
title: The Back Room
story: A green felt table, a pigeon in a fedora. "Want out of this town? Higher or lower, first to two, aces low." The card on the table is {card}.
# Said after the story. The pigeon's fedora gives the next card away (see PIGEON_TELL).
tell: He peeks at the next card before dealing. Years of reading contestants: you know a tell.
higher: Higher
lower: Lower
score: You {you} · The house {house} · First to two
tie: He flips {card}. Same card. The pigeon shrugs. "House rule. Ties go to the stranger."
right: He flips {card}. You called it.
wrong: He flips {card}. Wrong way.
again: Higher or lower than that?
won: That makes two. He slides a lucky coin across the felt. "Funny thing. I watched your show once. You never let anybody win."
# Added after "won" if you never lost a hand: he knows you read his hat.
read: He takes the fedora off and looks into it, like it let him down. "Nobody reads the hat. Thirty years, nobody reads the hat."
lost: That makes two for the house. "Tough town," says the pigeon, and rakes in the pot.
# Added at the end, win or lose.
out: He nods at a truck backing in. "Your ride. I'm coming. I want to see how this ends." You climb in.
# The cards from ace to king, the way the pigeon says them.
card: an ace
card: a two
card: a three
card: a four
card: a five
card: a six
card: a seven
card: an eight
card: a nine
card: a ten
card: a jack
card: a queen
card: a king

[club]
# Behind the alley's club door: Club Jackpot, a hall the size of a hangar with a strip club feel.
# Its owner is the man in the gold suit, the Jackpot King. Both choices knock Regis out, and he
# wakes up in the back of a truck ([truck], below).
title: Club Jackpot
story: Club Jackpot: bass in your chest, bills raining down. A man in gold waves you to the VIP room. At the bar, a drink with your name on it.
# What the three things in the picture say when tapped, before you choose.
look.bar: Your name on the glass, in lipstick. You've never been here in your life.
look.bills: You snatch a bill out of the air. Not real money: a grinning man in a gold suit over IN JACKPOT WE TRUST.
look.king: Gold suit, gold teeth, a little gold monkey on his lapel. "Famous face," he calls. "Just the man I wanted."
choice.king: Follow the man in the gold suit
choice.drink: Have a drink with the dancer
king: A gold room. "They call me the Jackpot King," he says, holding your hand too long. Then something hits your head. Lights out.
drink: She clinks your glass. "To game show hosts." The room tilts, slowly, then all at once. The last thing you see is her wink.

[companions]
# Whoever you meet in Chicago follows you for the rest of the night.
# Their name shows in the bag, and the hint shows when you point at it.
cat: Alley cat
pigeon: The pigeon
hint: With you since Chicago
# When they first come through the portal with you.
cat.arrive: The alley cat climbs out of the ring behind you and sits down like it owns the place.
pigeon.arrive: The pigeon steps out of the ring behind you and straightens his fedora.

[truck]
# Every way out of the Chicago alley ends in the back of the same truck, bound for the jungle.
# Regis talks first, and what he says depends on how he got in: loaded in with the bin, climbing
# in after the card game, knocked out by the Jackpot King, or the dancer's drink. Then the story.
# While the truck drives you can tap around; "wait" ends the ride and "arrive" plays.
kind: Story
title: The Back of a Truck
woke.bin: regis: Something in here smells like a dumpster. Oh. It's me.
woke.door: regis.thinks: I climbed in here because a pigeon told me to. That one's on me.
woke.king: regis: Ow. The back of my head. That was some handshake.
woke.drink: regis: What did she put in that drink?
story: A moving truck. Crates stamped PROPERTY OF THE JACKPOT KING. Every pothole rattles your teeth.
# What each thing says when tapped.
door: Daylight round the door. The road's going too fast to jump.
bulb: The bulb swings. Your shadow swings a beat behind.
photo: A golden monkey statue, circled in red. On the back: STILL MISSING. BRING IT HOME.
clipboard: A job sheet. Pick up: one man in a gold tie. Drop off: the jungle. Paid by: blank.
crates: You knock on a crate. Hollow. The next one too.
crates.again: All empty. He isn't delivering. He's collecting.
# The cat or the pigeon, whichever came along.
cat: The cat has found the one strip of daylight. It isn't sharing.
pigeon: The pigeon, hat over his eyes: "Wake me when we're somewhere."
wait: Wait it out
arrive: Hours later the door rolls up on green and birdsong. Somebody shoves you out.

[jungle]
# Where the truck drops you: a full-screen jungle with three things to click. "name" is the
# label that shows when you point at one. Clicking the monkey statue takes it; then something
# comes through the leaves. Every ending finds a stone ring that leads on to the portal room.
kind: Point and click
title: The Jungle
story: Warm, heavy air. Sun through the canopy. Old stone steps, a waterfall. A few things catch your eye.
idol.name: Monkey statue
macaw.name: Scarlet macaw
macaw: A scarlet macaw tilts its head at you, like it has heard all about you.
# Tap the macaw again and it repeats the last thing Regis said, in the back of the truck (one line
# for each way he got in). Then it asks the show's question, and after that it is done with you.
parrot.bin: The macaw clears its throat. "SMELLS LIKE A DUMPSTER," it shrieks. "OH. IT'S ME. IT'S ME."
parrot.door: The macaw clears its throat. "A PIGEON TOLD ME TO," it shrieks. "THAT ONE'S ON ME."
parrot.king: The macaw clears its throat. "OW. SOME HANDSHAKE," it shrieks. "SOME HANDSHAKE."
parrot.drink: The macaw clears its throat. "WHAT DID SHE PUT IN THAT DRINK," it shrieks, and winks.
parrot.final: The macaw leans in until its beak almost touches your nose. "IS THAT YOUR FINAL ANSWER?" it whispers.
parrot.done: The macaw turns its back. It has said what it came to say.
vine.name: Hanging vine
vine: A vine, knotted into a loop. Strong enough for a grown game show host. Probably.
# After taking the statue, and the two buttons (three, if you looked at the vine: see climb).
take: Something is moving in the leaves. Coming this way. Run, or wait?
run: Run
wait: Wait
# A third button, only if you looked at the vine before taking the statue. It doesn't hold, and the
# jaguar comes out just the same ([jaguar]).
climb: Climb the vine
climbed: Halfway up the vine, the knot gives. You slide down into the leaves, face to face with whatever was coming.

[jaguar]
# If you wait: a jaguar bounds out of the leaves. It is drawn like a five-minute job in
# Paint on purpose. Pet it or leave it alone: either way, the waterfall leads on.
title: The Jaguar
appear: A jaguar steps out of the leaves, the deadliest hunter in the jungle. Pet it, or leave it alone?
pet: Pet it
leave: Leave it alone
petted: You pet the jaguar. It purrs like a truck and walks you to a stone ring humming violet. You step through.
left: You leave it alone. It stares as you back through the waterfall, into a stone ring humming violet.

[lake]
# If you run: a lookout high above a lake, and the only way down.
title: Above the Lake
story: The trees open onto a cliff. Far below, a still lake, and a stone ring glowing violet under the water. You jump.

[portal]
# The portal room. Each rune stone tunes the ring to a different place.
# Three places are real and each gives a star shard. The other three are dead ends.
kind: Portal
title: The Portal Room
story: You land in the portal room, dripping. Each rune stone sends the ring somewhere else. The vault on the far wall needs two star shards.
fog: The ring hums but shows only fog. Tap a rune stone to tune it.
# The boy in the red coat, peeking around the ring (only if you tap his face).
peek: A small face in a red coat leans out from behind the stone ring. "Keep going," he whispers. Then the fog takes him.
tune: Tap a rune stone to tune the portal.
step: Step through
vault: Your vault. It has two star-shaped sockets, and neither is filled.
vault.one: Your vault. It has two star-shaped sockets, and one is filled.
dark: That rune has gone dark. You already have its star shard.
crossed: Crossed out. {place} was a dead end. There is nothing in there for you.
# Coming back out of a dead end.
returned: Dead end. Its rune stone is crossed out now. Try another.
deadlist.one: Dead end, crossed out: {list}.
deadlist: Dead ends, crossed out: {list}.

[places]
# Shared by all the places behind the portal. Each place is one quick look: its picture and its
# "look" line, then the way out.
# Added to a real place's look, as you leave with its star shard.
shard: You carry a star shard back through the portal.
# The button out of a dead end.
back: Step back through the portal

[kitchen]
# Behind the cookie rune stone: a real place, so you leave with its star shard.
# "tease" is what the portal shows when this rune stone is picked, and "look" is the one line
# you get when you step inside.
title: The Gingerbread Kitchen
tease: The portal glows amber. You smell gingerbread, and something starting to burn.
look: A gingerbread kitchen, far too quiet. In the oven, a gingerbread star is baking with the shard inside.
# Tapping things in the kitchen, then the oven door, and icing the star point by point.
oven: Nearly done. It smells like Christmas, and slightly like smoke.
mug: Cocoa, still warm. Whoever made it just left.
jar: Empty. Small fingerprints on the lid, about the height of a boy in a red coat.
open: Open the oven
ding: Ding. It slides out warm, and there's an icing bag. Ice its five points.
point: A point of the star
iced: The icing sets. Through the cracks, the shard glows, as if it was waiting for this.
take: Take the shard
took: You snap off one point to get at the shard. You eat the point. Nobody saw.

[cave]
# Behind the snowflake rune stone: a real place, so you leave with its star shard.
title: The Ice Cave
tease: The portal turns pale blue. Cold air pours out. Far away, something is snoring.
look: Blue ice, and a fish frozen mid-swim, as surprised as you are. Down the tunnel, a yeti sleeps with a star shard for a night light.
# Tiptoeing over to borrow it: the button, the hint under it, and what happens if you move while
# he's stirring (in turn, then round again). "took" is said once you have it.
creep: Tiptoe
hint: Hold to tiptoe. When the snoring stops, freeze.
# The line under the button changes while you play: "hush" when the snoring stops, "snore" when it starts again.
hush: The snoring stops. Freeze.
snore: Snoring again. Go.
slip: Squeak. Your shoe on the ice. He snorts, and you slide back.
slip: He mumbles something about a goose. You slide back.
slip: One eye opens. Closes. You slide back anyway.
took: You borrow the shard. He doesn't wake, but hugs his pillow a little tighter.

[roof]
# Behind the moon rune stone: a real place, so you leave with its star shard.
title: The Starlit Roof
tease: The portal goes deep violet. You see stars, and a long way down.
look: A snowy rooftop under a huge gold moon. A chest sits in the snow, gold light leaking between its teeth.
# Tapping things: the moon, the telescope, the chest. The chest bites the first time ("bite"),
# then each scratch says the next "pet" line, and the last one rolls it open ("open").
moon: Big, round and gold, like a prize coin. You check. It isn't one.
scope: Pointed at the moon. Someone up here has been checking too.
bite: Chomp. It doesn't hurt. It's mostly gums.
pet: You scratch the lid. A rumble, like purring.
pet: It leans into your hand. One foot thumps the snow.
open: It flops open, tongue out, like a happy dog. Shard inside.
take: Take the shard
took: The shard is cold as the sky. The chest licks your hand goodbye.

[waiting]
# Dead end, behind the hourglass rune stone: one look, then back out to pick another rune. You keep
# the ticket you take here ([items] ticket), and the Finale calls its number ([finale] ticket).
title: The Waiting Room
tease: The portal turns the color of old paper. You hear a number being called. It is not yours.
look: A beige waiting room full of snowmen with tickets. NOW SERVING 4. Yours says 9,412. The sign says BACK IN 5 MINUTES. It's laminated.

[party]
# Dead end, behind the party hat rune stone: one look, then back out to pick another rune.
title: The Office Party
tease: The portal flashes pink. Music, laughter, and somebody tapping a microphone.
look: An office retirement party full of penguins in ties. HAPPY RETIREMENT, DOUG. Nobody knows which one is Doug. The punch has fish in it.

[laundro]
# Dead end, behind the ring rune stone: the laundromat. One look, then back out to pick another rune.
title: The Laundromat
tease: The portal goes mint green. Warm air, a steady hum, and the smell of lavender.
look: A laundromat at 3 AM. A ghost folds a fitted sheet, or is one. One sock tumbles alone in a dryer. You take it. Nobody else will.

[rooftop]
# The anime dating sim on a rooftop at sunset. The scene itself is in
# [rooftop.scene], and each answer has its own section after that.
kind: ???
title: Rooftop, Sunset
corner: Rooftop, sunset
affection: Affection
outro: Joy's affection went up. Route chosen: {route}. The pixels creep back in at the edges.
back: Back to the pixels

[rooftop.scene]
# The scene, one line per tap, in order. "narrator" lines have no name tag.
# "joy" lines are Joy talking, and the word after the dot is her face: neutral, smile, blush or pout.
# Her name tag comes from [voices].
# "buddy.cat" and "buddy.pigeon" lines only play when that companion is with you.
narrator: The portal hiccups. The pixels smooth themselves out.
narrator: A rooftop at sunset. Cherry blossoms, in December. Somewhere, a piano you cannot see.
buddy.cat: The alley cat has gone soft-focus and sparkly. It looks appalled.
buddy.pigeon: The pigeon has huge shimmering eyes now. He refuses to discuss it.
joy.pout: You. You are the one setting off my alarms all night.
joy.neutral: I am Joy. Night shift, portals. Do you know how much paperwork one unplanned trip to Chicago is?
joy.blush: I-it is not like I was worried. I just noticed you were gone a while.
joy.neutral: Nice tie, by the way. Very... you.
joy.smile: My shift ends with the sun. I can send you anywhere. So. Where are we going?

[rooftop.festival]
# Answer 1. "choice" is the button, then Joy's reply with her face after the dot,
# then the name of the route it starts.
choice: The winter festival. I hear there are games.
joy.smile: The festival? Fine. But I am not winning you a goldfish. ...Maybe one goldfish.
route: The Winter Festival

[rooftop.train]
# Answer 2. "choice" is the button, then Joy's reply with her face after the dot,
# then the name of the route it starts.
choice: The last train. Walk me to the station?
joy.blush: T-the station? That is a ten minute walk. Alone. With me. ...Fine. Keep up.
route: The Last Train

[rooftop.pie]
# Answer 3. "choice" is the button, then Joy's reply with her face after the dot,
# then the name of the route it starts.
choice: Honestly? Wherever the pie went.
joy.pout: Pie. I offer you the whole world and you say pie. ...That is kind of charming. Do not tell anyone.
route: The Pie Trail

[triviaroom]
# The Christmas Spirit hosts it, on a stage the game draws (a picture can take its place: see
# "background" on the room in index.html).
# The story shows first, then each "talk" line, one tap at a time. The first question shows
# under the last talk line.
# Each question is a block: the question, its answers (a * marks the right one), then what is
# said after a right or a wrong answer. Add more blocks and they are asked in order.
# All of these words are placeholders for now.
kind: Trivia
title: Trivia Room
story: The pixels snap back into a stage. One podium, one spotlight. Behind it, a small boy in a glowing red coat, holding cards.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
talk: spirit: Welcome, welcome! Tonight's contestant is a man who has asked a lot of questions.
talk: regis: Who are you? That's my podium.
talk: regis.thinks: A kid in a red coat. Why does he look familiar?
talk: spirit: Not tonight. Tonight, you answer. One question, then you can go.
question: What color is Santa's suit?
option: Green
option: *Red
option: Blue
option: Purple
right: spirit: Red! Correct! Not bad, for someone on the wrong side of the podium.
wrong: spirit: Ooh, so close. It's red. I thought a game show host would know that.
outro: The spotlight clicks off, and the stage folds away behind you.

[commercial]
# A commercial break, between the Trivia Room and the Playroom: an ad for the Jackpot King's moving
# company, and a reward for the golden monkey statue that Regis took in the jungle. The picture is
# drawn by commercialSvg() in index.html. The story shows first, then each "ad" line, one tap at a
# time, then "end".
# A Skip ad button counts down in the corner of the picture ("wait"; {n} is the seconds left, set in
# COMMERCIAL in index.html). Once it's ready it reads "skip", and each time it's pressed it slips
# to another corner with the next "dodge" line as its label. After the last one, a press skips
# the rest of the ad and says "skipped".
kind: A word from our sponsor
title: Commercial Break
story: A TV you didn't notice flickers on. "We'll be right back after these messages."
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
ad: king: Hi there! I'm the Jackpot King.
ad: king: At Jackpot King Moving and Storage, we move anything. Pianos. Safes. Grown men in gold ties. No questions asked.
ad: king: And if you've seen this golden monkey statue, give me a call. There's a reward. There's also a jaguar. Don't ask about the jaguar.
ad: king: Jackpot King Moving and Storage. We'll find you.
# Only if the golden monkey statue is in your bag: just before the last "ad" line.
monkey: regis.thinks: It's in my bag. It's right here in my bag.
end: The screen goes gold, then black, and the TV clicks off. Somewhere behind you, a door creaks open.
wait: Skip ad in {n}
skip: Skip ad
dodge: Skip ad?
dodge: Really?
dodge: Fine.
skipped: The ad cuts off mid-sentence and the TV goes dark. Somewhere behind you, a door creaks open.

[mobile]
# Between the commercial break and The Playroom: the earliest memory in the game. Regis at one, and
# the mobile over his crib hangs crooked. Two wires: pick one (1 or 2, or the middle button), slide
# its knot with the arrows or drag the wire. Level them both and it turns. Weights in MOBILE in index.html.
kind: Balance
title: The Mobile
story: You're one. Christmas. The mobile over your crib hangs crooked, and you can just reach it.
left: ◀
left.name: Slide the knot left
right: ▶
right.name: Slide the knot right
wire: Wire {n}
keys: 1 or 2 picks a wire. Arrows slide its knot. Or drag a wire.
level.1: The top wire hangs level.
level.2: The little wire hangs level.
hint: Heavy things want the knot closer.
done: Level. It turns, slow. From the doorway: "Look at him. Balancing everything already."
# What the picture shows, for screen readers: crooked, then level and turning.
picture: Over a crib, a mobile in black wire hanging crooked: a red disc, a yellow paddle and a blue moon, their shadows on the wall, and two small hands reaching up
picture.done: The same mobile, hanging level and slowly turning, its shadow turning with it on the wall

[playroom]
# Regis's childhood memory, played as a castle battle with toy blocks, after Neopets'
# Castle Battles. You and the kid take turns firing one cannonball each. Knock the other side's
# treasure chest over, or off its red square, to win. It is a first draft of the storybook's
# childhood flashback: somebody tells him to be nice, and grown-up Regis looks back on it.
kind: Castle battle
title: The Playroom
story: You're small again, in a clip-on gold tie. Two block castles face off across the rug, a kid in a paper crown behind the far one.
first: Your shot: knock the kid's treasure chest over, or off its red square.
again: Your shot.
keys: Aim with the arrow keys or W A S D. Hold Space, then let go to fire.
fire: Fire
round: Round {n} of {total}
# After your shot. The kid's turn starts in the same breath.
miss: Thud. Nothing over there moved.
hit: Blocks go flying.
wobble: The kid's chest slides. Nearly!
theirturn: The kid takes aim at your castle.
# After the kid's shot.
theirmiss: The kid's shot goes wide.
theirhit: Your castle takes a hit.
theirwobble: Your chest wobbles. Careful.
# After two misses. From then on the dotted line shows the whole flight.
help: The dotted line now shows the whole flight. High shots drop in over the walls.
# How it ends. A first win adds the coin line, and then every ending goes on with "nice" and "looking":
# the moment somebody told him to be nice, and what grown-up Regis makes of it now.
win: Down goes the kid's chest, and you do a victory dance on the wreckage.
win.coin: Then you help yourself to a lucky coin from inside it.
lose: Down goes your chest. The kid does a victory lap, so you throw a block.
draw: A bell rings for nap time. Both chests are still standing, and you both say you won.
nice: From the doorway, somebody says, "Be nice."
looking: Looking back, you remember thinking that nice was for people who lose. You are not sure you ever stopped.
# Only if the browser has 3D graphics turned off.
nogl: This room needs 3D graphics, and this browser has them turned off.
skip: Skip ahead
skipped: You skip the castle battle. The kid looks relieved.

[flake]
# Between The Playroom and The Star: Regis at seven, the last day before the break. The paper is
# folded into a thin wedge, one twelfth of a snowflake. Tap it to cut (a snip, a hole or a slit),
# then unfold it: every cut comes back twelve times. The wall behind is cut paper, like Matisse's.
# Tuned in FLAKE in index.html.
kind: Drawing with scissors
title: The Snowflake
story: You're seven. Last day before the break. Paper, folded small. Blunt scissors.
tool.snip: Snip
tool.hole: Hole
tool.slit: Slit
unfold: Unfold it
keys: Tap the paper to cut. 1 to 3 change the cut. Unfold after three.
first: abernathy: Small cuts. You can always cut more. You can't cut less.
best: regis.thinks: Mine's going to be the best one.
hint: abernathy: Anywhere. The paper doesn't mind.
# How it came out, by how many cuts.
done.few: A snowflake. Technically.
done.lots: Lace. With blunt scissors.
done.lace: More hole than paper. The best kind.
after: They all go on the window. No two alike. You check anyway.
# What the picture shows, for screen readers.
picture: A sheet of white paper folded into a thin wedge, on a black table, in front of a wall of cut paper: blue with yellow stars, magenta, green leaves
picture.done: A paper snowflake, opened out, every cut repeated twelve times

[star]
# Between The Playroom and the survey show: Regis at eight, lifted up by a pair of big hands to put
# the star on the tree. The hands sway, more as the arms tire. Move the star with the arrows, the
# buttons or the pointer; place it with Space, the button or a tap on the picture. Close enough and it
# goes on, leaning by how far off it was; too far and it slips into the branches. Tuned in TREE in index.html.
kind: Hold steady
title: The Star
story: You're eight. Big hands lift you up to the top of the tree. The star is yours to put on.
left: ←
left.name: Left
right: →
right.name: Right
place: Put it on
keys: Move with the arrows, the buttons or the mouse. Space puts it on.
arms: "Quick, kiddo. My arms."
miss: It slips into the branches. Somebody fishes it out. Again.
done.crooked: It's on. It leans. "Perfect," says somebody below. Nobody ever straightens it.
done.straight: It's on, dead straight. "Perfect," says somebody below.
# What the picture shows, for screen readers.
picture: Up close to the top of a Christmas tree in a dim living room, two small hands in striped pyjama sleeves holding a gold star over the swaying tip
picture.done: The top of a Christmas tree, lights twinkling, a gold star on the tip with a fiery comet's tail like the star in Giotto's Adoration, and the wall behind turned Giotto's deep blue, scattered with gold stars

[survey]
# Between the Playroom and FriendScape: Regis at nine, on the living-room carpet, playing along with
# Monty Silver's survey show on TV (the same Monty as in The Warm-Up). Monty asks his question ("ask");
# the board hides five answers, and you guess from eight. How many people said each one is in
# SURVEY in index.html, and {n} in a "found." line is that number. The three nobody said each have
# a "wrong." line and are a strike; after three, Monty turns the rest of the board over himself.
# The picture is drawn by surveySvg() in index.html; "picture" and "picture.done" describe it.
kind: Play along
title: Ask a Hundred
story: The tree lights blur into a TV. You're nine, sitting too close. Monty Silver asked a hundred people a question. Guess what they said.
start: Turn it up
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
ask: monty: We asked a hundred people: what makes a good party?
keys: Guess: tap an answer, or press 1 to 8.
# The five on the board, top to bottom, then the three nobody said.
answer.friends: Friends
answer.food: Food
answer.music: Music
answer.games: Games
answer.decorations: Decorations
answer.winning: Winning
answer.prize: A big prize
answer.money: Money
found.friends: monty: Friends! Number one. {n} people said it, and I bet the rest were thinking it.
found.food: monty: Food! {n} people. I'd have said it first.
found.music: monty: Music! {n} people. Somebody always brings a guitar.
found.games: monty: Games! {n} people. The kind where everybody gets a turn, I hope.
found.decorations: monty: Decorations! {n} people. Paper chains count.
wrong.winning: A big red X. "Winning? Not one person." You frown at the TV. Winning is the whole point.
wrong.prize: A big red X. "A prize, at a party? What kind of parties do you go to, son?" He's not talking to you. It feels like he is.
wrong.money: A big red X. The audience goes "ooh." You decide the hundred people are wrong.
# How it ends: "clear" if you found all five, "out" after three strikes. Then "score", then "signoff".
clear: The whole board, and you got every one. Both arms in the air.
out: Three strikes. Monty turns the rest of the board over himself.
score: {n} points. Nobody's keeping score but you.
signoff: You stand up, hold your hairbrush like a microphone, and say his sign-off with him: "Drive home safe, and be kind to somebody."
picture: A living room at night. A kid in striped pajamas sits on the carpet much too close to a wooden TV set, where Monty Silver stands beside a board of five answers. A crayon drawing lies beside him
picture.done: A living room at night. A kid in striped pajamas stands in front of a wooden TV set, holding up a hairbrush like a microphone. A crayon drawing lies on the carpet
# A look around the living room: tap the lamp, the picture, the TV's knobs or the drawing (SURVEY.hots
# in index.html). A look doesn't count as a guess.
at.lamp: The lamp stays low on Saturdays, so you can stay up for Monty.
at.photo: A house at the top of a field, and a girl in the grass looking up at it. It came with the frame.
at.knobs: Two knobs. Nobody touches the channel during Ask a Hundred. That's a rule. You made it.
# Tap the knobs a second time, then a third.
at.knobs.again: Click. A man in a gold suit and a crown: "Jackpot King Moving and Storage!" Click. Back to Monty, fast. Nobody saw.
at.knobs.done: A rule is a rule.
at.drawing: Your drawing, half done: a man behind a desk, a long table of people. You haven't decided which one is you.

[card]
# Between Ask a Hundred and The Shadow Show: Regis at ten draws a card for the class party, in crayon.
# The drawing is the player's own, and it comes back in the credits' album ("credits.album.card").
kind: A memory
title: The Card
story: Ten. A box of crayons, a sheet of red paper folded in half, and the class party tomorrow.
keys: Pick a crayon, then draw on the card. Or use the arrows and Space, with 1 to 7 for the crayons and the eraser.
crayon: {color} crayon
eraser: Eraser
fold: Fold it
done: Inside, in your best letters: TO EVERYBODY. You didn't want to leave anybody out.
picture: A school desk from above: an open box of crayons, a pink eraser, safety scissors, a glue stick, and a card of red paper folded in half, open to draw on
picture.done: The same desk, the card drawn on and finished with a gold star sticker

[shadows]
# Between Ask a Hundred and FriendScape: Regis at eleven, Christmas Eve, in a power cut. Shadow puppets
# on a bedsheet for three stuffed animals, his first audience. Each "ask" is one toy's request, in
# order (bear, duck, elephant), and its "good" line plays when he makes it. The "animal" lines are the
# four shadows, in the order of SHADOW.animals in index.html. "mixed" is a shadow with the back of one
# animal and the front of another; "whole" is the right shape but not what was asked for.
kind: A memory
title: The Shadow Show
story: Eleven, Christmas Eve, and the power's out. A flashlight, a sheet over two chairs, and your first audience: three stuffed animals.
ask: The bear wants a goose.
ask: The duck wants a rabbit.
ask: The elephant wants a reindeer.
animal: goose
animal: rabbit
animal: dog
animal: reindeer
left: Left hand
right: Right hand
keys: Change a hand to change the shadow: tap, or press 1 and 2.
mixed: Half {back}, half {front}.
# One of these after each "mixed" line, in turn.
shrug: Nobody claps.
shrug: The duck looks away.
shrug: The bear isn't sure.
shrug: The elephant has seen worse.
shrug: Somebody's stuffing creaks.
whole: A perfect {animal}. Wrong animal.
good: The bear doesn't move. He's a bear. You can tell he loved it.
good: The duck falls over. Best review you ever got.
good: The elephant says nothing. Elephants never forget.
sleigh: Then a shadow you didn't make crosses the sheet. Reindeer, a sleigh, gone.
done: The lights come back on. Somebody downstairs cheers. You take a bow anyway.
picture: A dark bedroom in a power cut: a bedsheet pegged between two chairs, a flashlight on the floor throwing a circle of light on it, two small hands in pyjama sleeves making a shadow animal (when it comes out right, for a moment it's a fine paper silhouette, lace cut into it, with curling vines round the light, like a Lotte Reiniger film), and a stuffed bear, a duck and an elephant watching from the front row
picture.done: The same bedroom with the lights back on: the sheet plain and bright, the Christmas tree lit in the corner, and the three stuffed animals still in the front row

[bells]
# After The Shadow Show, before FriendScape: the church bell choir, Christmas Eve. Ring the low or
# high bell as your note reaches the gold line. The tune and the timing are in BELLS in index.html.
kind: Ring on time
title: The Bell Choir
story: Twelve. The church bell choir, Christmas Eve. Two bells, twelve notes. Don't think about the twelve notes.
go: Ready
low: Low bell
high: High bell
keys: Ring as your note reaches the gold line: F for the red one, J for the gold (or the buttons).
done.all: Every note. The director lowers her hands and looks right at you. One nod.
done.most: A few notes went missing. The carol didn't mind. Neither did the back pew.
done.few: Your bells stayed quiet most of the night. Somebody's grandpa hums your part, loud.
# What the picture shows, for screen readers: playing, then the last note ringing out.
picture: A church on Christmas Eve: a row of kids in red robes at a bell table, Regis in the middle with a gold tie, a dark rose window behind them that lights up pane by pane, a score scrolling on a long music stand, and the director's raised hands
picture.done: The same church, the last note ringing out: the director's hands down, the choir still holding their bells, and the rose window lit as far as Regis's notes reached

[mmo]
# Right after the Playroom: a memory from Regis's teens, up too late on an old online game, the
# way they looked around 2005: blocky people, a black sky and yellow words over everybody's
# heads. Click the ground to walk there, click a person or a thing to do the first thing on its
# list, and right-click (or press and hold on a phone) for the whole list. The arrow keys turn
# the camera. A newbie is cold: chop a tree, light the logs, and he'll pull your cracker with you.
# North of the ditch is the Wilderness, where the player killer waits.
#
# The players' usernames are in [voices]. What a player types can start with the effects these
# games had, right after the name: a colour (yellow, red, green, cyan, purple, white, flash1,
# flash2, flash3, glow1, glow2 or glow3) and then a move (wave, wave2, shake or scroll), each
# with a colon, like this:   rich: flash1: wave: buying gf
# {you} is your username, just below. {tim} is the newbie's username, from [voices].
kind: Old online game
title: FriendScape
story: Fourteen, 2 a.m., the family computer. A blocky town, strangers yelling, a newbie by the trees. In your bag: an axe, a tinderbox, a cracker. No coins.
username: Final Answer
welcome: Welcome to FriendScape.

# The menus, and the line in the top corner that names whatever you're pointing at.
menu.title: Choose Option
menu.walk: Walk here
menu.talk: Talk-to
menu.trade: Trade with
menu.report: Report
menu.examine: Examine
menu.chop: Chop down
menu.use: Use
menu.light: Light
menu.pull: Pull
menu.cross: Cross
menu.cancel: Cancel
menu.level: (level-{n})
menu.more: / {n} more options
menu.more.one: / 1 more option

# Things in the town and in your bag.
tree: Tree
stump: Tree stump
pine: Christmas tree
fire: Fire
ditch: Wilderness ditch
house: House
cracker: Christmas cracker
axe: Bronze axe
tinderbox: Tinderbox
logs: Logs
inventory: Inventory
friends: Friends
friends.none: Nobody yet.
friends.world: World 1

# What Examine says.
examine.tree: A tree. Perfectly ordinary, and full of logs.
examine.stump: Somebody chopped this tree down. Somebody was you.
examine.pine: The town tree, decked out in every colour the game has.
examine.fire: Warm, crackly and free. The best things in this game are.
examine.ditch: The edge of the Wilderness. Nothing good is on the other side.
examine.house: Somebody's house. The door doesn't open. Hardly any doors here do.
examine.cracker: It takes two people to pull a cracker.
examine.axe: A bronze axe. It has seen better days. So have you.
examine.tinderbox: Useful for lighting a fire.
examine.logs: Logs, freshly cut.

# Answers that come up anywhere.
nothing: Nothing interesting happens.
cant: You can't reach that.
busy: {name} is too busy fishing to answer.
report: Thank you. Someone will look at your report in a year or two.
alone: It takes two to pull a cracker. Click it in your bag, then click a player.
pine.chop: You raise your axe. The whole town gasps. You lower your axe.

# The newbie, {tim}. First he's cold.
tim.cold: tim: hi... im new. its so cold here. do u know how 2 make a fire?
tim.how: You do, as it happens. Chop a tree, then light the logs.
tim.wait: tim: the trees r right there i think. brrr
tim.hands: tim: my hands r 2 cold 2 pull anything :(
tim.trade: tim: i dont have anything 2 trade. i dont even have a fire
# What he types now and then while he's cold.
tim.chat: tim: brrr so cold
tim.chat: tim: does any1 know how 2 make a fire?
tim.chat: tim: hello?? any1??
# Once there's a fire, he comes over to it.
tim.fire: tim: wave: a fire!!! can i sit here?? ty {you}!!
tim.warm: tim: so warm :) i never pulled a cracker b4
tim.hint: He's warming his hands by your fire. Click the cracker in your bag, then click him.

# Chopping and lighting.
chop: You swing your axe at the tree.
chop.logs: You get some logs.
chop.level: Congratulations, you've just advanced a Woodcutting level!
chop.more: You get some more logs.
chop.hint: Logs! Click them in your bag to light them.
light: You crouch down and strike your tinderbox.
light.done: The fire catches, and the logs begin to burn.
light.level: Congratulations, you've just advanced a Firemaking level!
light.taken: There's already a fire here.

# Pulling the cracker.
pull: You each grab an end of the cracker and pull...
pull.bang: BANG! {tim} got the prize: a blue party hat!
tim.hat: tim: flash1: wave: OMG A PARTY HAT!!!!
# Everyone else in town has an opinion about that hat.
crowd: rich: flash1: SELL IT 2 ME. 1 BIL
crowd: doubler: wave: ill double it 4 u!!
crowd: bot: purple: scroll: BUY GOLD!! SELL HATS!!
crowd: pker: bring it wildy ;)
tim.offer: tim: wait. it was ur cracker. u should have it
keep: Keep it, kid
take: Take the hat

# If you let him keep it.
kept: tim: wave: god bless us every 1!!!
kept.friend: {tim} has been added to your friends list.
kept.end: One fire, one newbie, one friend. You've had bigger wins. Not better ones.
# If you take it.
took: You put on the rarest hat in the game. Everyone in town wants to trade you.
took.tim: tim: np! merry friendsmas :)
took.gone: {tim} has logged out.
took.end: The rarest hat in the game, and a crowd who want it. Your head has never felt colder.

# The scroll at the end.
quest.done: Quest complete!
quest.name: You have completed A Cracker for Two!
quest.award: You are awarded:
reward.keep: 1 Quest Point
reward.keep: 1 friend
reward.keep: A warm feeling
reward.take: 1 Quest Point
reward.take: 1 blue party hat
reward.take: A cold head

# The Wilderness, north of the ditch.
wild.warn: WARNING! Past this ditch, other players can attack you. Cross anyway?
wild.go: Cross the ditch
wild.stay: Stay here
wild.stayed: Probably wise.
wild.attack: pker: red: SIT
dead: Oh dear, you are dead!
dead.back: You wake under the Christmas tree with all your things. This game is kinder than most.
dead.taunt: pker: wave: gf

# Everybody else, when you talk to them, trade with them or use your cracker on them.
rich.talk: rich: wave: buying gf
rich.trade: rich: lol ur poor
rich.cracker: rich: i have 6 party hats. still lonely tho
doubler.talk: doubler: flash1: DOUBLING MONEY!! trade me
doubler.trade: You have 0 coins. Doubled, that's still 0.
doubler.cracker: doubler: hand it over, ill pull it 4 u. trust me
doubler.cracker.no: You've met this kind of player before. You've hosted this kind of player.
pker.talk: pker: 1v1 me wildy
pker.trade: pker: trade? meet me past the ditch
pker.cracker: pker: wildy. now. bring the cracker
bot.talk: bot: purple: scroll: CHEAP GOLD!! FAST DELIVERY!!

# What the town types while you play, one line every few seconds, in this order.
chat: rich: wave: buying gf
chat: doubler: flash1: Doubling money!! trade me
chat: bot: purple: scroll: CHEAP GOLD! 10K FOR 1 DOLLAR!
chat: pker: glow1: 1v1 me wildy
chat: rich: lol ur all poor
chat: doubler: wave2: TRUST ME!! 100% LEGIT
chat: bot: purple: scroll: BEST PRICES! TRUST US!
chat: rich: red: selling nothing. buying friends
chat: pker: cyan: shake: sit

[mixtape]
# Between FriendScape and The Warm-Up: Regis at sixteen tapes the Friday night radio countdown. Hold
# Record while the songs play, let go when the DJ talks. The ending is "clean", "talky" or "thin"
# (MIX in index.html says where the lines fall), then "after". "label" is written on the cassette.
kind: A memory
title: The Countdown
story: Sixteen, Friday night, the radio countdown. Tape the songs. Not the DJ.
start: Turn it on
record: Record
keys: Hold Record, or hold Space, while a song plays.
clean: Three songs, not one word of DJ. A perfect tape.
talky: You got the songs. You got the DJ too, more than once.
thin: Mostly hiss. There's a song in there somewhere.
after: Years later, the DJ's bits are the ones you rewind to.
label: FRIDAY MIX
picture: A teenager's bedroom at night: a boombox on the desk with a blank tape in the deck, a poster of Monty Silver's game show on the wall, a streetlight outside the window, and a strip along the desk showing the songs and the talking coming up on the radio. While a song plays, coloured shapes drift up off the speakers, like a Kandinsky: yellow triangles, blue circles in circles, red zigzags
picture.done: The same bedroom, the countdown over, and the tape in the deck labelled FRIDAY MIX

[warmup]
# Between FriendScape and The Pilot: Regis at nineteen, the kid with the signs at somebody else's
# game show. Monty Silver says a line, and you hold up the sign that tells the audience what to do:
# Applause, Laugh, Aww or Quiet. Each "line" goes with the "cue" in the same place, which is the
# right sign for it (applause, laugh, aww or quiet). "right." and "wrong." lines are what the room
# does when you hold up that sign at the right or the wrong moment. The picture is drawn by
# warmupSvg() in index.html.
kind: The sign kid
title: The Warm-Up
story: Nineteen, crouched out of shot on Monty Silver's show with an armful of signs. Your job: tell four hundred people what to feel.
# Added to the story after Ask a Hundred ([survey]).
survey: You know this show by heart. You used to answer it from the living-room carpet.
start: Places
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
sign: Applause
sign: Laugh
sign: Aww
sign: Quiet
keys: Hold up a sign: tap it, or press 1 to 4.
line: monty: Good evening, and welcome to the show!
cue: applause
line: monty: My wife says I should get a real job. I said, honey, I ask questions for a living. She said, then ask yourself why you're still here.
cue: laugh
line: monty: Our first contestant drove nine hours with her grandmother. Grandma turns ninety-one today.
cue: aww
line: monty: Sixty seconds. One question left. Here it comes.
cue: quiet
line: monty: That is... correct!
cue: applause
line: monty: And that's all the time we have. Drive home safe, and be kind to somebody.
cue: applause
right.applause: The room roars right on cue.
right.laugh: Four hundred people laugh at once. It sounds like a wave hitting a pier.
right.aww: Four hundred people go "aww," softly, like one very large grandmother.
right.quiet: So still you can hear the lights hum.
wrong.applause: Applause. Monty's smile doesn't move, but his eyes find you.
wrong.laugh: The room laughs. Nothing was funny. Monty waits it out like weather.
wrong.aww: "Aww." Nobody knows why, least of all Monty.
wrong.quiet: Dead silence. Monty's line hangs there with nobody to catch it.
# After the last line, by how many signs were right: five or six, three or four, or fewer.
end.great: The floor manager takes the signs. "Kid, you weren't watching Monty. You were watching them. That's a host's trick."
end.ok: The floor manager takes the signs back. "Not bad. Stop watching Monty. Watch them."
end.bad: The floor manager takes the signs back. "Never mind Monty. Watch the people. They'll tell you what they need."
# Always last.
farewell: Monty claps your shoulder on the way past. "You've got a face for this, kid. Somebody should put it on camera."

[chairs]
# Between The Warm-Up and Five Minutes to Air: Regis at twenty throws the first Friendsmas in his
# apartment, and they play musical chairs. "got" then "out" when a friend is left standing; "gave"
# when the friends beat him to every chair and one gives up a seat. After CHAIRS.rounds in
# index.html, one chair and "pile".
kind: A memory
title: The First Friendsmas
story: Twenty. Your apartment, six friends, six chairs. You put the record on.
start: Drop the needle
sit: Sit!
keys: When the music stops, sit: tap, or press Space.
early: Too soon. Everybody laughs. Keep walking.
got: You got a chair.
out: Somebody's out. They cheer from the couch.
gave: No chairs left. Somebody stands up: "Sit. You're the host."
round: The record goes back on. One less chair.
again: Next round
lastgo: Last round
pile: One chair left. Everybody piles on anyway. Nobody's out at Friendsmas. That was the rule. You made it up.
picture: A small apartment at Christmas, painted like Matisse's Harmony in Red: a red wall covered in blue vines, an ochre floor, a poster of Matisse's Dance taped up, string lights, a little tree, snow at the window, a record player on a milk crate, a couch, and a row of kitchen chairs with Regis at twenty and six friends walking round them
picture.done: Seven people piled onto one kitchen chair in a small apartment, grinning, as a camera flash goes off

[knot]
# Between The First Friendsmas and The Rehearsal: Regis at twenty-one. Joy gives him a gold tie for
# his show and shows him the knot, then it's his turn: the steps in her order, with the arrow keys or
# the buttons. A wrong step makes a bow. The steps are KNOT.steps in index.html.
kind: Follow the steps
title: The Knot
story: Twenty-one. Joy hands you a long thin box. Inside, a gold tie. "For your show."
watch: joy.neutral: Watch my hands.
say.over: Over.
say.under: Under.
say.up: Up.
say.down: Down through.
turn: joy.neutral: Your turn.
over: Over
under: Under
up: Up
down: Down through
keys: Arrow keys or the buttons, in her order.
bow: It's a bow. Joy laughs. "Watch again."
done: joy.neutral: There. Now you look like you.
# What the picture shows, for screen readers.
picture: Looking down at a white shirt collar and a brown corduroy jacket, on what looks like a page of Leonardo's notebooks, sepia studies of a hand and of the knot in the margins, notes in mirror writing, a gold tie draped round the neck, and a pair of hands in black sleeves showing how to knot it
picture.done: Looking down at a white shirt and a brown corduroy jacket with a neatly knotted gold tie

[rehearsal]
# Between The Knot and The Cue Cards: Regis at twenty-two, the night before his first
# show, at the bathroom mirror. Hold Pause (or Space) after "Is that your..." and let go for
# "...final answer?". The tap drips once a beat; REH.just drips is the pause that lands, and then
# his reflection answers. Tuned in REH in index.html.
# Tucked into the mirror's frame: under the TV listing for Monty Silver's show, its time (tiny),
# and a note in red crayon that isn't his.
clip: WEEKNIGHTS 7:30
note: PAUSE.
kind: Hold and let go
title: The Rehearsal
story: Twenty-two, the night before your first show. Your bathroom mirror. You've got the question. You need the pause.
hold: Pause
keys: Hold Pause (or Space) after the first half. Let go for the rest.
start: regis: Is that your...
end: regis: ...final answer?
rush: Too quick. It sounds like a receipt.
close: Closer. Hold it longer.
over: Nearly. A beat too long.
long: Too long. The contestant has gone home.
just: The tap drips. Your reflection leans in, and answers: "Yes."
done.just: You switch the light off. You'll say it that way for thirty years.
done.close: Good enough. You'll find the rest on air.
# What the picture shows, for screen readers.
picture: A small tiled bathroom at night: a bare bulb over a mirror, and in the mirror a young man in a brown suit and a gold tie, leaning on the sink. Tucked into the frame: a photo of Monty Silver, a strip torn from the TV listings, and a note in red crayon that says PAUSE. The tap drips
picture.done: The same bathroom, the bulb steady, the young man in the mirror smiling

[cuecards]
# Right before The Pilot: Regis at twenty-two, five minutes before his very first show, drops the
# six index cards with his opening on them down the church basement's stairs. Put them back in
# order: the right card is read out with its "read." line. A card picked too soon gets its "early."
# line (the card just before it is always still on the floor then), and "after" names that card.
# The order is in CUE in index.html; the picture is drawn by cueSvg().
kind: Put them in order
title: Five Minutes to Air
story: The next night, five minutes to air, your opening on six index cards. You miss the bottom step. The cards go everywhere.
start: Pick them up
# The fall, as a painting over the room until you start: its label, in the corner.
painting: Cue Cards Descending a Staircase
painting.note: Oil. The bottom step. Five minutes to air.
ask: Which card comes first?
keys: Tap the card that comes next, or press 1 to 6.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
# What is written on each card, in the right order. Keep them short.
card.hello: HELLO!
card.name: WHO I AM
card.place: WHERE WE ARE
card.prizes: THE PRIZES
card.wheel: THE WHEEL
card.meet: MEET THEM
read.hello: regis: Good evening, and welcome to the very first show!
read.name: regis: I'm your host, Regis. Yes, that's my real name.
read.place: regis: Live from a church basement, brought to you by the coffee urn in the corner.
read.prizes: regis: We've got fabulous prizes tonight. I made them myself.
read.wheel: regis: And it all comes down to the wheel. Every spin wins. I checked.
read.meet: regis: So let's meet tonight's contestants!
# Read too soon. The first card is never too soon, so it has none.
early.name: To the folding chairs: "I'm your host, Regis." You didn't even say hello.
early.place: To the folding chairs: "Live from a church basement!" They don't know who you are yet.
early.prizes: To the folding chairs: "Fabulous prizes!" They don't know where they are yet.
early.wheel: To the folding chairs: "It all comes down to the wheel!" For what? You haven't mentioned prizes.
early.meet: To the folding chairs: "Let's meet the contestants!" Playing what? The wheel comes first.
after: The card that says {card} comes right before it.
# Tap around the basement at any time.
at.door: Upstairs, people stamp snow off their boots. Your first audience.
at.clock: The basement clock runs a little fast. You hope.
at.onair: ON AIR. Your roommate wired it to a light switch. Not on yet.
at.chairs: Folding chairs, set out by hand. The bedsheet banner is rolled up underneath, still wet.
at.urn: The coffee urn gurgles. Tonight's sponsor, and it has no idea.
# The ending: "done", then "clean" if nothing was read too soon, or "mixed" with how many were.
# Then "call", from the top of the stairs.
done: Six cards, back in order, back in your hand.
clean: Not one out of order. Your hands are shaking anyway.
mixed: {n} cards read out of order to the folding chairs. They won't tell.
mixed.one: One card read out of order to the folding chairs. They won't tell.
call: Your roommate leans over the rail: "Thirty seconds! And your tie's crooked."
picture: A church basement before a show: wooden stairs down from a lit doorway, a row of folding chairs, a coffee urn in the corner, a clock at five to eight, and six index cards scattered across the floor around a young host in a brown suit
picture.done: The same basement at eight o'clock, with every index card picked up and back in the young host's hand

[pilot]
# Right after FriendScape: Regis at twenty-two, hosting the first night of his very first show on a
# local cable channel, in a church basement. It's the storybook's mirror: who he was before the
# money, when he hosted because he loved the room. The picture is drawn by pilotSvg() in index.html.
# Three contestants get one spin each: hold Spin (or Space) while the power bar rises and falls, and
# let go. More power spins it further. The story shows first, then "start".
kind: Prize wheel
title: The Pilot
story: Your first show, in a church basement. The prize wheel is a pizza box on a broom handle. You painted it yourself.
# After the story, only if Regis held up the signs in The Warm-Up: "read" if five or more were right, "learn" if not.
signs.read: Nobody down here holds up signs. You don't need them.
signs.learn: Nobody down here holds up signs. Watch the folding chairs, like the floor manager said.
# After Five Minutes to Air, this comes instead of "story": he's already down the stairs.
story.cards: Thirty seconds later the red light comes on. The prize wheel is a pizza box on a broom handle. You painted it yourself.
start: Roll camera
banner: SPIN TO WIN!
# What the picture shows, for screen readers: while the camera rolls, and after.
picture: A church basement made up as a TV studio: a hand-painted prize wheel on a broom handle, a young host in a brown suit and a gold tie, a cardboard podium, a camera with a red light, and five people watching
picture.off: The same basement after the show: the camera's red light is off, and the podium is empty
# The wedges, as painted on the wheel. Keep them short. Their order round the wheel is in PILOT in
# index.html. SPIN AGAIN gives the same contestant another go.
wedge.pie: PIE
wedge.five: $5
wedge.hug: HUG
wedge.again: AGAIN!
wedge.song: SONG
wedge.car: NEW CAR
wedge.box: BOX?
wedge.high5: HIGH 5
# The three contestants, in order: "name" goes on the podium's name card and in the lines below as
# {name}, and "intro" is how you bring each one on.
name: Mrs. Abernathy
name: Gus
name: Tess
intro: regis: Our first contestant drove here through the snow with her hazards on. Mrs. Abernathy!
# After The Snowflake ([flake]), this comes instead of the first intro.
intro.teacher: regis: Our first contestant taught me scissors in second grade. Mrs. Abernathy!
intro: regis: Our second contestant didn't show, so please welcome the church janitor. Gus, everybody!
intro: regis: And our last contestant is eight, standing on a phone book. Tess!
spin: Spin
keys: Hold Spin (or Space), and let go when the bar looks right.
spinning: Round and round it goes...
# After about 25 seconds with no spin (PILOT.hintAfter in index.html).
hint: Your roommate, the floor manager, holds up a cardboard sign: SPIN THE WHEEL.
# Where the wheel stops. The first line plays the first time a wedge comes up, and the second line
# any time after that.
pie: The pie! It's your dinner. {name} holds it up like a trophy.
pie: No second pie. You promise {name} one by Tuesday, and write it on your hand.
five: Five dollars from your own wallet, the last bill in there. {name} folds it like it's a hundred.
five: Your wallet's empty. {name} gets an IOU on a napkin.
hug: {name} wins a hug, and you give a good one. Behind the camera, somebody sniffles.
hug: Another hug. Nobody ever complained about a second hug.
again: Spin again! You painted the wheel, so it's the law.
again: Spin again, again. The audience counts it down.
song: {name} wins a song. You sing it badly. {name} joins in at the end.
song: Another song. You only know the one, so you sing it slower.
car: A new car! A toy one, with a bow. {name} drives it across the podium.
car: Another new car. Same toy car. {name} doesn't mind.
box: The mystery box! Inside, a note in your handwriting: YOU WERE GREAT.
box: The mystery box again. The second note says YOU WERE GREAT TOO.
high5: {name} wins a high five. Under the paint it said BANKRUPT. Nobody goes home with nothing.
high5: Another high five. The whole audience gets in on it.
# What each contestant takes home, for the credits.
won.pie: a pie
won.five: five dollars
won.hug: a hug
won.car: a toy car
won.song: a song
won.box: a note in a box
won.high5: a high five
next: Next contestant
wrap: Wrap the show
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
# The end of the show. Each line plays with one tap, and the last one ends the room.
end: regis: That's our show! Thanks for coming out in the snow. You all won. Goodnight!
end: The red light clicks off. Nobody got rich tonight. Everybody went home with something.
end: regis.thinks: I gave away my own dinner. I forgot I used to do it like that.

[dance]
# Between The Pilot and The Blizzard Show: Regis's wedding night, after the band has gone home. A music
# box plays a waltz (DANCE in index.html, an original tune) and he dances with Joy. Almost no words on
# purpose: step on the ONE of each bar as the gold ring closes in. "done" and "after" end it.
kind: A memory
title: The First Dance
story: Your wedding. The band has gone home. One music box, one dance.
start: Wind it up
step: Step
keys: Step on the ONE, as the ring closes: tap, or press Space.
done: The music box winds down. She doesn't let go yet.
# After "done", if most of the steps landed: they float as they dance, a little higher with every step.
float: Somewhere in there your feet left the floor. Neither of you noticed.
after: Years later, you bought her a gold one. It played a different song.
picture: An empty ballroom at night: a tall window with snow outside, a wedding cake on a table, a music box on the floor, and Regis and Joy dancing in a pool of warm light
picture.done: The music box has stopped. Regis and Joy stand still in the light, her head on his shoulder

[seating]
# Right after The First Dance: Regis at thirty, his turn to host Friendsmas. Seven guests behind a
# long table, each with one wish ("note"), said when you tap them. Swap two by tapping both. "left"
# counts the guests still unhappy, then one of their notes; "done" when everybody's happy.
kind: A memory
title: The Seating Chart
story: Thirty. Your turn to host Friendsmas, and the seating chart is a mess.
keys: Tap two friends to swap their seats.
note.joy: Joy: "By the kitchen door. You'll need a hand."
note.yellow: Yellow: "Window seat, or I'm leaving."
note.blue: Blue: "Next to Yellow. Obviously."
note.sky: Sky: "Dead center. I want to hear everything."
note.red: Red: "Not next to Green. We're not talking."
note.green: Green: "Not next to Red. We're not talking."
note.purple: Purple: "Anywhere but next to Blue. The puns."
host.label: You, with the clipboard
host: Your name isn't on the chart. You're the host. Somebody has to carry the gravy.
left: {n} still unhappy.
left.one: One still unhappy.
done: Everybody's happy. Seven chairs. You count them twice. Hosts stand. You made that rule up too.
# Then this: the room has turned into Leonardo's Last Supper, with Sky in the middle.
done.center: Sky, dead center, the window glowing behind like a halo. Insufferable.
# After The Mobile ([mobile]), under "done".
done.mobile: regis.thinks: Everything balanced. Everyone but me.
picture: A dining room set for Christmas: seven friends behind a long table with a turkey and two candles, a window at one end, a kitchen door at the other, and Regis standing at the window end with a clipboard
picture.done: The same table, painted now like Leonardo's Last Supper: the walls fall back toward the middle seat, dark hangings down both sides, three windows with blue hills behind, the middle one right behind Sky. The candles are lit and every friend is smiling, and Regis stands at the end with the gravy, the only one without a chair

[corpse]
# Right after The Seating Chart, the same night, before The Contract: after dinner, the Surrealists'
# parlour game. You draw the head (four choices), the paper is folded so nobody sees it, Joy draws the
# body, Sky the legs, then you unfold it. "drew" is said with the head you picked ({head}, lower case);
# "done." is the line for that head, then "after". The drawings are in corpseSvg() in index.html.
kind: Exquisite corpse
title: The Exquisite Corpse
story: After dinner, Joy folds a sheet of paper in three. "Exquisite corpse. You do the head. No peeking."
keys: Pick a head (1 to 4), or draw one yourself (5).
head.face: Your face
head.tv: A TV
head.trophy: A trophy
head.mic: A microphone
# Or draw it yourself: "draw.how" says how, then Done or Clear; "drew.own" once it's folded under.
head.draw: Draw it yourself
draw.how: Draw a head in the top third, with your finger or the mouse. It's getting folded under anyway.
draw.done: Done
draw.clear: Start again
drew.own: Joy folds it under before you can fix the ears.
drew: You draw {head}. Joy folds it under before you're done.
fold: Joy does the middle, tongue out, her arm round the paper like it's a test.
fold2: Folded again, over to Sky. Sky is already laughing.
ready: Three folds. Nobody has seen the whole thing.
unfold: Unfold it
done.face: Your face, Joy's suit, Sky's legs. Three people, one guy. It's you.
done.tv: A TV on top. Underneath, your suit, your gold tie, your legs mid-kick. They drew you anyway.
done.trophy: A trophy on top. Underneath, your suit and your tie. Somebody's in there.
done.mic: A microphone on top. Under it, the rest of you. They know who holds it.
done.draw: Your scribble on top. Under it, your suit, your tie, your legs mid-kick. They knew who it was.
after: regis.thinks: I drew the top. They drew the rest. Sounds about right.
# What the picture shows, for screen readers.
picture: The friends' table after dinner, from above: dessert plates, a coffee cup, a candle stub, and a sheet of paper folded in three, a pen lying on it
picture.done: The same table, the paper opened out: a head on top, a purple suit and gold tie in pink-pencil hatching in the middle, and two dancing legs in striped socks in blue felt pen at the bottom

[contract]
# Between The Seating Chart and Dead Air: the moment it turned. Thirty-one, and the network wants
# the Christmas special, live, every year, on Friendsmas night. It plays as a comic page, four
# panels. In the third you pick what he says ("say", in order, and the boss's "reply" to each);
# in the fourth you hold Sign. It can't be changed: he signed. Tuned in CONTRACT in index.html.
kind: Comic
title: The Contract
story: Thirty-one. The network's top floor. They want you for the Christmas special.
caption.1: Thirty-one. The top floor.
exec: The Christmas special. Live. Every year. Name your price.
caption.2: Meanwhile, in your pocket...
# What the phone's little screen says.
screen: FRIENDSMAS
buzz: BZZT!
phone: The phone in your pocket buzzes. It's Friendsmas night. They're setting a place.
ask: He's waiting. What do you say?
say: Any night but that one?
say: Double it.
say: Where do I sign?
reply: "It's live, kid. That night is the show."
reply: "Done." He doesn't blink.
reply: He smiles. The pen slides across.
next: Next panel
keys: Next panel, or Space.
sign: Sign
signkeys: Hold Sign, or hold Space.
think: Just this once.
done: It wasn't once.
# What the picture shows, for screen readers.
picture: A comic page in four panels, all thick lines and printed dots: a network boss behind a big desk, a phone buzzing in a purple pocket, Regis sweating in his gold tie, and his hand signing a contract

[deadair]
# After The Seating Chart, before The Blizzard Show: the Christmas special, live, with the
# teleprompter dead. Each press of Say something plays the next "fill" line and resets the quiet.
# Say nothing, and the "stage" lines come in order as the quiet grows. "card" comes with the third
# fill. The timing is in DEAD in index.html.
kind: Say nothing
title: Dead Air
story: The Christmas special, live. The teleprompter just went dark. Forty-five seconds to the break.
# After The Contract ([contract]), this comes instead of "story".
story.contract: The first Christmas special, live, on Friendsmas night. The teleprompter just went dark. Forty-five seconds to the break.
say: Say something
keys: Press Say something (or Space). Or don't.
fill: regis: And we're back!
fill: regis: What a crowd tonight!
fill: regis: Don't touch that dial!
fill: regis: Folks, folks, folks.
fill: regis: Isn't this something?
fill: regis: Happy holidays from all of us here!
card: The floor manager holds up a card: BREATHE.
stage: A cough.
stage: Snow, landing on the roof.
stage: A kid in the front row waves at you.
stage: They turn to each other.
stage: Somebody laughs. A real one.
done.quiet: Break. Fourteen seconds of dead air, your longest ever. Nobody remembers the show. Everybody remembers that.
# After a quiet break, under "done.quiet": John Cage's silent piece runs four minutes thirty-three seconds.
done.cage: Not quite four minutes thirty-three. A start.
done.filled: Break. You filled every second. Nobody will remember a word of it.
# What the picture shows, for screen readers: on air, then at the break.
picture: A TV studio, live: Regis behind a desk in a spotlight, a dark teleprompter, a camera with its red light on, a countdown on a monitor, and an audience in the dark
picture.done: The same studio at the break: the camera's red light off, the audience turned to each other, talking

[blizzard]
# Between The Pilot and The Big Board: Regis at thirty-four, show number five hundred, on the night
# of a blizzard. The loading door is stuck open and snow ices over one word of each line on the
# teleprompter. "line." is the line, with {word} where the ice is; "word." is the right word, and the
# two "fake." lines are the words the ice makes it look like. Pick before the line scrolls away.
# "said" is how a line is read out, with {line} the line and the picked word in it. The right word
# gets its "good." line; a fake gets the "oops." line in the same place as that fake. Too late
# plays the next "late" line. The order of the lines is BLIZZ in index.html.
kind: Read the prompter
title: The Blizzard Show
story: Show five hundred. A blizzard, three people in coats, the loading door stuck open. Snow is icing over the teleprompter.
start: Roll camera
keys: Pick the word under the ice, or press 1 to 3.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
said: regis: {line}

line.open: Good evening, and welcome to {word} number five hundred!
word.open: show
fake.open: snow
fake.open: shoe
good.open: Three people in coats clap. In mittens, it sounds like two and a half.
oops.open: One of them laughs.
oops.open: The camera operator mouths: shoe?

line.prize: Tonight, one lucky contestant drives home in a brand-new {word}!
word.prize: car
fake.prize: cat
fake.prize: cart
good.prize: The turntable creaks round. Somebody whistles.
oops.prize: Three heads turn to the prize door, hopeful.
oops.prize: The model glances at the car.

line.drive: Our first contestant drove four hours through the {word} to be here.
word.drive: storm
fake.drive: stork
fake.drive: stone
good.drive: She waves from the front row, still in her scarf.
oops.drive: She nods slowly. Maybe she did.
oops.drive: It sounds heroic. She sits up straighter.

line.hand: Let's give her a big {word} of applause!
word.hand: round
fake.hand: mound
fake.hand: hound
good.hand: Three people give it everything.
oops.hand: They clap anyway.
oops.hand: Somewhere a dog barks once, on cue.

line.home: And to everyone watching at home tonight: stay {word} out there.
word.home: warm
fake.home: worm
fake.home: warn
good.home: Out in the dark city, a few thousand TVs, still on.
oops.home: You hold the smile.
oops.home: It comes out like a weather alert. It is one.

line.break: We'll be right {word} after these messages!
word.break: back
fake.break: black
fake.break: bark
good.break: The red light blinks off. A frozen thumbs-up.
oops.break: The red light blinks off anyway.
oops.break: A dog barks back. You have a co-host.

# Tap around the studio at any time. A look doesn't stop the clock.
at.door: Stuck open since the first flake. The snow won.
at.sign: Five hundred, in bulbs. Ordered before the snow.
at.prompter: Frost creeps in with every gust.
at.row: The whole audience. They came anyway.

# Too late: the line scrolls off before you pick. One each time, in order.
late: Gone. You fill it with a weather joke.
late: Gone again. The front row cheers anyway.
late: You make up the rest. It comes out warmer.
late: Lost to the ice. You just talk, like in the church basement.
late: You wing it. Nobody at home can tell.
late: You say goodnight in your own words.

done: Show five hundred is over. The snow has stopped.
clean: Every line, right through the ice.
mixed: The ice got {n} lines. The three in coats will tell it for years.
mixed.one: The ice got one line. The three in coats will tell it for years.
call: Your old roommate, still your floor manager, wipes the prompter with a sleeve. "Same time next week."
picture: A TV studio in a snowstorm: a 500 sign in bulbs, a loading door stuck open with snow drifting in and a goose sheltering in it, the host at centre stage with snow on his shoulders, a camera with its teleprompter glass icing over, and three people in coats in the front row
picture.done: The same studio after the show, the camera's red light off and the snow settled on the floor

[bigboard]
# Right after The Pilot: the thousandth show, years later, at the very top. Twelve tiles on the Big
# Board hide six prizes: turn over two at a time to find the pairs. A miss costs nothing. Each pair
# found plays its prize's line, which is the prize and then the night it cost. The last pair plays
# its line and then "done". The prize pictures and the order of things are in MATCH in index.html.
kind: Match
title: The Big Board
story: Your thousandth show, the whole country watching. Behind you, the Big Board: twelve tiles, six prizes. Match them all and they're yours.
keys: Turn over two tiles at a time and find the pairs.
# The tiles, for screen readers: {n} is the tile's number. Then each prize's name, once it shows.
tile: Tile {n}
name.car: New car
name.trip: Trip for two
name.tv: Big-screen TV
name.watch: Gold watch
name.sofa: Living room set
name.trophy: Trophy
# What the picture shows, for screen readers: while you play, and once the board is clear.
picture: A glitzy TV studio: Regis at a gold podium marked 1000, under a spotlight, beside a big board of twelve numbered tiles, with the audience in the dark
picture.won: The same studio with every prize on the board turned over, printed on bright pop-art colours like a wall of silkscreens, the last column gone grey, the lights round it flashing, and every seat in the audience empty
picture.fan: The same studio with every prize turned over in bright pop-art colours, the last column gone grey, the lights flashing, and the seats empty but one: an old woman in a cardigan, lit up at the back
# A miss turns the tiles back over. These take turns.
miss: No match. The tiles flip back.
miss: The audience groans, right on cue.
miss: Not that one. You know this board better than most people's birthdays.
# One line per prize, when its pair is found.
car: A new car! It taped the night you were supposed to drive everyone to the lake. They took the bus.
trip: A trip for two! That one taped on a friend's birthday. Your assistant signed the card.
tv: A big-screen TV! You watched yourself on it that Christmas, alone.
watch: A gold watch! Perfect time. You were still late to everything that wasn't a show.
sofa: A living room set! Eight chairs. Nobody ever sat in them.
trophy: The trophy! Best Host, five years running. You thanked everyone in the business, and nobody else.
# Then this, if you played The Pilot tonight: {name} is its first contestant.
fan: A light finds one person at the back, still clapping. {name}, from your first show. She came to all thousand. You never looked up.
# After The Blizzard Show too, this comes after "fan".
fan.storm: Even the blizzard. She was the one in the red hat.
done: The board is clear. You won everything. You turn to tell somebody, and the stage is empty. Every prize cost a Friendsmas.

[portrait]
# Between The Big Board and The Rerun: the thousandth show, and a portrait for it, by a painter who
# only paints in Cubism. Tap a part of his face to turn it: from the front, from the side, or broken
# into a shape. Unveil it any time. The ending is by how many parts aren't from the front: "flat"
# (none), "some" (one to three) or "all" (four or more). Tuned in CUBE in index.html.
kind: Sit still
title: The Portrait
story: The thousandth show. The network hired a painter for your portrait. She only paints in Cubism.
# The newspaper stuck on the canvas.
paper: SHOW 1000
first: painter: Good. Now the other side of you.
more: painter: Keep going. I've never seen so many sides of one man.
unveil: Unveil it
keys: Tap a part of your face to turn it. Or arrows, then Space.
done.flat: It looks exactly like you. Nobody looks twice.
done.some: A bit of you from the side. People lean in.
done.all: You, from every side at once. The first one that looks like you.
# What the picture shows, for screen readers: being painted, then finished.
picture: A Cubist portrait being painted: a host in a purple suit and a gold tie, his face in flat planes, a scrap of newspaper and a microphone in pieces behind him
picture.done: The finished Cubist portrait, in a gold frame

[rerun]
# Right after The Big Board: two old TVs on a cart, one playing The Pilot ([pilot]) and one the
# thousandth show ([bigboard]), set up the same way. Tap what changed: there are five, and each
# "found." line plays when you find it, on either screen. Tapping anything else plays the next
# "same" line. After a few misses in a row, the next one left glints and "hint" plays. The picture
# is drawn by rerunSvg() in index.html.
kind: Spot the difference
title: The Rerun
story: Two old TVs on a cart: your first show and your thousandth. Same host, same grin. Tap what changed.
# What the picture shows, for screen readers.
picture: Two old TVs on a cart. On the left, a church basement: a pizza-box prize wheel, a young host in a brown suit, a cardboard podium with a pie on it, a bare bulb, and five people leaning in. On the right, a big studio: a board of lights, the same host in a dark suit and a gold tie, a shiny podium with a little red car on it, a lit APPLAUSE sign, and a crowd too big to make out
# The labels under the two TVs.
tv.first: EPISODE 1
tv.last: EPISODE 1000
status: Found {n} of 5
found.wheel: The wheel. A pizza box you painted, then a board of lights run by nine people you've never met.
found.host: The brown suit is gone. The tie is real gold thread now. The grin is the same grin.
found.prize: The prize. A pie, your own dinner. Later, a car, and nobody looks hungry.
found.light: A bare bulb, then an APPLAUSE sign, so nobody has to watch you to know when.
found.audience: Five folding chairs, leaning in. Then a whole country, and not one face.
# Added to the audience line after The Pilot. {name} is its first contestant.
found.audience.fan: Except one at the back, in her good cardigan. {name}. She's in both.
same: That's the same in both.
same: Same. Some things didn't change.
same: No, that's the same. Look again.
hint: Something on the right catches the light.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
# After the last one: "end", then "choose" and two buttons. The tape he keeps ("kept.") comes back
# at the ending ([ending] "tape.").
end: Both tapes end together. In both, you wave and say, "See you next week!" Only one of you is looking at the people.
choose: Both tapes pop out. There's room in your pocket for one.
keep.first: Take Episode 1
keep.last: Take Episode 1000
kept.first: You take the church basement. Your handwriting on the label. Lighter than you remember.
kept.last: You take the thousandth show. Heavier than it looks. The basement stays in the machine.

[machine]
# Right after The Rerun: home that night, very high up and very quiet. The answering machine has
# seven messages from the friends, one Friendsmas a year. Each "msg" plays in order, and you save or
# delete it. The tape along the bottom of the picture draws each one as long as its words, so keep
# them getting shorter, all but the last. "count" says how many there are, so change it if you add or take one away.
# The picture is drawn by machineSvg() in index.html.
kind: Messages
title: The Answering Machine
story: Home, late. The apartment is very high up and very quiet. On the table, a red light is blinking.
# After The Contract ([contract]), this comes instead of "story".
story.contract: Home, late. Seven Friendsmases since the top floor. On the table, a red light is blinking.
start: Play
count: "You have seven new messages."
msg: "Regis! It's everybody! Friendsmas is Saturday, and you're bringing the wheel. No excuses!"
msg: "Hey, it's us. You missed a good one. The goose got in again. Next year?"
msg: "Saw you on TV. You looked tired. Saturday, if you want."
msg: "Friendsmas is Saturday. Call us back, okay?"
msg: "It's us. Saturday. Same as always."
msg: "Saturday."
msg: "We're still saving you a seat."
save: Save
delete: Delete
keys: Save it or delete it (or press S or D).
end: "End of messages."
# Then one of these, by how many he saved.
saved.all: regis.thinks: Seven Saturdays. I kept every one.
saved: regis.thinks: {n} saved. I don't know what I'm saving them for.
saved.one: regis.thinks: One saved. I don't know what I'm saving it for.
saved.none: "Message deleted," seven times, in exactly the same voice.
# The boy in the red coat, faint in the window glass (only if you tap him; see PEEK in index.html).
peek: In the black glass, behind your reflection: a small boy in a red coat, standing in your living room. You turn. Nobody.
# What the picture shows, for screen readers.
picture: An apartment high above a city at night, painted like a Hopper: a green wall, one hanging lamp throwing a hard wedge of yellow light, and the lamp again in the black window, repeating out over the city. An answering machine blinks red on a low table, and a man stands at the window with his back to the room. Along the bottom, the tape is laid out as seven waveforms, getting shorter, all but the last
picture.done: The same apartment. The red light has stopped blinking
picture.turned: The same apartment. The red light has stopped blinking, and the man at the window has turned round to face the room, his gold tie catching the city light

[darkroom]
# Right after The Answering Machine, the same night. Three prints develop one at a time; pull each
# when it's clear (the timer has a crayon mark). "caption" is said for each print, in order, then
# "good", "pale" (pulled too soon) or "dark" (too late). The pictures are drawn by darkSvg() in index.html.
kind: Develop the prints
title: The Darkroom
story: The machine's light goes out. Your bathroom is a darkroom now, three blank prints by the tray. On the mirror, in red crayon: DEVELOP ME.
start: Develop the first one
pull: Pull it out
next: Next print
keys: Pull it when the picture is clear (or press Space). Somebody marked the timer in crayon.
caption: Friendsmas. Everybody at the table, and a cardboard you in your chair.
caption: The snowball fight. Cardboard you took one to the chest. Somebody taped his arm back on.
caption: Last year. Cardboard you, in a party hat, with his own slice of pie.
good: Sharp as the day it was taken.
pale: Too soon. Faint as a ghost, but it's you.
dark: Too long. It goes dark, then strange, every edge glowing silver. Man Ray would've kept it. You keep it.
done: Three prints on the line, dripping.
end: regis.thinks: They brought me anyway. Every year.
picture: A bathroom turned darkroom under a red safelight: a print coming up in the developer tray, a timer with a crayon mark, DEVELOP ME in crayon on the mirror over Regis's faint reflection, and a line overhead for hanging prints
picture.done: The same darkroom, three prints hanging on the line: the friends at Friendsmas, each with a cardboard cutout of Regis in his place

[still]
# Right after The Darkroom, the same night: the kitchen table, empty. Put four things on it (tap
# them, or 1 to 8; tap again to take one back), then Paint it: it turns into a Dutch still life,
# brown underpainting first, then the colour, the varnish and a gilded frame. "placard" names it,
# with {a} to {d} the four names in the order they went on the table. Three gold things or three warm things decide "verdict".
kind: Still life
title: Still Life
story: Four in the morning. The prints are drying. The kitchen table is empty. Put four things on it.
keys: Tap four things, or 1 to 8. Tap again to take one back.
paint: Paint it
full: The table's full. Take something off first.
glazing: The colour comes up, one glaze at a time.
name.trophy: Trophy
name.coins: Gold Coins
name.watch: Gold Watch
name.mic: Microphone
name.lemon: Lemon
name.pie: Pie
name.photo: Photograph
name.candle: Candle
trophy: Best Host. Heavy. Hollow.
coins: Gold coins. They catch the light. That's their whole job.
watch: A gold watch, for twenty years. It counts.
mic: Your microphone. In the old paintings, this is where the skull goes.
lemon: A lemon, half-peeled. Nobody knows why. It's tradition.
pie: Half a pie. Somebody saved you a slice.
photo: The friends, squinting at a flash.
candle: A candle. Nearly done.
placard: Regis, Still Life with {a}, {b}, {c} and {d}. Oil on kitchen table.
verdict.gold: It glows. It's cold. A museum buys it.
verdict.warm: Nobody would pay for it. It hangs over the friends' couch.
verdict.mixed: Half of it shines. Half of it's warm. People stand in front of it a long time.
# What the picture shows, for screen readers.
picture: A dark kitchen table at night, a rumpled white cloth over one end, light from somewhere up and to the left
picture.done: An old Dutch still life in a gilded frame: four things on a table, glowing out of the dark

[portal.again]
# Back in the portal room. Anything not given here comes from [portal].
story: Back in the portal room, with one socket left to fill. Pick a rune you have not tried yet.

[maze]
# A first-person maze in the style of a 90s PC game. The words painted on the walls
# and on the panel under the view are part of the pictures, so they stay in the code.
kind: 3D maze
title: The Maze
story: The floor tilts. Torch-lit corridors, a low ceiling, everything a bit 1996. Somewhere down here is a way out.
map: Map
keys: Arrow keys or W A S D: walk and turn. Q, E: sidestep. M: map. A controller stick works too.
# A help button appears after a while. Who helps depends on who is with you.
hint: Listen for the portal
hint.cat: Ask the alley cat
hint.pigeon: Ask the pigeon
heard: You hold still. The hum is coming from {where}.
heard.cat: The cat's ears swivel {where}.
heard.pigeon: The pigeon tips his hat {where}. "That way. Probably."
# {where} in the lines above is one of these.
way.ahead: straight ahead
way.behind: back the way you came
way.left: to the left
way.right: to the right
# The five dead ends. Each one is a spot in the maze.
snowman: Dead end. A snowman is standing here. He is also lost.
goose: Dead end. The guard goose is in the way. You decide not to argue.
sign: Dead end. The sign is very clear about it.
painting: A painting of you, gold tie, perfect hair, under studio lights. You don't remember sitting for it. Dead end.
cruel: Dead end, one corridor away from the way out. Cruel.
win: You walk into the swirl. The corridors fold away like a screensaver, and you're at the vault with both shards.

[vault]
# A small, tidy room behind the vault door. Three things to remember, then the mirror.
kind: Story
title: The Vault
story: Both shards click in. The vault swings open on a small, tidy room. Cinnamon. Somebody lives here.
status: Tap around the room. Memories stirring: {n} of 3
status.done: All three memories are stirring. The mirror waits in its wrapping.
tie: A spare gold tie on a hook, still in its dry-cleaning bag.
drawing: A crayon drawing of the Friendsmas table. Every chair has a name but one. You saw it in the maze too.
# Only after Ask a Hundred, added to the end of "drawing".
drawing.kid: You drew tables like this when you were nine. You never picked a chair. You picked the desk.
recipe: A cue card from last Friendsmas: "And the grand prize goes to..." The rest is scorched.
# After Five Minutes to Air, this is added to "recipe".
recipe.cue: Same handwriting as the cards on the basement stairs, only neater.
boxes: Three gift boxes, wrapped with suspicious care. They can wait.
# The prize wheel from Regis's first show ([pilot]), in the corner. It isn't one of the three memories.
wheel: The pizza-box wheel from your first show. Somebody kept it. The high five is still painted over BANKRUPT.
# The Best Host trophy from the Big Board ([bigboard]), on a shelf. It isn't one of the three memories either.
trophy: Your Best Host trophy, polished. Taped under it, in red crayon: BEST AT WHAT?
# The APPLAUSE sign from The Warm-Up ([warmup]), against the wall. Not one of the three memories.
sign: The APPLAUSE sign from Monty Silver's show. You took it home at nineteen and never needed it again.
# Only after The Blizzard Show: a snapshot pinned to the wall by the shelf.
# Only after The Countdown: the tape on the desk. It plays the slow song. "dj" if he taped any talk.
tape: Your Friday Mix, label in marker. Somebody kept it.
# Only after The Bell Choir: the handbell on the floor.
bell: Your high bell. Property of the church. You never gave it back.
tape.dj: The DJ still talks over the good part.
photo: Show five hundred: three people in coats, waving under the 500 sign. On the back: SAME TIME NEXT WEEK.
# The boy in the red coat, crouched behind the boxes (only if you tap his face).
peek: The boy in the red coat is behind the gift boxes, shaking one by his ear. He sees you, puts it back, and is gone.
mirror.wait: A tall mirror, wrapped in silver cloth and roped shut, like a Christo. Not yet. Look around first.
mirror: You untie the rope and the cloth slides off. The man in the mirror is thinner than you remember. See-through at the edges.
# Added to the mirror line when that companion is with you.
mirror.cat: The cat presses against your leg.
mirror.pigeon: The pigeon coughs. "You look like you've seen a ghost."
remember: Remember
# After the flashback: what was he, really? The answer also changes the ending.
who: All those years at the podium. What were you, really?
guest: "The one who wanted a seat at the table."
planner: "The one who always had to win."
bandit: "A showman. The grin stays on."
guest.after: You say it out loud. It feels like setting down something heavy.
planner.after: It comes back. Three boxes, two traps, set by you so nobody could win. You almost remember which is which.
bandit.after: You straighten your tie. The show must go on. There's a lucky mitten in your pocket.

[flashback]
# The memory behind the mirror: last Friendsmas, in four sepia pictures, one line each, one tap each.
title: Last Friendsmas
panel1: Last Friendsmas. The studio lights are hot, and you are where you always are: behind the host's desk.
panel2: Every year you ask the questions. Every year you count their chairs. Never one for you.
panel3: Then they beat you anyway. The confetti came down, and the money went to them.
panel4: The lights went out, and you faded into smoke at the desk.
more: Keep remembering
done: Come back to now
count: Memory {n} of {total}

[stash]
# The grand prize is in one of three gift boxes. The other two are snowball traps.
kind: Pick a box
title: The Stash
story: Three gift boxes. One holds last Friendsmas's grand prize. You rigged the other two. You don't remember which.
green: Green
blue: Blue
plum: Plum
# The gift tag on every box, in the picture. Keep it short: it's tiny.
tag: TO: ME
box: {color} box
pie: The prize!
trap: Snowball trap
nothing: Nothing in the bag helps here. Trust your gut.
# Something in the bag can give away one trap: the button, the label on that box, then what happens.
bell: Ring the jingle bell
bell.mark: It rattles. Trap!
bell.after: You ring the bell. The {box} box rattles back. Something in there is spring-loaded.
memory: Try to remember
memory.mark: You rigged this one.
memory.after: You close your eyes. The {box} box. You remember wiring that one yourself, and feeling clever about it.
# Then, after either: three boxes, one prize, one trap shown, like the old puzzle about the game show doors.
monty: Two boxes left. Monty Silver would get a whole segment out of this.
# Opening a trap.
face: Snowball to the face.
again: Pick again.
win: There it is: a gold envelope marked GRAND PRIZE. Your money, at last.

[ledge]
# The test, between the Stash and the Green Room. The vault floor cracks open on the dark of the
# Void, and whoever has been with Regis goes over the edge: the cat, the pigeon, or, with nobody
# along, the boy in the red coat. One hand isn't enough while the other still holds the GRAND PRIZE
# envelope. Pulling one-handed only lets them slip (they never fall), and the only way on is to
# let go. The story shows first, with the "fall" line for whoever fell; then "reach".
kind: The test
title: Both Hands
story: The envelope is heavy. Heavier than money should be. Then the floor cracks open, down to the dark.
fall.cat: The cat goes over the edge. Claws. Yowling.
fall.pigeon: The pigeon goes over, flapping hard. He can't fly. Never could. That's why he took up cards.
fall.boy: The boy in the red coat goes over and catches the edge. He doesn't call out. He just looks at you.
# What the picture shows, for screen readers: who is hanging on, and afterwards.
picture.cat: The vault floor split open over a dark full of smoke. The alley cat hangs from the edge by its claws, and Regis stands over it holding the gold envelope
picture.pigeon: The vault floor split open over a dark full of smoke. The pigeon hangs from the edge, and Regis stands over him holding the gold envelope
picture.boy: The vault floor split open over a dark full of smoke. The boy in the red coat hangs from the edge, and Regis stands over him holding the gold envelope
# Added once he has let the envelope go: the ceiling as the Sistine Chapel's Creation of Adam.
picture.fresco: Overhead, for a moment, the ceiling is a fresco like Michelangelo's Creation of Adam: his arm in its purple sleeve reaching from one side, theirs from the other, a finger's width apart
picture.after: The vault floor closed up again, with a seam where the crack was and a gold envelope lying by the door
# The buttons.
reach: Reach down
one: Pull with one hand
drop: Let go of the envelope
pull: Pull
# After each one-handed try, in order (the last one repeats). Nobody falls.
slip: You grab with your free hand. The other won't open. It's holding the envelope.
slip: One hand isn't enough. They slip further.
slip: One-handed again. The envelope weighs nothing now. You still can't put it down.
# Letting go, then pulling with both hands. "heave" is said after each pull but the last.
dropped: You open your hand. The envelope falls into the dark and goes up in smoke. This time, it isn't you.
heave: Both hands. You pull, and they come up a little.
# Safe, by who it was. Then "after".
saved.cat: Up comes the cat, all claws and outrage. It sits on your foot. From a cat, that's thank you.
saved.pigeon: Up comes the pigeon in a cloud of feathers. He straightens his hat. "We never speak of this."
saved.boy: Up comes the boy. He smiles for the first time tonight. "You let go of it." Then he's gone.
after: The crack closes. Your envelope lies by the door, flat and light.

[greenroom]
# Regis's dressing room, between the Stash and the Finale. In the mirror he has almost faded away.
# Rub the powder puff over his reflection (or press Powder) to bring him back before the show.
# "step1" and "step2" come in as he fills in, and "done" when he's all there.
kind: Makeup
title: The Green Room
story: Your dressing room. In the mirror, a man with his back to you. On the glass, in red crayon: YOU'RE ON IN FIVE. THEY'LL WANT TO SEE YOU.
powder: Powder
keys: Rub the puff over your reflection, or press Powder.
step1: Some hair. The back of your own head. He won't turn round.
step2: He turns round. The tie. The shoulders. A tired face. Tired shows up on camera.
# After Five Minutes to Air, this comes after "step2".
tie: You straighten the tie without being told.
done: There you are, facing yourself. Solid enough for one more show.

[speech]
# Right after the Green Room: the speech Regis wrote for when he wins, taped to the mirror, far too
# long for its cue card. Tap words to cut them until SPEECH.fits (12) or fewer are left, then read
# it. Each "line" is one line on the card, in order. Hidden in it, word by word and in order, is the
# "poem" line; after 30 seconds red crayon circles those words. If you change the lines, keep every
# word of the poem in them, in the same order.
kind: Edit
title: The Speech
story: Taped to the mirror: the speech you wrote for when you win. It won't fit on the card.
line: Thank you, thank you. Really,
line: I earned this. I'd like to thank
line: my money, and me. I never missed
line: a show. I never missed a cent.
line: I counted every one, and never
line: counted on you. Can I go now?
line: Why would I stay?
poem: Thank you, I missed you. Can I stay?
keys: Tap a word to cut it. Tap it again to keep it.
read: Read it
count: {n} words. The card fits twelve.
count.one: One word. The card fits twelve.
fits: {n} words. It fits.
fits.one: One word. It fits.
hint: Someone has circled a few words in red crayon.
# After you read it: "poem" if what's left is the poem, "money" if the money made the cut,
# "other" for anything else, and "empty" (instead of reading) if you cut every word.
after.poem: The shortest speech you ever wrote. The first true one.
after.money: The money made the cut. Of course it did.
after.other: Short. It's a start.
empty: You cut every word. You'll just have to say hi.
places: A small knock at the door. "Places."

[gallery]
# Between The Speech and The Wings: the corridor to the stage is a gallery tonight, every picture a
# night from his life, painted the way it looked (drawn again from what happened in this run). Walk
# along with the arrows, the buttons or a drag; each picture's "label" is said as you reach it. The
# last frame is empty. The hang is GALLERY in index.html.
kind: A gallery
title: The Retrospective
story: The corridor to the stage. Tonight it's a gallery, and every picture is you.
back: ◀ Back
on: On ▶
keys: Arrows, the buttons or a drag to walk along.
label.tapestry: Previously. Wool on linen. Unfinished.
label.mobile: Mobile. Wire and paint. Age one.
label.flake: Snowflake. Paper. Age seven. No two alike.
# With how many cuts you made in The Snowflake: {n}.
label.flake.cuts: Snowflake. Paper. Age seven. {n} cuts, no two alike.
label.flake.cuts.one: Snowflake. Paper. Age seven. One cut. Bold.
# The Star: "crooked" if it went on more than a few degrees off.
label.star: The Star. Tempera and tinsel. Age eight.
label.star.crooked: The Star, Slightly Off. Tempera and tinsel. Age eight.
label.chairs: Harmony in Seven Chairs. Oil. Age twenty.
label.seating: The Last Seating Chart. Tempera on drywall. Age thirty.
label.corpse: Exquisite Corpse. Pen, pencil and felt tip. Age thirty. Three artists, one subject.
label.contract: Just This Once. Ink. Age thirty-one.
# Dead Air: the quiet held to the break, or ("filled") talked all the way through.
label.rothko: Fourteen Seconds. Oil. Live, on Christmas.
label.rothko.filled: Forty-Five Seconds of Talking. Oil. Live, on Christmas.
# The Portrait: as you sat for it. "all" with four or more sides, "flat" with none.
label.portrait: Portrait of the Host. Oil. Show one thousand.
label.portrait.all: Portrait of the Host, From Every Side. Oil. Show one thousand.
label.portrait.flat: Portrait of the Host. Oil. Exactly like him. Nobody looks twice.
# Still Life: three gold things, three warm things, or a mix.
label.still: Still Life. Oil on kitchen table.
label.still.gold: Still Life with Gold. Oil. On loan to a museum.
label.still.warm: Still Life. Oil. On loan from the friends' couch.
# The Answering Machine: "none" if he deleted all seven.
label.machine: Seven New Messages. Oil. Very high up.
label.machine.none: Message Deleted. Oil. Very high up.
# The Speech: "poem" if what he read was the hidden poem.
label.speech: The Speech. Paint over red pencil. Tonight.
label.speech.poem: Can I Stay? Paint over red pencil. Tonight.
label.empty: Untitled. Not painted yet.
think: regis.thinks: That one's up to me.
# The sign on the wall past the last frame, pointing on to the stage door.
exit: EXIT THROUGH THE GIFT SHOP
done: At the end of the corridor, the stage door. Light under it.
# What the picture shows, for screen readers.
picture: A long white gallery with a parquet floor, a row of gold frames under spotlights, each a picture of a night from Regis's life (a tapestry, a mobile, a paper snowflake, a star with a comet's tail, a red room of chairs, a Last Supper, an exquisite corpse, a comic, a Rothko, a cubist portrait, a lamp-lit apartment, a still life, a painted-over speech), and at the end an empty frame and a small boy in a red coat on the guard's chair, and past him a sign: EXIT THROUGH THE GIFT SHOP

[wings]
# Between The Speech and The Finale: the dark wings beside the stage. A row of nine lights hangs
# over the stage, on an old board where each switch flips its own light and the two beside it.
# Turn all nine on. How many switches start out wrong is set in WINGS in index.html; the picture is
# drawn by wingsSvg(). "first" plays after the first flip, then "lit" after each one ({n} is how
# many are on; "lit.one" when only one is). After a few flips, "hint" adds a note naming a switch
# that helps ({n}). The room ends with "done", then "clean" if no flip was wasted.
kind: Lights
title: The Wings
story: Pitch dark in the wings. Nine lights, a switch for each. A few are on. You need all nine.
keys: Flip a switch, or press 1 to 9.
first: It flips, and so do the two beside it. Whoever wired this was in a hurry.
lit: {n} lights on, out of nine.
lit.one: One light on, out of nine.
hint: There's a note taped to the board, in red crayon: TRY {n}.
done: The last light comes on. Last Friendsmas the lights went out on you. This time you turned them on.
clean: You didn't waste a single flip.
picture: The dark wings of a studio, drawn in pastel like a Degas: Regis by the edge of a red curtain at an old lighting board, and a row of nine stage lights over an empty podium, {n} of them on, each beam a sheaf of apricot and rose chalk strokes
picture.done: The wings of a studio: Regis by a red curtain at an old lighting board, and all nine stage lights on, lighting a path to the podium

[finale]
# The last stop before the ending: Regis's own game show, with the chairs turned around. He stands
# at the contestant's podium, and the Christmas Spirit hosts from his desk. The story shows first,
# then each "talk" line, one tap at a time, then the one question.
# The question works like a trivia block (a * marks the answer the board lights up at the end), but
# every answer is allowed: pick one, and the Spirit asks "final" before it counts.
# Each "reveal" goes with the "option" in the same place, and is what the Spirit says once you lock it in.
# The three lifelines can each be used once, in any order, or not at all.
kind: The final question
title: The Finale
story: Your studio. Your music. Your audience. But you're at the contestant's podium, and the boy in the red coat is sitting at your desk.
# Only after The Wings, added to the end of "story".
lights: Overhead hang the nine lights you turned on yourself.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: A wall of old TVs stacked to the ceiling, every one a different colour and every one the same grin, a pink neon line running through them from Episode 1 to Episode 1000
talk: spirit: Welcome back! Tonight's contestant has come a long way.
talk: regis: That's my line. That's my desk.
talk: regis.thinks: Why is my audience so quiet?
talk: spirit: One question for the grand prize. Three lifelines. No clock.
# Said just before the last talk line, only if you caught the boy peeking tonight (see PEEK in
# index.html): the first line for once, the second for twice, and so on.
seen: spirit: You caught me peeking once tonight. Most never look up.
seen: spirit: Twice, you caught me. Most never look up.
seen: spirit: Three times. You were looking for me, weren't you?
seen: spirit: Four times. You kept looking up.
seen: spirit: The window, the fire escape, the ring, the boxes, the glass. Every single time.
# Said just before the last talk line, only if you picked up the ticket in the Waiting Room behind
# the portal (one tap each, in order).
ticket: spirit: Now serving number 9,412.
ticket: regis: That's me. I've held it all night.
ticket: spirit: Thank you for waiting.
# Said just before the last talk line, only if you let go of the envelope in Both Hands ([ledge]).
letgo: spirit: Earlier tonight, our contestant let go of the grand prize.
letgo: spirit: That has never happened on this show.
question: What do you want?
option: The money
option: To win, for once
option: My show back
option: *A seat at the table
# The lifeline buttons, and the mark on one that has been used.
life.fifty: 50:50
life.audience: Ask the audience
life.phone: Phone a friend
# 50:50 always leaves the first answer and the starred one.
fifty: Two answers blink out. A snowman asked you the same thing tonight.
# Ask the audience: the house lights come up on everyone you met tonight. "poll" lines are their
# votes in percent, one per option, in order. Then a line for whoever came with you, and a job for
# the people in the real room.
audience: The house lights come up on everyone you met tonight: the snowman, {yeti}, three snowmen from the fort, and the goose, {goose}. They vote.
poll: 6
poll: 3
poll: 4
poll: 87
# {yeti} in that line: whether the portal took Regis to the Ice Cave, where the yeti was asleep.
yeti.met: a yeti in pajamas
yeti.stranger: a yeti you've never met
# {goose} in the line above: whether Regis woke the goose in the shed or let it sleep.
goose.bit: still mad at you
goose.slept: mad at you anyway
audience.cat: The cat votes by sitting on its answer.
audience.pigeon: The pigeon votes twice.
# Then a line for the newbie from FriendScape, by whether you let him keep the party hat.
# {you} is your FriendScape username.
audience.tim.keep: A kid in a blue party hat holds up a sign: GL {you}!!!
audience.tim.take: A kid you half remember votes, and waves anyway.
# Then a line if the golden monkey statue from the jungle is in your bag.
audience.monkey: The jaguar doesn't vote. It stares at the monkey statue in your bag.
# Then a line for the three contestants from Regis's first show ([pilot]): {first}, {second} and {third} are their names.
audience.pilot: {first}, {second} and {third}, from your first show, are clapping already.
# After The Blizzard Show too, this comes after "audience.pilot".
audience.hat: {first} still has her red hat on.
# Then a line if Regis held up the signs in The Warm-Up ([warmup]).
audience.monty: In the last seat, Monty Silver doesn't vote. He watches your face.
# Only if you let the quiet be in Dead Air.
audience.kid: In the middle, a kid waves. This time you wave back.
audience.bear: On the end, a stuffed bear. Front row, like always.
# After The Portrait.
audience.painter: In the aisle, the Painter sketches you from three sides at once.
# After The Exquisite Corpse.
audience.corpse: Sky holds up a sign: a drawing of your legs, mid-kick.
audience.room: Room, shout your answer!
# Phone a friend: one number, one call.
phone: One number in your phone: Home. It rings twice.
phone.joy: joy.neutral: ...Regis? You never call. Pick what you'd pick if nobody was watching.
phone.end: She hangs up before you say thank you. You were going to, this time.
# After about 30 seconds with no answer.
help: spirit: No rush. That's what lifelines are for.
# Locking it in.
final: spirit: Is that your final answer?
# After The Rehearsal, under the question.
final.pause: He holds the pause exactly as long as you do.
final.yes: Final answer
final.no: Let me think
think: spirit: Take your time.
reveal: spirit: The money. You said that last year too. Open your envelope.
reveal: spirit: To win. You did win, most years. Open your envelope.
reveal: spirit: Your show. It was never the show you missed. Open your envelope.
reveal: spirit: Final answer. Open your envelope.
open: Open the envelope
# The envelope, close up before it opens: the words across the bottom, and the name in crayon on the card inside.
envelope: GRAND PRIZE
cardname: REGIS
# The Snowman Bouncer asked the money or the love, back at his rope ([snowman]). If Regis said the
# money there and picks the first answer here, "rope.money" comes after its reveal. If he said the
# love and picks the starred answer, "rope.love" comes after card.right: the snowman said "We'll see."
rope.money: The snowman snorts. "Honest, at least."
rope.love: The snowman lowers his sunglasses. One slow nod.
# If Ask a Hundred was played and he picks the starred answer, "survey" comes after card.right (and
# after rope.love when both happen). The top answer on that board was friends, 38 of a hundred.
survey: Friends: thirty-eight out of a hundred. Make it thirty-nine.
# What is inside, for every answer. Then "card.right" for the starred answer, or "card.other".
card: No money inside. Just a place card, with your name on it in crayon.
card.right: For once, the answer and the prize are the same thing.
card.other: You turn it over, looking for a number. There isn't one.
outro: spirit: Congratulations. You're going home with a seat at the table.

[porch]
# After The Finale, before Five to Midnight: for once, the other side of the glass. One of the
# friends, in their doorway at ten to midnight, keeping a loose porch bulb lit while somebody walks
# up the street. Press Jiggle (or Space) when it goes out. Tuned in PORCH in index.html.
kind: Quick hands
title: The Porch Light
story: Ten to midnight. You're one of the friends now, in the doorway. The porch bulb is loose. Somebody's coming up the street.
jiggle: Jiggle the bulb
keys: When the light goes out, press Jiggle (or Space).
lost: He stops. Without the light, it's just another street.
found: There. He's seen it again.
done: He's at the gate. You leave the light on and go back in. Nobody asks who you were waiting for.
# What the picture shows, for screen readers.
picture: A front porch at night, seen from the open doorway: a bulb by the door, steps down to a snowy path, an open gate, and far down the street a small figure in a purple suit
picture.done: The same porch, the bulb lit and steady, the gate open, the path empty

[angel]
# After The Finale, before The Window: the friends' front yard, seen from above. Hold Sweep (or
# Space) to raise his arms through the snow, let go to bring them down. Four sweeps make the
# angel. The picture and the timing are in ANGEL in index.html.
kind: Hold and let go
title: Five to Midnight
story: Five to midnight. Their front yard. You lie down in the snow, just for a minute.
# After The Porch Light.
story.porch: Five to midnight. Their front yard, the porch light on. You lie down in the snow, just for a minute.
sweep: Sweep
keys: Hold Sweep (or Space) to raise your arms. Let go to bring them down.
more: Again.
done: You stand up. A snow angel in their yard, wings wide. You leave it there.
# What the picture shows, for screen readers: Regis in the snow, then only the angel.
picture: From above, painted like Monet's snow, in broken strokes of lilac, blue and gold: Regis in a purple suit lying on his back in the snow, in the square of light from a window, and a magpie in the corner watching
picture.done: From above: a violet snow angel pressed into the yard, wings wide, in the window's light, and the magpie still watching

[frost]
# After The Finale, before the ending: outside the friends' house in the snow, with their window
# frosted over. Wipe the glass (drag across it, or press Wipe) to see in. The frost creeps back
# where you stop. The room inside is the ending's table, his chair still empty. The picture and
# how much needs wiping are in FROST in index.html.
kind: Wipe the glass
title: The Window
story: The friends' house, in the snow. Warm light inside, and the window all frosted over. The place card is in your pocket.
# Instead, after Five to Midnight.
story.angel: Back on your feet, snow down your collar. Their window glows, frosted over. The place card is in your pocket.
keys: Drag across the glass to wipe it (or press Wipe).
wipe: Wipe
done: Inside, a long table, everyone talking at once. At the near end, one chair, pulled out. Nobody in it. Yet.
# What the picture shows, for screen readers: frosted, then wiped clear.
picture: Night, outside a house in the snow. A big window glows warm, but it's frosted over
picture.done: The window wiped clear: inside, a long table of friends with one empty chair at the near end, and Regis's own face faint in the glass

[ending]
# The last screen, at the end of every path. "title" is its name on the path map and in
# the room select; the screen itself shows "top" and "heading".
title: The Ending
top: The end
heading: Final answer
story: The door opens. Somebody reads your place card and pulls up a chair.
# Then one of these, from his answer in the vault to "What were you, really?"
self.guest: You wanted a seat at the table. Now you have one.
self.planner: You always had to win. Next year, maybe just play.
self.bandit: Still a showman. The grin stays on, and so does the gold tie.
# Then this, if a companion came along.
with.cat: The cat takes the chair next to yours without asking.
with.pigeon: The pigeon deals everyone in.
# Then this, if Regis took the newbie's party hat in FriendScape: he gives it back.
hat: You put the blue party hat back on the FriendScape kid. Neither of you says a thing.
# Then this, if the golden monkey statue from the jungle is in Regis's bag.
monkey: You leave the golden monkey on the windowsill outside. By dessert it's gone, and two yellow eyes blink in the dark.
# Then this, for the tape Regis kept in The Rerun ([rerun]).
tape.first: Your first show goes on the shelf, by the board games. Somebody wants to watch it. So do you.
tape.last: The tape of your thousandth show stays in your coat pocket all night.
# Then this, always: the crayon drawing from the Vault and the maze is on the wall here.
drawing: On the wall hangs a crayon drawing of this table. Somebody has drawn you into the empty chair, in purple.
# Under the picture: tap anyone (or anything) at the table for one of these. "hint" shows first.
at.hint: Tap anyone at the table.
at.spirit: The Christmas Spirit stays in the doorway, like a host in the wings. Somebody brings him a plate anyway.
# Instead, if you caught the boy peeking in all five rooms.
at.spirit.all: The Christmas Spirit stays in the doorway. He holds up five fingers at you and grins. Somebody brings him a plate.
# After a minute and a half at the table, he's gone from the doorway.
at.spirit.gone: The doorway's empty. On the step, his plate, licked clean.
at.snowman: The Snowman Bouncer, sunglasses pushed up. In this house, nobody checks a list.
# The yeti: "met" if the portal took Regis to the Ice Cave, "stranger" if not.
at.yeti.met: The yeti is awake this time. He passes you the gravy.
at.yeti.stranger: The yeti has never met you. He passes you the gravy anyway.
# The goose: "bit" if Regis woke it in the shed, "slept" if not.
at.goose.bit: The goose has its own chair and a plate of bread. Still mad at you, but closer now.
at.goose.slept: The goose slept through the shed. Somebody told it. Now it's mad at you too.
# The newbie from FriendScape, by how it ended there.
at.tim.keep: The kid in the blue party hat tells everyone you're the best player he ever met. You don't correct him.
at.tim.take: The kid keeps touching the party hat to check it's still there.
# The friends, one line per tap, in order.
at.friends: Somebody tells the story of last Friendsmas. You're in it. It isn't flattering. Everyone laughs, you too.
at.friends: "What have you been up to all year?" "Mostly smoke," you say. They think it's a joke.
at.friends: Somebody saves you the corner piece.
at.friends: "Host next year?" "Host what?" "Just dinner."
at.drawing: Up close, the purple you has both hands free.
# The window: "jaguar" once the golden monkey statue went back.
at.window: Snow. Not the deep kind from tonight. The kind you watch from in here.
at.window.jaguar: The windowsill is empty. The monkey went home.
# After Five to Midnight, added to the window's line.
at.window.angel: Out in the yard, your angel. Already filling in.
# The shelf by the door: "tape" if Regis gave it the tape of his first show.
at.shelf: Board games, most of them missing a piece. Nobody minds.
at.shelf.tape: Your tape, between the board games, with a note stuck on it: MOVIE NIGHT?
# After Ask a Hundred, a hairbrush stands on the shelf too, and this is added to the shelf's line.
at.shelf.brush: And a hairbrush, handle down, in case anyone needs a microphone.
at.shelf.bear: On top, a stuffed bear, front row as always.
at.pie: The pie, cut so everyone gets a slice. You count twice.
# Instead of "pie", if Regis still has the lucky coin from the alley or the playroom.
at.pie.coin: Somebody bites down on something hard. Your lucky coin, baked right into the pie. They keep the luck.
at.chair: Your name, on a card, on a chair. You sit down.
# Instead, after The Answering Machine (and no speech): the seat from the last message.
at.chair.saved: Your name, on a card, on a chair. They really did save you a seat.
# Tapping the chair after The Speech: the speech he cut down, read out at the table ({speech}).
at.chair.speech: Somebody taps a glass. Speech! You read your card: "{speech}" Everyone claps anyway.
at.chair.poem: Somebody taps a glass. Speech! You read your card: "{speech}" Somebody says, "You can stay."
# Joy, in the doorway, off her night shift. "phoned" if Regis used Phone a friend at the Finale,
# "dance" if he landed 12 or more steps in The First Dance, plain otherwise.
at.joy: Joy, off shift, snow in her hair. She takes the chair next to yours.
at.joy.phoned: Joy, off shift. "You called," she says. "You never call." She takes the chair next to yours.
at.joy.dance: Joy, off shift, snow in her hair. Under the table, her foot keeps time. One, two, three.
# Added to Joy's line if Regis still has the lucky mitten from the pond or the snow fort.
at.joy.mitten: She's wearing one red mitten. You give her the other. "So that's where it went."
# The music box on the shelf, after The First Dance. Tapping it plays the start of the waltz.
at.musicbox: Joy brought the old music box from your wedding. Not the gold one. It plays your song.
at.stockings: Six stockings on hooks, and one empty hook with your name on a paper tag.
at.stockings.sock: The lonely sock from the laundromat hangs on the last hook, under your name. It was a stocking all along.
# After The Card: the card he drew at ten, framed on the wall.
at.card: The card you made at ten. TO EVERYBODY. Somebody framed it.
at.chart: The seating chart, in Joy's writing. Eight names. Yours is dead center.
at.photo: The first Friendsmas. Seven of you on one kitchen chair. It broke right after.
at.cutout: Cardboard you, pinned up on the wall in his party hat. Retired. He did his best.
# Whoever came along.
at.cat: The cat has decided the table is also a chair. Nobody argues.
at.pigeon: The pigeon deals a hand to anyone who'll sit still. Tonight the stakes are pie.
# The tally at the bottom, shown only if there was a wrong turn. ".one" lines are used when the number is 1.
finished: Finished with {list}.
detours: {n} wrong turns
detours.one: {n} wrong turn
again: Play again
credits: Roll the credits

[credits]
# The credits, after the ending, if you press "Roll the credits". Each line is a name, then " | ",
# then their part. Some only show if that thing happened tonight: the comments say when.
top: Tonight's show
heading: Final Answer
# The poster at the top of the credits, after Toulouse-Lautrec: the line across the top and the name at the bottom.
poster.top: FINAL ANSWER
poster.name: REGIS
poster.picture: A poster in the style of Toulouse-Lautrec: on flat yellow, Regis in profile as one big purple shape, grinning, a microphone in his hand, his gold tie thrown over his shoulder like a scarf, FINAL ANSWER across the top and REGIS across the bottom
starring: Starring
regis: Regis | as the contestant
spirit: The Christmas Spirit | as the host
# Instead, if he slipped away from the friends' doorway before you rolled the credits.
spirit.gone: The Christmas Spirit | as the host, who left before dessert
# Joy's credit: the first if Regis used Phone a friend at the Finale, the second if not.
joy: Joy | on the rooftop, and on the phone
joy.rooftop: Joy | on the rooftop
with: With
# Always in the credits, in this order.
cast: The Snowman Bouncer | at the rope
cast: Three snowmen | at the fort
# Then the yeti, by whether the portal took Regis to the Ice Cave.
yeti.met: A yeti | in pajamas
yeti.stranger: A yeti | in pajamas, never met you, came anyway
# Then the goose, by whether Regis woke it in the shed.
goose.bit: The goose | still mad at you
goose.slept: The goose | slept through it, mad anyway
# Only if they came with you.
cat: The alley cat | as your plus-one
pigeon: The pigeon | as the dealer
# Only for the way Regis ended up in the truck.
king: The Jackpot King | and his very firm handshake
drink: A dancer | and her drink
jaguar: The jaguar | who saw everything
monkey: The golden monkey statue | as itself
# Only if you took a ticket in the Waiting Room.
waiting: The snowmen in the waiting room | still waiting
# Only if you let go of the envelope in Both Hands ([ledge]): whoever went over the edge.
stunts.cat: The alley cat | stunts
stunts.pigeon: The pigeon | stunts, and no flying
stunts.boy: The boy in the red coat | stunts
# Only if you looked in on the office party, or the laundromat, behind the portal.
party: Doug | whichever one he was
laundro: A ghost | as a fitted sheet
# Only for how FriendScape ended.
tim.keep: A newbie in a blue party hat | as your biggest fan
tim.take: A newbie | as himself
# Only if Regis held up the signs in The Warm-Up.
monty: Monty Silver | who said somebody ought to put you on camera
# Only after Five Minutes to Air ([cuecards]).
roommate: Your roommate | as the floor manager, thirty seconds to air
# One line for each contestant on Regis's first show ([pilot]): {name}, and {prize}, what the wheel gave them.
pilot: {name} | won {prize}
# Only after The Bell Choir ([bells]).
star: A pair of big hands | holding you up
porch: Whoever kept the porch light on | one of the friends
# Only after Still Life ([still]), if the lemon went on the table.
lemon: A lemon | half-peeled, as is tradition
# Only after The Portrait ([portrait]).
painter: The Painter | who only paints in Cubism
sky: Sky | dead center, as requested
corpse: Joy and Sky | the rest of you, from the neck down
magpie: A magpie | on loan from Monet
mirror: Your reflection | as the first contestant
tie: One gold tie | as itself, every night for thirty years
bells: The church bell choir | and the kid with two bells
# Only if you let the quiet be in Dead Air ([deadair]).
kid: A kid in the front row | waving
# Only after The Blizzard Show ([blizzard]).
coats: Three people in their coats | the whole studio audience, show five hundred
thanks: Special thanks
# Only if you caught the boy in the red coat peeking. {n} is how many times, out of 5.
peeked: Everyone on the couch who spotted the boy in the red coat | {n} of 5
# Only if someone played the six rune stones left to right in the portal room, which is the music box tune.
runes: Six rune stones | who knew the tune before you did
# Always: the ad in the Commercial Break.
sponsor: Jackpot King Moving and Storage | for moving the show along
# Only after Five Minutes to Air: the sponsor of his very first show.
urn: The coffee urn in the corner | for sponsoring the first show
# Only if Regis kept a tape at the end of The Rerun: the one he took.
tape.first: Archive footage | Episode 1, on loan from the friends' shelf
tape.last: Archive footage | Episode 1000, on loan from a coat pocket
# Always: the Green Room.
makeup: Hair and makeup | one powder puff, worked very hard
# Only after The Wings.
lighting: Lighting | nine lights on one board, wired in a hurry
# Only after The First Dance.
musicbox: A music box | one waltz, wound by hand
# Only after The Shadow Show.
bear: A stuffed bear | for watching the whole show
# Only after The Countdown: the DJ if any of his talking got on the tape, the tape if not.
dj: The DJ | talking over the good part
mixtape: One blank tape | Friday Mix
# Only after The Speech.
card: One index card | cut to fit
# Only after The Answering Machine.
machine: The answering machine | for taking every message
darkroom: Cardboard Regis | for filling in
# Always: the prizes on the Big Board.
prizes: Prizes on the Big Board | paid for in full
audience: The studio audience | everyone you met tonight
# The bloopers, after the thanks: tonight's mistakes, one line each, only for what happened.
# {n} is how many; ".one" lines are used when it's 1. "none" if nothing went wrong.
bloopers: Bloopers
# If Regis pressed Let me think at the Snowman Bouncer: how many times.
blooper.rope: The Snowman Bouncer | {n} rounds of Let me think, in the cold
blooper.rope.one: The Snowman Bouncer | one round of Let me think, in the cold
# If Regis went through the ice on the Frozen Pond.
blooper.pond: The Frozen Pond | take two, in dry socks
# If he woke the goose in the shed.
blooper.goose: The shed | the goose, uncut
# The wrong signs he held up in The Warm-Up.
blooper.warmup: The Warm-Up | {n} wrong signs, and one very patient floor manager
blooper.warmup.one: The Warm-Up | one wrong sign, and one very patient floor manager
# The strikes he got in Ask a Hundred.
blooper.survey: Ask a Hundred | {n} big red X's
blooper.survey.one: Ask a Hundred | one big red X
# The cue cards he read too soon in Five Minutes to Air.
blooper.cue: Five Minutes to Air | {n} cue cards read too soon
blooper.cue.one: Five Minutes to Air | one cue card read too soon
blooper.knot: The Knot | {n} bows, then a tie
blooper.knot.one: The Knot | one bow, then a tie
# The lines the ice got at The Blizzard Show.
blooper.star: The Star | {n} degrees off straight
blooper.star.one: The Star | one degree off straight
blooper.bells: The Bell Choir | {n} notes nobody rang
blooper.bells.one: The Bell Choir | one note nobody rang
blooper.deadair: Dead Air | the laugh track, {n} times
blooper.deadair.one: Dead Air | the laugh track, once
blooper.storm: The Blizzard Show | {n} lines lost to the ice, live
blooper.storm.one: The Blizzard Show | one line lost to the ice, live
# If Regis flipped more switches than he needed in The Wings.
blooper.wings: The Wings | {n} switches that didn't need flipping
blooper.wings.one: The Wings | one switch that didn't need flipping
# The snowball traps he opened in the Stash.
blooper.stash: The Stash | {n} snowballs from your own traps
blooper.stash.one: The Stash | one snowball from your own trap
# The steps he missed in The First Dance (out of 16).
blooper.dance: The First Dance | {n} stepped-on toes
blooper.dance.one: The First Dance | one stepped-on toe
blooper.darkroom: The Darkroom | {n} prints a little too ghostly, or a little too Man Ray
blooper.darkroom.one: The Darkroom | one print a little too ghostly, or a little too Man Ray
# Wrong turns, all night.
blooper.detours: Every wrong turn | all {n} of them, cut for time
blooper.detours.one: The wrong turn | cut for time
blooper.none: No bloopers tonight | the editors find this suspicious
album: From the album
album.now: This year
# After The Retrospective ([gallery]), this comes instead of "album.now".
album.now.gallery: Untitled (The Table). Painted tonight.
album.card: Card art by you, age ten
album.flake: Snowflake by you, age seven
album.still: Still Life, oil on kitchen table
album.portrait: Portrait of the host, show 1000
album.corpse: Exquisite corpse, by you, Joy and Sky
# The curtain call near the end: tonight's cast in a row, bowing in turn.
bow: Curtain call
bow.picture: The snowman, the goose, whoever came along, Regis, Joy and the boy in the red coat in a row between red curtains, bowing one after another
last: See you next Friendsmas.
# After the last line, under a picture of the pizza-box wheel from The Pilot.
sting: Later, in the empty vault, the pizza-box wheel ticks once, by itself, and stops on AGAIN!
back: Back

`;
