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
#  Sections: voices (who can talk), then in play order: title, room, diamonds, items,
#  previously, void, snowman, pond, snowfort, shed, alley, bin, backroom,
#  club, companions, truck, jungle, jaguar, lake, portal, places, kitchen,
#  cave, roof, waiting, party, laundro, rooftop, rooftop.scene, then the
#  rooftop's answers (rooftop.thanks and the rest) and endings (rooftop.end.1 to 3),
#  monthlater, monthlater.warm, .maybe and .cold, triviaroom, commercial,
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
# for what Regis thinks but does not say out loud, or a face for Joy (neutral, smile, pout,
# blush, shy, sour or shocked). The words after each name below are the name tag shown over
# the line; leave them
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
# The radio DJ in The Countdown ([mixtape]).
dj: The DJ
# Regis's second-grade teacher, in The Snowflake.
abernathy: Mrs. Abernathy
# The neighbour whose lawn he mows at fourteen, in The Lawn.
osei: Mrs. Osei
# Regis's mother, in The Antenna.
mom: Mom
# The painter in The Portrait.
painter: The Painter

[title]
# The title screen. "top" is always the small line at the top of a screen.
top: Friendsmas 2027 · prototype
heading: Final Answer
story: Last Friendsmas, the friends beat Regis, the host in the gold tie. He faded into smoke. You are Regis.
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

[diamonds]
# Ten times, the night forks: one room ends by offering three rooms, the couch
# picks one to remember, and all three lead to the same next room. All ten
# forks are wired. Each prompt is the one line over the choice; each label is
# an honest preview of one of the three rooms, no ending given away.
# After the Snowman Bouncer, three ways through the snow to Chicago:
snowman.prompt: Which way through the snow?
pond: The frozen pond
snowfort: A snow fort
shed: Your own shed
# After the Trivia Room, where the remembering starts:
triviaroom.prompt: Where do we start, then?
commercial: A word from our sponsor
mobile: Age one: over the crib
name: Age five: a gift tag
# After the Snowflake at seven, which Christmas next:
flake.prompt: Which Christmas, then?
star: Age eight: the top of the tree
survey: Age nine: the carpet, Saturday night
card: Age ten: crayons, for the class party
# After the Bell Choir at twelve:
bells.prompt: And after twelve?
paperroute: Age thirteen: dawn, five porches
lawn: Age fourteen: July, a mower
antenna: Age fifteen: rabbit ears, Saturday night
# After the Countdown at sixteen, on the way to the first Friendsmas:
mixtape.prompt: Which night do you keep?
prom: Age seventeen: the DJ booth
drive: Age eighteen: a borrowed car, past midnight
warmup: Age nineteen: holding the signs
# After the first Friendsmas, the night before the first show:
chairs.prompt: And the night before?
knot: Age twenty-one: a gold tie, in a box
rehearsal: Age twenty-two: a bathroom mirror
cuecards: Five minutes to air: basement stairs
# After the first dance, married life:
dance.prompt: Married life. Pick a room.
couch: Third floor, no elevator
faucet: Night kitchen, a drip
birthday: Twenty-nine: a dark house
# After the exquisite corpse, the signing years:
corpse.prompt: Fame, then. Which floor?
contract: Thirty-one: the top floor
elevator: Going down: four stops
deadair: Live: a dark teleprompter
# After show five hundred, counting to a thousand:
blizzard.prompt: Count them how?
themesong: Show 501: through the wall
signing: A mall table, a line out the door
hundred: Shows 900 to 999
# After the rerun, home that night:
rerun.prompt: Home that night. Which light?
machine: A red light, blinking
darkroom: A red light, a bathroom
still: Four in the morning: a kitchen table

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
# What the picture shows, for screen readers. The picture is snowmanSvg(), after Caspar David Friedrich.
picture: Caspar David Friedrich winter night: moon, pines, lit house past a frozen pond, tiny skaters. Regis in the snow he landed in; a snowman in sunglasses guards a velvet rope, clipboard in hand

[pond]
# Stop the marker on the thick ice. The gold strip in the middle earns a lucky mitten.
# Thin ice costs nothing.
kind: Timing
title: The Frozen Pond
story: A frozen pond between you and the lights. Stop the marker on thick ice. Walking on water, basically.
legend.thin: Thin ice
legend.thick: Thick ice
legend.perfect: Perfect
stop: Stop!
# "win" is thick ice, "perfect" is the gold strip, "lose" is thin ice.
win: Solid ice. You glide across like you have a skating sponsor.
perfect: Dead center. On a post at the far edge, a lucky mitten. Tip for the talent.
lose: Crack. Splash. You wade out soaked, still smiling for a camera that isn't there.

[snowfort]
# A slingshot game seen from the side, after Angry Birds and Crush the Castle. Four
# fruitcakes to knock down all three snowmen in the fort. A snowman falls apart when it is hit
# hard, tips over, or falls. A win brings a lucky mitten. Losing costs nothing. However it
# ends, Regis has the last word ("after").
kind: Slingshot
title: The Snow Fort
story: Three snowmen, one fort. "Game show host? Play one for once." Candy-cane slingshot. Four fruitcakes nobody asked for.
# Added to the story if Regis went through the ice on the Frozen Pond.
soaked: Middle snowman points at your wet trousers. "He fell in the pond!" One laughs his nose off.
first: Knock all three snowmen down.
again: Next fruitcake.
keys: Drag back and let go, or aim with up/down and hold Space. Physics is on your side. Mostly.
touch: Drag back on the picture and let go.
fire: Fling
# After a shot, while there are fruitcakes left.
miss: Thud. The fruitcake sinks. Fruitcake usually does.
hit: The fort shakes. The snowmen clap, sarcastically.
down.one: One snowman down! Somebody tell his carrot.
down: {n} snowmen at once! Somebody call Guinness.
# After two shots that knock nobody down. From then on the dotted line shows the whole flight.
help: Fine. The dotted line now shows the whole flight. Pity aim.
# How it ends. A first win adds the coin line, then a line about any fruitcakes left over.
win: The last snowman falls apart. The fort is yours. It's mostly snow.
win.mitten: One leaves a lucky mitten. He won't be needing hands.
spare.one: One fruitcake left. It will outlive us all.
spare: {n} fruitcakes left. Regift them.
lose: Out of fruitcakes. The snowmen pelt you until you leave, then pelt where you stood.
# Said out loud by Regis after the win or the loss, under the line above.
after: regis: Motherfuckers, where's my money?

[shed]
# Point and click. Find the key under the rug and use it on the door. The goose bites, but
# nothing is lost.
kind: Point and click
title: Regis's Shed
story: Your name over the door. You don't remember owning a shed. Something in the corner snores like it pays rent.
hand: In hand
hand.empty: Nothing
key: Brass key
key.ready: (ready)
key.up: Key raised. Tap where to use it.
key.down: Key away.
# The key, held up and tapped on something that isn't the door. "goose" is while it's still asleep,
# "goose.awake" once it has bitten you.
key.on.window: Your reflection tries his key on you. Bold.
key.on.plate: No fit for your own name. Ominous.
key.on.crate: It's a crate, Regis. It isn't locked. It's a crate.
key.on.rug: Back under the rug. Then out again. Habit.
key.on.goose: One eye opens. Judges the key. Closes.
key.on.goose.awake: You show the key. It shows the beak. Even.
# What each thing says when tapped. ".again" lines are for the second tap.
window: Gold tie. Perfect hair. This shed doesn't deserve you.
# The boy in the red coat, peeking in at the window (only if you tap his face; see PEEK in index.html).
peek: Small face, red coat, behind your reflection. Blink. Moon.
crate: Jingle bell, faded ribbon. It wants to come. Into the bag.
crate.again: Packing straw. Riveting.
rug: Brass key. Under the rug, where you always kept it. Security.
rug.again: Only dust. Vintage dust.
goose: HONK! The guard goose bites. Union rules.
goose.again: It lets this one slide. It wrote your name down, though.
door: Locked. There's a key. There's always a key.
door.hint: Locked. Tap the key below, then the door.
# The brass plate over the back door: what it says, and its line when tapped.
plate.name: REGIS
plate: Your name, polished. Not by you.
# The round mirror between the door and the goose (Van Eyck's, from the Arnolfini Portrait). "sign"
# is written over it, small, in old-fashioned letters: the painter's own signature, with the name changed.
mirror.sign: Regis fuit hic
mirror: Regis fuit hic. Regis was here. You don't remember.
mirror.again: The whole shed, bent round. You, small. Someone smaller, in red. You turn. Nobody.
key.on.mirror: A tiny you raises a tiny key.
win: Key turns. A stone ring, violet, humming. You lean in; the fog leans back.

[alley]
# A rainy back alley in Chicago. Look around, then pick the bin, the back door or the club door.
kind: Noir
title: Chicago. Night.
picture: Caligari alley: leaning walls, painted shadows, skewed doors, bin, fire escape
story: Fog lets go. Chicago, rain like it's paid by the drop. Bin, back door, club door. Pick one.
train: L rattles over. Alley white, crime photo. Nobody looking down.
escape: Fire escape, rain-slick. Up isn't out.
# The boy in the red coat, up on the fire escape (only if you tap his face).
peek: Red-coat kid, fire escape, no umbrella. Waves. L thunders past. Gone.
sign: The sign says JAZZ. About half the letters mean it.
bin: Bin, lid ajar. Something shifts inside.
door: Back door, ajar. Warm light, bass, frying. Doors like that are open for a reason.
club: Steel door, JACKPOT sign. Bass through wall, heartbeat. Nobody checking names.
choice.bin: Dig into the bin
choice.door: Enter the back door
choice.club: Enter the club

[bin]
# Inside the bin: you dig through the garbage, one piece at a time, until the alley cat sits up,
# climbs out and decides you belong to it. It follows you for the rest of the night.
title: Inside the Bin
story: Wet garbage. Green eyes, sinking. Tap to dig.
# Printed across the top of the newspaper in the bin. Keep it short.
headline: HOST MISSING
# One line for each piece of garbage you lift off the pile.
paper: Yesterday's: HOST STILL MISSING. You. Good picture.
box: Pizza box, wheel drawn on lid. Slice says AGAIN! Hurts, somehow.
carton: A fortune cookie. "You will make a friend tonight. You will not get a say."
ticket: JACKPOT, JACKPOT, lemon. So close.
fish: Fish bones, picked clean. Tenant eats well.
# Added after a piece of garbage, until the cat comes out.
dig: Shifts underneath.
eyes: Eyes blink, sink deeper. Dig.
eyes.near: Eyes right there. Purr. Not friendly. Yet.
# When enough has come off the pile.
found: Pile slides. Grey cat, garbage throne. Sniffs tie. You're its now.
# Added at the end: how you end up in the truck.
out: Bin lifts whole. Gold jackets heave it into truck. You, cat, everything.
# What the picture shows, for screen readers. The picture is binSvg(), after Kurt Schwitters.
picture: Schwitters Merz collage: torn newsprint, tickets, red stamps, green eyes
picture.done: Same Merz collage, cat sitting up

[backroom]
# Behind the back door: higher or lower against a pigeon in a fedora. First to two.
title: The Back Room
story: Pigeon. Fedora. Green felt. "Want out? Higher or lower, first to two, aces low." {card} showing.
# Said after the story. The pigeon's fedora gives the next card away (see PIGEON_TELL).
tell: He peeks first. Watch the fedora.
higher: Higher
lower: Lower
score: You {you} · House {house}
tie: {card}. Tie. Shrug. "Ties go to the stranger."
right: {card}. Yours.
wrong: {card}. His.
again: Higher? Lower?
won: Lucky coin across the felt. "I watched your show once. You never let anybody win."
# Added after "won" if you never lost a hand: he knows you read his hat.
read: Fedora off, betrayed. "Nobody reads the hat. Thirty years, nobody reads the hat."
lost: Two for the house. "Tough town." Pot raked in.
# Added at the end, win or lose.
out: Truck backing in. "Your ride. I'm coming. I want to see how this ends." You climb in.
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
# What the picture shows, for screen readers. The picture is backRoomSvg(), after Cézanne's Card Players.
picture: Cézanne: pigeon dealer, fedora, green table, {card} showing, big shadow, pigeons-playing-poker print
picture.up: , hat tipped back
picture.down: , hat over his eye

[club]
# Behind the alley's club door: Club Jackpot, a hall the size of a hangar with a strip club feel.
# Its owner is the man in the gold suit, the Jackpot King. Both choices knock Regis out, and he
# wakes up in the back of a truck ([truck], below).
title: Club Jackpot
story: Club Jackpot: bass in your chest, bills in the air. A man in gold waves you to VIP. At the bar, a drink with your name on it.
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
woke.bin: regis: Dumpster smell. Oh. Me.
woke.door: regis.thinks: Climbed in. Pigeon said to. On me.
woke.king: regis: Ow. Some handshake.
woke.drink: regis: What did she put in that drink?
story: Moving truck. Crates: PROPERTY OF THE JACKPOT KING. Potholes, teeth.
# What each thing says when tapped.
door: Daylight round door. Too fast to jump.
bulb: Bulb swings. Shadow, a beat behind.
photo: Golden monkey, circled red. STILL MISSING. BRING IT HOME.
clipboard: Pick up: man, gold tie. Drop off: jungle. Paid by: blank.
crates: Knock. Hollow. Next one too.
crates.again: All empty. He isn't delivering. He's collecting.
# The cat or the pigeon, whichever came along.
cat: Cat in daylight strip. Not sharing.
pigeon: Pigeon, hat over eyes: "Wake me when we're somewhere."
wait: Wait it out
arrive: Hours later: green, birdsong. Shoved out.

[jungle]
# Where the truck drops you: a full-screen jungle with three things to click. "name" is the
# label that shows when you point at one. Clicking the monkey statue takes it; then something
# comes through the leaves. Every ending finds a stone ring that leads on to the portal room.
kind: Point and click
title: The Jungle
story: Warm air. Sun through the canopy. Stone steps, a waterfall. A few things catch your eye.
# Added to the story only when the picture is wider than the screen, so the macaw and the vine
# off the edges can be found: drag sideways to look around.
drag: Drag the jungle.
idol.name: Monkey statue
macaw.name: Scarlet macaw
macaw: A scarlet macaw tilts its head. It has heard all about you.
# Tap the macaw again and it repeats the last thing Regis said, in the back of the truck (one line
# for each way he got in). Then it asks the show's question, and after that it is done with you.
parrot.bin: The macaw clears its throat. "SMELLS LIKE A DUMPSTER," it shrieks. "OH. IT'S ME. IT'S ME."
parrot.door: The macaw clears its throat. "A PIGEON TOLD ME TO," it shrieks. "THAT ONE'S ON ME."
parrot.king: The macaw clears its throat. "OW. SOME HANDSHAKE," it shrieks. "SOME HANDSHAKE."
parrot.drink: The macaw clears its throat. "WHAT DID SHE PUT IN THAT DRINK," it shrieks, and winks.
parrot.final: It leans in, beak to your nose. "IS THAT YOUR FINAL ANSWER?" it whispers.
parrot.done: It turns its back. Said what it came to say.
vine.name: Hanging vine
vine: A vine, knotted in a loop. Strong enough for a host. Probably.
# After taking the statue, and the two buttons (three, if you looked at the vine: see climb).
take: Something moves in the leaves. Coming this way. Run, or wait?
run: Run
wait: Wait
# A third button, only if you looked at the vine before taking the statue. It doesn't hold, and the
# jaguar comes out just the same ([jaguar]).
climb: Climb the vine
climbed: Halfway up, the knot gives. Down into the leaves, face to face with whatever's coming.

[jaguar]
# If you wait: a jaguar bounds out of the leaves. It is drawn like a five-minute job in
# Paint on purpose. Pet it or leave it alone: either way, the waterfall leads on.
title: The Jaguar
appear: A jaguar steps out, wide-eyed, a surprised Rousseau. Pet it, or leave it alone?
pet: Pet it
leave: Leave it alone
petted: You pet it. Purrs like a truck. It walks you to a violet ring. Through.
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
story: The portal room, dripping. Each rune stone sends the ring somewhere else. The vault wants two star shards.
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
# What the picture shows, for screen readers. The picture is hubSvg(), after Hilma af Klint.
picture: Hilma af Klint diagram: pale rings round a stone portal, six rune stones, torch, vault door, boy peeking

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
look: A gingerbread kitchen, far too quiet. In the oven, a star bakes, shard inside.
# Tapping things in the kitchen, then the oven door, and icing the star point by point.
oven: Nearly done. Smells like Christmas, slightly like smoke.
mug: Cocoa, still warm. Whoever made it just left.
jar: Empty. Small fingerprints on the lid, boy-in-red-coat height.
open: Open the oven
ding: Ding. It slides out warm, icing bag beside it. Ice five points.
point: A point of the star
iced: The icing sets. The shard glows through the cracks, waiting.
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
look: Snowy rooftop, huge gold moon. A chest in the snow, gold light leaking between its teeth.
# Tapping things: the moon, the telescope, the chest. The chest bites the first time ("bite"),
# then each scratch says the next "pet" line, and the last one rolls it open ("open").
moon: Big, round, gold, like a prize coin. You check. It isn't.
scope: Pointed at the moon. Someone's been checking too.
bite: Chomp. It doesn't hurt. It's mostly gums.
pet: You scratch the lid. A rumble, like purring.
pet: Leans into your hand. One foot thumps.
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
# The penguins turn up again in the Finale's audience ([finale] audience.party).
title: The Office Party
tease: Portal flashes pink. Music, laughter, microphone tapping.
look: Office retirement party. Penguins in ties. HAPPY RETIREMENT, DOUG. Nobody knows which one is Doug. Punch: fish.

[laundro]
# Dead end, behind the ring rune stone: the laundromat. One look, then back out to pick another rune.
# The ghost turns up again in the Finale's audience ([finale] audience.laundro).
title: The Laundromat
tease: Portal goes mint green. Warm air, hum, lavender.
look: A laundromat at 3 AM. A ghost folds a fitted sheet, or is one. One sock tumbles alone. You take it. Nobody else will.

[rooftop]
# The anime dating sim on a rooftop at sunset: the day Regis first met Joy, relived.
# How it works, in plain words:
#   [rooftop.scene] plays first, one line per tap. Its "next" line names the answers you
#   get to pick from when it runs out. Each answer is its own section, named after the dot.
#   In an answer's section: "choice" is the words on its button, "points" is how nice it is
#   (plus is nice, minus is rude), then Joy's lines, then its own "next" line for what comes
#   after. Some sections end with "answer" lines instead: those are the last question's
#   answers, each with its own "points" line right under it.
#   The points add up as you go, and the hearts in the corner follow them. At the end,
#   3 points or more is tier 1 (very nice), -3 or less is tier 3 (she's mad), and anything
#   in between is tier 2 (iffy). Then [rooftop.end.1], .2 or .3 plays. (Those two cut-offs,
#   3 and -3, are JOY in index.html.)
#   The tier carries into the next room, A Month Later.
kind: ???
title: Rooftop, Sunset
corner: Rooftop, sunset
affection: Affection
# The small sign in the corner at the end, by tier.
tier.1: Good end
tier.2: So-so end
tier.3: Bad end
back: One month later...

[rooftop.scene]
# The scene, one line per tap, in order. "regis.thinks" is Regis thinking, not saying.
# "joy" lines are Joy talking, and the word after the dot is her face: neutral, smile, blush,
# pout, shy, sour or shocked. Her name tag comes from [voices].
regis.thinks: huh? Where, Wait... this is... My wife? From the day we first met? Am I reliving our encounter?
joy.smile: Hi, I'm Joy: I just saw your presentation on "Eating The Rich: Fuck You Pay Me I'm Poor" and I loved it!
next: thanks, ibm, spaghetti

# ---- First answer: what you say back to her hello ----

[rooftop.thanks]
choice: Thanks!
points: 1
joy.shy: erm… well, anyways, I approached you since I thought you'd be interesting to talk to. Were you doing anything after this?
next: coffee, pay, busy

[rooftop.ibm]
choice: Yeah yeah whatever wagie I'm all in on $IBM (computers are the future) and you're probably banking on a pension lmao
points: -1
joy.sour: erm… well, anyways, I approached you since I thought you'd be interesting to talk to. Were you doing anything after this?
next: coffee, pay, busy

[rooftop.spaghetti]
choice: *spill your spaghetti*
points: 0
joy.shocked: erm… well, anyways, I approached you since I thought you'd be interesting to talk to. Were you doing anything after this?
next: coffee, pay, busy

# ---- Second answer: "Were you doing anything after this?" Three ways to go ----

[rooftop.coffee]
choice: Nothing. Want to get coffee?
points: 1
joy.smile: There's a cart downstairs. Terrible coffee. Great guy.
next: coffee.love, coffee.snob

[rooftop.pay]
choice: Depends. Who's paying?
points: 0
joy.pout: Me, apparently. I have a job. Wild concept.
next: pay.back, pay.pension

[rooftop.busy]
choice: Yeah. Avoiding people who say "erm".
points: -1
joy.sour: Erm. Noted.
joy.neutral: You're kind of a lot. You know that?
next: busy.sorry, busy.charisma

# ---- Third answer: two ways out of each, so six in all. Joy's next line and her
#      question come with each, then the three last answers ----

[rooftop.coffee.love]
choice: Terrible coffee is my love language.
points: 1
joy.blush: Okay. You're funnier than your slides.
joy.smile: Same time tomorrow?
answer: Same time every day.
points: 4
answer: Maybe. I'll text you.
points: 0
answer: Can't. I'm watching $IBM tomorrow. All day.
points: -4

[rooftop.coffee.snob]
choice: Ew. Cart coffee is for wagies.
points: -1
joy.pout: The cart guy can hear you. His name's Sal.
joy.neutral: Want to say sorry to Sal?
answer: Sal, I'm sorry. Two large. I'm buying. Somehow.
points: 4
answer: Sal knows what he did.
points: 0
answer: Sal should get into $IBM.
points: -4

[rooftop.pay.back]
choice: Then I owe you one. With interest.
points: 1
joy.smile: Interest? So you did read your own slides.
joy.neutral: What do you actually want? Like, in life.
answer: To make people happy for a living. Somehow.
points: 4
answer: To not be poor. Then figure out the rest.
points: 0
answer: To not end up a wagie like you.
points: -4

[rooftop.pay.pension]
choice: A job? Enjoy your pension, boomer.
points: -1
joy.sour: My pension and I will be very happy together.
joy.neutral: Why are you like this?
answer: Honestly? Nervous. You're really pretty.
points: 4
answer: Fair question. No idea.
points: 0
answer: Like what? Right?
points: -4

[rooftop.busy.sorry]
choice: Sorry. Being a jerk is a bit. A bad bit.
points: 1
joy.neutral: At least you know it's bad.
joy.shy: Do you do the bit with everyone?
answer: Just people I want to impress. It never works.
points: 4
answer: Mostly. It's sort of my whole thing.
points: 0
answer: Only the ones who say erm.
points: -4

[rooftop.busy.charisma]
choice: A lot of what? Charisma?
points: -1
joy.shocked: That's... not the word I was going for.
joy.sour: Is there anything nice in there at all?
answer: There's a guy who'd like to start over. Hi. I'm Regis.
points: 4
answer: Ask me after coffee.
points: 0
answer: Nope. Just stocks.
points: -4

# ---- How it ends, by tier ----

[rooftop.end.1]
# Tier 1: very nice.
joy.blush: Here. My number. On your hand, in pen. Don't make it weird.
regis.thinks: I made it weird. Inside. Quietly.

[rooftop.end.2]
# Tier 2: iffy.
joy.neutral: Okay. See you around, Regis. Maybe.
regis.thinks: Maybe. I'll take maybe.

[rooftop.end.3]
# Tier 3: you made her mad, all the way to the end.
joy.sour: Bye. Good luck with your stocks.
narrator: She takes the stairs. The sun goes down a little faster.

[monthlater]
# A month after the rooftop, a Sunday in the park, painted the way Seurat painted: all dots.
# One opening plays, picked by how the rooftop ended (its tier):
#   [monthlater.warm] for tier 1, [monthlater.maybe] for tier 2, [monthlater.cold] for tier 3.
# Each is one line per tap, written like [rooftop.scene]. Then "outro", then the "back" button.
# The room is meant to go on from here later.
kind: One month later
title: Sunday in the Park
corner: The park, a month later
affection: Affection
outro: The rest of this Sunday is still wet paint. The pixels creep back in at the edges.
back: Back to the pixels

[monthlater.warm]
# Tier 1: two dates in, and she's happy to see you.
narrator: A month later. Sunday. The whole park looks painted, one dot at a time.
joy.smile: There you are! Two minutes late. I counted.
joy.blush: Date three. Don't make it weird.
regis.thinks: Somebody painted this whole day one dot at a time. That's how it felt.

[monthlater.maybe]
# Tier 2: she comes over, a little careful. Maybe she wants to try again.
narrator: A month later. Sunday. The whole park looks painted, one dot at a time.
regis.thinks: Pink hair. Coming this way. That's Joy.
joy.shy: Hey. Rooftop guy.
joy.neutral: I almost texted you. Twice.
joy.smile: Want to walk? You could try being normal this time.
regis.thinks: A second chance. Every dot counts.

[monthlater.cold]
# Tier 3: she sees you, and she's cold.
narrator: A month later. Sunday. The whole park looks painted, one dot at a time.
regis.thinks: Pink hair. On a bench. With a book. That's Joy.
joy.sour: Oh. It's you.
joy.neutral: I'm reading. That's the whole update.
regis.thinks: She turned the page. She wasn't done with it.

[triviaroom]
# The Christmas Spirit hosts it, on a stage the game draws (a picture can take its place: see
# "background" on the room in index.html).
# The story shows first, then each "talk" line, one tap at a time. The first question shows
# under the last talk line.
# Each question is a block: the question, its answers (a * marks the right one), then what is
# said after a right or a wrong answer. Add more blocks and they are asked in order.
# Three questions, getting less easy: Santa, then the Friendsmases he's missed (seven, the same seven
# as the answering machine's messages), then one nobody gets right first time.
kind: Trivia
title: Trivia Room
story: Stage. Podium. Spotlight. Small boy, red coat glowing, cards.
more: ...
talk: spirit: Welcome! Tonight's contestant asks questions, usually.
talk: regis: Who are you? That's my podium.
talk: regis.thinks: That red coat. Why familiar?
talk: spirit: Three questions. Answer, then go.
question: Santa's suit?
option: Green
option: *Red
option: Blue
option: Purple
right: spirit: Red! Wrong side suits you.
wrong: spirit: So close. Red. Hosts know.
question: Friendsmases missed: how many?
option: None
option: One
option: *Seven
option: What's Friendsmas?
right: spirit: Seven. So you do keep count.
wrong: spirit: Seven. You'll hear each one.
question: Who are you without the show?
option: Regis
option: A guy in a tie
option: Next question
option: *I'll get back to you
right: spirit: Good. Get back to me by midnight.
wrong: spirit: Wrong. Nobody gets it first try.
outro: Spotlight off. Stage folds away.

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
story: A TV you didn't notice flickers on. "We'll be right back after these messages." Even here, ads.
more: ...
ad: king: Hi there! I'm the Jackpot King.
ad: king: At Jackpot King Moving and Storage, we move anything. Pianos. Safes. Grown men in gold ties. No questions asked.
ad: king: Seen this golden monkey? Call me. There's a reward. There's also a jaguar. Don't ask about the jaguar.
ad: king: Jackpot King Moving and Storage. We'll find you.
# On the third "ad" line the ad cuts to a testimonial, a comic-book panel. "panel.balloon" is her
# speech balloon; | starts a new line in it. Keep it short and in capitals.
panel.caption: SATISFIED CUSTOMER
panel.balloon: I DIDN'T ASK | ABOUT THE | JAGUAR.
panel.picture: A comic-book panel in red dots on yellow: a woman with blue hair and a single tear says, in a speech balloon, I didn't ask about the jaguar
# Only if the golden monkey statue is in your bag: just before the last "ad" line.
monkey: regis.thinks: It's in my bag. It's right here in my bag. Act natural.
end: The screen goes gold, then black. The TV clicks off, pleased with itself. Somewhere behind you, a door creaks open.
wait: Skip ad in {n}
skip: Skip ad
dodge: Skip ad?
dodge: Really?
dodge: Fine. Coward.
skipped: The ad cuts off mid-sentence. Somewhere, the Jackpot King is still talking. Behind you, a door creaks open.

[mobile]
# Between the commercial break and The Playroom: the earliest memory in the game. Regis at one, and
# the mobile over his crib hangs crooked. Two wires: pick one (1 or 2, or the middle button), slide
# its knot with the arrows or drag the wire. Level them both and it turns. Weights in MOBILE in index.html.
kind: Balance
title: The Mobile
story: You're one. Christmas. The mobile over your crib hangs crooked, and it's eating you up. You can just reach it.
left: ◀
left.name: Slide the knot left
right: ▶
right.name: Slide the knot right
wire: Wire {n}
keys: 1 or 2: wire. Arrows slide the knot. Or drag. You're one, you'll figure it out.
level.1: The top wire hangs level. Your first win.
level.2: The little wire hangs level. You drool, proudly.
sock: Level! Then Dad's laundry lands a sock on the moon. Everything tips again.
hint: Heavy things want the knot closer. Like uncles.
done: Level. It turns, slow, and flings the sock at the doorway. Dad, laughing: "Balancing everything already."
# What the picture shows, for screen readers: crooked, then level and turning.
picture: Over a crib, a crooked black-wire mobile: red disc, yellow paddle, blue moon, shadows on the wall, two small hands reaching up
picture.done: The same mobile, hanging level and slowly turning, its shadow turning with it on the wall

[name]
# Between The Mobile and The Playroom: Regis at five, Christmas Eve, writing his name on the tag
# for Dad's present, Mom spelling and the couch shouting each letter with her. Trace the dotted
# letters with the red crayon (drag, or the arrows); a letter counts at NAME.need of its dots, so
# nobody can get it wrong, and NAME.helpAt (or a long stuck letter) brings the gold dot and a
# wider crayon. Then the couch votes a star or a heart beside the name. S.name keeps the vote,
# for the Finale's audience and the credits: Dad kept the tag. The picture is nameSvg(), after
# Cy Twombly: cream paper, grey practice loops and scrawls, the name the one red thing. No gold
# tie yet; he is five. Tuned in NAME in index.html.
kind: Trace your name
title: The Name
story: Five. Christmas Eve. Dad's present needs a tag. You know most of the letters.
ask: mom: From...? Couch, spell it with him.
keys: Trace the dots. Drag, or arrows.
help: mom: Gold dot first. Slow.
letter: R! It has a face now.
letter: E! It has legs now.
letter: G! Wearing sunglasses?
letter: I! In a little gold tie. Fancy.
letter: S! It's a snake. A backwards snake.
vote: mom: Star, or heart?
star: ☆ Star
heart: ♥ Heart
done.star: Star. Bigger than the present.
done.heart: Heart. Bigger than the name. Dad will pretend not to cry.
done: REGIS. A face, legs, shades, a tie and a snake. Signature move.
after: mom: Dad'll keep that tag forever. Extra lines and all.
# What the picture shows, for screen readers.
picture: Twombly loops, gift tag, dotted REGIS, red crayon
picture.done: Signed tag tied on, backwards S

[playroom]
# Regis's childhood memory, played as a castle battle with toy blocks, after Neopets'
# Castle Battles. You and the kid take turns firing one cannonball each. Knock the other side's
# treasure chest over, or off its red square, to win. It is a first draft of the storybook's
# childhood flashback: somebody tells him to be nice, and grown-up Regis looks back on it.
kind: Castle battle
title: The Playroom
story: Small again, clip-on gold tie. Two block castles. Kid opposite, paper crown.
first: Your shot: kid's treasure chest over, or off its red square.
again: Your shot.
keys: Arrows or W A S D: aim. Hold Space, release: fire.
fire: Fire
round: Round {n}/{total}
# After your shot. The kid's turn starts in the same breath.
miss: Thud. Nothing moved.
hit: Blocks flying.
wobble: Kid's chest slides. Nearly!
theirturn: Kid takes aim.
# After the kid's shot.
theirmiss: Kid shoots wide.
theirhit: Your castle, hit.
theirwobble: Your chest wobbles. Careful.
# After two misses. From then on the dotted line shows the whole flight.
help: Full flight, dotted. High shots drop in.
# How it ends. A first win adds the coin line, and then every ending goes on with "nice" and "looking":
# the moment somebody told him to be nice, and what grown-up Regis makes of it now.
win: Kid's chest down. Victory dance on the wreckage.
win.coin: Lucky coin inside. Yours.
lose: Your chest down. His victory lap. Block: thrown.
draw: Nap bell. Chests standing. Both claim it.
nice: From the doorway, somebody says, "Be nice."
looking: Nice was for people who lose, you thought. You're not sure you stopped.
# Only if the browser has 3D graphics turned off.
nogl: Needs 3D graphics. Off here.
skip: Skip ahead
skipped: Skipped. Kid: relieved.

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
story: You're eight. Big hands hoist you to the top of the tree. Somebody's back is going. The star is yours.
left: ←
left.name: Left
right: →
right.name: Right
place: Put it on
keys: Move with the arrows, the buttons or the mouse. Space puts it on.
arms: "Quick, kiddo. My arms. My back. My everything."
miss: It slips into the branches. Somebody fishes it out, sighing festively.
cat: Two yellow eyes in the branches. The cat got here first.
cat.swat: The cat swats it clean out of your hands. Don't go near the cat.
cat.again: The cat again. It's not even sorry.
cat.watched: The cat watches the star all night. Plotting.
cat.won: The cat stares at the star. Round two, it says.
done.crooked: It's on. It leans. "Perfect," says somebody below. Nobody ever straightens it. Nobody dares.
done.straight: It's on, dead straight. "Perfect," says somebody below, already lowering you.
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
story: Tree lights blur into a TV. You're nine, sitting too close, as warned. Guess what a hundred people said.
start: Turn it up
more: ...
ask: monty: A hundred people. What makes a good party?
keys: Tap, or press 1 to 8.
# The five on the board, top to bottom, then the three nobody said.
answer.friends: Friends
answer.food: Food
answer.music: Music
answer.games: Games
answer.decorations: Decorations
answer.winning: Winning
answer.prize: A big prize
answer.money: Money
found.friends: monty: Friends! Number one, {n}. The rest were thinking it.
found.food: monty: Food! {n}. I'd have said food first. And second.
found.music: monty: Music! {n}. Somebody brought a guitar. Sorry, everyone.
found.games: monty: Games! {n}. Everybody gets a turn, I hope.
found.decorations: monty: Decorations! {n}. Paper chains count.
wrong.winning: "Winning? Not one person." Winning is the whole point.
wrong.prize: "A prize, at a party?" Not talking to you. Feels like he is.
wrong.money: Audience: "ooh." The hundred are wrong.
# How it ends: "clear" if you found all five, "out" after three strikes. Then "score", then "signoff".
clear: Whole board. Both arms up. Nobody else is awake to see it.
out: Three strikes. Monty flips the rest. You'd have got them. Probably.
score: {n} points. Official, because you said so.
signoff: Hairbrush up. With him: "Drive home safe, and be kind to somebody."
picture: Night, painted like a Norman Rockwell magazine cover. A kid in striped pajamas on a patterned carpet, too close to a wooden TV. On screen, Monty Silver, five hidden answers. Crayon drawing beside him.
picture.done: Night, painted like a Norman Rockwell magazine cover. A kid in striped pajamas stands before a wooden TV, hairbrush microphone raised. Crayon drawing on the carpet.
# A look around the living room: tap the lamp, the picture, the TV's knobs or the drawing (SURVEY.hots
# in index.html). A look doesn't count as a guess.
at.lamp: Lamp stays low Saturdays. You stay up for Monty.
at.photo: House, field, girl looking up. Came with the frame.
at.knobs: Two knobs. Nobody touches the channel. Your rule.
# Tap the knobs a second time, then a third.
at.knobs.again: Click. Gold suit, crown: "Jackpot King Moving and Storage!" Click. Monty. Nobody saw.
at.knobs.done: A rule is a rule.
at.drawing: Half done. Man behind a desk, long table of people. Which one's you?

[card]
# Between Ask a Hundred and The Shadow Show: Regis at ten draws a card for the class party, in crayon.
# The drawing is the player's own, and it comes back in the credits' album ("credits.album.card").
kind: A memory
title: The Card
story: Ten. Crayons, red paper folded in half, and the class party tomorrow. No pressure. Some pressure.
keys: Pick a crayon, then draw on the card. Or use the arrows and Space, with 1 to 7 for the crayons and the eraser.
crayon: {color} crayon
eraser: Eraser
fold: Fold it
more: More crayon. {n} squares to go.
more.one: One more square. So close. Don't rush the masterpiece.
enough: That's a card. Fridge-worthy. Fold it when you're ready.
done: Inside, in your best letters: TO EVERYBODY. You didn't want to leave anybody out.
picture: A school desk from above: an open box of crayons, a pink eraser, safety scissors, a glue stick, and a card of red paper folded in half, open to draw on, all in a slab of afternoon light from a window
picture.done: The same desk, the card drawn on and finished with a gold star sticker

[shadows]
# Between Ask a Hundred and FriendScape: Regis at eleven, Christmas Eve, in a power cut. Shadow puppets
# on a bedsheet for three stuffed animals, his first audience. Each "ask" is one toy's request, in
# order (bear, duck, elephant), and its "good" line plays when he makes it. The "animal" lines are the
# four shadows, in the order of SHADOW.animals in index.html. "mixed" is a shadow with the back of one
# animal and the front of another; "whole" is the right shape but not what was asked for.
kind: A memory
title: The Shadow Show
story: Eleven. Christmas Eve. Power out. Flashlight, sheet, first audience: bear, duck, elephant.
ask: Bear wants a goose.
ask: Duck wants a rabbit.
ask: Elephant wants a reindeer.
animal: goose
animal: rabbit
animal: dog
animal: reindeer
left: Left hand
right: Right hand
keys: Change a hand: 1, 2, or tap.
mixed: Half {back}, half {front}.
# One of these after each "mixed" line, in turn.
shrug: Nobody claps.
shrug: Duck looks away.
shrug: Bear isn't sure.
shrug: Elephant's seen worse.
shrug: Stuffing creaks.
whole: Perfect {animal}. Wrong animal.
good: Bear doesn't move. He's a bear. Loved it.
good: Duck falls over. Best review ever.
good: Elephant: silent. Elephants never forget.
sleigh: Then a shadow you didn't make: reindeer, sleigh, gone.
done: Lights back on. Downstairs cheers. You bow anyway.
picture: Power out, snowy window, dark tree: sheet, flashlight circle, pyjama hands, Reiniger lace. Bear, duck, elephant, front row
picture.done: Lights on, tree lit. Three still front row.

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
picture: Fra Angelico altarpiece: seven kids in red robes, halos, little wings, bell table, Regis in blue middle, gold tie, rose window lighting pane by pane, candles, score scrolling, director from behind, hands up
picture.done: The same altarpiece, last note ringing out: director's hands down, choir holding their bells, rose window lit as far as his notes reached


[paperroute]
# Between The Bell Choir and The Lawn: Regis at thirteen, dawn snow, delivering papers before
# school. Five houses roll past; the couch shouts now, and he throws as each porch light crosses
# (Space, the button, or a tap). A miss lands in the bush and somebody fishes it out, smiling;
# nobody loses. The last house has its light on already: throw, or place it gently.
# S.paperroute keeps the porches hit and whether the last paper was placed gently, for the
# Finale's audience, the ending and the credits. The picture is paperSvg(), after Edward
# Penfield's posters: flat indigo dawn, cream houses, a red bike, gold porch lights.
kind: Deliver the papers
title: The Paper Route
story: Thirteen. Dawn, snow, five houses, then school. Glamour.
ask: regis.thinks: Somebody waiting. Every house.
keys: Shout now: throw at the light. Dead on it is perfect.
throw: Throw
gentle: Place it gently
hit: Porch light. Kettle on.
hit: Curtain twitches. Paper vanishes. Rude, but fair.
hit: The dog approves. Nobody asked the dog.
hit: Window gold. Somebody's up.
# A throw dead on the light: one line per house, in order.
perfect: Perfect. It lands headline-up on the mat. Somebody inside applauds.
perfect: Perfect. Straight through the mail slot. You will never do that again.
perfect: Perfect. The dog catches it midair. Everyone claps for the dog.
perfect: Perfect. It lands on the porch swing and rocks it. Take a bow.
miss: Bush. She fishes it out, smiling like she's seen worse.
miss: Snowbank. He digs it out and waves it like a fish.
past: Past it. She waves anyway. In her robe.
last: Last house. Light on.
thrown: Thump. The curtain stops twitching. Respect.
placed: No throw. Gently, by the door.
done: Five houses. Street awake. You did that.
done.legend: Five houses, {n} perfect. The street will talk about this. Mostly the dog.
after: regis.thinks: Waiting people. Remember.
# What the picture shows, for screen readers.
picture: Poster dawn: cream houses, red bike, gold porches
picture.done: Five porch lights, dawn

[lawn]
# Between The Paper Route and FriendScape: Regis at fourteen, July, mowing Mrs. Osei's lawn
# for his first money. Five stripes, the mower rolls on its own; steer up and down (arrows,
# buttons, or a tap on the picture's top or bottom half) round the sprinkler, the flowerpot
# and the gnome, and the couch shouts which way. A hit costs a pause, never the run; two
# hits, or LAWN.helpAt with no stripe done, brings the gold line to follow. Then lemonade,
# then money, and the couch votes: boombox, or save it. Nobody can choose wrong.
# S.lawn keeps { hits, choice }, for the Finale's audience and the credits. The picture is
# lawnSvg(), after David Hockney: flat acrylic summer, turquoise sky, saturated stripes,
# dotted sprinkler arcs, one red mower. No gold tie yet; he is fourteen.
kind: Mow the stripes
title: The Lawn
story: Fourteen. July. Mrs. Osei's lawn. First job, first tan line.
ask: regis.thinks: Straight stripes. Like television.
keys: Couch shouts up, down. Steer round things.
up: Up
down: Down
mow: Mow this stripe
lane: One stripe. Straight-ish.
lane: Two stripes. Sun climbing. Shirt clinging.
lane: Three. Lemonade on porch.
lane: Four. Nearly a lawn. Mrs. Osei squints approval.
hit: Sprinkler. Cold. Awake now.
hit: Flowerpot. Petals everywhere. You'll hear about this.
hit: Gnome down. He forgives. Barely.
gnome: Wait. Is the gnome in this stripe too? Is it... closer?
gnome.hit: Gnome down. Again. He followed you here.
gnome.dodged: You swerve. He looks disappointed. Gnomes can do that.
help: Gold line. Follow it.
pay: osei: Lemonade first. Then money.
boombox: Buy the boombox
save: Save it
bought: Used boombox. Radio loud. Neighbors informed.
saved: Envelope, drawer. For something.
done: Five stripes. Whole street smells green.
after: regis.thinks: Money, then lemonade. Order matters.
# What the picture shows, for screen readers.
picture: Hockney lawn: flat green stripes, sprinkler
picture.done: Striped lawn, lemonade, envelope

[antenna]
# Between The Lawn and FriendScape: Regis at fifteen, Saturday night, holding the rabbit
# ears so his parents can watch Monty Silver. Tilt the antenna (arrows, held buttons, or a
# tap on the picture's left or right half) and keep the picture clear while the sweet spot
# drifts; the couch shouts left and right. Three bits of the show, then the commercial.
# Static only costs a groan and Mom's directions; two groans, or ANT.helpAt, brings a gold
# ghost of the right angle. Then he sits down, the picture dies, and nobody minds.
# S.antenna keeps the groans, for the Finale's audience and the credits. The picture is
# antennaSvg(), after Bridget Riley: the static is her undulating black-and-white waves,
# settling flat as the picture clears. No gold tie yet; he is fifteen.
kind: Keep the picture clear
title: The Antenna
story: Fifteen. Saturday night. Monty Silver. You are the antenna.
ask: regis.thinks: Can't see it. Hear everything.
keys: Couch shouts left, right.
left: ◀ Left
right: Right ▶
bit: monty: Welcome back. Still anybody's game.
bit: monty: She said yes. Audience, behave.
bit: monty: Final answer? Take your time.
react: Mom laughs. Dad laughs late, to be safe.
react: Dad claps. Mom shushes.
react: Both lean in. Nobody breathes on the rabbit ears.
static.left: mom: Left. No—
static.right: mom: Right. Your other—
# Tilted far enough, the ears catch other channels. Each one's line plays the first time you hold on it.
chan.wrestle: Channel 4: two men in capes, furious. Dad leans in. Mom does not.
chan.cook: Channel 9: a chef yelling at a lobster. The lobster is winning.
chan.nature: Channel 2: a giraffe, eating, slowly. Everyone, briefly, at peace.
help: mom: There. Hold that.
break: Commercial. Mom pats the couch. Your arms are dead.
sit: Sit down
done: Static. Nobody minds.
after: regis.thinks: Seat was there all along.
found.one: regis.thinks: Seat was there all along. And a whole other channel.
found.many: regis.thinks: Seat was there all along. And {n} other channels. Nobody believes you.
# What the picture shows, for screen readers.
picture: Riley static. Couch. Boy, antenna.
picture.done: Couch, static TV, Regis seated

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
story: Fourteen, 2 a.m. Blocky town, strangers yelling, cold newbie. Axe, tinderbox, cracker. No coins.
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
examine.tree: A tree. Full of logs.
examine.stump: Somebody chopped it. You.
examine.pine: Town tree, every colour there is.
examine.fire: Warm, crackly, free. Best things are.
examine.ditch: Wilderness edge. Nothing good beyond.
examine.house: Somebody's house. Door won't open.
examine.cracker: Takes two to pull.
examine.axe: Seen better days. So have you.
examine.tinderbox: Lights fires.
examine.logs: Fresh logs.

# Answers that come up anywhere.
nothing: Nothing happens.
cant: Can't reach that.
busy: {name} is fishing.
report: Thanks. Someone will look. Eventually.
alone: Takes two. Click cracker, then a player.
pine.chop: Axe up. Town gasps. Axe down.

# The newbie, {tim}. First he's cold.
tim.cold: tim: hi... im new. so cold. how do u make a fire?
tim.how: You do. Chop a tree. Light the logs.
tim.wait: tim: trees r right there. brrr
tim.hands: tim: hands 2 cold 2 pull :(
tim.trade: tim: nothing 2 trade. not even a fire
# What he types now and then while he's cold.
tim.chat: tim: brrr
tim.chat: tim: how 2 make fire??
tim.chat: tim: hello??
# Once there's a fire, he comes over to it.
tim.fire: tim: wave: a fire!!! can i sit?? ty {you}!!
tim.warm: tim: so warm :) never pulled a cracker b4
tim.hint: Warm hands. Click cracker, then him.

# Chopping and lighting.
chop: You swing.
chop.logs: You get logs.
chop.level: Congratulations! Woodcutting level up!
chop.more: More logs.
chop.hint: Click logs. Light them.
light: You strike the tinderbox.
light.done: Fire catches.
light.level: Congratulations! Firemaking level up!
light.taken: Fire already here.

# Pulling the cracker.
pull: Two ends. Pull...
pull.bang: BANG! Blue party hat — {tim}'s!
tim.hat: tim: flash1: wave: OMG A PARTY HAT!!!!
# Everyone else in town has an opinion about that hat.
crowd: rich: flash1: 1 BIL. SELL IT
crowd: doubler: wave: ill double it!!
crowd: bot: purple: scroll: BUY GOLD!!
crowd: pker: bring it wildy ;)
tim.offer: tim: wait. it was urs. take it
keep: Keep it, kid
take: Take the hat

# If you let him keep it.
kept: tim: wave: god bless us every 1!!!
kept.friend: Friend added: {tim}.
kept.end: One fire, one newbie, one friend. None better.
# If you take it.
took: Rarest hat on. Everyone wants to trade.
took.tim: tim: np! merry friendsmas :)
took.gone: {tim} logged out.
took.end: Rarest hat, eager crowd. Cold head.

# The scroll at the end.
quest.done: Quest complete!
quest.name: Completed: A Cracker for Two!
quest.award: Awarded:
reward.keep: 1 Quest Point
reward.keep: 1 friend
reward.keep: Warm feeling
reward.take: 1 Quest Point
reward.take: 1 blue party hat
reward.take: Cold head

# The Wilderness, north of the ditch.
wild.warn: WARNING! Players can attack past here. Cross?
wild.go: Cross the ditch
wild.stay: Stay here
wild.stayed: Probably wise.
wild.attack: pker: red: SIT
dead: Oh dear, you are dead!
dead.back: You wake by the tree, everything kept. Kind game.
dead.taunt: pker: wave: gf

# Everybody else, when you talk to them, trade with them or use your cracker on them.
rich.talk: rich: wave: buying gf
rich.trade: rich: lol ur poor
rich.cracker: rich: 6 party hats. still lonely
doubler.talk: doubler: flash1: DOUBLING MONEY!! trade me
doubler.trade: 0 coins. Doubled: still 0.
doubler.cracker: doubler: ill pull it. trust me
doubler.cracker.no: You've hosted this player before.
pker.talk: pker: 1v1 me wildy
pker.trade: pker: trade? past the ditch
pker.cracker: pker: wildy. bring the cracker
bot.talk: bot: purple: scroll: CHEAP GOLD!!

# What the town types while you play, one line every few seconds, in this order.
chat: rich: wave: buying gf
chat: doubler: flash1: doubling money!!
chat: bot: purple: scroll: CHEAP GOLD!!
chat: pker: glow1: 1v1 wildy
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
keys: Hold Record, or hold Space, while a song plays. Yellow is song. Grey is DJ. Pink is... pink.
cut: dj: Whoa, wrong record! Sorry, folks. Where were we.
ded: dj: This next one goes out to Regis. From... somebody in homeroom. Smooth.
clean: Three songs, no DJ chatter. A perfect tape.
talky: You got the songs. You got the DJ too, more than once.
thin: Mostly hiss. There's a song in there somewhere.
after: You didn't tape the dedication. You remember it anyway. Word for word.
kept: Except the dedication. You broke the rule for that. It wears out first.
label: FRIDAY MIX
# What the picture shows, for screen readers. The picture is mixtapeSvg(), after Stuart Davis:
# flat interlocking planes, the boombox as a still life. The shapes off the speakers are Kandinsky's.
picture: Stuart Davis bedroom at night: boombox in flat blue, teal and ochre planes, blank tape in the deck, Monty Silver poster, streetlight window, radio strip along the desk. Songs drift off the speakers as Kandinsky shapes: yellow triangles, blue rings, red zigzags
picture.done: Same Davis bedroom, countdown over, tape labelled FRIDAY MIX

[prom]
# Between The Countdown and The Warm-Up: Regis at seventeen, DJ at his own prom, paid in pizza.
# Three songs: the couch votes (1 to 3), the floor fills a little more each time, and nobody can
# pick wrong. Then the last song: stay in the booth, or dance; Sky pulls him out either way.
# S.prom keeps which ("danced" or "pulled"), for the Finale's audience and the credits. The
# picture is promSvg(), after Yayoi Kusama: dots on the walls, the floor, the dresses, the ball.
kind: Keep them dancing
title: The Last Song
story: Seventeen. Prom DJ. Paid in pizza. Mostly crusts.
ask: regis.thinks: Booth's safe. Floor's theirs.
keys: Couch votes: 1 to 3.
# Nine songs, three a round, and what the floor does with each, in the same order.
song: Fast One
song: Slow One
song: Train Song
song: Loud One
song: Our Song
song: Chicken Dance
song: Big Finish
song: Slow Again
song: Teachers' Request
did: Floor fills. Ties loose.
did: Couples sway. Chaperones circle.
did: Conga line. Somebody's the caboose, unwillingly.
did: Walls buzz. A ceiling tile leaves.
did: Everybody sings, wrong words.
did: Elbows out. Dignity gone.
did: Confetti everywhere. Somebody's eating it.
did: Heads on shoulders.
did: Teachers dance. Students look away.
more: Next song
last: Last song. Nobody asked. Everybody's staying.
stay: Stay in the booth
dance: Dance
stayed: Sky pulls you out.
went: Headphones off. Record plays itself.
done: Bad dancing. Best song.
after: regis.thinks: Booth empty. Nobody minded.
# What the picture shows, for screen readers.
picture: Dotted gym, mirror ball, couples
picture.done: Regis dancing, booth empty

[drive]
# Between The Last Song and The Warm-Up: Regis at eighteen, borrowed car, snow past midnight,
# three friends asleep in the back. Steer the bends (hold the buttons, or the arrow keys); the
# couch shouts left and right. A snowbank only slows him and stirs somebody; ruts show the way
# if it takes too long. Three houses, then his own. S.drive keeps the snowbanks, for the
# Finale's audience and the credits. The picture is driveSvg(), after Eyvind Earle: flat teal
# night, tall scalloped pines, a big moon, one pale road winding home.
kind: Get everyone home
title: The Drive Home
story: Eighteen. Borrowed car, snow, midnight. Dad's mirrors, Dad's rules.
ask: regis.thinks: Everyone asleep. Just me, driving.
keys: Shout left, right. Hold to steer.
left: ◀ Left
right: Right ▶
stop: First house. Porch light on. A mom in the window, counting heads.
stop: Second. She waves, half asleep.
stop: Last one. Door, wave, gone.
on: Drive on
snow: Snowbank. Somebody stirs. You blame the car.
snow: Soft shoulder. Snore, unbothered.
help: Ruts ahead. Follow them home.
# Somebody in the back, talking in their sleep: one a leg, while there's still somebody back there.
sleep: From the back, asleep: "No. The other pizza."
sleep: From the back, asleep: "I'm awake. Totally awake."
sleep: From the back, asleep: "Love you, man." You will never bring this up.
# Something in the road: steer round it, or stop and wait.
deer.stop: A deer. You stop. It stares. It leaves when it's good and ready.
deer.pass: A deer watches you pass. Judging the driving.
moose.stop: That's not a deer. That's a moose. You wait. The moose has nowhere to be.
moose.pass: A moose, by the road, enormous. You will tell nobody, and nobody will believe you.
alone: Just you now. Radio low.
done: Home. Porch light still on.
after: regis.thinks: Got them home. Nobody clapped.
# What the picture shows, for screen readers.
picture: Stylized pines, moon, winding snowy road
picture.done: Parked car, porch light, snow

[warmup]
# Between FriendScape and The Pilot: Regis at nineteen, the kid with the signs at somebody else's
# game show. Monty Silver says a line, and you hold up the sign that tells the audience what to do:
# Applause, Laugh, Aww or Quiet. Each "line" goes with the "cue" in the same place, which is the
# right sign for it (applause, laugh, aww or quiet). "right." and "wrong." lines are what the room
# does when you hold up that sign at the right or the wrong moment. The picture is drawn by
# warmupSvg() in index.html.
kind: The sign kid
title: The Warm-Up
story: Nineteen, out of shot, armful of signs. Monty Silver's show. Tell four hundred people what to feel.
# Added to the story after Ask a Hundred ([survey]).
survey: By heart. You answered from the carpet.
start: Places
more: ...
sign: Applause
sign: Laugh
sign: Aww
sign: Quiet
keys: Tap a sign, or 1-4.
line: monty: Good evening, everybody!
cue: applause
line: monty: Wife: get a real job. I ask questions for a living. Wife: then ask why you're here.
cue: laugh
line: monty: She drove nine hours with Grandma. Ninety-one today.
cue: aww
line: monty: Sixty seconds. Last question.
cue: quiet
line: monty: That is... correct!
cue: applause
line: monty: That's time. Drive safe, be kind to somebody.
cue: applause
right.applause: Roar, right on cue.
right.laugh: Laughter, all at once, like a wave on a pier.
right.aww: Four hundred: "aww." One very large grandmother.
right.quiet: Still. Somebody's stomach. Then still.
wrong.applause: Clapping. Monty's smile stays. Eyes find you.
wrong.laugh: Laughter. Nothing funny. Monty waits it out.
wrong.aww: "Aww." Why? Monty doesn't know either. He goes with it.
wrong.quiet: Silence. His line hangs, uncaught.
# After the last line, by how many signs were right: five or six, three or four, or fewer.
end.great: Manager takes the signs. "You watched them. That's hosting."
end.ok: Manager takes them back. "Not bad. Watch them, not Monty."
end.bad: Manager takes them back. "Watch the people. They'll tell you."
# Always last.
farewell: Monty pats your shoulder, passing. "Somebody should put that face on camera, kid."
# What the picture shows, for screen readers. The picture is warmupSvg(), after Daumier.
picture: Daumier lithograph: bleacher crowd, Monty in spotlight at desk, Regis crouched corner
picture.sign: , holding the {sign} sign
picture.manager: , floor manager beside him
picture.stack: , signs on his knees

[chairs]
# Between The Warm-Up and Five Minutes to Air: Regis at twenty throws the first Friendsmas in his
# apartment, and they play musical chairs. "got" then "out" when a friend is left standing; "gave"
# when the friends beat him to every chair and one gives up a seat. After CHAIRS.rounds in
# index.html, one chair and "pile".
kind: A memory
title: The First Friendsmas
story: Twenty. Six friends, six chairs, your apartment. Record on.
start: Drop the needle
sit: Sit!
keys: When the music stops, sit: tap, or press Space.
early: Too soon. Everybody laughs. Keep walking.
got: You got a chair.
out: Somebody's out. They cheer from the couch.
gave: No chairs left. Somebody stands up: "Sit. You're the host."
round: Record back on. One less chair.
again: Next round
lastgo: Last round
pile: One chair left. Everybody piles on anyway. Nobody's out at Friendsmas. That was the rule. You made it up.
picture: Matisse's Harmony in Red: red wall, blue vines, ochre floor, Dance poster taped up, string lights, little tree, snowy window, record player on a milk crate, couch, kitchen chairs, Regis at twenty and six friends circling
picture.done: Seven people piled on one kitchen chair, grinning. Camera flash.

[knot]
# Between The First Friendsmas and The Rehearsal: Regis at twenty-one. Joy gives him a gold tie for
# his show and shows him the knot, then it's his turn: the steps in her order, with the arrow keys or
# the buttons. A wrong step makes a bow. The steps are KNOT.steps in index.html.
kind: Follow the steps
title: The Knot
story: Twenty-one. Joy hands you a long thin box. Inside, a gold tie. "For your show." You don't have a show.
watch: joy.neutral: Watch my hands.
say.over: Over.
say.under: Under.
say.up: Up.
say.down: Down through.
turn: joy.neutral: Your turn. No pressure. It's only your whole career.
over: Over
under: Under
up: Up
down: Down through
keys: Arrow keys or the buttons, in her order. Then again, in the dark.
# A wrong step makes a knot of its own, named by the step you got wrong. Then she shows you again.
bow.over: It's a bow. You look like a present. Joy laughs. "Watch again."
bow.under: It's a pretzel. A gold pretzel. "Watch again."
bow.up: It's over your shoulder like a scarf. Very dashing. Very wrong. "Again."
bow.down: You've tied it to your shirt button. Somehow. "Again."
# Right once, and she makes you do it again with your eyes shut.
blind: joy.smile: Good. Now again. Eyes closed.
blind.miss: joy.smile: Open your eyes. I'll fix it. That's what I'm for.
done: joy.neutral: There. Now you look like you.
done.blind: joy.smile: Eyes closed. Perfect. Now you look like you.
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
kind: Hold. Let go.
title: The Rehearsal
story: Twenty-two. Night before first show. Mirror. Question's yours. Pause isn't.
hold: Pause
keys: Hold Pause (or Space). Let go for the rest.
start: regis: Is that your...
end: regis: ...final answer?
rush: Too quick. That's a cashier.
close: Closer. Longer.
over: Nearly. One beat too long. Somebody's mom just changed the channel.
long: Too long. The contestant has gone home and remarried.
just: The tap drips. Your reflection leans in, and answers: "Yes."
# From the second take on, the roommate bangs on the door in the middle of the pause. One line a knock, in order.
knock: BANG BANG. "Some of us need the bathroom!" Hold it.
knock: BANG BANG. "Are you talking to the mirror again?" Hold it.
knock: BANG BANG. "I can hear you pausing!" Hold it.
roommate: From the hall, muffled: "...Yes! Final answer! Now OPEN THE DOOR."
roommate.close: From the hall: "Great. Lovely. Now OPEN THE DOOR."
done.just: Light off. You'll say it that way for thirty years.
done.close: Good enough. You'll fix it live. Probably.
# What the picture shows, for screen readers.
picture: Rembrandt-dark bathroom: bare bulb, gilt mirror. Young man, brown suit, gold tie, half shadow. Monty photo, listings, red note: PAUSE.
picture.done: Same bathroom. Gilt mirror: young man, smiling.

[cuecards]
# Right before The Pilot: Regis at twenty-two, five minutes before his very first show, drops the
# six index cards with his opening on them down the church basement's stairs. Put them back in
# order: the right card is read out with its "read." line. A card picked too soon gets its "early."
# line (the card just before it is always still on the floor then), and "after" names that card.
# The order is in CUE in index.html; the picture is drawn by cueSvg().
kind: Put them in order
title: Five Minutes to Air
story: Next night, five minutes to air: your opening, six cards. You miss the bottom step. Cards everywhere. Great start.
start: Pick them up
# The fall, as a painting over the room until you start: its label, in the corner.
painting: Cue Cards Descending a Staircase
painting.note: Oil. Bottom step.
ask: First card?
keys: Tap next, or press 1 to 8. Not every card is the opening.
more: ...
# What is written on each card, in the right order. Keep them short.
card.hello: HELLO!
card.name: I'M REGIS
card.place: CHURCH BASEMENT
card.prizes: PRIZES
card.wheel: WHEEL
card.meet: CONTESTANTS
# Two more cards on the floor that aren't the opening. Read them out and the chairs hear them.
card.milk: MILK, EGGS, BREAD
card.joy: YOU'LL BE GREAT —J
stray.milk: Chairs only: "Milk! Eggs! Bread!" Somebody upstairs writes it down.
stray.joy: Chairs only: "You'll be great. Love, J." ...Oh. That one's not for them.
read.hello: regis: Good evening! Welcome to the first show!
read.name: regis: Your host, Regis. Real name.
read.place: regis: Live, church basement! Coffee urn in the corner sponsors us.
read.prizes: regis: Fabulous prizes! I made them.
read.wheel: regis: The wheel decides. Every spin wins. Checked.
read.meet: regis: Meet tonight's contestants!
# Read too soon. The first card is never too soon, so it has none.
early.name: Chairs only: "Your host, Regis!" No hello yet.
early.place: Chairs only: "Church basement, live!" Who are you?
early.prizes: Chairs only: "Fabulous prizes!" Where are we?
early.wheel: Chairs only: "The wheel decides!" Prizes first.
early.meet: Chairs only: "Meet the contestants!" Wheel first.
after: {card} comes first.
# Tap around the basement at any time.
at.door: Boots upstairs, stamping snow. First audience. Real people. Oh no.
at.clock: Clock runs fast. You hope.
at.onair: ON AIR. Roommate wired it to a switch. Dark.
at.chairs: Folding chairs, hand-set. Bedsheet banner underneath, still wet.
at.urn: Coffee urn gurgles. Tonight's sponsor, clueless.
# The ending: "done", then "clean" if nothing was read too soon, or "mixed" with how many were.
# Then "call", from the top of the stairs.
done: Six cards, in order, in hand.
clean: None out of order. Hands shaking anyway.
mixed: {n} out of order, to folding chairs. They won't tell.
mixed.one: One out of order, to folding chairs. They won't tell.
joy.kept: The card from Joy goes in your breast pocket. It stays there for thirty years.
joy.read: You put Joy's card in your breast pocket anyway. Read once, kept forever.
call: Roommate, over the rail: "Thirty seconds! Tie's crooked! Also your fly!"
# What the picture shows, for screen readers. The picture is cueSvg(), after Jacob Lawrence;
# the fall over it is Duchamp's.
picture: Jacob Lawrence panel: basement stairs, folding chairs, coffee urn, clock, six cards, young host
picture.done: Same panel, eight: cards in hand

[pilot]
# Right after FriendScape: Regis at twenty-two, hosting the first night of his very first show on a
# local cable channel, in a church basement. It's the storybook's mirror: who he was before the
# money, when he hosted because he loved the room. The picture is drawn by pilotSvg() in index.html.
# Three contestants get one spin each: hold Spin (or Space) while the power bar rises and falls, and
# let go. More power spins it further. The story shows first, then "start".
kind: Prize wheel
title: The Pilot
story: First show. Church basement. Wheel: pizza box on a broom handle, your paint.
# After the story, only if Regis held up the signs in The Warm-Up: "read" if five or more were right, "learn" if not.
signs.read: No signs. You don't need them.
signs.learn: No signs. Watch them, like he said.
# After Five Minutes to Air, this comes instead of "story": he's already down the stairs.
story.cards: Thirty seconds. Red light. Pizza box, broom handle, your paint.
start: Roll camera
banner: SPIN TO WIN!
# What the picture shows, for screen readers: while the camera rolls, and after.
picture: Church basement as TV studio: folk painting, snowy village, red church, skaters; prize wheel on broom handle; young host, brown suit, gold tie; cardboard podium; camera's red light; five watching
picture.off: After: red light off, podium empty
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
intro: regis: Drove through snow, hazards on: Mrs. Abernathy!
# After The Snowflake ([flake]), this comes instead of the first intro.
intro.teacher: regis: Taught me scissors, second grade: Mrs. Abernathy!
intro: regis: No second contestant. Church janitor Gus, everybody!
intro: regis: Last: Tess. Eight, on a phone book.
spin: Spin
keys: Hold Spin or Space; release when the bar looks right.
spinning: Round and round it goes...
# After about 25 seconds with no spin (PILOT.hintAfter in index.html).
hint: Floor manager (roommate): SPIN THE WHEEL.
# Where the wheel stops. The first line plays the first time a wedge comes up, and the second line
# any time after that.
pie: The pie. Your dinner. {name}, trophy pose.
pie: No second pie. {name} gets Tuesday's, promised on your hand.
five: Five dollars: your wallet's last. {name} folds it like a hundred.
five: Empty wallet. {name} gets a napkin IOU.
hug: {name} wins a hug, a good one. Somebody sniffles.
hug: Another hug. No complaints about seconds.
again: Spin again. Your paint, your law.
again: Again, again. Audience counts down.
song: {name} wins a song. Badly sung; {name} joins in.
song: Another song. Same one, slower.
car: New car! Toy with a bow. {name} drives it over the podium.
car: Another car. Same toy. {name} doesn't mind.
box: Mystery box. Your handwriting inside: YOU WERE GREAT.
box: Box again. Second note: YOU WERE GREAT TOO.
high5: {name}: high five. Under the paint, BANKRUPT. Nobody goes home with nothing.
high5: Another high five. Audience joins in.
# What each contestant takes home, for the credits.
won.pie: a pie
won.five: five dollars
won.hug: a hug
won.car: a toy car
won.song: a song
won.box: a boxed note
won.high5: a high-five
next: Next contestant
wrap: Wrap the show
more: ...
# The end of the show. Each line plays with one tap, and the last one ends the room.
end: regis: That's the show. Everybody won. Goodnight!
end: Red light off. Nobody got rich. Everybody took something home.
end: regis.thinks: Gave away my own dinner. I'd forgotten I did that.

[ask]
# Between The Pilot and The First Dance: a rooftop at sunset, a ring in his pocket and a speech
# memorized. Joy turns from the sunset to him and back (ASK in index.html); press Ask (or Space)
# while she is facing him, and the couch shouts NOW. Too soon and he says something small instead;
# too late and the moment goes. Either way the window she gives him gets wider, and after two
# misses, or ASK.helpAt, "help" plays and the button glows. Three asks: the speech gets shorter
# every time, until it is just the question. S.ask keeps the misses, for the Finale's audience
# and the credits. The picture is askSvg(), after Sonia Delaunay: sunset in concentric discs.
kind: Shout now
title: The Ask
story: Rooftop. Ring in pocket. Speech memorized.
keys: Couch: shout NOW when she turns.
ask: Ask her
try: regis.thinks: Page one. Big finish.
try: regis.thinks: Skip to the end.
try: regis.thinks: Just ask her.
say: regis: Joy, since the night—
say: regis: What I mean is—
say: regis: Joy. Will you marry me?
reply: joy.neutral: There goes page one.
reply: joy.smile: The pigeons approve.
reply: joy.smile: Yes. Was that so hard?
miss: regis: Nice sunset.
miss: regis: Cold?
miss: regis: Tea later?
early: regis.thinks: Not yet. Let her turn.
gone: Moment gone.
help: She's waiting, couch. Shout NOW.
done: She puts it on. It fits.
picture: Delaunay sunset discs, rooftops, Joy turned away
picture.done: Joy facing him, ring on

[dance]
# After The Ask: Regis's wedding night, after the band has gone home. A music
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
picture: Regis and Joy dancing on their wedding night, after Klimt: gold leaf, spirals and flowers behind them, snow at a tall window, a wedding cake and a music box
picture.done: The music box has stopped. Regis and Joy stand still in the gold light, her head on his shoulder

[couch]
# Between The First Dance and The Faucet: married, first apartment, a free couch and no elevator.
# Pivot it (arrows) until it lines up with each opening, then push (Space); the couch shouts
# which way. A thump only costs paint, and Joy calls the correction; two thumps on one turn, or
# half a minute, and a gold ghost shows the angle ("help"). S.couch keeps the thumps, for the
# Finale's audience and the credits. The picture is couchSvg(), after Faith Ringgold's story
# quilts: a patchwork border, flat bright figures, one floral couch.
kind: Moving day
title: The Couch
story: Married. First apartment. Free couch, third floor, no elevator. Free was a lie.
ask: regis: Pivot! Pivot!
keys: Pivot ◀ ▶. Push Space. Couch, shout.
left: ◀ Pivot
right: Pivot ▶
push: Push
did: Stairs. Through. Your knees file a complaint.
did: Landing. Through.
did: Doorway. Through, with a quarter inch to spare.
did: Corner. Through.
thump: Thump. Paint suffers.
thump: Thump. Not toes. This time.
thump: Thump. Couch wins the round. Couch is undefeated.
# On the landing, a neighbour coming down with a cello. Pivot the couch all the way, on its end, to let him by.
cello: Footsteps. A neighbor, coming down. With a cello. Stand the couch on end.
cello.wait: Not now. There's a man and his cello in the way.
cello.by: He squeezes past. "Lovely couch." The cello says nothing. Now back.
up: joy: Your end up.
down: joy: Your end down.
help: joy: That angle. There. Don't look at me like that.
done: Couch in. It looks smaller now. Rude.
after: Everybody sits. Pizza on a box.
home: regis.thinks: First furniture. Ours.
# What the picture shows, for screen readers.
picture: Ringgold quilt border, friends pivoting a floral couch
picture.done: Couch in, everybody sitting, pizza on a box

[faucet]
# After The Couch, before he hosts at thirty: married life. Night
# kitchen, faucet dripping into a copper pot. Joy calls for a tool (wrench, rag, mug) and the couch
# shouts it; pass it before the drip lands (1 to 3). A wrong tool, or a drip let fall, only plinks
# the pot: she calls again, and the right button glows. Six passes and it stops. S.faucet keeps the
# drips that landed, for the credits. The picture is faucetSvg(), after Chardin.
kind: Pass tools
title: The Faucet
story: Married. Night kitchen. Stop the drip.
ask: regis: Grand prize: a dry sink!
keys: Shout the tool. Beat the drip.
call: joy: Wrench. Quarter-turn.
call: joy: Rag. Dry hands.
call: joy: Wrench again. Slower.
call: joy: It came off! RAG! RAG! RAG!
call: joy: Mug. Listen.
call: joy: Rag. Wipe.
call: joy: Wrench. Last turn.
tool.wrench: Wrench
tool.rag: Rag
tool.mug: Mug
did: Lower note. The pipes approve.
did: Dry hands.
did: The handle comes off in your hand. Water everywhere.
did: Rag on it. You're both soaked. Joy laughs first.
did: In the mug. Music.
did: Almost quiet. Don't jinx it.
wrong: joy: No. Still dripping. Still married, though.
wrong: joy: Bold. Wrong tool.
late: Drip lands. It's mocking you now.
done: One last drip. Pot sings, soft.
after: Two mugs. Kettle on.
home: regis.thinks: Home. No audience needed.
picture: Night kitchen: dripping faucet, copper pot, Regis, Joy, two mugs
picture.done: Quiet faucet. Regis, Joy, mugs up.

[birthday]
# Between The Faucet and The Seating Chart: Regis at twenty-nine, home to a dark house and a
# surprise. They sit him down — for once he doesn't host — and he blows out nine candles,
# aiming with the arrows; the couch blows too. The middle one is a trick candle and relights
# twice. If it takes a while everybody leans in and a puff spreads, then the whole room blows.
# Then a wish, money or this again, kept secret. S.birthday keeps which, for the Finale's
# audience and the credits. The picture is birthdaySvg(), after Wayne Thiebaud's cakes: pastel
# frosting in thick bands, long shadows, one gold tie.
kind: Sit down
title: The Surprise
story: Twenty-nine. Home dark, too quiet. Surprise party or burglars.
ask: regis.thinks: Surprise. For me. Sit, they said.
keys: Aim ◀ ▶. Tap Blow for one candle. Hold it past gold for three. Too long and you cough.
left: ◀ Left
right: Right ▶
blow: Blow
lit: {n} still lit. You're not getting younger.
half: Half dark. Cheering louder.
out: Already out. Smoke only. And a smoke alarm thinking about it.
cough: You held it too long. Cough. The candles flicker, amused.
cough: Cough again. Somebody pats your back. The candles are thriving.
trick: That one relights. Trick candle. Somebody's laughing too hard.
help: Everybody leans in. Blow together.
help.all: Whole room blowing now. Somebody spits.
wish: Make a wish. Don't say.
money: Money
again: This, again
wished.money: Wished big. Said nothing.
wished.again: Wished this. Said nothing.
done: Last one out. Wish kept.
after: regis.thinks: Sat down. Let them host.
# What the picture shows, for screen readers.
picture: Thiebaud cake, nine candles, friends round Regis
picture.done: Cake dark, smoke curls, everybody cheering

[seating]
# Right after The Faucet: Regis at thirty, his turn to host Friendsmas. Seven guests behind a
# long table, each with one wish ("note"), said when you tap them. Swap two by tapping both. "left"
# counts the guests still unhappy, then one of their notes; "done" when everybody's happy.
kind: A memory
title: The Seating Chart
story: Thirty. Your turn to host Friendsmas. Chart's a mess.
keys: Tap two to swap seats.
note.joy: Joy: "Kitchen door. You'll need a hand."
note.yellow: Yellow: "Window seat, or I'm leaving."
note.blue: Blue: "Next to Yellow. Obviously."
note.sky: Sky: "Dead center. Hear everything."
note.red: Red: "Not next to Green. Not talking."
note.green: Green: "Not next to Red. Not talking."
note.purple: Purple: "Not by Blue. The puns."
host.label: You, with the clipboard
host: Your name isn't on the chart. Hosts carry gravy.
left: {n} still unhappy.
left.one: One still unhappy.
done: Everybody's happy. Seven chairs. Counted twice. Hosts stand. Your rule.
# Then this: the room has turned into Leonardo's Last Supper, with Sky in the middle.
done.center: Sky, dead center. Halo window. Insufferable.
# After The Mobile ([mobile]), under "done".
done.mobile: regis.thinks: Everything balanced. Everyone but me.
picture: Seven friends behind a long Christmas table, turkey, two candles. Window left, kitchen door right. Regis standing at the window end, clipboard in hand
picture.done: The table as Leonardo's Last Supper: walls falling back to Sky in the middle seat, window behind like a halo, candles lit, everyone smiling. Regis at the end with the gravy, no chair

[corpse]
# Right after The Seating Chart, the same night, before The Contract: after dinner, the Surrealists'
# parlour game. You draw the head (four choices), the paper is folded so nobody sees it, Joy draws the
# body, Sky the legs, then you unfold it. "drew" is said with the head you picked ({head}, lower case);
# "done." is the line for that head, then "after". The drawings are in corpseSvg() in index.html.
kind: Exquisite corpse
title: The Exquisite Corpse
story: Joy folds paper in three. "Exquisite corpse. Head's yours. No peeking."
keys: Heads 1 to 4. Or draw: 5.
head.face: Your face
head.tv: A TV
head.trophy: A trophy
head.mic: A microphone
# Or draw it yourself: "draw.how" says how, then Done or Clear; "drew.own" once it's folded under.
head.draw: Draw one
draw.how: Top third, finger or mouse. Folded under anyway.
draw.done: Done
draw.clear: Start again
drew.own: Folded under, ears unfixed.
drew: You draw {head}. Folded under.
fold: Joy, tongue out, guarding hers like a test.
fold2: Sky's turn. Already laughing.
ready: Nobody's seen the whole thing.
unfold: Unfold it
done.face: Your face. Joy's suit. Sky's legs. Three people, one guy. It's you.
done.tv: TV head. Suit, tie, legs mid-kick. They drew you anyway.
done.trophy: Trophy head. Suit and tie under it. Somebody's in there.
done.mic: Mic head. Rest of you underneath. They know who holds it.
done.draw: Your scribble. Suit, tie, legs mid-kick. They knew who it was.
after: regis.thinks: I drew the top. They drew the rest. Sounds about right.
# What the picture shows, for screen readers.
picture: Miró constellation table, from above: blue ground, stars, ladder, dessert plates, coffee, candle, folded paper
picture.done: Paper open on Miró blue: head, purple suit, gold tie; dancing legs, striped socks, blue felt pen

[contract]
# Between The Exquisite Corpse and The Elevator: thirty-one; the network wants the Christmas
# special live, every year, Friendsmas night. Comic page, four panels: pick what he says
# ("say"/"reply", in order), then hold Sign. He signed. Tuned in CONTRACT; boss credited by it.
kind: Comic
title: The Contract
story: Thirty-one. Top floor. They want you: Christmas special.
caption.1: Thirty-one. The top floor.
exec: The Christmas special. Live. Every year. Name your price.
caption.2: Meanwhile, in your pocket...
# What the phone's little screen says.
screen: FRIENDSMAS
buzz: BZZT!
phone: Pocket buzzes. Friendsmas night. They're setting a place.
ask: He's waiting. What do you say?
say: Any night but that one?
say: Double it.
say: Where do I sign?
reply: "It's live, kid. That night is the show." He says kid like it costs extra.
reply: "Done." He doesn't blink. You check that he can.
reply: He smiles. The pen was already out.
next: Next panel
keys: Next panel, or Space.
sign: Sign
signkeys: Hold Sign, or hold Space.
think: Just this once.
done: It wasn't once.
# What the picture shows, for screen readers.
picture: Comic page, four panels, thick lines, printed dots: boss behind big desk, phone buzzing in purple pocket, Regis sweating, gold tie, hand signing

[elevator]
# Between The Contract and Dead Air: signed on the top floor, and the studio is downstairs,
# live soon. Four stops on the way down; at each one somebody hurries for the doors carrying
# something awkward, and the room shouts hold or close (1 or 2). Held, they squeeze in; closed
# on, they take the stairs and arrive anyway. Nobody rides alone. S.elevator keeps how many
# doors he held, for the Finale's audience and the credits. The picture is elevatorSvg(), a woodcut.
kind: Mind the doors
title: The Elevator
story: Signed. Studio below, live soon. A long way down to practice looking famous.
ask: regis.thinks: Alone, rehearsing famous.
keys: Shout. 1 or 2.
hold: Hold it
close: Close it
down: Down
in: In you come
stop: Ding. Tuba, hurrying. Man attached.
stop: Ding. Enormous poinsettia. A woman, somewhere behind it.
stop: Ding. Three-tier cake. No hands.
stop: Ding. Floor manager, cards flying.
held: Tuba over your head. Your hair is in B-flat now.
held: Poinsettia in your face. Festive suffocation.
held: Cake at chin height. Do not sneeze.
held: Cards fan: BREATHE on top.
closed: Stairs, for him. Every flight, in tuba.
closed: Stairs, plant high.
closed: Stairs. Cake, slowly.
closed: Stairs. Cards shuffling.
stairs: Stair door bursts.
done: Everybody in. Showtime.
after: regis.thinks: Full. Good.
# What the picture shows, for screen readers.
picture: Woodcut elevator. Brass gate. Alone.
picture.done: Full: tuba, poinsettia, cake, cards

[deadair]
# After The Elevator, before The Blizzard Show: the Christmas special, live, with the
# teleprompter dead. Each press of Say something plays the next "fill" line and resets the quiet.
# Say nothing, and the "stage" lines come in order as the quiet grows. "card" comes with the third
# fill. The timing is in DEAD in index.html.
kind: Say nothing
title: Dead Air
story: Christmas special, live. Teleprompter dark. Forty-five seconds to break.
# After The Contract ([contract]), this comes instead of "story".
story.contract: First Christmas special, live, Friendsmas night. Teleprompter dark. Forty-five seconds to break.
say: Say something
keys: Space says something. Or don't.
fill: regis: And we're back!
fill: regis: What a crowd!
fill: regis: Don't touch that dial!
fill: regis: Folks, folks, folks.
fill: regis: Isn't this something?
fill: regis: Happy holidays, everybody!
card: Floor manager. Card: BREATHE. Underlined twice.
stage: A cough. Then a braver cough.
stage: Snow on the roof.
stage: Front row: a kid waves.
stage: They turn to each other.
stage: Somebody laughs. Real.
done.quiet: Break. Fourteen seconds, your longest ever. Nobody remembers the show. Everybody remembers that.
# After a quiet break, under "done.quiet": John Cage's silent piece runs four minutes thirty-three seconds.
done.cage: Not quite four thirty-three. A start.
done.filled: Break. Filled every second. Nobody remembers a word.
# What the picture shows, for screen readers: on air, then at the break. The picture is
# deadSvg(), after Whistler's nocturnes; the quiet over it is Rothko's.
picture: Whistler nocturne studio: Regis at desk, gold tie, dark teleprompter, red camera light, countdown, audience silhouettes
picture.done: Same nocturne, break: red light off, audience turned to each other, talking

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
story: Show five hundred. Blizzard. Three in coats. Door stuck. Prompter icing.
start: Roll camera
keys: Pick under the ice, or press 1 to 3.
more: ...
said: regis: {line}

line.open: Good evening. {word} five hundred!
word.open: show
fake.open: snow
fake.open: shoe
good.open: Three in coats, mitten-clapping: sounds like two and a half.
oops.open: One laughs.
oops.open: Operator mouths: shoe?

line.prize: Drive home tonight in a brand-new {word}!
word.prize: car
fake.prize: cat
fake.prize: cart
good.prize: Turntable creaks. A whistle.
oops.prize: Heads turn, hopeful.
oops.prize: Model eyes the car.

line.drive: Four hours through the {word} to be here.
word.drive: storm
fake.drive: stork
fake.drive: stone
good.drive: Front row. Scarf on. Waving.
oops.drive: She nods. Maybe.
oops.drive: She sits straighter. Heroic.

line.hand: A big {word} of applause!
word.hand: round
fake.hand: mound
fake.hand: hound
good.hand: All three. Everything.
oops.hand: They clap anyway.
oops.hand: Dog barks, on cue.

line.home: At home: stay {word} out there.
word.home: warm
fake.home: worm
fake.home: warn
good.home: Dark city. A few thousand TVs, still on.
oops.home: You hold the smile.
oops.home: Weather alert. It is one.

line.break: Right {word} after these messages!
word.break: back
fake.break: black
fake.break: bark
good.break: Red light off. Frozen thumbs-up.
oops.break: Red light off anyway.
oops.break: Dog barks back. Co-host.

# Tap around the studio at any time. A look doesn't stop the clock.
at.door: Stuck since first flake. Snow won.
at.sign: 500 in bulbs. Ordered before snow.
at.prompter: Frost, every gust.
at.row: The whole audience. They came anyway.

# Too late: the line scrolls off before you pick. One each time, in order.
late: Gone. Weather joke.
late: Gone again. They cheer anyway.
late: Made up. Warmer.
late: Lost. You just talk, church-basement style.
late: Winged. Home can't tell.
late: Goodnight, your own words.

done: Five hundred, over. Snow stopped.
clean: Every line, through ice.
mixed: Ice got {n}. They'll tell it for years.
mixed.one: Ice got one line. They'll tell it for years.
call: Old roommate, still floor manager, sleeve on the prompter: "Same time next week."
picture: TV studio, snow inside: 500 in bulbs, door stuck, goose sheltering, host snow-shouldered, prompter icing, three in coats, one red hat
picture.done: Same studio: red light off, snow settled.

[themesong]
# Between The Blizzard Show and The Big Board: show five hundred and one, backstage, and the
# band starts his theme through the wall. He has only ever heard it muffled, waiting to be
# announced, and still can't hum it. First he conducts it grand and fast and the band stops;
# then the couch hums it back, one note at a time, tapping Conduct as each block reaches the
# ring. A missed beat just makes the band wait. S.themesong keeps the missed beats, for the
# Finale's audience and the credits. The picture is themesongSvg(), after Mondrian.
kind: Conduct the band
title: The Theme Song
story: Show five hundred and one. Backstage, the band starts your theme.
ask: regis.thinks: Five hundred times. Still can't hum it.
keys: Couch, hum it back. Tap Conduct on each note.
conduct: Conduct
grand: regis: Bigger! Faster! Like a finale! Like a finale of a finale!
wait: The band waits. Kindly. Union break in four minutes.
slow: regis.thinks: Slower. Just listen.
plain: Again. Plainly.
done: No words. Never were. Da-da, da-da.
after: Somebody's kid hums it in the shower. That's how they know you're coming.
out: You hum it walking out. First time.
# What the picture shows, for screen readers.
picture: Mondrian grid, coloured blocks on yellow lines, Regis conducting backstage
picture.done: The grid at rest, nine blocks lit below, baton down

[signing]
# Between The Theme Song and The Hundred: fame, a mall signing table, a line out the door.
# Five fans step up ("fan"); the couch shouts sign or stamp. Hold Sign (or Space) and the
# signature draws itself; Stamp is one thunk. The collector would rather you stamped. Last
# is a kid with no money and a food-court napkin, and the stamp needs a photo, so that one
# gets signed big. Help: at SIGNING.helpAt the buttons glow ("help"). S.signing keeps how
# many of the five he signed by hand, for the Finale's audience and the credits. The picture
# is signingSvg(), after Barbara Kruger: halftone crowd, red bars.
kind: Sign or stamp
title: The Signing
story: Mall. Line out the door, past the pretzels.
keys: Couch: shout sign or stamp. Hold Space.
sign: Hold to sign
stamp: Stamp it
fan: For my mother.
fan: Don't personalize. It's for eBay.
fan: Night shift. You were company.
fan: Out to Big Mike.
fan: Onesie. Six months.
signed: Held like a window.
signed: Worth less. Means more.
signed: Company, returned.
signed: BIG MIKE, underlined.
signed: She'll outgrow it.
stamped: "She'll know."
stamped: Perfect. Bagged. Listed by dinner.
stamped: Thunk. Nods anyway.
stamped: No Mike. Just you.
stamped: Baby unimpressed.
cramp: Your hand is cramping. The R is now more of a vibe.
ink: The stamp's running dry. Now it just says EGIS.
kid: No money. Food-court napkin.
kid.stamp: Stamp needs a photo. The napkin has ketchup. Close enough.
help: Line's waiting, couch.
done: Line gone. Your hand has filed for divorce.
napkin: The napkin got the slowest, worst signature of the day. The kid says it's the best one.
home: regis.thinks: A piece each. Still whole.
picture: Kruger red bars, halftone line
picture.done: Empty table. Red bars.

[hundred]
# Between The Signing and The Big Board: shows nine hundred to nine ninety-nine, one tap at a
# time, and the couch counts out loud (HUNDRED in index.html). Three times the studio offers
# double, then triple, to tape through a night that matters; the couch votes tape or home.
# Nobody can choose wrong. Help: at HUNDRED.helpAt idle, "help" plays and the buttons glow.
# S.hundred keeps how many nights he went home, for the Finale's audience and the credits.
# The picture is hundredSvg(), after On Kawara's date paintings: one canvas, one date, and
# Regis small under it, greying.
kind: Count out loud
title: The Hundred
story: Nine hundred shows. Hundred to go.
keys: Couch counts. Tap each show.
show: Another show
tape: Tape another
gohome: Go home
ask: Friday. Friendsmas. Studio offers double.
ask: Joy's birthday. Double again.
ask: Christmas Eve. Triple.
home: Soup warm. Joy awake.
home: Cake. Two forks.
home: Porch light on.
taped: Double. Envelope fat.
taped: Double. Cake in fridge.
taped: Triple. Snow outside studio.
beat: Same intro. New suit.
beat: Grey temples. Distinguished, says makeup.
beat: Reading glasses. You call them props.
beat: Thinner voice.
count: Show {n}.
# One thing from each show, said after its number, in order: the night, in a line, like the
# caption under one of On Kawara's dates. Funny at first. Less so by the end.
moment: A man wins a canoe. He lives in a desert.
moment: A grandma wins it all, then asks what the show's called.
moment: The wheel sticks. You push it. Nobody saw. Everybody saw.
moment: A contestant proposes. To you. You say "Let's see the board."
moment: Power cut. You host by flashlight. Ratings soar.
moment: You say "Final answer?" and mean it.
moment: The same man wins a canoe again. Different desert.
moment: You call a contestant by the wrong name. She keeps it.
moment: A contestant asks how you are. You answer the camera.
moment: A woman wins, and phones her mother, live. Her mother doesn't pick up.
moment: You check your watch on air. First time.
moment: You catch yourself counting the shows. Out loud. In the car.
help: Still counting, couch. Nobody said this would be fun.
done: Nine ninety-nine. Tomorrow, a thousand.
after: regis.thinks: One more. Then what?
picture: Kawara date painting, gold tie
picture.done: Nine ninety-nine. Tie still gold.

[bigboard]
# After The Hundred: the thousandth show, at the very top. Twelve tiles on the Big
# Board hide six prizes: turn over two at a time to find the pairs. A miss costs nothing. Each pair
# found plays its prize's line, which is the prize and then the night it cost. The last pair plays
# its line and then "done". The prize pictures and the order of things are in MATCH in index.html.
kind: Match
title: The Big Board
story: Your thousandth show. Whole country watching. Twelve tiles, six prizes. Match them all.
keys: Turn two tiles. Find pairs.
# The tiles, for screen readers: {n} is the tile's number. Then each prize's name, once it shows.
tile: Tile {n}
name.car: New car
name.trip: Trip for two
name.tv: Big-screen TV
name.watch: Gold watch
name.sofa: Living room set
name.trophy: Trophy
# What the picture shows, for screen readers: while you play, and once the board is clear.
picture: TV studio: Regis, gold podium marked 1000, spotlight, twelve numbered tiles, audience dark
picture.won: Same studio, prizes turned over, pop-art silkscreens, last column grey, lights flashing, seats empty
picture.fan: Same board clear, seats empty but one: old woman in cardigan, lit at back
# A miss turns the tiles back over. These take turns.
miss: No match. Tiles flip back.
miss: Audience groans. On cue.
miss: Not that. You know this board.
# One line per prize, when its pair is found.
car: A new car! Lake night. You were taping. They took the bus.
trip: A trip for two! Friend's birthday, taping. Your assistant signed the card.
tv: A big-screen TV! That Christmas, watching yourself. Alone.
watch: A gold watch! Perfect time. Still late to everything but shows.
sofa: A living room set! Eight chairs nobody sat in.
trophy: The trophy! Best Host, five years running. Thanked the business. Nobody else.
# Then this, if you played The Pilot tonight: {name} is its first contestant.
fan: One light, back row, still clapping. {name}, first show. All thousand. You never looked up.
# After The Blizzard Show too, this comes after "fan".
fan.storm: Even the blizzard. Red hat.
done: Board clear. You won everything. Turn to tell somebody. Empty stage. Every prize cost a Friendsmas.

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
story: Two TVs. First show, thousandth. Same grin. Tap what changed.
# What the picture shows, for screen readers.
picture: Two TVs on a cart. Left, church basement: pizza-box wheel, host in a brown suit, cardboard podium, pie, bare bulb, five people leaning in. Right, studio: light board, same host, dark suit, gold tie, shiny podium, red car, APPLAUSE sign, crowd
# The labels under the two TVs.
tv.first: EPISODE 1
tv.last: EPISODE 1000
status: Found {n} of 5
found.wheel: Pizza box you painted. Then lights, run by nine strangers.
found.host: Brown suit gone. Gold-thread tie. Same grin.
found.prize: Pie, your dinner. Later, a car. Nobody hungry.
found.light: Bare bulb, then APPLAUSE. Nobody need watch you to know when.
found.audience: Five chairs leaning in. Then a country, no faces.
# Added to the audience line after The Pilot. {name} is its first contestant.
found.audience.fan: Except {name}, at the back. Good cardigan. Both times.
same: Same.
same: Same. Some didn't.
same: No. Same. Look again.
hint: Right side glints.
more: ...
# After the last one, the picture becomes a wall of every show in between, for screen readers.
picture.wall: TVs to the ceiling, every colour, same grin, pink neon line, Episode 1 to 1000
# After the last one: "end", then "choose" and two buttons. The tape he keeps ("kept.") comes back
# at the ending ([ending] "tape.").
end: Both end together, waving: "See you next week!" Only one sees the people.
choose: Tapes pop out. Pocket fits one.
# Then the picture is every show in between, a wall of TVs. Tapping it plays the next "wall" line,
# with "choose" again after it. "wall.label" is for screen readers.
wall.label: Wall of TVs
wall: Episode 7. Still thanked crew by name.
wall: Episode 212. Boat winner, lived in Arizona.
wall: Episode 388. Flu. Same grin.
wall: Episode 640. Dad called that night. Called back in March.
wall: Episode 803. Someone cried. Commercial.
wall: Episode 999. You don't remember. You were there.
keep.first: Take Episode 1
keep.last: Take Episode 1000
kept.first: Church basement. Your handwriting. Lighter than you remember.
kept.last: Heavier than it looks. Basement stays in the machine.

[machine]
# Right after The Rerun: home that night, very high up and very quiet. The answering machine has
# seven messages from the friends, one Friendsmas a year. Each "msg" plays in order, and you save or
# delete it. The tape along the bottom of the picture draws each one as long as its words, so keep
# them getting shorter, all but the last. "count" says how many there are, so change it if you add or take one away.
# The picture is drawn by machineSvg() in index.html.
kind: Messages
title: The Answering Machine
story: Home, late. Very high up, very quiet. The couch echoes when you sit. Red light blinking.
# After The Contract ([contract]), this comes instead of "story".
story.contract: Home, late. Seven Friendsmases since the top floor. Red light blinking.
start: Play
count: "You have seven new messages."
msg: "Regis! It's everybody! Saturday. Bring the wheel. No excuses!"
msg: "Hey, it's us. Missed a good one. Goose got in. Next year?"
msg: "You looked tired on TV. Saturday, if you want."
msg: "Friendsmas Saturday. Call back, okay?"
msg: "Us. Saturday. Same as always."
msg: "Saturday."
msg: "We're still saving you a seat."
save: Save
delete: Delete
keys: Save or delete (S or D).
end: "End of messages." The machine sounds relieved.
# Then one of these, by how many he saved.
saved.all: regis.thinks: Seven Saturdays. Kept every one.
saved: regis.thinks: {n} saved. Saving them for what?
saved.one: regis.thinks: One saved. For what?
saved.none: "Message deleted," seven times. Same voice.
# The boy in the red coat, faint in the window glass (only if you tap him; see PEEK in index.html).
peek: Black glass. Your reflection. Behind it, a small boy in a red coat. Turn. Nobody.
# What the picture shows, for screen readers.
picture: High above the city, Hopper-style: green wall, lamp's yellow wedge repeated in black glass. Machine blinking red; man at window, back turned. Seven waveforms below, shortening but the last
picture.done: Same apartment, red light out
picture.turned: Same apartment, red light out. He's turned to the room, gold tie catching city light

[darkroom]
# Right after The Answering Machine, the same night. Three prints develop one at a time; pull each
# when it's clear (the timer has a crayon mark). "caption" is said for each print, in order, then
# "good", "pale" (pulled too soon) or "dark" (too late). The pictures are drawn by darkSvg() in index.html.
kind: Develop the prints
title: The Darkroom
story: Machine's light out. Bathroom's a darkroom. Mirror, red crayon: DEVELOP ME.
start: Develop the first one
pull: Pull it out
next: Next print
keys: Pull when clear. Or Space. Crayon-marked timer. Or wait. Something else comes up, late.
caption: Friendsmas. Everybody at the table. Cardboard you, your chair.
caption: Snowball fight. One to cardboard chest. Arm taped back on.
caption: Last year. Cardboard you. Party hat, own slice of pie.
good: Sharp as taken.
pale: Too soon. Ghost-faint. Still you, mostly.
dark: Too long. Dark, strange, silver edges. Man Ray would've kept it. You keep it.
# Left past clear, for a moment, words come up white in the silver: something they wrote on the back
# of each photo, showing through. Pull it then and you catch it ("found"), one per print, in order.
secret: WE SAVED YOUR SEAT
secret: THIS ONE'S FOR REGIS
secret: SAME TIME NEXT YEAR
found: It came up late, through the silver, in their handwriting: WE SAVED YOUR SEAT.
found: Late, in the silver, somebody's writing: THIS ONE'S FOR REGIS.
found: Late, glowing up through the dark: SAME TIME NEXT YEAR.
done: Three prints, dripping. The bathroom smells like a crime scene.
end: regis.thinks: They brought me anyway. Every year.
end.found: regis.thinks: They brought me anyway. And they wrote on the backs.
picture: Bathroom darkroom, red safelight. Print in tray, crayon-marked timer, DEVELOP ME on mirror over Regis's reflection, line overhead
picture.done: Same darkroom, three prints hanging. Friends in each, cardboard Regis in his place

[still]
# Right after The Darkroom, the same night: the kitchen table, empty. Put four things on it (tap
# them, or 1 to 8; tap again to take one back), then Paint it: it turns into a Dutch still life,
# brown underpainting first, then the colour, the varnish and a gilded frame. "placard" names it,
# with {a} to {d} the four names in the order they went on the table. Three gold things or three warm things decide "verdict".
kind: Still life
title: Still Life
story: Four a.m. Prints drying. Empty kitchen table. Put four things on it.
keys: Tap four, or 1 to 8. Tap again: undo.
paint: Paint it
full: Full. Something has to go. Choose wisely, Regis.
glazing: Colour, glaze by glaze. Very slow. Art.
name.trophy: Trophy
name.coins: Gold Coins
name.watch: Gold Watch
name.mic: Microphone
name.lemon: Lemon
name.pie: Pie
name.photo: Photograph
name.candle: Candle
trophy: Best Host. Heavy. Hollow.
coins: Catch the light. That's the job.
watch: Twenty years. It counts.
mic: Your microphone. Where the skull goes.
lemon: Half-peeled. Nobody knows why. Tradition.
pie: Somebody saved you a slice.
photo: Friends squinting at a flash. One mid-blink, always.
candle: Nearly done.
placard: Regis, Still Life with {a}, {b}, {c} and {d}. Oil on kitchen table.
verdict.gold: It glows. It's cold. A museum buys it.
verdict.warm: Nobody would pay for it. It hangs over the friends' couch.
verdict.mixed: Half shines. Half's warm. People linger.
# What the picture shows, for screen readers.
picture: Dark kitchen table. Rumpled cloth, light upper left
picture.done: Dutch still life, gilded: four things glowing in dark

[goodroom]
# After Still Life, before the portal again: a small warm room with no prize in it. The room votes
# on one thing to add (1 to 3); it appears in the picture, and it is waiting at the ending's table.
# Then Sit down, and the joke lands once, plainly.
kind: Vote, then sit
title: A Good Room
story: A door ajar. A small warm room. No host. No prize. Nobody watching.
ask: regis.thinks: It needs one thing. Vote.
keys: Shout your vote. Press 1, 2 or 3.
add.chair: One more chair
add.plant: A plant for the sill
add.soup: Soup, still warm
chair: For whoever comes next.
plant: It leans toward the light.
soup: Somebody will be hungry.
sit: Sit down
done: regis: It's a good room, anon.
after: Nobody answers. The radiator ticks. You stay a minute.
# What the picture shows, for screen readers.
picture: A small warm room, patterned wallpaper, lamplight, snow at the window, Regis by one chair
picture.done: The same room, with one thing added. Regis sits, gold tie loosened, doing nothing.

[portal.again]
# Back in the portal room. Anything not given here comes from [portal].
story: Back in the portal room, with one socket left to fill. Pick a rune you have not tried yet.

[maze]
# A first-person maze etched like a Piranesi prison print. The words painted on the
# walls and on the panel under the view are part of the pictures, so they stay in the code.
kind: 3D maze
title: The Maze
picture: Piranesi etching: stone arches, crosshatching, chains, one violet portal
story: Floor tilts. Arches going nowhere. Way out, somewhere.
map: Map
keys: Arrows or WASD: walk, turn. Q/E sidestep. M: map. Stick too.
# A help button appears after a while. Who helps depends on who is with you.
hint: Listen for portal
hint.cat: Ask the cat
hint.pigeon: Ask the pigeon
heard: Still. Hum: {where}.
heard.cat: Cat's ears swivel {where}.
heard.pigeon: Pigeon tips hat {where}. "That way. Probably."
# {where} in the lines above is one of these.
way.ahead: straight ahead
way.behind: behind you
way.left: left
way.right: right
# The five dead ends. Each one is a spot in the maze.
snowman: Dead end. Snowman. He is also lost.
goose: Dead end. Guard goose. No arguing.
sign: Dead end. Sign's clear.
painting: Painting of you: gold tie, perfect hair, studio lights. Don't remember sitting. Dead end.
cruel: Dead end, one corridor from out. Cruel.
win: Swirl. Corridors fold away like a page. Vault, both shards.

[vault]
# A small, tidy room behind the vault door. Three things to remember, then the mirror.
kind: Story
title: The Vault
picture: A Cornell shadow box of kept things behind glass: gold tie, crayon table, tall mirror, trophy, cue card, prize wheel, APPLAUSE sign, gift boxes
story: Both shards click. A small, tidy room. Cinnamon. Somebody lives here.
status: Tap around. Memories: {n} of 3
status.done: All three. The mirror waits.
tie: Spare gold tie, still in its dry-cleaning bag.
drawing: The crayon table from the maze. Every chair named but one.
# Only after Ask a Hundred, added to the end of "drawing".
drawing.kid: Age nine, you drew these. Never a chair. Always the desk.
recipe: Last Friendsmas, scorched: "And the grand prize goes to..."
# After Five Minutes to Air, this is added to "recipe".
recipe.cue: Same hand as the basement cards. Neater.
boxes: Three boxes, wrapped too carefully. They can wait.
# The prize wheel from Regis's first show ([pilot]), in the corner. It isn't one of the three memories.
wheel: First show's pizza-box wheel. High five over BANKRUPT.
# The Best Host trophy from the Big Board ([bigboard]), on a shelf. It isn't one of the three memories either.
trophy: Best Host trophy, polished. Red crayon: BEST AT WHAT?
# The APPLAUSE sign from The Warm-Up ([warmup]), against the wall. Not one of the three memories.
sign: Monty Silver's APPLAUSE sign. Yours since nineteen. Never needed again.
# Only after The Blizzard Show: a snapshot pinned to the wall by the shelf.
# Only after The Countdown: the tape on the desk. It plays the slow song. "dj" if he taped any talk.
tape: Your Friday Mix. Somebody kept it.
# Only after The Bell Choir: the handbell on the floor.
bell: Your high bell. Church property. Never returned.
tape.dj: DJ still talks over the good part.
photo: Show five hundred. Three coats, waving. Back: SAME TIME NEXT WEEK.
# The boy in the red coat, crouched behind the boxes (only if you tap his face).
peek: Behind the boxes, the boy in the red coat shakes one by his ear. Gone.
mirror.wait: Roped shut, like a Christo. Not yet. Look around.
mirror: Cloth off. Thinner than you remember. See-through at the edges.
# Added to the mirror line when that companion is with you.
mirror.cat: The cat presses close.
mirror.pigeon: Pigeon, coughing: "Seen a ghost?"
remember: Remember
# After the flashback: what was he, really? The answer also changes the ending.
who: All those years at the podium. What were you, really?
guest: "The one who wanted a seat at the table."
planner: "The one who always had to win."
bandit: "A showman. The grin stays on."
guest.after: Said out loud. Something heavy, set down.
planner.after: It comes back: three boxes, two traps, rigged. Almost remember which.
bandit.after: Tie straight. Show goes on. Lucky mitten, pocketed.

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
# What the picture shows, for screen readers. The picture is stashSvg(), after Josef Albers.
picture: Albers squares: Regis behind green, blue and plum gift boxes on a rug, a vanitas skull in a party hat beside gold coins
picture.trap: , snow on his face from one trap
picture.traps: , snow on his face from two traps
picture.done: , the gold envelope rising out of one box

[ledge]
# The test, between the Stash and the Green Room. The vault floor cracks open on the dark of the
# Void, and whoever has been with Regis goes over the edge: the cat, the pigeon, or, with nobody
# along, the boy in the red coat. One hand isn't enough while the other still holds the GRAND PRIZE
# envelope. Pulling one-handed only lets them slip (they never fall), and the only way on is to
# let go. The story shows first, with the "fall" line for whoever fell; then "reach".
kind: The test
title: Both Hands
story: Heavy envelope. Then the floor cracks open.
fall.cat: The cat goes over. Claws. Yowling.
fall.pigeon: The pigeon goes over, flapping hard. Can't fly. Hence cards.
fall.boy: The boy in red goes over. Catches the edge. Just looks.
# What the picture shows, for screen readers: who is hanging on, and afterwards.
picture.cat: Vault floor split over smoking dark. The cat hangs by its claws; Regis holds the gold envelope
picture.pigeon: Vault floor split over smoking dark. The pigeon hangs from the edge; Regis holds the gold envelope
picture.boy: Vault floor split over smoking dark. The boy in red hangs from the edge; Regis holds the gold envelope
# Added once he has let the envelope go: the ceiling as the Sistine Chapel's Creation of Adam.
picture.fresco: Overhead, Michelangelo's Creation of Adam: his purple-sleeved arm reaching, theirs reaching back, a finger apart
picture.after: The floor closed, seam showing. Gold envelope by the door
# The buttons.
reach: Reach down
one: One hand
drop: Let go
pull: Pull
# After each one-handed try, in order (the last one repeats). Nobody falls.
slip: Free hand grabs. The other won't open.
slip: One hand isn't enough. They slip.
slip: Again, one-handed. It weighs nothing. Still can't.
# Letting go, then pulling with both hands. "heave" is said after each pull but the last.
dropped: You open your hand. It falls. Smoke. Not you, this time.
heave: Both hands. Up a little.
# Safe, by who it was. Then "after".
saved.cat: Up comes the cat, outraged. Sits on your foot. Thank you, in cat.
saved.pigeon: Up comes the pigeon, feathers everywhere. Hat straightened. "We never speak of this."
saved.boy: Up comes the boy. First smile tonight. "You let go of it." Gone.
after: The crack closes. Envelope by the door, flat and light.

[greenroom]
# Regis's dressing room, between the Stash and the Finale. In the mirror he has almost faded away.
# Rub the powder puff over his reflection (or press Powder) to bring him back before the show.
# "step1" and "step2" come in as he fills in, and "done" when he's all there.
kind: Makeup
title: The Green Room
story: Your dressing room. In the mirror, a man with his back to you. In red crayon: YOU'RE ON IN FIVE. THEY'LL WANT TO SEE YOU.
powder: Powder
keys: Rub the puff over your reflection, or press Powder.
step1: Some hair. The back of your own head. He won't turn round.
step2: He turns round. The tie. The shoulders. A tired face. Tired shows up on camera.
# When he turns round: each bit of him came back at the age it was when you powdered it.
eras: Pyjamas at the knees. A teenager's shirt. The brown suit. All you, in pieces.
# After Five Minutes to Air, this comes after "step2".
tie: You straighten the tie without being told.
done: The pieces settle into tonight. There you are, facing yourself. Solid enough for one more show.
# After the Vault, added to "done": in that mirror he was see-through at the edges.
known: In the vault you were see-through at the edges. Not now.
# What the picture shows, for screen readers.
picture: A dressing room as a Toulouse-Lautrec lithograph: olive spattered wall, red door with a gold star, a mirror ringed with round bulbs and Regis faded in it, a rack of gold ties, a note in red crayon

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
story: The corridor to the stage, hung with you.
back: ◀ Back
on: On ▶
keys: Arrows, buttons, or drag.
label.tapestry: Previously. Wool. Unfinished.
label.mobile: Mobile. Wire, paint. One.
label.flake: Snowflake. Paper. Seven. No two alike.
# With how many cuts you made in The Snowflake: {n}.
label.flake.cuts: Snowflake. Paper. Seven. {n} cuts.
label.flake.cuts.one: Snowflake. Paper. Seven. One cut. Bold.
# The Star: "crooked" if it went on more than a few degrees off.
label.star: The Star. Tinsel. Eight.
label.star.crooked: The Star, Slightly Off. Tinsel. Eight.
label.chairs: Harmony in Seven Chairs. Twenty.
label.seating: Last Seating Chart. Drywall. Thirty.
label.corpse: Exquisite Corpse. Three artists, one subject. Thirty.
label.contract: Just This Once. Ink. Thirty-one.
# Dead Air: the quiet held to the break, or ("filled") talked all the way through.
label.rothko: Fourteen Seconds. Live, Christmas.
label.rothko.filled: Forty-Five Seconds of Talking. Live, Christmas.
# The Portrait: as you sat for it. "all" with four or more sides, "flat" with none.
label.portrait: Portrait of the Host. Show one thousand.
label.portrait.all: Portrait, Every Side. Show one thousand.
label.portrait.flat: Portrait of the Host. Exactly him. Nobody looks twice.
# Still Life: three gold things, three warm things, or a mix.
label.still: Still Life. Kitchen table.
label.still.gold: Still Life with Gold. Loaned to a museum.
label.still.warm: Still Life. Loaned from the friends' couch.
# The Answering Machine: "none" if he deleted all seven.
label.rerun: One Thousand Episodes. Same grin throughout.
label.rerun.first: One Thousand Episodes. The artist kept the first.
label.machine: Seven New Messages. Very high up.
label.machine.none: Message Deleted. Very high up.
# The Speech: "poem" if what he read was the hidden poem.
label.speech: The Speech. Red pencil underneath. Tonight.
label.speech.poem: Can I Stay? Red pencil underneath. Tonight.
label.empty: Untitled. Not painted yet.
think: regis.thinks: That one's up to me.
# The sign on the wall past the last frame, pointing on to the stage door.
exit: EXIT THROUGH THE GIFT SHOP
done: Stage door. Light under it.
# If you keep walking past the last frame, once.
shop: Gift shop's shut. Window mug: your face, slightly too pleased.
# What the picture shows, for screen readers.
picture: A white gallery: gold frames under spotlights, his life in pictures: tapestry, mobile, snowflake, star, chairs, Last Supper, corpse, comic, Rothko, portrait, TVs, apartment, still life, speech. Last: empty frame, boy in red coat on guard's chair. EXIT THROUGH THE GIFT SHOP

[wings]
# Between The Speech and The Finale: the dark wings beside the stage. A row of nine lights hangs
# over the stage, on an old board where each switch flips its own light and the two beside it.
# Turn all nine on. How many switches start out wrong is set in WINGS in index.html; the picture is
# drawn by wingsSvg(). "first" plays after the first flip, then "lit" after each one ({n} is how
# many are on; "lit.one" when only one is). After a few flips, "hint" adds a note naming a switch
# that helps ({n}). The room ends with "done", then "clean" if no flip was wasted.
kind: Lights
title: The Wings
story: Pitch dark. Nine lights, nine switches. A few on. Need all nine.
keys: Flip a switch: 1 to 9.
first: Neighbours flip too. Whoever wired this was in a hurry.
lit: {n} on. Nine needed.
lit.one: One on. Nine needed.
hint: Note on board, red crayon: TRY {n}.
# On the dark stage, under the lights, whoever he met tonight stands waiting for a cue. Each one's line
# plays the first time a light finds them.
cameo.snowman: In the light: the snowman. Still in sunglasses. Still on the list.
cameo.gnome: In the light: Mrs. Osei's gnome. How. HOW.
cameo.moose: In the light: the moose. Nowhere to be, still.
cameo.cat: In the light: the cat from the tree, eyeing the stage lights.
cameo.cardboard: In the light: cardboard you. Somebody brought it.
cameo.giraffe: In the light: the giraffe from Channel 2, eating, slowly.
cameo.canoe: In the light: a canoe. From the desert man, with a note: THANKS.
cameo.lobster: In the light: the lobster. Undefeated.
cast: And there they all are, waiting in the wings for their cue.
done: The last light comes on. Last Friendsmas the lights went out on you. This time you turned them on.
clean: You didn't waste a single flip.
picture: Degas pastel wings: Regis, red curtain, old lighting board; nine stage lights over empty podium, {n} on, beams of apricot and rose chalk
picture.done: Wings: Regis, red curtain, old board; all nine lights on, path lit to podium

[coatcheck]
# Between The Wings and The Finale: the lobby coat check, nobody working it, so Regis does.
# Three tickets, three coats to hand back (the room shouts which); the fourth coat is his,
# unclaimed since last year. S.coatcheck keeps the wrong guesses, for the ending and credits.
kind: Hand back three coats
title: The Coat Check
story: Nobody's working the coat check. So you do.
ticket.mustard: Ticket 3: "Expired bus transfer."
ticket.red: Ticket 7: "Red scarf in the pocket."
ticket.green: Ticket 12: "Mittens on a string."
keys: Shout the coat. Press 1 to 4.
coat.red: Red coat
coat.green: Green coat
coat.mustard: Mustard coat
coat.purple: Purple coat
# Hand over the wrong coat and they shake their head, but its pocket gives something away.
wrong.mustard: Not theirs. Out of the pocket falls a bus transfer. 1998. Huh.
wrong.red: Not theirs. A red scarf is trying to escape the pocket. Huh.
wrong.green: Not theirs. Mittens swing out of the sleeves, on a string. Huh.
wrong.purple: That one's yours. In its pocket: last year's cracker joke. The punchline's torn off.
pocket.mustard: "1998," he says. "Good year."
pocket.red: "Same show, twice," she says. "Best seats."
pocket.green: He puts the mittens on. No shame.
last: One left. Purple. Last year's ticket.
take: Take your coat
done: regis: Mine's been here a year.
after: You put it on. Still fits.
after.joke: You put it on. Still fits. Still no punchline. Maybe there isn't one.
# What the picture shows, for screen readers.
picture: Hopper lobby: teal walls, a brass rail of coats, Regis at the counter
picture.done: The rail empty. Regis in his purple coat.

[marquee]
# Between The Coat Check and The Finale: out front for air, coat claimed, and the marquee still
# says last year. The room votes on what it says now (1 to 3); he climbs up and changes the
# letters. S.marquee keeps the line, for the ending and the credits.
kind: Change the letters
title: The Marquee
story: Out front for air. The marquee still says last year.
ask: regis.thinks: New letters. Vote.
keys: Shout your vote. Press 1, 2 or 3.
line.returns: REGIS RETURNS
line.tonight: ONE NIGHT ONLY
line.family: FRIENDS AND FAMILY
returns: Big as ever.
tonight: No pressure, then.
family: Smaller billing. Warmer.
down: Climb down
done: regis: Last letter won't fit straight.
after: You leave it crooked. Like the star. One bulb stays out.
# What the picture shows, for screen readers.
picture: Snowy night street, a theatre marquee still saying last year, Regis below with a letter tile
picture.done: The marquee relit with new letters, the last one crooked, one bulb out, Regis below in his purple coat

[finale]
# The last stop before the ending: Regis's own game show, with the chairs turned around. He stands
# at the contestant's podium, and the Christmas Spirit hosts from his desk. The story shows first,
# then each "talk" line, one tap at a time, then the one question.
# The question works like a trivia block (a * marks the answer the board lights up at the end), but
# every answer is allowed: pick one, and the Spirit asks "final" before it counts.
# Each "reveal" goes with the "option" in the same place, and is what the Spirit says once you lock it in.
# The three lifelines can each be used once, in any order, or not at all.
kind: Final question
title: The Finale
story: Your studio. Your music. Your audience. Wrong chair.
# Only after The Wings, added to the end of "story".
lights: Nine lights overhead. Yours.
more: ...
talk: spirit: Welcome back, contestant.
talk: regis: That's my line. That's my desk.
talk: regis.thinks: So quiet.
talk: spirit: One question. Three lifelines. No clock.
# Said just before the last talk line, only if you caught the boy peeking tonight (see PEEK in
# index.html): the first line for once, the second for twice, and so on.
seen: spirit: Once. Most never look up.
seen: spirit: Twice. Most never look up.
seen: spirit: Three times. Looking for me?
seen: spirit: Four times. You kept looking.
seen: spirit: Window, fire escape, ring, boxes, glass. Every time.
# Said just before the last talk line, only if you picked up the ticket in the Waiting Room behind
# the portal (one tap each, in order).
ticket: spirit: Now serving number 9,412.
ticket: regis: Me. Held it all night.
ticket: spirit: Thank you for waiting.
# Said just before the last talk line, only if you let go of the envelope in Both Hands ([ledge]).
letgo: spirit: Earlier, he let go of the grand prize.
letgo: spirit: First time ever.
# Only if you answered "I'll get back to you" in the Trivia Room.
backto: spirit: You said you'd get back to me. Nearly midnight.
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
fifty: Two blink out. Snowman asked first.
# Ask the audience: the house lights come up on everyone you met tonight. "poll" lines are their
# votes in percent, one per option, in order. Then a line for whoever came with you, and a job for
# the people in the real room.
audience: Everyone you met tonight: snowman, {yeti}, three fort snowmen, goose ({goose}).
poll: 6
poll: 3
poll: 4
poll: 87
# {yeti} in that line: whether the portal took Regis to the Ice Cave, where the yeti was asleep.
yeti.met: yeti in pajamas
yeti.stranger: unmet yeti
# {goose} in the line above: whether Regis woke the goose in the shed or let it sleep.
goose.bit: still mad
goose.slept: mad anyway
# Then the fort snowmen, by how the Snow Fort ([snowfort]) ended. Nothing if it was never played.
audience.fort.win: Fort snowmen, rebuilt. Still snickering.
audience.fort.lose: Fort snowmen, snowballs ready. Just in case.
audience.cat: Cat sits on its answer.
audience.pigeon: The pigeon votes twice.
# Then a line for the newbie from FriendScape, by whether you let him keep the party hat.
# {you} is your FriendScape username.
audience.tim.keep: Kid, blue party hat: GL {you}!!!
audience.tim.take: Half-remembered kid, waving anyway.
# Then a line if the golden monkey statue from the jungle is in your bag: "pet" if Regis petted
# the jaguar there ([jaguar]), the plain line if he left it alone, or ran.
audience.monkey: Jaguar stares at your monkey statue. No vote.
audience.monkey.pet: Jaguar purrs at your monkey statue. Votes anyway.
# Then a line if the macaw in the jungle got as far as whispering the question ([jungle] parrot.final).
audience.macaw: Macaw, back row, whispering: "Is that your final answer?"
# Then a line if the portal took Regis to the Starlit Roof and he scratched the chest open ([roof]).
audience.chest: Chest in the aisle, lid up, tongue out, voting.
# Then a line if the portal took Regis to the office party ([party]).
audience.party: Penguins in ties, back row. One waves. Doug?
# Then a line if the portal took Regis to the laundromat ([laundro]) and he took the sock.
audience.laundro: Ghost, back row. Still folding. Or is the sheet.
# Then a line for the three contestants from Regis's first show ([pilot]): {first}, {second} and {third} are their names.
audience.pilot: {first}, {second}, {third}: already clapping.
# After The Blizzard Show too, this comes after "audience.pilot".
audience.hat: {first}, red hat on.
# Only if the dog barked at The Blizzard Show: he read "hound" or "bark" off the ice.
audience.dog: Dog, front row. Barks on cue.
# After The Big Board too: she was the one still clapping at the back, and he never looked up.
audience.board: Back row, one pair of hands, still clapping. You look up.
# Then a line if Regis held up the signs in The Warm-Up ([warmup]).
audience.monty: Monty Silver, last seat. Watching you.
# After Five Minutes to Air ([cuecards]): the roommate, by whether the cards stayed in order.
audience.roommate.clean: Roommate, back row. Cards in order. Nods.
audience.roommate.mixed: Roommate, back row. Cards out of order. Won't tell.
# After The First Friendsmas ([chairs]): sat in time every round, or somebody gave up a seat.
audience.chairs.sat: Six friends. One chair. Nobody's out. That was the rule.
audience.chairs.gave: Six friends. One chair. Somebody's already standing for you.
# Only if you let the quiet be in Dead Air.
audience.kid: A kid waves. This time you wave back.
# Only after The Shadow Show: his first audience, all three of them.
audience.bear: Front row: bear, duck fallen over, elephant. Always.
# After The Paper Route: the last house, light already on.
audience.paper: Porch-light lady, front row. Paper folded neat.
# After The Lawn: Mrs. Osei, and the lemonade that came before the money.
audience.lawn: Mrs. Osei, front row. Lemonade.
# After The Antenna: his mother, and the seat she saved him.
audience.antenna: Mom, front row. Pats the seat.
# After The Name: Dad, and the tag he kept.
audience.name.star: Dad, front row. Tag in wallet, star first.
audience.name.heart: Dad, front row. Tag in wallet, heart first.
# After The Mobile: the earliest thing he ever balanced, still turning over the aisle.
audience.mobile: Overhead, a mobile turns, slow. It hangs level.
# After The Portrait.
audience.painter: Painter: you, from three sides.
# After The Exquisite Corpse.
audience.corpse: Sky's sign: legs, mid-kick.
# After the Commercial Break's testimonial, if you watched that far.
audience.customer: Blue hair, row three. One tear. Didn't ask.
# After The Playroom: the kid in the paper crown, grown up.
audience.crown: Paper crown, front row, grown up. Mouths: be nice.
# After The Theme Song: they hum him in.
audience.theme: Audience, humming: da-da, da-da. They know you're coming.
# After The Last Song ([prom]): Sky, who got him out of the booth.
audience.prom: Sky mouths: dance.
# After The Drive Home ([drive]): the back seat, awake for once.
audience.drive: Back row, asleep. Wakes, claps.
# After The Surprise ([birthday]): they blew with him then, too.
audience.birthday: Birthday crew, blowing with you.
# After The Couch ([couch]): the moving crew, still sharing it.
audience.couch: Moving crew, one couch between them.
# After The Signing ([signing]): the kid from the mall, napkin kept.
audience.signing: Kid, front row. Napkin, framed.
# After The Ask ([ask]): Joy, and the ring he asked with.
audience.ask: Joy, front row. Ring on. Still yes.
# After The Hundred ([hundred]): somebody in the seats kept count with him.
audience.count: Somebody counts, soft: nine ninety-nine.
# After The Bell Choir ([bells]): every note rung, or fewer than half. In between, neither.
audience.bells.all: Bell director, back row. One nod.
audience.bells.few: Somebody's grandpa, humming your part. Loud.
# After The Elevator ([elevator]): every door held, or none. In between, neither.
audience.elevator.all: Elevator row: tuba, poinsettia, cake, cue cards.
audience.elevator.none: Stair door bursts. Tuba first. They made it.
# Then your reflection from The Rehearsal ([rehearsal]), by whether the pause landed.
audience.mirror.just: Front row: you at twenty-two. Mouths: yes.
audience.mirror.close: Front row: you at twenty-two. Still practicing.
audience.room: Room, shout your answer!
# Phone a friend: one number, one call.
phone: One number: Home. Rings twice.
phone.joy: joy.neutral: ...Regis? You never call. Pick like nobody's watching.
phone.end: She hangs up. This time, you were going to thank her.
# After about 30 seconds with no answer.
help: spirit: No rush. Lifelines.
# Locking it in.
final: spirit: Is that your final answer?
# After The Rehearsal, under the question.
final.pause: Your pause, held.
final.yes: Final answer
final.no: Let me think
think: spirit: Take your time.
reveal: spirit: Money again. Open it.
reveal: spirit: Winning. You did, most years. Open it.
reveal: spirit: Your show. Not what you missed. Open it.
reveal: spirit: Final answer. Open your envelope.
open: Open the envelope
# The envelope, close up before it opens: the words across the bottom, and the name in crayon on the card inside.
envelope: GRAND PRIZE
cardname: REGIS
# The Snowman Bouncer asked the money or the love, back at his rope ([snowman]). If Regis said the
# money there and picks the first answer here, "rope.money" comes after its reveal. If he said the
# love and picks the starred answer, "rope.love" comes after card.right: the snowman said "We'll see."
rope.money: Snowman snorts. "Honest, at least."
rope.love: Snowman: sunglasses down. One nod.
# If Ask a Hundred was played and he picks the starred answer, "survey" comes after card.right (and
# after rope.love when both happen). The top answer on that board was friends, 38 of a hundred.
survey: Friends: 38 of 100. Make it 39.
# What is inside, for every answer. Then "card.right" for the starred answer, or "card.other".
card: No money. A place card. Your name, in crayon.
card.right: For once, the answer and the prize are the same thing.
card.other: Turn it over. No number.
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
# Jiggle it back on fast and a porch light comes on across the street, then the next one down. One line each, in order.
street: Across the street, a porch light comes on. Somebody saw that.
street: Another. Next door's in on it.
street: Three now. He keeps walking even when yours flickers.
street: Four. Nobody's saying anything. Everybody's doing it.
street: The whole street. Every porch light on.
done: He's at the gate. You leave the light on and go back in. Nobody asks who you were waiting for.
done.street: He's at the gate. Every light on the street is on. You go back in. Nobody asks who everyone was waiting for.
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
# After each sweep but the last, in order: Monet's magpie hops a little closer every time.
more: Again. The magpie hops closer. Curious.
more: Again. Closer. It's looking at your tie.
more: Again. It's right by your hand. Don't move. Well, move. Gently.
done: You stand up. A snow angel in their yard, wings wide. You leave it there.
magpie: The magpie leaves something by the angel's hand: a bottle cap, shiny. Magpies don't give gifts. This one did.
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
# What shows through as the glass clears, in order. Halfway, somebody inside writes on their side of
# the fogged glass with a finger: "written", which you see from outside, backwards.
glimpse: Through a gap: a hand reaching for the gravy. Somebody's always reaching for the gravy.
glimpse: On the inside of the glass, a finger writes. Backwards, from out here. You read it anyway.
glimpse: Sky, laughing. You knew the laugh before you saw it.
written: COME IN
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
story: Door opens. Place card read. Chair pulled up.
# Then one of these, from his answer in the vault to "What were you, really?"
self.guest: You wanted a seat at the table. Now you have one.
self.planner: Always had to win. Next year, just play.
self.bandit: Still a showman. Grin on. Gold tie on.
# Then this, if a companion came along.
with.cat: Cat, next chair. No asking.
with.pigeon: Pigeon deals everyone in.
# Then this, if Regis took the newbie's party hat in FriendScape: he gives it back.
hat: Blue party hat, back on the kid. Neither says a thing.
# Then this, if the golden monkey statue from the jungle is in Regis's bag.
monkey: Golden monkey on the sill. By dessert, gone. Yellow eyes in the dark.
# Then this, for the tape Regis kept in The Rerun ([rerun]).
tape.first: First show, shelved with the games. Somebody wants to watch. So do you.
tape.last: Thousandth show, on tape, coat pocket all night.
# Then one of these, for the thing the room voted to add in A Good Room ([goodroom]).
goodroom.chair: Extra chair. For whoever's next.
goodroom.plant: Sill plant, leaning to the light.
goodroom.soup: Soup in the middle. Still warm.
# Then this, if Regis worked the coat check ([coatcheck]) and claimed his coat.
coatcheck: Coat by the door. Claimed at last.
# Then one of these, for the line the room voted onto the marquee ([marquee]).
marquee.returns: Across town: REGIS RETURNS, last letter crooked.
marquee.tonight: Across town: ONE NIGHT ONLY, last letter crooked.
marquee.family: Across town: FRIENDS AND FAMILY, last letter crooked.
# Then this, if Regis rode The Paper Route.
paper: Morning paper by the door. Folded neat.
# Then this, always: the crayon drawing from the Vault and the maze is on the wall here.
drawing: Crayon drawing of this table. You, in the empty chair, in purple.
# Under the picture: tap anyone (or anything) at the table for one of these. "hint" shows first.
at.hint: Tap anyone at the table.
at.spirit: Spirit in the doorway, host in the wings. Somebody brings a plate anyway.
# Instead, if you caught the boy peeking in all five rooms.
at.spirit.all: Christmas Spirit in the doorway. Five fingers up, grinning. A plate arrives.
# After a minute and a half at the table, he's gone from the doorway.
at.spirit.gone: Doorway empty. His plate on the step, licked clean.
at.snowman: Snowman Bouncer, shades up. No list checked here.
# The yeti: "met" if the portal took Regis to the Ice Cave, "stranger" if not.
at.yeti.met: Yeti, awake this time. Passes the gravy.
at.yeti.stranger: Yeti, never met you. Passes the gravy anyway.
# The goose: "bit" if Regis woke it in the shed, "slept" if not.
at.goose.bit: Goose: own chair, plate of bread. Still mad. Closer, though.
at.goose.slept: Goose slept through the shed. Somebody told it. Mad now too.
# The newbie from FriendScape, by how it ended there.
at.tim.keep: Blue-hat kid tells everyone you're the best player ever. You don't correct him.
at.tim.take: Kid keeps touching the hat. Still there.
# The friends, one line per tap, in order.
at.friends: Last Friendsmas retold: you're in it, unflattering. Everyone laughs, you too.
at.friends: "What've you been up to all year?" "Mostly smoke." They think it's a joke.
at.friends: Somebody saves you the corner piece.
at.friends: "Host next year?" "Host what?" "Just dinner."
at.drawing: Up close: purple you, both hands free.
# The window: "jaguar" once the golden monkey statue went back.
at.window: Snow. Not tonight's deep kind. The watch-from-inside kind.
at.window.jaguar: Sill empty. Monkey went home.
# After Five to Midnight, added to the window's line.
at.window.angel: Yard: your angel, already filling in.
# The shelf by the door: "tape" if Regis gave it the tape of his first show.
at.shelf: Board games, pieces missing. Nobody minds.
at.shelf.tape: Your tape, note stuck on: MOVIE NIGHT?
# After Ask a Hundred, a hairbrush stands on the shelf too, and this is added to the shelf's line.
at.shelf.brush: And a hairbrush, handle down. Emergency microphone.
at.shelf.bear: On top, stuffed bear. Front row always.
at.pie: Pie, cut for everyone. You count twice.
# Instead of "pie", if Regis still has the lucky coin from the alley or the playroom.
at.pie.coin: Somebody crunches your lucky coin, baked in. Luck's theirs.
# Added to the pie's line after the Gingerbread Kitchen ([kitchen]): the star he iced, minus the point he ate.
at.pie.star: By the pie, a gingerbread star. One point short. Nobody asks.
at.chair: Your name. A card. A chair. You sit.
# Instead, after The Answering Machine (and no speech): the seat from the last message.
at.chair.saved: Your name, card, chair. They saved you the seat.
# Added to the chair's line after The Big Board: the living room set nobody sat in.
at.chair.board: Board gave eight chairs nobody sat in. This one's taken.
# Tapping the chair after The Speech: the speech he cut down, read out at the table ({speech}).
at.chair.speech: Glass tapped. Speech! Card out: "{speech}" Everyone claps anyway.
at.chair.poem: Glass tapped. Speech! Card out: "{speech}" Somebody: "You can stay."
# Joy, in the doorway, off her night shift. "phoned" if Regis used Phone a friend at the Finale,
# "dance" if he landed 12 or more steps in The First Dance, plain otherwise.
at.joy: Joy, off shift, snow in her hair. Next chair: hers.
at.joy.phoned: Joy, off shift. "You called. You never call." Next chair: hers.
at.joy.dance: Joy, off shift, snow in her hair. Foot under table: one, two, three.
# Added to Joy's line if Regis still has the lucky mitten from the pond or the snow fort.
at.joy.mitten: One red mitten on her. You give her the other. "So that's where it went."
# The music box on the shelf, after The First Dance. Tapping it plays the start of the waltz.
at.musicbox: Joy brought the wedding music box. Not gold. It plays your song.
at.stockings: Six stockings. One empty hook, your name on the tag.
at.stockings.sock: Lonely laundromat sock, last hook, your name. A stocking all along.
# After The Card: the card he drew at ten, framed on the wall.
at.card: Card you made at ten: TO EVERYBODY. Framed.
at.chart: Joy's seating chart. Eight names. You, dead center.
at.photo: First Friendsmas. Seven, one kitchen chair. It broke.
at.cutout: Cardboard you, party-hatted, pinned up. Retired. He did his best.
# Whoever came along.
at.cat: Cat: table's a chair too. Nobody argues.
at.pigeon: Pigeon deals in anyone sitting still. Stakes: pie.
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
# Always in the credits, in this order: the Bouncer, then the fort snowmen by how [snowfort] ended (plain line if unplayed).
cast: The Snowman Bouncer | at the rope
fort: Three snowmen | at the fort
fort.win: Three snowmen | rebuilt, still snickering
fort.lose: Three snowmen | undefeated, snowballs ready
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
# Instead, if Regis petted it in the jungle.
jaguar.pet: The jaguar | petted, purring still
monkey: The golden monkey statue | as itself
# Only if Regis stopped to listen to the macaw in the jungle.
macaw: A scarlet macaw | who heard all about you
# Only if he scratched the chest open on the Starlit Roof.
chest: A treasure chest | only wanted a scratch
# Only if the portal took him to the Gingerbread Kitchen ([kitchen]).
kitchen: A gingerbread star | one point short, nobody saw
# Only if you took a ticket in the Waiting Room.
waiting: The snowmen in the waiting room | still waiting
# Only if you let go of the envelope in Both Hands ([ledge]): whoever went over the edge.
stunts.cat: The alley cat | stunts
stunts.pigeon: The pigeon | stunts, and no flying
stunts.boy: The boy in the red coat | stunts
# Only if you looked in on the office party, or the laundromat, behind the portal.
party: Doug | whichever one he was
laundro: A ghost | as a fitted sheet
# Only after The Playroom, by how the castle battle ended.
crown.win: A kid in a paper crown | lost the castle, kept the crown
crown.lose: A kid in a paper crown | won the castle, fair and square
crown.draw: A kid in a paper crown | tied, and said he won
# Only for how FriendScape ended.
tim.keep: A newbie in a blue party hat | as your biggest fan
tim.take: A newbie | as himself
# Only if Regis held up the signs in The Warm-Up.
monty: Monty Silver | who said somebody ought to put you on camera
# Only after The First Friendsmas ([chairs]): by whether somebody gave up a seat for him.
chairs.sat: Six friends | nobody's out at Friendsmas
chairs.gave: Six friends | somebody stood up: "Sit. You're the host."
# Only after Five Minutes to Air ([cuecards]).
roommate: Your roommate | as the floor manager, thirty seconds to air
# One line for each contestant on Regis's first show ([pilot]): {name}, and {prize}, what the wheel gave them.
pilot: {name} | won {prize}
# Only after The Bell Choir ([bells]).
star: A pair of big hands | holding you up
porch: Whoever kept the porch light on | one of the friends
# Only after Still Life ([still]), if the lemon went on the table.
lemon: A lemon | half-peeled, as is tradition
# Only after A Good Room ([goodroom]): the one thing the room voted to add.
goodroom.chair: One more chair | for whoever comes next
goodroom.plant: A plant | leaning toward the light
goodroom.soup: A pot of soup | still warm
# Only after The Portrait ([portrait]).
painter: The Painter | who only paints in Cubism
sky: Sky | dead center, as requested
corpse: Joy and Sky | the rest of you, from the neck down
magpie: A magpie | on loan from Monet
customer: Satisfied Customer | a woman with blue hair, who didn't ask
# Only after The Mobile ([mobile]): levelled over the crib, at one.
mobile: The mobile | level at last, still turning
# Only after The Last Song ([prom]): by how he left the booth.
prom.danced: The prom record | played itself, last song
prom.pulled: The prom record | played itself anyway
# Only after The Drive Home ([drive]): by how many snowbanks it took.
drive: The borrowed car | got everyone home
drive.snow: The borrowed car | snowbanks and all, home
# Only after The Surprise ([birthday]): the trick candle, by the wish he kept secret.
birthday.money: The trick candle | relit twice, wished big anyway
birthday.again: The trick candle | out at last, wish kept
trivia: The Christmas Spirit | who got his answer by midnight
mirror: Your reflection | as the first contestant
tie: One gold tie | as itself, every night for thirty years
bells: The church bell choir | and the kid with two bells
# Instead, after The Bell Choir ([bells]): every note rung, or fewer than half.
bells.director: The bell director | one nod, earned
bells.grandpa: Somebody's grandpa | humming your part, loud
# Only after The Paper Route ([paperroute]): the last house, by how its paper arrived.
paper.gentle: Porch-light lady | paper placed gently
paper.thrown: Porch-light lady | paper, thump and all
# Only after The Lawn ([lawn]): Mrs. Osei, by what the first money did.
lawn.boombox: Mrs. Osei | lemonade, then money
lawn.saved: Mrs. Osei | stripes straight-ish, paid
# Only after The Antenna ([antenna]): his parents, by how much static they sat through.
antenna.clear: Mom and Dad | picture clear, mostly
antenna.static: Mom and Dad | a little to the left
# After The Name ([name]): Dad, by what the couch voted beside the signature.
name.star: Dad | first signature, star and all
name.heart: Dad | first signature, heart and all
# Only if you let the quiet be in Dead Air ([deadair]).
kid: A kid in the front row | waving
# Only after The Blizzard Show ([blizzard]).
coats: Three people in their coats | the whole studio audience, show five hundred
# Only if the dog barked at The Blizzard Show.
dog: The dog | co-host, show five hundred
# Only after The Theme Song ([themesong]).
theme: The band | through the wall, kindly waiting
# Only after The Coat Check ([coatcheck]).
coatcheck: The coat check | nobody working it, somehow staffed
# Only after The Faucet ([faucet]).
faucet: The faucet | fixed, drip by drip
# Only after The Couch ([couch]): the free couch, by how much paint it took.
couch: The free couch | third floor, no elevator
couch.thump: The free couch | paint on it, still ours
# Only after The Signing ([signing]): the mall line, by how much of it he signed by hand.
signing: The line | signed by hand, mostly
signing.stamp: The line | stamped, one napkin signed
# Only after The Ask ([ask]): the ring, by how many moments it took.
ask: The ring | asked plainly, no audience
ask.missed: The ring | sunset, pigeons, eventually yes
# Only after The Hundred ([hundred]): the last hundred shows, by how many nights he went home.
count: The last hundred shows | some nights, home
count.tape: The last hundred shows | double, double, triple
# Only after The Contract ([contract]): the boss, by what he said.
contract.night: The network boss | "It's live, kid." It was.
contract.double: The network boss | doubled it, never blinked
contract.where: The network boss | slid the pen across
# Only after The Elevator ([elevator]): by how many doors he held.
elevator.door: Four awkward loads | you held the door
elevator.stairs: Four awkward loads | took the stairs, came anyway
# Only after The Marquee ([marquee]): the line the room voted up.
marquee.returns: The marquee | REGIS RETURNS, one bulb out
marquee.tonight: The marquee | ONE NIGHT ONLY, one bulb out
marquee.family: The marquee | FRIENDS AND FAMILY, one bulb out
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
duck: A stuffed duck | fell over. Best review ever
elephant: A stuffed elephant | silent. Elephants never forget
# Only after The Countdown: the DJ if any of his talking got on the tape, the tape if not.
dj: The DJ | talking over the good part
mixtape: One blank tape | Friday Mix
# Only after The Speech.
card: One index card | cut to fit
# Only after The Answering Machine.
machine: The answering machine | for taking every message
darkroom: Cardboard Regis | for filling in
# Only after The Big Board: the prizes on it.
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
blooper.faucet: The Faucet | {n} drips in the pot
blooper.faucet.one: The Faucet | one drip in the pot
blooper.coatcheck: The coat check | {n} coats to the wrong people, kindly returned
blooper.coatcheck.one: The coat check | one coat to the wrong person, kindly returned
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
