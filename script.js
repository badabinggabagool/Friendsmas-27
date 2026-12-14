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
#  Sections: voices (who can talk), then in play order: title, room, hearts, items, gameover,
#  previously, void, snowman, pond, snowfort, shed, alley, bin, backroom,
#  companions, portal, places, kitchen, cave, den, roof, waiting, party,
#  laundro, rooftop, rooftop.scene, rooftop.festival, rooftop.train,
#  rooftop.pie, triviaroom, playroom, portal.again, maze, vault, flashback,
#  stash, finale, ending, jungle (not on the path yet), jaguar, lake,
#  mmo (not on the path yet).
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
# The players in FriendScape, the old online game (not on the path yet). Each tag is a username.
tim: Tiny Tim 07
rich: Mr Moneybags
doubler: Trust Me 99
pker: Pk3r Pure
bot: Xq7vbz2k
fisher: Afk Andy

[title]
# The title screen. "top" is always the small line at the top of a screen.
top: Friendsmas 2027 · prototype
heading: Final Answer
story: Last Friendsmas, the friends beat Regis, the game show host in the gold tie, and he faded into smoke. You are Regis. You have {hearts} hearts.
start: Begin

[room]
# The button at the end of every room, and on the last one, before the ending.
next: Continue
last: See the ending

[hearts]
# Added to the end of a line whenever you get hurt.
blocked: The {item} takes the hit, so no heart is lost.
lose: You lose a heart.
last: That was the last heart.

[items]
# Things you can carry. The name shows in the bag at the top of the screen,
# and the hint shows when you point at it.
mitten: Lucky mitten
mitten.hint: Blocks the next lost heart
coin: Lucky coin
coin.hint: Blocks the next lost heart
match: Matchbook
match.hint: Might shed light on something later
bell: Jingle bell
bell.hint: Might come in handy later
memory: Faint memory
memory.hint: Reveals one trap in the last room
monkey: Golden monkey statue
monkey.hint: Taken from an altar deep in the jungle
partyhat: Blue party hat
partyhat.hint: The rarest hat in an old online game

[gameover]
# When the hearts run out. It looks like the end, then you mash a button to get
# back up. Nobody can actually lose.
top: Out of hearts
heading: Game over
story: The lights go down. The snow keeps falling.
# Who comes to help: the companion from Chicago if there is one. Otherwise the goose and the snowman take turns.
goose: Something honks. The guard goose has you by the tie, and it is pulling.
snowman: A stick arm reaches down. The snowman bouncer. "Nobody goes down on my shift."
cat: Something small and warm sits down on your chest. The alley cat. It is not going to let you lie here.
pigeon: A wing slaps you across the face, twice. "Not in my town. And this is not even my town."
help: Get back up. Mash the button, or any key.
pull: Pull!
# The countdown stops here, so nobody ever runs out of time.
hanging: 1 . . . hanging on
up.top: Second wind
up.heading: Back up
# Back on their feet: the helper has the first word, then comes the "up" line.
goose.after: The goose lets go and looks away, embarrassed to have cared.
snowman.after: "We never speak of this," says the snowman.
cat.after: The cat hops off, satisfied.
pigeon.after: The pigeon straightens your tie. "Do not make me do that again."
up: Two hearts, and you are back on the trail.
# Added on the second rescue, then on every one after that.
again: This is definitely the last time.
again.more: This is definitely, absolutely the last time.
resume: Keep going

[previously]
# PLACEHOLDER. The game opens with it, right after Start: a recap of last year's
# Friendsmas. The video is still to come.
kind: Recap video, placeholder
title: Previously on Friendsmas
story: A quick recap of last year's Friendsmas plays here.

[void]
# PLACEHOLDER. Right after the recap: where the game begins. Regis drifts in the dark
# where last year's game left him. For now it leads into the first room below.
kind: Opening scene, placeholder
title: The Void
story: regis.thinks: Where am I? The last thing I remember is losing to that contestant.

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

[pond]
# Stop the marker on the thick ice. The gold strip in the middle earns a lucky mitten.
# Thin ice costs no heart: the game is dropping hearts, room by room.
kind: Timing
title: The Frozen Pond
story: Past the rope, a frozen pond lies between you and the lights on the far side. Stop the marker on the thick ice to cross safely.
legend.thin: Thin ice
legend.thick: Thick ice
legend.perfect: Perfect
stop: Stop!
# "win" is thick ice, "perfect" is the gold strip, "lose" is thin ice.
win: Solid ice. You glide across like you meant to.
perfect: Dead center. You glide across. On a post at the far edge hangs a lucky mitten, as if someone left it there for you. It will block the next lost heart.
lose: Crack. Splash. You wade out soaked and shivering.

[snowfort]
# A slingshot game seen from the side, after Angry Birds and Crush the Castle. Four
# fruitcakes to knock down all three snowmen in the fort. A snowman falls apart when it is hit
# hard, tips over, or falls. A win brings a lucky mitten. Losing costs no heart. However it
# ends, Regis has the last word ("after").
kind: Slingshot
title: The Snow Fort
story: Past the pond, three snowmen peer over the walls of a snow fort. "Our cousin says you're a game show host. Let's see you play for once." Someone left a candy-cane slingshot here, and four fruitcakes nobody was ever going to eat.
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
# How it ends. A win adds a prize line, then a line about any fruitcakes left over.
win: The last snowman falls apart, and the fort is yours.
win.mitten: One of them leaves behind a lucky mitten. It will block the next lost heart.
spare.one: You still have one fruitcake. Nobody wants it.
spare: You still have {n} fruitcakes. Nobody wants them.
lose: Out of fruitcakes. The snowmen climb out and pelt you with snowballs until you leave.
# Said out loud by Regis after the win or the loss, under the line above.
after: regis: Motherfuckers, where's my money?

[shed]
# Point and click. Find the key under the rug and use it on the door. The goose bites but
# costs no heart.
kind: Point and click
title: Regis's Shed
story: Past the fort stands a shed with your name over the door. You don't remember it. The back door is locked, and something is asleep in the corner. Tap around to search.
hand: In hand
hand.empty: Nothing yet
key: Brass key
key.ready: (ready)
key.up: You hold up the key. Tap what you want to use it on.
key.down: You put the key away.
# What each thing says when tapped. ".again" lines are for the second tap.
window: Your reflection in the glass. Gold tie, perfect hair. Still got it.
crate: You pry the crate open and find a jingle bell on a faded ribbon. It tugs at something in you. Into the bag it goes.
crate.again: Only packing straw left.
rug: You lift the corner of the rug. A brass key, right where you always kept it. You don't remember how you know that.
rug.again: Nothing else under there but dust.
goose: HONK! The guard goose wakes up and bites.
goose.again: The goose stares at you. It will let this slide. Once.
door: Locked tight. There must be a key somewhere in here.
door.hint: Locked. Tap the brass key below, then tap the door.
win: The key turns. Behind the door, a stone ring hums with violet light. You lean in for a closer look, and the fog leans back.

[alley]
# A rainy back alley in Chicago. Look around, then pick the bin or the back door.
kind: Noir
title: Chicago. Night.
story: The fog lets go. A back alley in Chicago, and rain coming down like it is paid by the drop. A garbage bin. A back door, open a crack. A case like this, you only get to pick one.
train: The L rattles overhead and shakes the rain sideways. Nobody up there is looking down.
escape: A fire escape, slick with rain. Up is not the way out. You would know. You are not sure how you would know.
sign: The sign says JAZZ. About half the letters mean it.
bin: A garbage bin, lid not quite shut. Something inside shifts its weight. Part of you wants to climb right in, and you cannot say why.
door: A back door, open a crack. Warm light, a walking bass line, the smell of something frying. Doors like that are open for a reason.
choice.bin: Investigate the bin
choice.door: Enter the back door

[bin]
# Inside the bin: three digs through six trash bags. Stop whenever you like.
title: Inside the Bin
story: You lift the lid and lean in. It is dry in here, and oddly cozy. You are better at this than you expected. Three digs, then your nerve runs out.
bag: Trash bag
digs: Digs left: {n}
lid: Close the lid and move on
lid.closed: You lower the lid gently, like tucking something in.
# What turns up. Each "found" line is the label under the opened bag.
found.slice: Deep-dish slice
slice: Half a deep-dish slice, still in the box, still warm. This town looks after its own. One heart restored.
slice.full: Half a deep-dish slice, still warm. You are not hungry. You eat it anyway. It is deep-dish.
found.match: Matchbook
match: A matchbook from a pie shop. The logo on the cover is a tiny gold microphone. You pocket it. It might shed light on something later.
found.cat: Alley cat
cat: Two green eyes, then claws. The alley cat was here first, and it wants you to know that.
found.boot: One wet boot
boot: One wet boot. The other one knows what it did.
found.paper: Wet newspaper
paper: A newspaper, soaked through. You can still read the headline. PIE VANISHES. SUSPECT GRINNING, WELL DRESSED.
found.peel: Banana peel
peel: A banana peel. A classic. You put it back with respect.
last: That is enough digging for one night.
# Added when the bin is done, whichever way it went.
out: At the bottom of the bin, a seam of violet light. Of course the way back is through the garbage. The alley cat watches you climb in, then follows.

[backroom]
# Behind the back door: higher or lower against a pigeon in a fedora. First to two.
title: The Back Room
story: A back room, a green felt table, a pigeon in a fedora. "You want out of this town, you play. Higher or lower, first to two, aces low." The card on the table is {card}.
higher: Higher
lower: Lower
score: You {you} · The house {house} · First to two
tie: He flips {card}. Same card. The pigeon shrugs. "House rule. Ties go to the stranger."
right: He flips {card}. You called it.
wrong: He flips {card}. Wrong way.
again: Higher or lower than that?
won: That makes two. He slides a lucky coin across the felt. "Funny thing. The one who took that pie had your walk."
lost: That makes two for the house. "Tough town," says the pigeon, and rakes in the pot.
# Added at the end, win or lose.
out: He nods at the freezer door, which is leaking violet light. "Your ride. I am coming with you. I want to see how this ends."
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

[companions]
# Whoever you meet in Chicago follows you for the rest of the night.
# Their name shows in the bag, and the hint shows when you point at it.
cat: Alley cat
pigeon: The pigeon
hint: With you since Chicago
# When they first come through the portal with you.
cat.arrive: The alley cat climbs out of the ring behind you and sits down like it owns the place.
pigeon.arrive: The pigeon steps out of the ring behind you and straightens his fedora.

[portal]
# The portal room. Each rune stone tunes the ring to a different place.
# Three places are real and each gives a star shard. The other three are dead ends.
kind: Portal
title: The Portal Room
story: You land back in the portal room, dripping. Each rune stone tunes the ring to a different place, and the vault on the far wall needs two star shards.
fog: The ring hums but shows only fog. Tap a rune stone to tune it.
tune: Tap a rune stone to tune the portal.
step: Step through
vault: Regis's vault. It has two star-shaped sockets, and neither is filled.
vault.one: Regis's vault. It has two star-shaped sockets, and one is filled.
dark: That rune has gone dark. You already have its star shard.
crossed: Crossed out. {place} was a dead end. There is nothing in there for you.
# Coming back out of a dead end. {exit} is that place's own exit line.
returned: Dead end. {exit} Its rune stone is crossed out now. Try another.
deadlist.one: Dead end, crossed out: {list}.
deadlist: Dead ends, crossed out: {list}.

[places]
# Shared by all the places behind the portal.
hint: Tap around to explore.
shard: You carry a star shard back through the portal.
# In a dead end.
looked: Tap around to explore. Looked at {seen} of {total}.
done: That is everything. Nothing here helps. This place is a dead end.
back: Step back through the portal
back.dead: Dead end. Step back through the portal
stamp: Dead end

[kitchen]
# Behind the cookie rune stone. Cocoa heals, and the oven hides a pattern game.
# "tease" is what the portal shows when this rune stone is picked.
title: The Gingerbread Kitchen
tease: The portal glows amber. You smell gingerbread, and something starting to burn.
intro: A cozy kitchen, far too quiet for a game show host. Something gold is glowing inside the oven.
# ".full" lines are for when you already have every heart.
mug: Hot cocoa, still steaming. You drink it and feel much better. One heart restored.
mug.full: Hot cocoa, still steaming. You drink it. You were fine before, and now you are fine and warm.
mug.again: The mug is empty now.
jar: The cookie jar is empty. There are smudged fingerprints on the lid.
# The jar with the alley cat along.
jar.cat: The cat knocks the jar off the counter while looking you dead in the eye. One last cookie rolls out.
jar.heal: One heart restored.
jar.full: You eat it. You were fine already, so it is just a snack.
jar.again: Crumbs and broken pottery. The cat regrets nothing.
oven: A gingerbread star is baking with the shard inside. The oven beeps a pattern. Repeat it to open the door.
# The pattern game in the oven.
watch: Watch the pattern.
yourturn: Your turn. Repeat the pattern.
encore: Ask the pigeon to tap it again
encore.go: The pigeon taps it out on the counter. Watch.
progress: {n} of {total} right. Keep going.
win: Ding. The oven door swings open and the shard slides out, slightly warm.
lose: Wrong beep. Smoke pours out. You grab the shard with singed fingers.

[cave]
# Behind the snowflake rune stone. Nothing to win in here, but the tunnel leads on to the yeti.
title: The Ice Cave
tease: The portal turns pale blue. Cold air pours out. Far away, something is snoring.
intro: Blue ice in every direction, and no shard in sight. A tunnel at the back leaks warm air and loud snoring.
icicles: You flick an icicle. It rings like a tiny bell.
pile: You dig through the snow pile and find a second, smaller snow pile.
fish: A fish, frozen mid-swim. It looks as surprised as you are.

[den]
# Through the cave's tunnel. Talk the yeti out of his star shard.
title: The Yeti's Den
intro: A yeti lives back here, and he is using a star shard as a night light. He looks you over. "Back so soon? Yes?"
# What you can say. The third answer depends on who, or what, is with you.
nice: "Nice place. Love the stalactites."
rude: "Hand over the star, fuzzball."
cat: Hold up the alley cat.
pigeon: "My associate will play you for it."
trade: "Trade you this {item} for it."
# What happens next.
nice.after: He beams. "Nobody ever notices the stalactites." He hands you the shard and a brochure.
rude.after: "Rude." He flicks you out of the den with one finger. The shard bounces out after you.
cat.after: The yeti gasps. "A tiny yeti!" The cat allows exactly one pat. He hands over the shard without being asked.
pigeon.after: The pigeon deals. The yeti loses three hands in a row, laughing harder each time, and pays up with the shard.
trade.after: He holds up the {item} and gasps. Best gift he has ever had. He hands you the shard.
hug: Then he hugs you, and the warmth restores a heart.

[roof]
# Behind the moon rune stone. The telescope gives away the code for the chest.
title: The Starlit Roof
tease: The portal goes deep violet. You see stars, and a long way down.
intro: A snowy rooftop under a huge moon. A locked chest sits in the snow beside a brass telescope.
moon: The moon. Still not made of pie. You checked.
chimney: You shout down the chimney. Something shouts back. You leave it alone.
telescope: Through the telescope you count {pond} over the pond, {shed} over the shed and {hill} over the hill.
# How the telescope counts, from one star up to five.
stars: one star
stars: two stars
stars: three stars
stars: four stars
stars: five stars
chest: The chest has a star-shaped lock with three dials, marked pond, shed and hill. You get one try.
# The names on the three dials, in order.
dial: Pond
dial: Shed
dial: Hill
try: Try the lock
# A wrong code with a companion along. They buy you one more try.
saved.cat: Bzzt. The lock snaps at your finger, and the cat snaps back. The lock thinks it over. You get one more try.
saved.pigeon: Bzzt. The pigeon catches your wrist before the lock does. "Wrong. Look again, kid." You get one more try.
win: Click. The lid lifts. Inside is a star shard, cold as the sky.
lose: Bzzt. The lock bites your finger, then pops open anyway.

[waiting]
# Dead end, behind the hourglass rune stone. Plenty to look at, nothing to find.
title: The Waiting Room
tease: The portal turns the color of old paper. You hear a number being called. It is not yours.
intro: A waiting room. Beige walls, a humming light and a row of snowmen holding paper tickets. Nobody looks up.
# Each thing you can tap, by name. When a name has several lines, later taps show the next one.
machine: You take a ticket. Number 9,412.
machine: You take another. 9,413. That feels worse.
machine: The machine is out of tickets. It seems relieved.
clock: The clock has no hands. It ticks anyway.
sign: NOW SERVING 4. It has said 4 for a long time. Someone drew a small face in the dust on it.
snowman: "Been here since the first frost," says the snowman. "Any minute now." He is reading a magazine about gravel.
puddle: A hat, a carrot and a puddle. A ticket floats in it. Number 5. So close.
sleeper: This one is asleep. His ticket says 7. You think about waking him when they call it. You think about how long that could take.
window: The shutter is down. A note says BACK IN 5 MINUTES. The note is laminated.
plant: A plastic fern. You check behind it anyway. More fern.
# Leaving. The companion line is added when that companion is with you.
exit: You step back out with nothing but a number.
exit.cat: The cat took a ticket too. It will never use it.
exit.pigeon: The pigeon is still annoyed. "I know a guy who could have got us seen."

[party]
# Dead end, behind the party hat rune stone. Plenty to look at, nothing to find.
title: The Office Party
tease: The portal flashes pink. Music, laughter, and somebody tapping a microphone.
intro: An office break room. Penguins in ties, a karaoke machine, string lights. It is a retirement party, and it is going well.
# Each thing you can tap, by name. When a name has several lines, later taps show the next one.
banner: HAPPY RETIREMENT, DOUG. You ask around. Nobody is sure which one is Doug. One of them thinks Doug left in March.
cake: A sheet cake. Somebody already took the corner piece with the frosting rose. There is no justice in here either.
punch: Fish punch. You decide you are not thirsty.
singer: A penguin is singing something slow and heartfelt. It has been four minutes. Everyone is being very supportive.
singer: Still singing. There is a key change coming. You can feel it.
copier: The photocopier is warm. The tray is full of copies of a flipper.
accounts: Two penguins from Accounts are arguing about ice. You nod along. You are now in the argument.
accounts: They would like your opinion on ice. You do not have one. This is noted.
# Leaving. The companion line is added when that companion is with you.
exit: You slip back out. Nobody noticed you arrive, and nobody notices you leave.
exit.cat: The cat has frosting on one ear and no comment.
exit.pigeon: The pigeon left a business card on the snack table.

[laundro]
# Dead end, behind the ring rune stone: the laundromat. Plenty to look at, nothing to find.
title: The Laundromat
tease: The portal goes mint green. Warm air, a steady hum, and the smell of lavender.
intro: A laundromat at three in the morning. Everything hums. Somebody, or something, is folding.
# Each thing you can tap, by name. When a name has several lines, later taps show the next one.
sign: OPEN 24 HRS. You believe it. This place has the feel of somewhere that has never closed.
board: LOST: one mitten. FOUND: a different mitten. The two notices are pinned side by side.
ghost: A ghost is trying to fold a fitted sheet. It is not going well. You relate, and say nothing.
ghost: On closer inspection, the ghost may be the fitted sheet. You leave them to it.
washer: Suds, going round. Hypnotic. Still only suds.
dryer: One sock, tumbling alone. You watch a full cycle. It is still one sock.
broken: This one is out of order. It says so on three separate signs.
vending: The vending machine sells one detergent pod, slot B4, exact change only. You have no pockets. You have never had pockets.
# Leaving. The companion line is added when that companion is with you.
exit: You step back out smelling faintly of lavender.
exit.cat: The cat is warm from the top of the dryer and deeply unbothered.
exit.pigeon: The pigeon checks his hat for lint.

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
# A placeholder room, waiting for its background picture. Each question is a
# block: the question, its answers (a * marks the right one), then what is said after a right
# or a wrong answer. Add more blocks and they are asked in order.
kind: Trivia
title: Trivia Room
story: The pixels snap back, but this is not the portal room. "Shortcut," says Joy, from nowhere in particular. "One question, then I put you back on course."
question: Which planet is known as the Red Planet?
option: Venus
option: *Mars
option: Jupiter
option: Mercury
right: "Mars. Correct."
wrong: "Wrong. It is Mars."
outro: The room folds itself up like a letter and posts you back where you belong.

[playroom]
# Regis's childhood memory, played as a castle battle with toy blocks, after Neopets'
# Castle Battles. You and the kid take turns firing one cannonball each. Knock the other side's
# treasure chest over, or off its red square, to win. It is a first draft of the storybook's
# childhood flashback: somebody tells him to be nice, and grown-up Regis looks back on it.
kind: Castle battle
title: The Playroom
story: Wherever you belong, it is further back than you thought: a playroom, years ago. You are small again, in a clip-on gold tie. Two toy-block castles face off across the rug, and a kid in a paper crown guards the far one.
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
# How it ends. A win adds a prize line, and then every ending goes on with "nice" and "looking":
# the moment somebody told him to be nice, and what grown-up Regis makes of it now.
win: Down goes the kid's chest, and you do a victory dance on the wreckage.
win.coin: Then you help yourself to a lucky coin from inside it.
win.heart: Winning puts one heart back.
lose: Down goes your chest. The kid does a victory lap, so you throw a block.
draw: A bell rings for nap time. Both chests are still standing, and you both say you won.
nice: From the doorway, somebody says, "Be nice."
looking: Looking back, you remember thinking that nice was for people who lose. You are not sure you ever stopped.
# Only if the browser has 3D graphics turned off.
nogl: This room needs 3D graphics, and this browser has them turned off.
skip: Skip ahead
skipped: You skip the castle battle. The kid looks relieved.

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
painting: A painting of a pie. Close, but this is not the pie. Dead end.
cruel: Dead end, one corridor away from the way out. Cruel.
win: You walk into the swirl. The corridors fold away like a screensaver switching off, and you are standing in front of the vault with both shards.

[vault]
# A small, tidy room behind the vault door. Three things to remember, then the mirror.
kind: Story
title: The Vault
story: Both shards click in and the vault swings open. No treasure. Just a small, tidy room that smells like cinnamon. Somebody lives here.
status: Tap around the room. Memories stirring: {n} of 3
status.done: All three memories are stirring. The mirror is waiting under its sheet.
tie: A spare tie on a hook. Gold, and a little loud. You look down. You are wearing the same one. Have you always been?
drawing: A crayon drawing of the Friendsmas table. Every chair has a name on it. At the end is one extra chair, pushed back from the table, with no name at all.
recipe: A recipe card for Friendsmas pie, with notes in the margins. You know this handwriting. It is yours.
boxes: Three gift boxes, each wrapped with suspicious care. They can wait a minute.
mirror.wait: A tall mirror under a dust sheet. Your hand stops halfway. Not yet. Look around first.
mirror: You pull the sheet away. Regis looks back at you, gold tie and all. You wave. So does Regis.
# Added to the mirror line when that companion is with you.
mirror.cat: The cat is not surprised. The cat has known all night.
mirror.pigeon: The pigeon coughs. "I did say you had his walk."
remember: Remember
# After the flashback: who is he, really? The answer also changes the ending.
who: It was you. You are Regis, the host in the gold tie, and you have been chasing yourself all night. So who are you, really?
guest: "The one who wanted a seat at the table."
planner: "The one with the plan. I hid that pie well."
bandit: "A bandit. The grin stays on."
guest.after: You say it out loud. It feels like setting down something heavy.
guest.heal: A heart returns.
planner.after: It starts coming back. Three boxes. Two traps. You can almost remember which is which, and you hold on to that faint memory.
bandit.after: You straighten your tie. It suits you. Bandits bounce back, so you pull a lucky mitten out of your own pocket.

[flashback]
# The memory behind the mirror: four sepia pictures, one line each, one tap each.
title: Earlier Tonight
panel1: Earlier tonight. The windows are warm and yellow, and everyone you know is inside. You are outside in the snow, where you always are.
panel2: Every year you watch Friendsmas through the glass. Every year you count the chairs. There is never one for you.
panel3: So tonight you took the pie. You did not want to eat it. You wanted somebody to come looking.
panel4: You carried it through the portal to hide it. The fog took the plan right out of your head, and then it took your name. You walked back out and joined the search.
more: Keep remembering
done: Come back to now
count: Memory {n} of {total}

[stash]
# The pie is in one of three gift boxes. The other two are snowball traps.
kind: Pick a box
title: The Stash
story: The pie is in one of your three gift boxes. You rigged the other two with snowballs. You were thorough, and you do not remember which is which.
green: Green
blue: Blue
plum: Plum
box: {color} box
pie: The pie!
trap: Snowball trap
nothing: Nothing in the bag helps here. Trust your gut.
# Something in the bag can give away one trap: the button, the label on that box, then what happens.
bell: Ring the jingle bell
bell.mark: It rattles. Trap!
bell.after: You ring the bell. The {box} box rattles back. Something in there is spring-loaded.
memory: Try to remember
memory.mark: You rigged this one.
memory.after: You close your eyes. The {box} box. You remember wiring that one yourself, and feeling clever about it.
match: Strike a match
match.mark: Tripwire. Trap!
match.after: You strike a match. In its light, a thin tripwire glints on the {box} box.
# Opening a trap.
face: Snowball to the face.
again: Pick again.
win: There it is. Still warm.

[finale]
# PLACEHOLDER. The last stop before the ending, with music. Still to come.
kind: Finale with music, placeholder
title: The Finale
story: The big finale plays here, with music.

[ending]
# The last screen, at the end of every path. "title" is its name on the path map and in
# the room select; the screen itself shows "top" and "heading".
title: The Ending
top: The end
heading: Pie saved
story: You carry the pie back yourself and knock. Somebody pulls up a chair for you.
# Then one of these, from his answer in the vault to "So who are you, really?"
self.guest: You are the one who wanted a seat at the table, and now you have it.
self.planner: You are the one with the plan. Next year, maybe just ask.
self.bandit: You are still a bandit. The grin stays on, and so does the gold tie.
# Then this, if a companion came along.
with.cat: The cat takes the chair next to yours without asking.
with.pigeon: The pigeon deals everyone in.
# The tally at the bottom. ".one" lines are used when the number is 1.
finished: Finished with {list}.
hearts: {n} hearts to spare
hearts.one: {n} heart to spare
rescues: {n} second winds
rescues.one: {n} second wind
detours: {n} wrong turns
detours.one: {n} wrong turn
again: Play again

[jungle]
# Not on the path yet: it opens from the room select (the Rooms tab). A full-screen jungle
# with three things to click. "name" is the label that shows when you point at one.
# Clicking the monkey statue takes it; then something comes through the leaves.
kind: Point and click
title: The Jungle
story: The air turns warm and heavy. Sunlight spills through a gap in the canopy onto old stone steps, and somewhere behind the trees a waterfall roars. A few things here catch your eye.
idol.name: Monkey statue
macaw.name: Scarlet macaw
macaw: A scarlet macaw watches you from its branch with its head tilted, like it has heard all about you.
vine.name: Hanging vine
vine: A thick vine hangs from the canopy, knotted into a loop at the bottom. It looks strong enough to hold a grown game show host.
# After taking the statue, and the two buttons.
take: You hear something moving in the leaves nearby. Something is coming. Do you run or wait for it to come?
run: Run
wait: Wait

[jaguar]
# If you wait: a jaguar bounds out of the leaves. It is drawn like a five-minute job in
# Paint on purpose. What petting it or leaving it does is still to come.
title: The Jaguar
appear: A jaguar steps out of the leaves, the deadliest hunter in the jungle. Do you pet the jaguar or leave it alone?
pet: Pet it
leave: Leave it alone
petted: You reach out and pet the jaguar. To be continued.
left: You leave the jaguar alone. To be continued.

[lake]
# If you run: a lookout high above a lake. The story picks up here later.
title: Above the Lake
story: You run until the trees open up, and skid to a stop at the edge of a cliff. Far below, a wide, still lake glitters in the late sun. To be continued.

[mmo]
# Not on the path yet: it opens from the room select (the Rooms tab). An old online game, the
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
story: The world goes blocky. You're in a little polygon town under a black sky, where strangers shout in yellow letters. Your bag holds an axe, a tinderbox and a Christmas cracker, but not one coin. A yellow arrow bobs over a newbie by the trees.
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
kept.heal: You get a heart back.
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
`;
