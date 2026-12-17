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
#  playroom, survey, mmo, warmup, cuecards, pilot, bigboard, rerun,
#  portal.again, maze, vault, flashback, stash, ledge, greenroom, finale,
#  ending, credits.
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

[title]
# The title screen. "top" is always the small line at the top of a screen.
top: Friendsmas 2027 · prototype
heading: Final Answer
story: Last Friendsmas, the friends beat Regis, the game show host in the gold tie, and he faded into smoke. You are Regis.
start: Begin

[room]
# The button at the end of every room, and on the last one, before the ending.
next: Continue
last: See the ending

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

[previously]
# PLACEHOLDER. The game opens with it, right after Start: a recap of last year's
# Friendsmas. The video is still to come.
kind: Recap video, placeholder
title: Previously on Friendsmas
story: A quick recap of last year's Friendsmas plays here.

[void]
# Right after the recap: where the game begins. Regis drifts as smoke in the dark where last
# year's game left him. Wisps of him float around the screen, and catching one gives him back a
# "memory", in order. There is one wisp for each "memory" line. Once he is all back, a voice in
# the dark talks, one "talk" line at a time, and "win" drops him toward the first room.
kind: Opening scene
title: The Void
story: regis.thinks: Where am I? The last thing I remember is losing to that contestant.
goal: You are smoke, drifting in the dark, and bits of you are floating away. Catch them to pull yourself back together.
wisp: Wisp of smoke
# The line under the picture. {n} is how many wisps you have caught, {total} how many there are.
count: {n} of {total} pieces back
memory: regis.thinks: The buzzer. Loud, and sure of itself. I hated that buzzer.
memory: regis.thinks: My tie. My beautiful gold tie, going grey at the edges.
memory: regis.thinks: The prize money, still on the board. Still mine, nearly.
memory: regis.thinks: Their faces when the last answer went up. Not one of them was looking at the money.
memory: regis.thinks: And then smoke. Nothing but smoke, and the dark, and the dark.
# After about 30 seconds: the wisps slow down and drift in closer.
help: The smoke slows down and drifts closer, as if it wants to be caught.
more: ...
talk: spirit: There you are.
talk: regis: Who said that? Show yourself! Do you know who I am?
talk: spirit: Better than you do. One more game, Regis. One more shot at a grand prize.
talk: regis.thinks: A grand prize. Money. It has to be money.
win: You snap back together all at once, gold tie and all, and fall. Down and down, toward a faint white glow far below.

[snowman]
# A question with no wrong answer. The snowman asks, "more" is the button that moves on,
# "think" is what Regis thinks about it, then the two answers. Each "option" has a "reply",
# in the same order. Either one lets you through.
# "kind" is the small line above the title, and "title" is the room's heading.
kind: A question
title: The Snowman Bouncer
story: You drop out of the dark into deep snow. A snowman in sunglasses guards a velvet rope. He looks you up and down. "Before you go in. Are you here for the money, or for the love?"
more: ...
think: regis.thinks: I'm never on the side that gets asked the questions... I'M the game show host...
option: The money
option: The love
reply: He snorts. "Honest, at least." He lifts the rope and waves you through.
reply: He lowers his sunglasses and looks at you for a long moment. "We'll see." He lifts the rope.
# The guest list on his clipboard, which you can tap in the picture: its name for screen readers, then what it says.
list.label: Guest list
list: You lean over to read the guest list. There's only one line on it, and it's your name. Next to it, somebody has crossed out HOST and written CONTESTANT, in red crayon.

[pond]
# Stop the marker on the thick ice. The gold strip in the middle earns a lucky mitten.
# Thin ice costs nothing.
kind: Timing
title: The Frozen Pond
story: Past the rope, a frozen pond lies between you and the lights on the far side. Stop the marker on the thick ice to cross safely.
legend.thin: Thin ice
legend.thick: Thick ice
legend.perfect: Perfect
stop: Stop!
# "win" is thick ice, "perfect" is the gold strip, "lose" is thin ice.
win: Solid ice. You glide across like you meant to.
perfect: Dead center. You glide across. On a post at the far edge hangs a lucky mitten, as if someone left it there for you.
lose: Crack. Splash. You wade out soaked and shivering.

[snowfort]
# A slingshot game seen from the side, after Angry Birds and Crush the Castle. Four
# fruitcakes to knock down all three snowmen in the fort. A snowman falls apart when it is hit
# hard, tips over, or falls. A win brings a lucky mitten. Losing costs nothing. However it
# ends, Regis has the last word ("after").
kind: Slingshot
title: The Snow Fort
story: Past the pond, three snowmen peer over the walls of a snow fort. "Our cousin says you're a game show host. Let's see you play for once." Someone left a candy-cane slingshot here, and four fruitcakes nobody was ever going to eat.
# Added to the story if Regis went through the ice on the Frozen Pond.
soaked: The middle snowman points at your dripping trousers. "Did you fall in the pond? He fell in the pond!" The other two laugh so hard one of them loses his nose.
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
story: Past the fort stands a shed with your name over the door. You don't remember it. The back door is locked, and something is asleep in the corner. Tap around to search.
hand: In hand
hand.empty: Nothing yet
key: Brass key
key.ready: (ready)
key.up: You hold up the key. Tap what you want to use it on.
key.down: You put the key away.
# The key, held up and tapped on something that isn't the door. "goose" is while it's still asleep,
# "goose.awake" once it has bitten you.
key.on.window: You try the key on the window. The man in the glass tries his key on you. Neither of you gets anywhere.
key.on.plate: The key doesn't fit your own name. That feels like it means something.
key.on.crate: The crate isn't locked. It's a crate.
key.on.rug: Out of habit, you slide the key back under the rug. Then you take it out again.
key.on.goose: You dangle the key over the sleeping goose. One eye opens, looks at the key, looks at you, and closes again.
key.on.goose.awake: You show the goose the key. The goose shows you its beak. You call it even.
# What each thing says when tapped. ".again" lines are for the second tap.
window: Your reflection in the glass. Gold tie, perfect hair. Still got it.
# The boy in the red coat, peeking in at the window (only if you tap his face; see PEEK in index.html).
peek: Behind your reflection, for half a second, there is a small face in a glowing red coat, looking in. You blink. Just the moon.
crate: You pry the crate open and find a jingle bell on a faded ribbon. It tugs at something in you. Into the bag it goes.
crate.again: Only packing straw left.
rug: You lift the corner of the rug. A brass key, right where you always kept it. You don't remember how you know that.
rug.again: Nothing else under there but dust.
goose: HONK! The guard goose wakes up and bites.
goose.again: The goose stares at you. It will let this slide. Once.
door: Locked tight. There must be a key somewhere in here.
door.hint: Locked. Tap the brass key below, then tap the door.
# The brass plate over the back door: what it says, and its line when tapped.
plate.name: REGIS
plate: A brass plate over the door, polished, with your name on it. Somebody keeps it shiny. It isn't you.
win: The key turns. Behind the door, a stone ring hums with violet light. You lean in for a closer look, and the fog leans back.

[alley]
# A rainy back alley in Chicago. Look around, then pick the bin, the back door or the club door.
kind: Noir
title: Chicago. Night.
story: The fog lets go. A back alley in Chicago, and rain coming down like it is paid by the drop. A garbage bin. A back door, open a crack. A club door thumping behind a velvet rope. A case like this, you only get to pick one.
train: The L rattles overhead and shakes the rain sideways. Nobody up there is looking down.
escape: A fire escape, slick with rain. Up is not the way out.
# The boy in the red coat, up on the fire escape (only if you tap his face).
peek: A kid in a red coat stands up on the fire escape, out in the rain with no umbrella. He gives you a little wave. The L thunders past, and when it's gone, so is he.
sign: The sign says JAZZ. About half the letters mean it.
bin: A garbage bin, lid not quite shut. Something inside shifts its weight.
door: A back door, open a crack. Warm light, a walking bass line, the smell of something frying. Doors like that are open for a reason.
club: A steel door behind a velvet rope, under a neon sign that says JACKPOT. The bass comes through the wall like a heartbeat. Nobody is checking names tonight.
choice.bin: Dig into the bin
choice.door: Enter the back door
choice.club: Enter the club

[bin]
# Inside the bin: you dig through the garbage, one piece at a time, until the alley cat sits up,
# climbs out and decides you belong to it. It follows you for the rest of the night.
title: Inside the Bin
story: You lift the lid. Garbage, wet and deep. Two green eyes look up at you from somewhere in the middle of it, blink once, and sink out of sight. Tap the garbage to dig.
# Printed across the top of the newspaper in the bin. Keep it short.
headline: HOST MISSING
# One line for each piece of garbage you lift off the pile.
paper: Yesterday's paper. HOST STILL MISSING, it says, over a photo of a man in a very good gold tie. You read it twice. It's about you, and they used the good picture.
box: A pizza box. Someone has drawn a wheel on the lid in marker, eight slices, one of them marked AGAIN! You don't know why that makes your chest hurt.
carton: Takeout. The fortune cookie is still in the carton, unopened. You crack it. "You will make a friend tonight. You will not get a say."
ticket: A scratch ticket. JACKPOT, JACKPOT, and a lemon. Somebody in this town came very close.
fish: A fish skeleton, picked clean with real care. Whatever lives in here eats well.
# Added after a piece of garbage, until the cat comes out.
dig: Something shifts underneath.
eyes: The eyes blink, slowly, and sink a little deeper. You'll have to dig.
eyes.near: The eyes are right there now. Something down there is purring, and it isn't a friendly purr yet.
# When enough has come off the pile.
found: The pile slides, and there's the cat: an alley cat, thin and grey, sitting on the last of the garbage like it's a throne. It climbs out, sniffs your gold tie, and decides you belong to it now.
# Added at the end: how you end up in the truck.
out: Then the whole bin lifts off the ground. Two big men in gold jackets heave it into the back of a truck, with you and the cat still inside.

[backroom]
# Behind the back door: higher or lower against a pigeon in a fedora. First to two.
title: The Back Room
story: A back room, a green felt table, a pigeon in a fedora. "You want out of this town, you play. Higher or lower, first to two, aces low." The card on the table is {card}.
# Said after the story. The pigeon's fedora gives the next card away (see PIGEON_TELL).
tell: He peeks at the next card before he deals it. You spent years reading contestants under hot lights. You know a tell when you see one.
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
out: He nods at the loading door, where a truck is backing in with its engine running. "Your ride. I am coming with you. I want to see how this ends." You climb into the back.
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
story: The door swings open and the bass hits you in the chest. Club Jackpot is the size of an aircraft hangar, and it is raining dollar bills. A man in a gold suit waves you toward the VIP room. At the bar, a dancer holds out a drink with your name on it.
# What the three things in the picture say when tapped, before you choose.
look.bar: The glass she's holding out has your name on it, written in lipstick. You have never been here in your life.
look.bills: You snatch a bill out of the air. It isn't real money. Every one has the same grinning face on it, a man in a gold suit, over the words IN JACKPOT WE TRUST.
look.king: Gold suit, gold rings, gold teeth. Pinned to his lapel is a tiny golden monkey. He sees you looking at it, and his smile gets wider. "Famous face," he calls. "Just the man I was hoping for."
choice.king: Follow the man in the gold suit
choice.drink: Have a drink with the dancer
king: The VIP room is gold from floor to ceiling. "They call me the Jackpot King," he says, shaking your hand a little too long. Something heavy meets the back of your head, and the lights go out.
drink: She clinks her glass against yours. "To game show hosts." The room tilts, slowly, then all at once. The last thing you see is her wink.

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
story: You're in the back of a moving truck, wedged between crates stamped PROPERTY OF THE JACKPOT KING. Every pothole rattles your teeth.
# What each thing says when tapped.
door: Daylight leaks in around the roll-up door, and the road goes by underneath it, fast. Too fast to jump.
bulb: The bulb swings with every pothole, and your shadow swings with it, a beat behind.
photo: A photo of a golden monkey statue, circled in red. On the back, in gold pen: STILL MISSING. BRING IT HOME.
clipboard: A job sheet from Jackpot King Moving and Storage. Pick up: one man in a gold tie, Chicago. Drop off: the jungle, near the monkey. Paid in full. The line for who paid is blank.
crates: You knock on a crate. Hollow. You knock on the next one. Hollow too.
crates.again: Every crate in here is empty. The Jackpot King isn't delivering anything on this trip. He's collecting.
# The cat or the pigeon, whichever came along.
cat: The cat has found the one strip of daylight in the truck and is not sharing it.
pigeon: The pigeon is up on a crate with his hat pulled down over his eyes. "Wake me when we're somewhere."
wait: Wait it out
arrive: It drives for hours, and it gets hotter and hotter. When it finally stops, the door rolls up on blinding green light and birdsong. Somebody shoves you out, and the truck roars away.

[jungle]
# Where the truck drops you: a full-screen jungle with three things to click. "name" is the
# label that shows when you point at one. Clicking the monkey statue takes it; then something
# comes through the leaves. Every ending finds a stone ring that leads on to the portal room.
kind: Point and click
title: The Jungle
story: The air turns warm and heavy. Sunlight spills through a gap in the canopy onto old stone steps, and somewhere behind the trees a waterfall roars. A few things here catch your eye.
idol.name: Monkey statue
macaw.name: Scarlet macaw
macaw: A scarlet macaw watches you from its branch with its head tilted, like it has heard all about you.
# Tap the macaw again and it repeats the last thing Regis said, in the back of the truck (one line
# for each way he got in). Then it asks the show's question, and after that it is done with you.
parrot.bin: The macaw clears its throat. "SMELLS LIKE A DUMPSTER," it shrieks. "OH. IT'S ME. IT'S ME."
parrot.door: The macaw clears its throat. "A PIGEON TOLD ME TO," it shrieks. "THAT ONE'S ON ME."
parrot.king: The macaw clears its throat. "OW. SOME HANDSHAKE," it shrieks. "SOME HANDSHAKE."
parrot.drink: The macaw clears its throat. "WHAT DID SHE PUT IN THAT DRINK," it shrieks, and winks.
parrot.final: The macaw leans down until its beak is almost touching your nose. "IS THAT YOUR FINAL ANSWER?" it whispers.
parrot.done: The macaw turns its back on you. It has said everything it came here to say.
vine.name: Hanging vine
vine: A thick vine hangs from the canopy, knotted into a loop at the bottom. It looks strong enough to hold a grown game show host.
# After taking the statue, and the two buttons (three, if you looked at the vine: see climb).
take: You hear something moving in the leaves nearby. Something is coming. Do you run or wait for it to come?
run: Run
wait: Wait
# A third button, only if you looked at the vine before taking the statue. It doesn't hold, and the
# jaguar comes out just the same ([jaguar]).
climb: Climb the vine
climbed: You grab the knotted vine and climb. Halfway up, the knot comes undone. You slide all the way back down and land on your bottom in the leaves, face to face with whatever was coming.

[jaguar]
# If you wait: a jaguar bounds out of the leaves. It is drawn like a five-minute job in
# Paint on purpose. Pet it or leave it alone: either way, the waterfall leads on.
title: The Jaguar
appear: A jaguar steps out of the leaves, the deadliest hunter in the jungle. Do you pet the jaguar or leave it alone?
pet: Pet it
leave: Leave it alone
petted: You reach out and pet the jaguar. It purrs like a truck engine and walks you to the waterfall, where a stone ring hums with violet light. You step through.
left: You leave the jaguar alone. It stares at you without blinking as you back away, straight through the waterfall and into a stone ring humming with violet light.

[lake]
# If you run: a lookout high above a lake, and the only way down.
title: Above the Lake
story: You run until the trees open up, and skid to a stop at the edge of a cliff. Far below, a wide, still lake glitters in the late sun, and a stone ring glows violet under the water. You jump.

[portal]
# The portal room. Each rune stone tunes the ring to a different place.
# Three places are real and each gives a star shard. The other three are dead ends.
kind: Portal
title: The Portal Room
story: You land back in the portal room, dripping. Each rune stone tunes the ring to a different place, and the vault on the far wall needs two star shards.
fog: The ring hums but shows only fog. Tap a rune stone to tune it.
# The boy in the red coat, peeking around the ring (only if you tap his face).
peek: A small face leans out from behind the stone ring, in a coat as red as a stop light. "Don't mind me," he whispers. "Keep going." Then the fog swallows him.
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
look: A gingerbread kitchen, far too quiet for a game show host. The cookie jar is empty, with smudged fingerprints on the lid. In the oven, a gingerbread star is baking with the shard inside. Ding. It slides out, slightly warm.

[cave]
# Behind the snowflake rune stone: a real place, so you leave with its star shard.
title: The Ice Cave
tease: The portal turns pale blue. Cold air pours out. Far away, something is snoring.
look: Blue ice in every direction, and a fish frozen mid-swim, looking as surprised as you are. Down the tunnel, a yeti is asleep with a star shard for a night light. You borrow it. He doesn't wake up, but he hugs his pillow a little tighter.

[roof]
# Behind the moon rune stone: a real place, so you leave with its star shard.
title: The Starlit Roof
tease: The portal goes deep violet. You see stars, and a long way down.
look: A snowy rooftop under a huge moon, big, round and gold, like a prize coin. You checked. It isn't one. A chest in the snow bites your finger, then pops open anyway. Inside is a star shard, cold as the sky.

[waiting]
# Dead end, behind the hourglass rune stone: one look, then back out to pick another rune. You keep
# the ticket you take here ([items] ticket), and the Finale calls its number ([finale] ticket).
title: The Waiting Room
tease: The portal turns the color of old paper. You hear a number being called. It is not yours.
look: A beige waiting room full of snowmen holding paper tickets. The sign says NOW SERVING 4. You take a ticket: 9,412. The service window says BACK IN 5 MINUTES, and the note is laminated.

[party]
# Dead end, behind the party hat rune stone: one look, then back out to pick another rune.
title: The Office Party
tease: The portal flashes pink. Music, laughter, and somebody tapping a microphone.
look: A retirement party in an office break room, full of penguins in ties. The banner says HAPPY RETIREMENT, DOUG. Nobody is sure which one is Doug. A penguin has been singing something slow and heartfelt for four minutes, and the punch has fish in it.

[laundro]
# Dead end, behind the ring rune stone: the laundromat. One look, then back out to pick another rune.
title: The Laundromat
tease: The portal goes mint green. Warm air, a steady hum, and the smell of lavender.
look: A laundromat at three in the morning. A ghost is trying to fold a fitted sheet, and it is not going well. On closer inspection, the ghost may be the fitted sheet. One sock tumbles alone in a dryer.

[rooftop]
# The anime dating sim on a rooftop at sunset. The scene itself is in
# [rooftop.scene], and each answer has its own section after that.
kind: ???
title: Rooftop, Sunset
corner: Rooftop, sunset
affection: Affection
outro: Joy's affection went up. Route chosen: {route}. The rooftop flickers, and pixels start creeping back in at the edges.
back: Back to the pixels

[rooftop.scene]
# The scene, one line per tap, in order. "narrator" lines have no name tag.
# "joy" lines are Joy talking, and the word after the dot is her face: neutral, smile, blush or pout.
# Her name tag comes from [voices].
# "buddy.cat" and "buddy.pigeon" lines only play when that companion is with you.
narrator: The portal hiccups. The world goes soft. One by one, the pixels smooth themselves out.
narrator: A rooftop at sunset. Cherry blossoms, even though it is December. Somewhere, a piano you cannot see.
buddy.cat: The alley cat has gone soft-focus and sparkly. It looks appalled.
buddy.pigeon: The pigeon has huge shimmering eyes now. He refuses to discuss it.
joy.pout: You. You are the one who has been setting off my alarms all night.
joy.neutral: I am Joy. I look after these portals. Night shift. Do you know how much paperwork one unplanned trip to Chicago is?
joy.blush: I-it is not like I was worried about you or anything. I just noticed. That you were gone a while.
joy.neutral: Nice tie, by the way. Very... you.
joy.smile: My shift ends when the sun does. I can send you anywhere from here. So. Where are we going?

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
joy.pout: Pie. I offer you anywhere in the world and you say pie. ...That is actually kind of charming. Do not tell anyone I said so.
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
story: The pixels snap back, but this is not the portal room. A stage, a podium and one spotlight. Behind the podium stands a small boy in a glowing red coat, holding a stack of cards.
more: ...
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
story: In the dark, a TV you didn't notice flickers on by itself. A cheerful voice says, "We'll be right back after these messages."
more: ...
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

[playroom]
# Regis's childhood memory, played as a castle battle with toy blocks, after Neopets'
# Castle Battles. You and the kid take turns firing one cannonball each. Knock the other side's
# treasure chest over, or off its red square, to win. It is a first draft of the storybook's
# childhood flashback: somebody tells him to be nice, and grown-up Regis looks back on it.
kind: Castle battle
title: The Playroom
story: Behind the stage is a playroom from years ago. You are small again, in a clip-on gold tie. Two toy-block castles face off across the rug, and a kid in a paper crown guards the far one. The boy in the red coat sits in the corner, watching.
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

[survey]
# Between the Playroom and FriendScape: Regis at nine, on the living-room carpet, playing along with
# Monty Silver's survey show on TV (the same Monty as in The Warm-Up). Monty asks his question ("ask");
# the board hides five answers, and you guess from eight. How many people said each one is in
# SURVEY in index.html, and {n} in a "found." line is that number. The three nobody said each have
# a "wrong." line and are a strike; after three, Monty turns the rest of the board over himself.
# The picture is drawn by surveySvg() in index.html; "picture" and "picture.done" describe it.
kind: Play along
title: Ask a Hundred
story: The toy castles fold away, and the rug turns into the living-room carpet. You're nine, sitting much too close to the TV. It's Saturday night, so Monty Silver is on: the show where they ask a hundred people a question, and you guess what they said.
start: Turn it up
more: ...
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
found.friends: monty: Friends! The number one answer. {n} people said it, and I bet the rest were thinking it.
found.food: monty: Food! {n} people. I'd have said it first, and I've seen my waistline.
found.music: monty: Music! {n} people. Somebody always brings a guitar, and somebody always wishes they hadn't.
found.games: monty: Games! {n} people. The kind where everybody gets a turn, I hope.
found.decorations: monty: Decorations! {n} people. Paper chains count. They always count.
wrong.winning: A big red X. "Winning?" Monty shakes his head. "Not one person." You frown at the TV. Winning is the whole point of a party.
wrong.prize: A big red X. "A big prize, at a party?" Monty chuckles. "What kind of parties do you go to, son?" He's not talking to you. It feels like he is.
wrong.money: A big red X. The studio audience goes "ooh." You decide the hundred people are wrong.
# How it ends: "clear" if you found all five, "out" after three strikes. Then "score", then "signoff".
clear: The whole board, turned over, and you got every one. You throw both arms in the air.
out: Three strikes. Monty turns the rest of the board over himself, and there it is, what the hundred people said.
score: {n} points. In the living room, nobody is keeping score but you.
signoff: Then you stand up on the carpet, hold your hairbrush like a microphone, and say his sign-off with him, word for word: "Drive home safe, and be kind to somebody."
picture: A living room at night. A kid in striped pajamas sits on the carpet much too close to a wooden TV set, where Monty Silver stands beside a board of five answers. A crayon drawing lies beside him
picture.done: A living room at night. A kid in striped pajamas stands in front of a wooden TV set, holding up a hairbrush like a microphone. A crayon drawing lies on the carpet
# A look around the living room: tap the lamp, the picture, the TV's knobs or the drawing (SURVEY.hots
# in index.html). A look doesn't count as a guess.
at.lamp: The lamp is turned down low, so the TV looks brighter. That's the deal on Saturday nights: the lamp stays on, and you get to stay up for Monty.
at.photo: A picture of a little white house in a green field. It came with the frame. Nobody ever took it out.
at.knobs: Two knobs, one for the channel and one for the volume. Nobody touches the channel knob during Ask a Hundred. That's a rule. You made it.
# Tap the knobs a second time, then a third.
at.knobs.again: Click. A man in a gold suit and a crown: "Jackpot King Moving and Storage! We move anything!" Click. Back to Monty, fast. Nobody saw.
at.knobs.done: You leave the knob alone. A rule is a rule.
at.drawing: Your drawing, half done, in red crayon: a man in a tie behind a desk, and a long table of people all looking at him. You haven't decided yet which one is you.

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
story: Years pass in a blink. You're fourteen, it's two in the morning, and the family computer glows in the dark. The world on it goes blocky: a little polygon town under a black sky, where strangers shout in yellow letters. Your bag holds an axe, a tinderbox and a Christmas cracker, but not one coin. A yellow arrow bobs over a newbie by the trees.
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
examine.axe: A bronze axe. It has seen better days, and so have you.
examine.tinderbox: Useful for lighting a fire.
examine.logs: Logs, freshly cut.

# Answers that come up anywhere.
nothing: Nothing interesting happens.
cant: You can't reach that.
busy: {name} is too busy fishing to answer.
report: Thank you. Your report has been received, and someone will look at it in a year or two.
alone: You can't pull a cracker on your own. Use it on another player: click it in your bag, then click them.
pine.chop: You raise your axe, and the whole town gasps. You lower your axe.

# The newbie, {tim}. First he's cold.
tim.cold: tim: hi... im new. its so cold here. do u know how 2 make a fire?
tim.how: You do, as it happens. Chop down a tree for some logs, then light them with your tinderbox.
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
tim.hint: He's warming his hands by your fire. Now pull your cracker with him: click it in your bag, then click him.

# Chopping and lighting.
chop: You swing your axe at the tree.
chop.logs: You get some logs.
chop.level: Congratulations, you've just advanced a Woodcutting level! You are now level 2.
chop.more: You get some more logs.
chop.hint: Logs! Click them in your bag to light them.
light: You crouch down and strike your tinderbox.
light.done: The fire catches, and the logs begin to burn.
light.level: Congratulations, you've just advanced a Firemaking level! You are now level 2.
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
kept.end: One fire, one newbie, one name on your friends list. You've had bigger wins. You can't think of a better one.
# If you take it.
took: You put on the rarest hat in the game. Every player in town wants to trade you.
took.tim: tim: np! merry friendsmas :)
took.gone: {tim} has logged out.
took.end: The rarest hat in the game, and a crowd of strangers who want it. Somehow your head has never felt colder.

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
wild.warn: WARNING! Past this ditch is the Wilderness, where other players can attack you. Cross it anyway?
wild.go: Cross the ditch
wild.stay: Stay here
wild.stayed: Probably wise.
wild.attack: pker: red: SIT
dead: Oh dear, you are dead!
dead.back: You wake up under the Christmas tree with all your things. This game is kinder than most.
dead.taunt: pker: wave: gf

# Everybody else, when you talk to them, trade with them or use your cracker on them.
rich.talk: rich: wave: buying gf
rich.trade: rich: lol ur poor
rich.cracker: rich: i have 6 party hats. still lonely tho
doubler.talk: doubler: flash1: DOUBLING MONEY!! trade me
doubler.trade: You have 0 coins. Doubled, that's still 0.
doubler.cracker: doubler: hand it over, ill pull it 4 u. trust me
doubler.cracker.no: You've met this kind of player before. You've hosted this kind of player before.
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

[warmup]
# Between FriendScape and The Pilot: Regis at nineteen, the kid with the signs at somebody else's
# game show. Monty Silver says a line, and you hold up the sign that tells the audience what to do:
# Applause, Laugh, Aww or Quiet. Each "line" goes with the "cue" in the same place, which is the
# right sign for it (applause, laugh, aww or quiet). "right." and "wrong." lines are what the room
# does when you hold up that sign at the right or the wrong moment. The picture is drawn by
# warmupSvg() in index.html.
kind: The sign kid
title: The Warm-Up
story: A few years on. You're nineteen, in a borrowed blazer, crouched just out of shot at somebody else's game show with an armful of signs. The host is Monty Silver, a legend with silver hair. Your whole job is to tell four hundred people what to feel, and when.
# Added to the story after Ask a Hundred ([survey]).
survey: You know his show by heart. You used to answer his questions from the living-room carpet, and say his sign-off into a hairbrush.
start: Places
more: ...
sign: Applause
sign: Laugh
sign: Aww
sign: Quiet
keys: Hold up a sign: tap it, or press 1 to 4.
line: monty: Good evening, and welcome to the show!
cue: applause
line: monty: My wife says I should get a real job. I told her, honey, I ask questions for a living. She said, then ask yourself why you're still here.
cue: laugh
line: monty: Our first contestant drove nine hours to be with us tonight, with her grandmother in the passenger seat. Grandma turns ninety-one today.
cue: aww
line: monty: Sixty seconds on the clock. One question left. Here it comes.
cue: quiet
line: monty: That is... correct!
cue: applause
line: monty: And that's all the time we have. Drive home safe, and be kind to somebody.
cue: applause
right.applause: The room roars right on cue.
right.laugh: Four hundred people laugh at exactly the same moment. It sounds like a wave hitting a pier.
right.aww: Four hundred people say "aww" together, softly, like one very large grandmother.
right.quiet: The room goes so still you can hear the lights hum.
wrong.applause: The room bursts into applause. Monty's smile doesn't move, but his eyes find you.
wrong.laugh: The room laughs. Nothing funny was said. Monty waits it out like weather.
wrong.aww: The room goes "aww". Nobody is sure why, least of all Monty.
wrong.quiet: The room goes dead silent. Monty's line hangs in the air with nobody to catch it.
# After the last line, by how many signs were right: five or six, three or four, or fewer.
end.great: The floor manager takes the signs out of your hands. "Kid, you weren't watching Monty. You were watching them." She points at the audience. "That's a host's trick, not a sign kid's."
end.ok: The floor manager takes the signs back. "Not bad. You keep watching the wrong face. Watch theirs."
end.bad: The floor manager takes the signs back, one at a time. "Never mind Monty. Watch the people. They'll tell you what they need."
# Always last.
farewell: On his way past, Monty claps you on the shoulder. "You've got a face for this, kid. Somebody ought to put it on camera."

[cuecards]
# Right before The Pilot: Regis at twenty-two, five minutes before his very first show, drops the
# six index cards with his opening on them down the church basement's stairs. Put them back in
# order: the right card is read out with its "read." line. A card picked too soon gets its "early."
# line (the card just before it is always still on the floor then), and "after" names that card.
# The order is in CUE in index.html; the picture is drawn by cueSvg().
kind: Put them in order
title: Five Minutes to Air
story: Years pass again. You're twenty-two, at the top of the stairs down to a church basement, five minutes before your very first show goes on the air. Your opening is written on six index cards. You miss the bottom step, and the cards go everywhere.
start: Pick them up
ask: Which card comes first?
keys: Tap the card that comes next, or press 1 to 6.
more: ...
# What is written on each card, in the right order. Keep them short.
card.hello: HELLO!
card.name: WHO I AM
card.place: WHERE WE ARE
card.prizes: THE PRIZES
card.wheel: THE WHEEL
card.meet: MEET THEM
read.hello: regis: Good evening, and welcome to the very first show!
read.name: regis: I'm your host, Regis. Yes, that's my real name. My mother says it's a strong name for a host.
read.place: regis: We're coming to you live from a church basement. Tonight's show is brought to you by the coffee urn in the corner.
read.prizes: regis: We've got some fabulous prizes tonight. I know, because I made them myself.
read.wheel: regis: And it all comes down to the wheel. Every spin wins something. I checked.
read.meet: regis: So let's meet tonight's contestants!
# Read too soon. The first card is never too soon, so it has none.
early.name: You read it to the folding chairs: "I'm your host, Regis." It sounds like you walked in without saying hello.
early.place: You read it to the folding chairs: "Live from a church basement!" They don't even know who you are yet.
early.prizes: You read it to the folding chairs: "Fabulous prizes tonight!" Nobody has told them where they are yet.
early.wheel: You read it to the folding chairs: "It all comes down to the wheel!" Down to the wheel for what? You haven't said a word about the prizes.
early.meet: You read it to the folding chairs: "Let's meet tonight's contestants!" Then what are they playing on? The wheel comes first.
after: The card that says {card} comes right before it.
# Tap around the basement at any time.
at.door: Up the stairs, people are stamping snow off their boots in the hall. Your first audience.
at.clock: The basement clock. It runs a little fast. You hope it runs a little fast.
at.onair: ON AIR. Your roommate wired it to a light switch by the door. It isn't on yet.
at.chairs: Folding chairs, set out in a row by hand. The bedsheet banner is rolled up under them, the paint still a little wet.
at.urn: The coffee urn gurgles in the corner. Tonight's sponsor, and it has no idea.
# The ending: "done", then "clean" if nothing was read too soon, or "mixed" with how many were.
# Then "call", from the top of the stairs.
done: Six cards, back in order, back in your hand.
clean: You never read one out of order. Your hands are shaking anyway.
mixed: You read {n} cards out of order to the folding chairs. They won't tell anyone.
mixed.one: You read one card out of order to the folding chairs. They won't tell anyone.
call: Your roommate, who is also tonight's floor manager, leans over the stair rail: "Thirty seconds! And your tie's on crooked."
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
story: Years pass again. You're twenty-two, in a church basement that smells like coffee, and a camera with a red light is pointed at you. It's the first night of your very first show. The prize wheel is a pizza box on a broom handle. You painted it yourself.
# After the story, only if Regis held up the signs in The Warm-Up: "read" if five or more were right, "learn" if not.
signs.read: Nobody down here holds up signs. You don't need them. You watch the folding chairs.
signs.learn: Nobody down here holds up signs. You'll have to watch the folding chairs yourself, like the floor manager said.
# After Five Minutes to Air, this comes instead of "story": he's already down the stairs.
story.cards: Thirty seconds later, a camera with a red light is pointed at you, and the basement smells like coffee. It's the first night of your very first show. The prize wheel is a pizza box on a broom handle. You painted it yourself.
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
intro: regis: Our first contestant drove here through the snow with her hazard lights on the whole way. Give it up for Mrs. Abernathy!
intro: regis: Our second contestant didn't show, so please welcome the church janitor, who had a minute. Gus, everybody!
intro: regis: And our last contestant is eight years old and standing on a phone book. Tess, step right up!
spin: Spin
keys: Hold Spin (or Space), and let go when the bar looks right.
spinning: Round and round it goes...
# After about 25 seconds with no spin (PILOT.hintAfter in index.html).
hint: The floor manager, who is also your roommate, holds up a cardboard sign: SPIN THE WHEEL.
# Where the wheel stops. The first line plays the first time a wedge comes up, and the second line
# any time after that.
pie: The pie! It's your dinner. You hand it over anyway, and {name} holds it up like a trophy.
pie: You don't have a second pie. You promise {name} one by Tuesday, and write it on your hand so you won't forget.
five: Five dollars! You take it out of your own wallet. It's the last bill in there. {name} folds it away like it's a hundred.
five: Your wallet is empty now, so {name} gets an IOU on a napkin, signed with a flourish.
hug: {name} wins a hug, and you give a good one. Somewhere behind the camera, somebody sniffles.
hug: Another hug. Nobody has ever complained about a second hug.
again: Spin again! The wheel says so, and you painted the wheel, so it's the law.
again: Spin again, again. The audience counts it down with you.
song: {name} wins a song. You sing one, badly and all the way through, and {name} joins in on the last line.
song: Another song. You only rehearsed the one, so you sing it again, slower.
car: A new car! You hand {name} a toy car with a bow on it. The audience laughs, and {name} drives it right across the podium.
car: Another new car! It's the same toy car. {name} doesn't mind.
box: The mystery box! {name} opens it. Inside is a note in your handwriting: YOU WERE GREAT.
box: The mystery box again. You were ready for this. The second note says YOU WERE GREAT TOO.
high5: {name} wins a high five. Under the paint it used to say BANKRUPT. You painted over it last night, because nobody should go home with nothing.
high5: Another high five. This time the whole audience gets in on it.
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
# The end of the show. Each line plays with one tap, and the last one ends the room.
end: regis: That's our show! Thank you for coming out in the snow. You were all wonderful, and you all won. Goodnight!
end: The red light on the camera clicks off. Nobody got rich tonight. Everybody went home with something.
end: regis.thinks: I made that wheel out of a pizza box. I gave away my own dinner. I'd forgotten I used to do it like that.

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
story: Years pass. You're thirty-four, and tonight is show number five hundred. The blizzard of the decade has shut the whole city down, so the studio audience is three people in their coats. The loading door is stuck open, and the snow is blowing straight onto the teleprompter. The words are icing over as they scroll.
start: Roll camera
keys: Pick the word under the ice before the line scrolls away, or press 1 to 3.
more: ...
said: regis: {line}

line.open: Good evening, and welcome to {word} number five hundred!
word.open: show
fake.open: snow
fake.open: shoe
good.open: Three people in coats clap. One of them has mittens on, so it sounds like two and a half.
oops.open: One of the three people in coats laughs. In fairness, it is mostly snow tonight.
oops.open: The camera operator mouths: shoe? You smile like you meant it.

line.prize: Tonight, one lucky contestant drives home in a brand-new {word}!
word.prize: car
fake.prize: cat
fake.prize: cart
good.prize: The turntable creaks round under the car. Somebody out there whistles.
oops.prize: All three heads in the front row turn toward the prize door, hopeful.
oops.prize: The model on the turntable glances down at the car, then back at you.

line.drive: Our first contestant drove four hours through the {word} to be here.
word.drive: storm
fake.drive: stork
fake.drive: stone
good.drive: She waves from the front row, still in her scarf.
oops.drive: She nods slowly, as if that's exactly what happened. Maybe it is.
oops.drive: It sounds heroic. She sits up a little straighter.

line.hand: Let's give her a big {word} of applause!
word.hand: round
fake.hand: mound
fake.hand: hound
good.hand: Three people give it everything they've got. It almost sounds like a crowd.
oops.hand: They clap anyway. Three people can make a surprising amount of noise.
oops.hand: Somewhere in the building, a dog barks once, right on cue.

line.home: And to everyone watching at home tonight: stay {word} out there.
word.home: warm
fake.home: worm
fake.home: warn
good.home: Out in the dark city, a few thousand kitchens with the TV on and the power still holding.
oops.home: You hold the smile. Five hundred shows have taught you how to hold a smile.
oops.home: It comes out like a weather alert. To be fair, it is one.

line.break: We'll be right {word} after these messages!
word.break: back
fake.break: black
fake.break: bark
good.break: The red light blinks off. The floor manager gives you a thumbs-up with a frozen thumb.
oops.break: The red light blinks off. For once, the timing is perfect.
oops.break: Somewhere in the building, a dog barks back. You have a co-host now.

# Tap around the studio at any time. A look doesn't stop the clock.
at.door: The loading door has been stuck open since the first flake. Two stagehands tried. The snow won.
at.sign: Five hundred, in light bulbs. Somebody ordered it months ago, before anybody knew about the snow.
at.prompter: The teleprompter glass. Frost creeps in from the edges every time the wind comes through the door.
at.row: Three people in coats and hats, the whole studio audience. They came anyway.

# Too late: the line scrolls off before you pick. One each time, in order.
late: The line scrolls off the top before you can read it. You fill the gap with a joke about the weather. Everyone laughs. The weather doesn't.
late: Gone again. You tell the camera the prompter has frozen solid, which is true, and the front row cheers you on.
late: You make up the rest of the line yourself. It comes out sounding warmer than the script.
late: Another one lost to the ice. You lean in to the lens and just talk, the way you did in the church basement.
late: You wing it. Nobody at home can tell. Your producer, watching on a frozen monitor, can.
late: The last of the words are gone under the ice. You say goodnight in your own words instead.

done: Show five hundred is over, and the snow has finally stopped at the door.
clean: You read every line right through the ice. Nobody watching at home will ever know how close it was.
mixed: The ice got the better of {n} lines, and the three people in coats will tell the story for years. It's the one show of yours people still ask about.
mixed.one: The ice got the better of one line, and the three people in coats will tell the story for years. It's the one show of yours people still ask about.
call: Your old roommate, still your floor manager after five hundred shows, sweeps the ice off the prompter with one sleeve. "Same time next week."
picture: A TV studio in a snowstorm: a 500 sign in bulbs, a loading door stuck open with snow drifting in, the host at centre stage with snow on his shoulders, a camera with its teleprompter glass icing over, and three people in coats in the front row
picture.done: The same studio after the show, the camera's red light off and the snow settled on the floor

[bigboard]
# Right after The Pilot: the thousandth show, years later, at the very top. Twelve tiles on the Big
# Board hide six prizes: turn over two at a time to find the pairs. A miss costs nothing. Each pair
# found plays its prize's line, which is the prize and then the night it cost. The last pair plays
# its line and then "done". The prize pictures and the order of things are in MATCH in index.html.
kind: Match
title: The Big Board
story: Years pass, fast this time. It's your thousandth show. The suit is real, the tie is real gold thread, and the whole country is watching. Behind you, the Big Board lights up: twelve tiles, six prizes. Match them all, and they're all yours.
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
picture.won: The same studio with every prize on the board turned over and the lights round it flashing
picture.fan: The same studio with every prize turned over, the lights flashing, and one old woman in a cardigan lit up at the back of the audience
# A miss turns the tiles back over. These take turns.
miss: No match. The tiles flip back over.
miss: The audience groans, right on cue.
miss: Not that one. You know this board by heart. You know it better than most people's birthdays.
# One line per prize, when its pair is found.
car: A brand-new car! The audience screams. It taped the night you were supposed to drive everyone up to the lake. They took the bus.
trip: A trip for two! That one taped on a friend's birthday. You sent a card. Your assistant signed it.
tv: A big-screen TV! You watched yourself on it that Christmas, alone, in a very nice apartment.
watch: A solid gold watch! It kept perfect time. You were still late to everything that wasn't on a schedule.
sofa: A whole new living room set! Eight chairs. Nobody ever came over to sit in them.
trophy: The trophy! Best Host, five years running. You thanked everyone in the business. You forgot everybody else.
# Then this, if you played The Pilot tonight: {name} is its first contestant.
fan: Then a light finds one person, way at the back, still clapping. It's {name}, from your very first show, in her good cardigan. She came to all thousand. You never once looked up.
# After The Blizzard Show too, this comes after "fan".
fan.storm: Even the night of the blizzard. She was the one in the red hat.
done: The board is clear, and the lights go wild. You won everything on it. You turn round to tell somebody, and the stage is empty, the way it always was after the show. Every prize on that board was a night you spent here instead.

[rerun]
# Right after The Big Board: two old TVs on a cart, one playing The Pilot ([pilot]) and one the
# thousandth show ([bigboard]), set up the same way. Tap what changed: there are five, and each
# "found." line plays when you find it, on either screen. Tapping anything else plays the next
# "same" line. After a few misses in a row, the next one left glints and "hint" plays. The picture
# is drawn by rerunSvg() in index.html.
kind: Spot the difference
title: The Rerun
story: Past the Big Board, a dark room with two old TVs on a cart, side by side. One is playing your first show. The other is playing your thousandth. Same set-up, same host, same grin. Tap what changed.
# What the picture shows, for screen readers.
picture: Two old TVs on a cart. On the left, a church basement: a pizza-box prize wheel, a young host in a brown suit, a cardboard podium with a pie on it, a bare bulb, and five people leaning in. On the right, a big studio: a board of lights, the same host in a dark suit and a gold tie, a shiny podium with a little red car on it, a lit APPLAUSE sign, and a crowd too big to make out
# The labels under the two TVs.
tv.first: EPISODE 1
tv.last: EPISODE 1000
status: Found {n} of 5
found.wheel: The wheel. You painted the first one on a pizza box. By the thousandth show it's a board of lights, and a crew of nine runs it from a booth you've never been inside.
found.host: The brown suit is gone. The gold tie is real gold thread now. The grin is the same grin. You checked.
found.prize: The prize. In the basement it was a pie, your own dinner. By the thousandth show it's a car, and nobody in the second picture looks hungry.
found.light: In the basement, a bare bulb. By the thousandth show there's a sign that lights up APPLAUSE, so nobody has to watch you to know when.
found.audience: Five folding chairs in the first one, and everybody in them is leaning in. A whole country in the second, and you can't make out a single face.
# Added to the audience line after The Pilot. {name} is its first contestant.
found.audience.fan: Except one, way at the back, in her good cardigan. {name}. She's in both.
same: That's the same in both.
same: Same in both. Some things didn't change.
same: No, that's the same. Look again.
hint: Something on the right catches the light.
more: ...
# After the last one: "end", then "choose" and two buttons. The tape he keeps ("kept.") comes back
# at the ending ([ending] "tape.").
end: Both tapes run out at the same moment. In both, you wave at the camera and say, "See you next week!" Only one of you is looking at the people when he says it.
choose: Both tapes pop out of the machines. There's room in your pocket for one.
keep.first: Take Episode 1
keep.last: Take Episode 1000
kept.first: You take the church basement. The label is in your own handwriting, and the tape is lighter than you remember.
kept.last: You take the thousandth show. It's heavier than it looks. You leave the basement in the machine.

[portal.again]
# Back in the portal room. Anything not given here comes from [portal].
story: Back in the portal room, with one socket left to fill. Pick a rune you have not tried yet.

[maze]
# A first-person maze in the style of a 90s PC game. The words painted on the walls
# and on the panel under the view are part of the pictures, so they stay in the code.
kind: 3D maze
title: The Maze
story: The floor tilts. Torch-lit dungeon corridors, a low ceiling, and everything looks a bit 1996. Somewhere down here is a portal out.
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
win: You walk into the swirl. The corridors fold away like a screensaver switching off, and you are standing in front of the vault with both shards.

[vault]
# A small, tidy room behind the vault door. Three things to remember, then the mirror.
kind: Story
title: The Vault
story: Both shards click in and the vault swings open. No treasure. Just a small, tidy room that smells like cinnamon. Somebody lives here.
status: Tap around the room. Memories stirring: {n} of 3
status.done: All three memories are stirring. The mirror is waiting under its sheet.
tie: A spare gold tie on a hook, still in its dry-cleaning bag from the studio.
drawing: A crayon drawing of the Friendsmas table. Every chair has a name on it. At the end is one extra chair, pushed back from the table, with no name at all. You've seen it before, scrawled on a wall in the maze, at about the height of a small boy.
# Only after Ask a Hundred, added to the end of "drawing".
drawing.kid: You used to draw tables like this on the living-room carpet when you were nine, back when you hadn't decided which one was you. You picked the desk.
recipe: A cue card from last Friendsmas. It says "And the grand prize goes to..." The rest is scorched.
# After Five Minutes to Air, this is added to "recipe".
recipe.cue: It's the same handwriting as the six cards you dropped down the basement stairs, only neater. You never dropped a card again.
boxes: Three gift boxes, each wrapped with suspicious care. They can wait a minute.
# The prize wheel from Regis's first show ([pilot]), in the corner. It isn't one of the three memories.
wheel: The pizza-box prize wheel from your very first show, leaning in the corner. Somebody kept it all these years. The high five is still painted over BANKRUPT.
# The Best Host trophy from the Big Board ([bigboard]), on a shelf. It isn't one of the three memories either.
trophy: Your Best Host trophy, on a shelf by itself. Somebody keeps it polished. Taped under it, in red crayon: BEST AT WHAT?
# The APPLAUSE sign from The Warm-Up ([warmup]), against the wall. Not one of the three memories.
sign: The APPLAUSE sign from Monty Silver's show, the night you were nineteen. You took it home on your last night as the sign kid. You never once needed it again.
# Only after The Blizzard Show: a snapshot pinned to the wall by the shelf.
photo: A snapshot from show five hundred: three people in coats and hats, waving under the 500 sign. On the back, in your old roommate's writing: SAME TIME NEXT WEEK. You never went back to that studio.
# The boy in the red coat, crouched behind the boxes (only if you tap his face).
peek: The boy in the red coat is crouched behind the gift boxes, shaking one next to his ear. He sees you, puts it back very carefully, and is gone.
mirror.wait: A tall mirror under a dust sheet. Your hand stops halfway. Not yet. Look around first.
mirror: You pull the sheet away. The man in the mirror is thinner than you remember, a little see-through at the edges, like smoke.
# Added to the mirror line when that companion is with you.
mirror.cat: The cat presses against your leg and stays close.
mirror.pigeon: The pigeon coughs. "You look like you've seen a ghost."
remember: Remember
# After the flashback: what was he, really? The answer also changes the ending.
who: All those years at the podium. What were you, really?
guest: "The one who wanted a seat at the table."
planner: "The one who always had to win."
bandit: "A showman. The grin stays on."
guest.after: You say it out loud. It feels like setting down something heavy.
planner.after: It starts coming back. Three boxes. Two traps. You set those traps yourself, years ago, so nobody could beat you. You can almost remember which is which, and you hold on to that faint memory.
bandit.after: You straighten your tie. The show must go on, so you pull a lucky mitten out of your own pocket.

[flashback]
# The memory behind the mirror: last Friendsmas, in four sepia pictures, one line each, one tap each.
title: Last Friendsmas
panel1: Last Friendsmas. The studio lights are hot, and you are where you always are: behind the host's desk.
panel2: Every year you ask the questions while the friends laugh together between rounds. Every year you count the chairs at their table. There is never one for you.
panel3: Then they beat you anyway. The confetti came down, and the money went to them.
panel4: The lights went out, and you faded into smoke right there at the desk.
more: Keep remembering
done: Come back to now
count: Memory {n} of {total}

[stash]
# The grand prize is in one of three gift boxes. The other two are snowball traps.
kind: Pick a box
title: The Stash
story: Three gift boxes, each wrapped with suspicious care. One holds the grand prize from last Friendsmas. You rigged the other two with snowballs so nobody could beat you, and you do not remember which is which.
green: Green
blue: Blue
plum: Plum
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
story: The envelope is heavy in your hand. Heavier than money should be. Then the vault floor cracks open between you and the door, and under it is the dark you woke up in, full of smoke.
fall.cat: The cat goes over the edge and hangs on by its claws, yowling.
fall.pigeon: The pigeon goes over the edge, flapping hard and getting nowhere. It turns out he can't fly. He never could. That's why he took up cards.
fall.boy: The boy in the red coat is standing right where it opens. He goes over and catches the edge with both hands. He doesn't call for help. He just looks at you.
# What the picture shows, for screen readers: who is hanging on, and afterwards.
picture.cat: The vault floor split open over a dark full of smoke. The alley cat hangs from the edge by its claws, and Regis stands over it holding the gold envelope
picture.pigeon: The vault floor split open over a dark full of smoke. The pigeon hangs from the edge, and Regis stands over him holding the gold envelope
picture.boy: The vault floor split open over a dark full of smoke. The boy in the red coat hangs from the edge, and Regis stands over him holding the gold envelope
picture.after: The vault floor closed up again, with a seam where the crack was and a gold envelope lying by the door
# The buttons.
reach: Reach down
one: Pull with one hand
drop: Let go of the envelope
pull: Pull
# After each one-handed try, in order (the last one repeats). Nobody falls.
slip: You grab hold with your free hand. Your other hand won't open. It's holding the envelope.
slip: One hand isn't enough. They slip a little further.
slip: You pull again, one-handed. The envelope weighs almost nothing now, and you still can't put it down.
# Letting go, then pulling with both hands. "heave" is said after each pull but the last.
dropped: You open your hand. The gold envelope tumbles into the dark, and whatever was inside it goes up in a little curl of smoke. This time, it isn't you.
heave: Both hands. You pull, and they come up a little.
# Safe, by who it was. Then "after".
saved.cat: Up comes the cat, all claws and outrage. It sits on your foot and won't look at you, which from a cat is a thank-you.
saved.pigeon: Up comes the pigeon in a cloud of feathers. He straightens his hat. "We never speak of this."
saved.boy: Up comes the boy. He dusts off his red coat, and for the first time tonight he smiles at you. "You let go of it," he says, as if he's waited years to say it. Then he's gone.
after: The crack closes up as if it was never there. Your envelope is lying by the door, flat and light, as if it fell the long way round.

[greenroom]
# Regis's dressing room, between the Stash and the Finale. In the mirror he has almost faded away.
# Rub the powder puff over his reflection (or press Powder) to bring him back before the show.
# "step1" and "step2" come in as he fills in, and "done" when he's all there.
kind: Makeup
title: The Green Room
story: Behind the boxes, a door with a gold star on it. Your dressing room: bulbs round the mirror, a rack of gold ties, a powder puff on the counter. Out on the pond, the ice only showed half of you. In the mirror you are barely there at all. A note is taped to the glass, in red crayon: YOU'RE ON IN FIVE. THEY WILL WANT TO SEE YOU.
powder: Powder
keys: Rub the puff over your reflection, or press Powder.
step1: Bit by bit, you come back. Some hair. Some grin. Not the whole grin yet.
step2: The tie. The shoulders. The face looking back is tired. Tired is fine. Tired shows up on camera.
# After Five Minutes to Air, this comes after "step2".
tie: You straighten the tie without being told. Somebody told you once, thirty seconds before your first show, and it stuck.
done: There you are. Solid enough to stand at a podium, for one more show at least. Someone small knocks on the door. "Places."

[wings]
# Between the Green Room and The Finale: the dark wings beside the stage. A row of nine lights hangs
# over the stage, on an old board where each switch flips its own light and the two beside it.
# Turn all nine on. How many switches start out wrong is set in WINGS in index.html; the picture is
# drawn by wingsSvg(). "first" plays after the first flip, then "lit" after each one ({n} is how
# many are on; "lit.one" when only one is). After a few flips, "hint" adds a note naming a switch
# that helps ({n}). The room ends with "done", then "clean" if no flip was wasted.
kind: Lights
title: The Wings
story: You step out of the dressing room into the wings, and it's pitch dark. Out past the curtain, somewhere, is the podium. Over the stage hangs a row of nine lights, and by your hand is the old lighting board, one switch for each. A few of them are on. You need all nine.
keys: Flip a switch, or press 1 to 9.
first: The light flips, and so do the two beside it. Whoever wired this board was in a hurry.
lit: {n} lights on, out of nine.
lit.one: One light on, out of nine.
hint: There's a note taped to the board, in red crayon: TRY {n}.
done: The last light comes on, and the row is full: nine bright circles on the floor, all the way out to the podium. Last Friendsmas, the lights went out on you. This time you turned them on yourself.
clean: You didn't waste a single flip.
picture: The dark wings of a studio: Regis by the edge of a red curtain at an old lighting board, and a row of nine stage lights over an empty podium, {n} of them on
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
story: The lights come up on a studio you know by heart. Your music. Your floor. Your audience, out there in the dark. But somebody has turned the chairs around. You are standing at the contestant's podium, and the boy in the red coat is sitting at your desk.
# Only after The Wings, added to the end of "story".
lights: Up in the rig hangs a row of nine lights, the ones you turned on yourself.
more: ...
talk: spirit: Ladies and gentlemen, welcome back to the show! Tonight's contestant has come a very long way to be here.
talk: regis: That's my line. That's my desk. That's my...
talk: regis.thinks: That's my audience. Why are they all so quiet?
talk: spirit: One question for the grand prize. All three lifelines are still on the board. Take as long as you like.
# Said just before the last talk line, only if you caught the boy peeking tonight (see PEEK in
# index.html): the first line for once, the second for twice, and so on.
seen: spirit: Before we begin. You caught me peeking once tonight. Most contestants never look up.
seen: spirit: Before we begin. You caught me peeking twice tonight. Most contestants never look up.
seen: spirit: Before we begin. You caught me peeking three times tonight. You were looking for me, weren't you?
seen: spirit: Before we begin. The window, the fire escape, the ring, the boxes. You found me every single time. Nobody has ever done that.
# Said just before the last talk line, only if you picked up the ticket in the Waiting Room behind
# the portal (one tap each, in order).
ticket: spirit: Oh, and one more thing. Now serving ticket number 9,412.
ticket: regis: That's me. I've been holding this all night.
ticket: spirit: Thank you for waiting.
# Said just before the last talk line, only if you let go of the envelope in Both Hands ([ledge]).
letgo: spirit: One more thing, folks. Earlier tonight, with the grand prize in his hand, our contestant opened it and let it go.
letgo: spirit: That has never once happened on this show.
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
fifty: The board hums, and two answers blink out. Two are left. A snowman asked you the same thing tonight.
# Ask the audience: the house lights come up on everyone you met tonight. "poll" lines are their
# votes in percent, one per option, in order. Then a line for whoever came with you, and a job for
# the people in the real room.
audience: The house lights come up. The audience is everyone you met tonight: the snowman bouncer, {yeti}, three snowmen from the fort, and the goose, {goose}. They vote.
poll: 6
poll: 3
poll: 4
poll: 87
# {yeti} in that line: whether the portal took Regis to the Ice Cave, where the yeti was asleep.
yeti.met: a yeti in pajamas
yeti.stranger: a yeti in pajamas you have never met
# {goose} in the line above: whether Regis woke the goose in the shed or let it sleep.
goose.bit: who is still mad at you
goose.slept: who slept through your whole visit to the shed and is somehow mad at you anyway
audience.cat: The alley cat votes by sitting on the answer it likes.
audience.pigeon: The pigeon votes twice. Nobody stops him.
# Then a line for the newbie from FriendScape, by whether you let him keep the party hat.
# {you} is your FriendScape username.
audience.tim.keep: In the middle of the row, a kid in a blue paper party hat holds up a sign in wobbly yellow letters: GL {you}!!!
audience.tim.take: In the middle of the row sits a kid you only half remember. He votes, and waves at you anyway.
# Then a line if the golden monkey statue from the jungle is in your bag.
audience.monkey: Down the row, the jaguar has spotted the golden monkey statue sticking out of your bag. It doesn't vote. It just stares.
# Then a line for the three contestants from Regis's first show ([pilot]): {first}, {second} and {third} are their names.
audience.pilot: At the end of the row sit {first}, {second} and {third}, from the first show you ever hosted. They're clapping before anyone has even answered.
# After The Blizzard Show too, this comes after "audience.pilot".
audience.hat: {first} has kept her red hat on, the one from the night of the blizzard.
# Then a line if Regis held up the signs in The Warm-Up ([warmup]).
audience.monty: In the last seat sits Monty Silver, still silver, the man who said somebody ought to put you on camera. He doesn't vote. He's watching your face.
audience.room: Room, it's your turn. Shout out your answer!
# Phone a friend: one number, one call.
phone: There is only one number saved in your phone. It just says Home. It rings twice.
phone.joy: joy.neutral: ...Regis? You never call. Is this the show? Then pick the answer you would pick if nobody was watching.
phone.end: She hangs up before you can say thank you. You were going to, this time.
# After about 30 seconds with no answer.
help: spirit: No rush. That is what the lifelines are for.
# Locking it in.
final: spirit: Is that your final answer?
final.yes: Final answer
final.no: Let me think
think: spirit: Take your time. Nobody's clock is running but yours.
reveal: spirit: The money. You said that last year, too. Go on, then. Open your envelope.
reveal: spirit: To win. You did win, you know. Most years. Go on, open your envelope.
reveal: spirit: Your show. I don't think it was ever the show you missed. Go on, open your envelope.
reveal: spirit: Final answer. Go on. Open your envelope.
open: Open the envelope
# The Snowman Bouncer asked the money or the love, back at his rope ([snowman]). If Regis said the
# money there and picks the first answer here, "rope.money" comes after its reveal. If he said the
# love and picks the starred answer, "rope.love" comes after card.right: the snowman said "We'll see."
rope.money: Down the row, the snowman bouncer snorts. "Honest, at least."
rope.love: Down the row, the snowman bouncer lowers his sunglasses and gives you one slow nod. Seen.
# If Ask a Hundred was played and he picks the starred answer, "survey" comes after card.right (and
# after rope.love when both happen). The top answer on that board was friends, 38 of a hundred.
survey: You think of the top answer on that Saturday-night board. Friends, thirty-eight out of a hundred. Make it thirty-nine.
# What is inside, for every answer. Then "card.right" for the starred answer, or "card.other".
card: You tear open the gold envelope marked GRAND PRIZE. There is no money inside. Just a folded place card, the kind that sits on a plate at a long table, with your name on it in crayon.
card.right: For once, the answer and the prize are the same thing.
card.other: You turn it over twice, looking for a number. There isn't one.
outro: spirit: Congratulations. You're going home with a seat at the table. The studio lights go down one by one, until all that is left is the light under a door you know.

[ending]
# The last screen, at the end of every path. "title" is its name on the path map and in
# the room select; the screen itself shows "top" and "heading".
title: The Ending
top: The end
heading: Final answer
story: You carry the place card to the friends' door and knock. Somebody reads your name on it, and pulls up a chair for you.
# Then one of these, from his answer in the vault to "What were you, really?"
self.guest: You are the one who wanted a seat at the table, and now you have it.
self.planner: You are the one who always had to win. Next year, maybe just ask to play.
self.bandit: You are still a showman. The grin stays on, and so does the gold tie.
# Then this, if a companion came along.
with.cat: The cat takes the chair next to yours without asking.
with.pigeon: The pigeon deals everyone in.
# Then this, if Regis took the newbie's party hat in FriendScape: he gives it back.
hat: Halfway down the table sits the kid from FriendScape. You find the blue party hat in your pocket and put it on his head. He doesn't say anything. He doesn't have to.
# Then this, if the golden monkey statue from the jungle is in Regis's bag.
monkey: On your way in, you set the golden monkey statue on the windowsill outside. By the time the pie is cut it's gone, and two yellow eyes blink once in the dark.
# Then this, for the tape Regis kept in The Rerun ([rerun]).
tape.first: The tape of your first show goes on the shelf by the door, next to the board games. Somebody says you should all watch it sometime. You say yes, and you mean it.
tape.last: The tape of your thousandth show stays in your coat pocket all night. Nobody asks about it, and you don't bring it up.
# Then this, always: the crayon drawing from the Vault and the maze is on the wall here.
drawing: On the wall by the door hangs a child's crayon drawing of this same table. The empty chair in it isn't empty anymore. Somebody has drawn you in, in purple.
# Under the picture: tap anyone (or anything) at the table for one of these. "hint" shows first.
at.hint: Tap anyone at the table.
at.spirit: The Christmas Spirit stays in the doorway, the way a host stays at the side of the stage. Somebody brings a plate over anyway.
at.snowman: The Snowman Bouncer sits at the cold end of the table with his sunglasses pushed up. In this house, nobody checks a list.
# The yeti: "met" if the portal took Regis to the Ice Cave, "stranger" if not.
at.yeti.met: The yeti in pajamas is awake this time. He passes you the gravy and goes back to his pie.
at.yeti.stranger: The yeti in pajamas has never met you. He passes you the gravy anyway. That's how this table works.
# The goose: "bit" if Regis woke it in the shed, "slept" if not.
at.goose.bit: The goose has a chair of its own and a plate of bread. It's still mad at you, but it's mad at you from closer now. That's progress.
at.goose.slept: The goose has a chair of its own and a plate of bread. It slept through the shed, but somebody told it, and now it's mad at you too.
# The newbie from FriendScape, by how it ended there.
at.tim.keep: The kid from FriendScape is still wearing the blue party hat. He tells the whole table you're the best player he ever met. You don't correct him.
at.tim.take: The kid from FriendScape keeps touching the party hat to check it's still there. Every time, he looks down the table at you.
# The friends, one line per tap, in order.
at.friends: Somebody at the far end is telling the story of last Friendsmas. You're in it. It isn't a flattering story. Everyone laughs, and so do you.
at.friends: Somebody asks what you've been doing all year. "Mostly smoke," you say. They think it's a joke.
at.friends: Somebody saves you the corner piece. You didn't know you wanted it until it was yours.
at.friends: Somebody asks if you'll host next year. "Host what?" you say. "Just dinner," they say.
at.drawing: Up close, the purple you in the crayon drawing has both hands free.
# The window: "jaguar" once the golden monkey statue went back.
at.window: Snow outside. Not the deep kind from tonight. The kind you watch from in here.
at.window.jaguar: The windowsill is empty. The golden monkey statue went home with someone who wanted it more.
# The shelf by the door: "tape" if Regis gave it the tape of his first show.
at.shelf: Board games, most of them missing a piece. Nobody minds.
at.shelf.tape: Your tape sits on the shelf between the board games. Somebody has stuck a note on it: MOVIE NIGHT?
# After Ask a Hundred, a hairbrush stands on the shelf too, and this is added to the shelf's line.
at.shelf.brush: And a hairbrush, handle down, in case anyone needs a microphone.
at.pie: The pie, cut into enough slices for everyone. You count twice to make sure.
at.chair: Your name, on a card, on a chair. You sit down.
# Whoever came along.
at.cat: The cat has decided the table is also a chair. Nobody argues with the cat.
at.pigeon: The pigeon is dealing a hand to anyone who'll sit still. Tonight the stakes are pie.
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
starring: Starring
regis: Regis | as the contestant
spirit: The Christmas Spirit | as the host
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
# Only after The Blizzard Show ([blizzard]).
coats: Three people in their coats | the whole studio audience, show five hundred
thanks: Special thanks
# Only if you caught the boy in the red coat peeking. {n} is how many times, out of 4.
peeked: Everyone on the couch who spotted the boy in the red coat | {n} of 4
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
# Always: the prizes on the Big Board.
prizes: Prizes on the Big Board | paid for in full
audience: The studio audience | everyone you met tonight
# The bloopers, after the thanks: tonight's mistakes, one line each, only for what happened.
# {n} is how many; ".one" lines are used when it's 1. "none" if nothing went wrong.
bloopers: Bloopers
# If Regis went through the ice on the Frozen Pond.
blooper.pond: The Frozen Pond | take two, in dry socks
# If he woke the goose in the shed.
blooper.goose: The shed | the goose, uncut
# The wrong signs he held up in The Warm-Up.
blooper.warmup: The Warm-Up | {n} wrong signs, and one very patient floor manager
blooper.warmup.one: The Warm-Up | one wrong sign, and one very patient floor manager
# The strikes he got in Ask a Hundred.
blooper.survey: Ask a Hundred | {n} big red X's, shouted at the TV from the carpet
blooper.survey.one: Ask a Hundred | one big red X, shouted at the TV from the carpet
# The cue cards he read too soon in Five Minutes to Air.
blooper.cue: Five Minutes to Air | {n} cue cards read to the folding chairs in the wrong order
blooper.cue.one: Five Minutes to Air | one cue card read to the folding chairs too soon
# The lines the ice got at The Blizzard Show.
blooper.storm: The Blizzard Show | {n} lines lost to the ice, live, to a snowed-in city
blooper.storm.one: The Blizzard Show | one line lost to the ice, live, to a snowed-in city
# If Regis flipped more switches than he needed in The Wings.
blooper.wings: The Wings | {n} switches flipped in the dark that didn't need flipping
blooper.wings.one: The Wings | one switch flipped in the dark that didn't need flipping
# The snowball traps he opened in the Stash.
blooper.stash: The Stash | {n} snowballs to the face, from traps you set yourself
blooper.stash.one: The Stash | one snowball to the face, from a trap you set yourself
# Wrong turns, all night.
blooper.detours: Every wrong turn | all {n} of them, cut for time
blooper.detours.one: The wrong turn | cut for time
blooper.none: No bloopers tonight | the editors find this suspicious
last: See you next Friendsmas.
# After the last line, under a picture of the pizza-box wheel from The Pilot.
sting: Later, in the empty vault, the pizza-box wheel ticks round once, all by itself, and stops on AGAIN!
back: Back

`;
