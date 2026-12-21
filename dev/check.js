#!/usr/bin/env node
/* =========================================================================
   THE FINAL ANSWER CHECKS. One command runs all of them:
     node dev/check.js                      checks the index.html next to dev/
     node dev/check.js path/to/game.html    checks another copy
     --only=script,text                     runs just those
     --accept                               saves the game's text as the new baseline

   script  Every line the code asks for is in the script, and every script line is used. The game's
           other files load: its words (script.js), the physics library and Joy's pictures.
   text    Every line the game shows, room by room, compared with dev/baseline.txt.
           After a planned wording change, read the differences, then run again with --accept.
   play    Three full games from the title screen to the ending, on a phone, a laptop and a tablet,
           each through a different way out of the Chicago alley and a different way out of the
           jungle, and each picking a different room at every one of the ten diamonds, so the three
           games play all thirty middle rooms between them. Checks that no room makes the page
           scroll sideways. Each room is played by its type's entry in PLAYERS below, so a new
           kind of room needs one.
   dating  The rooftop's talk with Joy, all 54 paths: each ends in the tier (1 to 3) its points give,
           with the hearts, the corner sign and the ending lines to match, then A Month Later opens
           with that tier's scene and goes on to the Trivia Room. A reload in the park keeps the tier.
   diamonds  Each of the ten diamonds from its anchor: the choice of three rooms, picking the game up
           after a reload mid-choice (back at the anchor) and mid-middle (at the middle), then on
           to the converge room with the pick remembered.
   order   The running order: Start, with no names to type, opens on the recap, then The Void, then
           the first room, each room flowing straight into the next with no turns or pass screens;
           the last room leads into The Finale, then the ending. The room select lists the main
           path in order and comes back to a room by its name.
   rooms   Every room in the room select opens without errors, and the ` key comes back.
   edit    Editing the script changes the game the way the script's own notes say it will, including
           saying who is talking with a name from [voices].
   castle  The castle battle: castles stand until hit, shots knock blocks loose, the kid takes turns,
           a battle ends, and the room hands its 3D context back each time it closes.
   fling   The snow fort: the fort stands until hit, the Space key and a drag on the picture both
           fire, four fruitcakes end the room with the right prize or cost, and leaving lets go.
   jungle  The jungle, where the truck drops Regis: it fills the window on a laptop and a phone, keeps
           moving, and its spots light up and say their lines by mouse and by keyboard. Taking the
           monkey statue asks run or wait: waiting brings the jaguar and its pet-or-leave question,
           running fades to the lake, and Continue goes on to the portal room. Both also open from
           the room select. A phone pans to a spot
           off the edge and turns to face the jaguar, and reduced motion skips the fade and the wait.
   mmo     FriendScape, the old online game right after the Playroom: its window fits a laptop and a phone
           and keeps moving. Pointing at someone names the first option in the corner, a right-click
           lists them all, and the whole quest plays by mouse and keyboard: the newbie asks for a fire,
           a tree gives logs, the logs light, the cracker pulls, and keeping or taking the hat both
           end the room. The Wilderness warns, then kills you. Reduced motion too.
   map     The path map's record (dev/board.json) shows every room the game has, by its current
           name. When this fails, sync the map: see dev/README.md.

   Needs Node and Playwright (npm i playwright, then npx playwright install chromium if the
   machine has no Chrome). Exits with 1 if anything failed.
   ========================================================================= */
const fs = require('fs'), os = require('os'), path = require('path');
const args = process.argv.slice(2);
const GAME = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'index.html'));
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const ACCEPT = args.includes('--accept');
const BASELINE = path.join(__dirname, 'baseline.txt');

function playwright(){
  for (const m of ['playwright', '/opt/npm-tools/node_modules/playwright']) { try { return require(m); } catch (e) {} }
  console.error('Playwright is missing. Run: npm i playwright'); process.exit(2);
}
const CHROME = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));

const results = [];
const expect = (section, name, ok, got = '') => { results.push({ section, name, ok: !!ok, got: String(got).slice(0, 3000) }); return !!ok; };

/* Open the game in a fresh tab. Options: viewport, still (reduced motion), random (a fixed Math.random),
   file (another copy of the page). Errors and warnings from the page collect in g.problems. */
async function open(browser, o = {}){
  const ctx = await browser.newContext({ viewport: o.viewport || { width: 1280, height: 720 }, reducedMotion: o.still ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(); page.setDefaultTimeout(9000);
  if (o.random !== undefined) await page.addInitScript(r => { Math.random = () => r; }, o.random);
  const problems = [];
  page.on('pageerror', e => problems.push('error: ' + e.message));
  page.on('console', m => { if (['warning', 'error'].includes(m.type()) && !/fonts|ERR_|Failed to load|GL Driver Message/.test(m.text())) problems.push(m.type() + ': ' + m.text()); });
  await page.goto('file://' + (o.file || GAME)); await page.waitForTimeout(300);
  const g = {
    page, ctx, problems,
    txt: sel => page.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }, sel),
    phase: () => page.evaluate(() => S.phase),
    async jump(id, a = {}){                         // through the room select, by the room's id
      if (await g.phase() !== 'debug'){
        await page.evaluate(() => document.activeElement && document.activeElement.blur());
        await page.keyboard.press('Backquote'); await page.waitForTimeout(80);
      }
      for (const [k, v] of [['buddy', a.buddy || ''], ['bag', a.bag || 'empty']]) await page.click(`.segbtn[data-key="${k}"][data-v="${v}"]`);
      const b = await page.$(`.dbg__room[data-room="${id}"]`);
      if (!b) throw new Error('no room with id ' + id);
      await b.click(); await page.waitForTimeout(150);
    }
  };
  return g;
}

/* ---------------------------------------------------------------- script */
async function checkScript(browser){
  const g = await open(browser);
  const r = await g.page.evaluate(() => {
    const code = [...document.scripts].filter(s => !s.type).map(s => s.textContent).join('\n');
    const named = new Set();
    for (const m of code.matchAll(/\b(?:words|wordList|wordAt)\('([a-z0-9_.-]+)'/g)) if (!m[1].endsWith('.')) named.add(m[1]);
    for (const m of code.matchAll(/\bplural\('([a-z0-9_.-]+)'/g)) named.add(m[1]).add(m[1] + '.one');
    Object.keys(PEEK).forEach(id => named.add(id + '.peek'));   // the boy in the red coat, peeking in a few rooms
    TAPESTRY.scenes.forEach((_, n) => { if (n) named.add('previously.latin.' + n).add('previously.gloss.' + n); });   // the recap's captions, one per scene
    // lines the code finds by a pattern instead of by name
    const used = new Set(named), sec = n => SCRIPT.sections[n] || [], QUIZ = ['question', 'option', 'right', 'wrong'];
    ROOMS.concat(TEST_ROOMS).forEach(t => sec(t.id).forEach(({ key }) => { if (ROOM_KEYS.includes(key) || QUIZ.includes(key)) used.add(t.id + '.' + key); }));
    Object.keys(DEST).forEach(id => ['title', 'tease', 'look'].forEach(k => used.add(id + '.' + k)));
    Object.values(MAZE_DEAD_ENDS).forEach(k => used.add('maze.' + k));
    PILOT.wedges.forEach(id => ['wedge.' + id, id, 'won.' + id].forEach(k => used.add('pilot.' + k)));   // The Pilot's prize wheel
    BIN.junk.forEach(j => used.add('bin.' + j.id));                                                      // the garbage in the bin
    KITCHEN_HOTS.forEach(h => used.add('kitchen.' + h.id));                                              // things to tap in the gingerbread kitchen
    TRUCK_HOTS.forEach(h => used.add('truck.' + h.id));                                                  // things to tap in the truck
    SHED_HOTS.forEach(h => h.id !== 'door' && used.add('shed.key.on.' + h.id)); used.add('shed.key.on.goose.awake');   // the shed's key, tried on the wrong thing
    ['over', 'under', 'up', 'down'].forEach(k => used.add('knot.say.' + k).add('knot.' + k));   // The Knot's steps
    RERUN.diffs.forEach(d => used.add('rerun.found.' + d.id)); used.add('rerun.found.audience.fan'); ['first', 'last'].forEach(k => { used.add('rerun.keep.' + k).add('rerun.kept.' + k).add('ending.tape.' + k).add('credits.tape.' + k); }); ['yeti.met', 'yeti.stranger', 'goose.bit', 'goose.slept', 'tim.keep', 'tim.take', 'window', 'window.jaguar', 'window.angel', 'shelf', 'shelf.tape', 'shelf.brush', 'cat', 'pigeon', 'snowman', 'spirit', 'spirit.all', 'spirit.gone', 'drawing', 'pie', 'chair', 'musicbox', 'cutout', 'photo', 'card', 'chart', 'stockings', 'stockings.sock'].forEach(k => used.add('ending.at.' + k)); ['warmup', 'survey', 'cue', 'knot', 'star', 'bells', 'deadair', 'storm', 'wings', 'stash', 'dance', 'darkroom', 'detours'].forEach(k => used.add('credits.blooper.' + k).add('credits.blooper.' + k + '.one'));                                         // The Rerun, by what changed
    WARMUP.signs.forEach(k => ['right.', 'wrong.'].forEach(w => used.add('warmup.' + w + k)));
    SURVEY.board.forEach(([k]) => used.add('survey.answer.' + k).add('survey.found.' + k)); SURVEY.decoys.forEach(k => used.add('survey.answer.' + k).add('survey.wrong.' + k)); ['clear', 'out', 'picture', 'picture.done'].forEach(k => used.add('survey.' + k));   // Ask a Hundred
    CUE.cards.forEach((k, i) => { used.add('cuecards.card.' + k).add('cuecards.read.' + k); if (i) used.add('cuecards.early.' + k); }); ['mixed', 'mixed.one', 'picture', 'picture.done'].forEach(k => used.add('cuecards.' + k)); CUE.hots.forEach(h => used.add('cuecards.at.' + h.id)); SURVEY.hots.forEach(h => used.add('survey.at.' + h.id)); used.add('survey.at.knobs.again').add('survey.at.knobs.done'); used.add('vault.drawing.kid'); BLIZZ.hots.forEach(h => used.add('blizzard.at.' + h.id)); BLIZZ.lines.forEach(k => ['line', 'word', 'fake', 'good', 'oops'].forEach(w => used.add(`blizzard.${w}.${k}`))); ['mixed', 'mixed.one', 'picture', 'picture.done'].forEach(k => used.add('blizzard.' + k)); ['lit.one', 'picture', 'picture.done'].forEach(k => used.add('wings.' + k));   // Five Minutes to Air          // The Warm-Up, by the sign you held up
    ['poem', 'money', 'other'].forEach(k => used.add('speech.after.' + k)); ['all', 'none'].forEach(k => used.add('machine.saved.' + k)); ['good', 'pale', 'dark'].forEach(k => used.add('darkroom.' + k)); used.add('machine.saved').add('machine.saved.one'); ['speech', 'poem', 'saved'].forEach(k => used.add('ending.at.chair.' + k)); ['joy', 'joy.phoned', 'joy.dance', 'joy.mitten', 'pie.coin'].forEach(k => used.add('ending.at.' + k));   // The Speech, by what he kept
    ['read', 'learn'].forEach(k => used.add('pilot.signs.' + k));
    // the chore rooms made more fun (Dec 21, 2026): lines they find by a pattern
    ANT.chans.forEach(c => used.add('antenna.chan.' + c.k)); ['one', 'many'].forEach(k => used.add('antenna.found.' + k));
    DRIVE.deer.forEach(d => d && ['stop', 'pass'].forEach(k => used.add('drive.' + d.kind + '.' + k)));
    ['over', 'under', 'up', 'down'].forEach(k => used.add('knot.bow.' + k));
    CUE.strays.forEach(k => used.add('cuecards.card.' + k).add('cuecards.stray.' + k));
    WINGS.cast.forEach(c => c && used.add('wings.cameo.' + c[0]));
    COATS.forEach(c => used.add('coatcheck.wrong.' + c.id));                                         // The Pilot, after The Warm-Up
    MATCH.prizes.forEach(id => ['', 'name.'].forEach(k => used.add('bigboard.' + k + id)));             // the Big Board's prizes
    ['cat', 'pigeon', 'boy'].forEach(w => { ['fall.', 'picture.', 'saved.'].forEach(k => used.add('ledge.' + k + w)); used.add('credits.stunts.' + w); });   // Both Hands, by who fell
    // the dating sim's talk: every section the rooftop's tree reaches, its three endings, and the park's three openings
    const vnSecs = [...vnTree('rooftop', 'rooftop.scene')].concat([1, 2, 3].map(n => 'rooftop.end.' + n), Object.values(JOY_SCENE).map(k => 'monthlater.' + k));
    vnSecs.forEach(n => sec(n).forEach(({ key }) => used.add(n + '.' + key)));
    ROOMS.filter(t => t.type === 'dating').forEach(t => ['corner', 'affection', 'back'].forEach(k => used.add(t.id + '.' + k)));
    [1, 2, 3].forEach(n => used.add('rooftop.tier.' + n));
    sec('voices').forEach(({ key }) => used.add('voices.' + key));
    const have = Object.keys(SCRIPT.lines);
    // a lower-case name and a colon at the start of a line's words names who is talking: it must be in [voices]
    const unknown = [];
    Object.entries(SCRIPT.lines).forEach(([k, list]) => list.forEach(text => { const m = /^([a-z]+)(?:\.[a-z]+)?:/.exec(text); if (m && !(m[1] in VOICES)) unknown.push(k + ': ' + m[1]); }));
    vnSecs.forEach(s => sec(s).forEach(({ key }) => { const n = key.split('.')[0]; if (n !== 'buddy' && !VN_KEYS.includes(key) && !(n in VOICES)) unknown.push(s + ': ' + n); }));
    const vnMissing = vnSecs.filter(n => !SCRIPT.sections[n]);   // a "next" line names a section that isn't there
    return { missing: [...named].filter(k => !SCRIPT.lines[k]).concat(vnMissing.map(n => '[' + n + ']')), unused: have.filter(k => !used.has(k)), unknown, keys: have.length, sections: Object.keys(SCRIPT.sections).filter(Boolean).length };
  });
  expect('script', `every line the code asks for is in the script (${r.keys} names in ${r.sections} sections)`, !r.missing.length, 'missing: ' + r.missing.join(', '));
  expect('script', 'every line in the script is used somewhere', !r.unused.length, 'unused: ' + r.unused.join(', '));
  expect('script', 'everyone a line says is talking is in [voices]', !r.unknown.length, 'not in [voices]: ' + r.unknown.join(', '));
  expect('script', 'the page loads with no errors or warnings', !g.problems.length, g.problems.join('\n'));
  const lost = await g.page.evaluate(async () => {
    const out = [];
    if (typeof SCRIPT_TEXT !== 'string') out.push('script.js');
    if (typeof CANNON !== 'object') out.push('lib/cannon-es.js');
    for (const src of Object.values(VN_FACES)){
      const ok = await new Promise(done => { const im = new Image(); im.onload = () => done(im.naturalWidth > 0); im.onerror = () => done(false); im.src = src; });
      if (!ok) out.push(src);
    }
    return out;
  });
  expect('script', "the game's other files all load: its words, the physics library and Joy's pictures", !lost.length, 'missing: ' + lost.join(', '));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- text */
function changes(a, b){                             // what was taken out (-) and put in (+), in order
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  for (let i = 0, j = 0; i < n || j < m;){
    if (i < n && j < m && a[i] === b[j]){ i++; j++; }
    else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) out.push('+ ' + b[j++]);
    else out.push('- ' + a[i++]);
  }
  return out;
}
async function checkText(browser){
  const { lines, errors } = await require('./harvest.js')(browser, GAME);
  expect('text', 'the tour of every room ran with no errors or warnings', !errors.length, errors.join('\n'));
  const steady = list => list.filter(l => l && !l.startsWith('~'));
  if (ACCEPT){
    fs.writeFileSync(BASELINE, lines.join('\n') + '\n');
    return expect('text', `saved ${lines.length} lines as the new baseline`, true);
  }
  if (!fs.existsSync(BASELINE)) return expect('text', 'dev/baseline.txt exists (run with --accept to make one)', false);
  const d = changes(steady(fs.readFileSync(BASELINE, 'utf8').split('\n')), steady(lines));
  expect('text', `all ${steady(lines).length} lines of text match the baseline`, !d.length,
    d.slice(0, 40).join('\n') + (d.length > 40 ? `\n...and ${d.length - 40} more` : '') + '\nIf these changes were planned, run again with --accept.');
}

/* ---------------------------------------------------------------- play */
/* How a full game plays each type of room. A new type of room needs an entry here. */
const PLAYERS = {
  async placeholder(){},                             // a stand-in room: nothing to do but move on
  async tapestry(){},                                // Previously on Friendsmas: Continue is there from the start, like skipping a recap
  async void(g){                                    // catch every wisp, by click and by number key, then tap through the voice
    const p = g.page;
    await p.click('.void__wisp:not(.is-caught)'); await p.keyboard.press('1');
    for (let n = 0; n < 12 && await p.$('.void__wisp:not(.is-caught):not([disabled])'); n++) await p.click('.void__wisp:not(.is-caught):not([disabled])');
    for (let n = 0; n < 10 && await p.$('#more'); n++) await p.click('#more');
  },
  async bouncer(g, t, run){ await g.page.click('#more'); await g.page.keyboard.press(run.right ? '2' : '1'); await g.page.click('#lock'); },   // either answer lets you through, once it's final
  async trivia(g, t, run){ await g.page.keyboard.press(String((run.right ? t.answers[0] : (t.answers[0] + 1) % 4) + 1)); },
  async timing(g){ await g.page.click('#stop'); },
  async shed(g){ for (const s of ['[data-hot=rug]', '#keybtn', '[data-hot=door]']) await g.page.click(s); },
  async alley(g, t, run){
    const p = g.page;
    if (run.branch === 'bin'){                     // dig until the cat climbs out and joins you
      await p.keyboard.press('1');
      for (let i = 0; i < 6 && !(await p.$('#next')); i++) await p.click('.hot:not([data-hot=eyes])');
      return;
    }
    if (run.branch === 'club'){ await p.keyboard.press('3'); await p.keyboard.press(run.club === 'king' ? '1' : '2'); return; }   // Club Jackpot, and no companion
    await p.keyboard.press('2');
    for (let i = 0; i < 4 && !(await p.$('#next')); i++){ await p.click('[data-g=higher]'); }
  },
  async mixtape(g){                                // The Countdown: hold Space through the songs and let go for the DJ, until the broadcast ends
    const p = g.page;
    await p.click('#mxgo');
    for (let n = 0; n < 500 && !(await p.$('#next')); n++){
      const [song, held] = await p.evaluate(() => [mixAt(mixDebug.state.t) === 'song', mixDebug.state.held]);
      if (song && !held) await p.keyboard.down(' ');
      if (!song && held) await p.keyboard.up(' ');
      await p.waitForTimeout(100);
    }
    await p.keyboard.up(' ');
  },
  async chairs(g){                                 // The First Friendsmas: stop the record, sit, and go again until everybody piles on
    const p = g.page;
    await p.click('#chgo');
    for (let n = 0; n < 40 && !(await p.$('#next')); n++){
      if (await p.$('#chnext')){ await p.click('#chnext'); continue; }
      if (await p.$('#chsit')){ await p.evaluate(() => chairsDebug.stop()); await p.waitForTimeout(150); await p.keyboard.press(' '); }
      await p.waitForTimeout(500);
    }
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async paperroute(g){                             // The Paper Route: throw at each porch light, then place the last one gently
    const p = g.page;
    for (let n = 0; n < 4; n++){
      await p.waitForFunction(() => window.paperDebug.state.phase === 'ride' && window.paperDebug.state.inWindow, null, { timeout: 9000 });
      await p.click('#prthrow');
    }
    await p.waitForSelector('[data-last="gentle"]', { timeout: 9000 });
    await p.click('[data-last="gentle"]');
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async lawn(g){                                   // The Lawn: steer clear of each obstacle, warp the stripes, buy the boombox
    const p = g.page;
    for (const off of [0, 3.8, -3.8, 3.8, -3.8]){
      await p.waitForFunction(() => window.lawnDebug.state.phase === 'mow', null, { timeout: 9000 });
      await p.evaluate(o => { window.lawnDebug.steer(o); window.lawnDebug.warp(); }, off);
    }
    await p.waitForSelector('#lwboom', { timeout: 9000 });
    await p.click('#lwboom');
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async antenna(g){                                // The Antenna: tilt, warp the three bits, then sit down
    const p = g.page;
    await p.keyboard.down('ArrowRight'); await p.waitForTimeout(300); await p.keyboard.up('ArrowRight');
    for (let bit = 0; bit < 3; bit++){
      await p.waitForFunction(() => window.antennaDebug.state.phase === 'play', null, { timeout: 9000 });
      await p.evaluate(() => { window.antennaDebug.solve(); window.antennaDebug.warp(); });
    }
    await p.waitForSelector('#ansit', { timeout: 9000 });
    await p.click('#ansit');
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async name(g){                                   // The Name: trace the five letters, vote the star
    const p = g.page;
    for (let i = 0; i < 5; i++){
      await p.waitForFunction(() => window.nameDebug.state.phase === 'trace', null, { timeout: 9000 });
      await p.evaluate(() => window.nameDebug.trace());
    }
    await p.waitForSelector('#nmstar', { timeout: 9000 });
    await p.click('#nmstar');
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async seating(g){                                // The Seating Chart: swap the guests into a seating that makes all seven happy
    const p = g.page, goal = [4, 1, 3, 5, 6, 2, 7];
    for (let k = 0; k < 7; k++){
      const row = await p.evaluate(() => seatingDebug.state.row);
      if (row[k] === goal[k]) continue;
      await p.click(`[data-seat="${k}"]`); await p.click(`[data-seat="${row.indexOf(goal[k])}"]`);
      if (await p.$('#next')) break;
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async knot(g){                                   // The Knot: wait for Joy to show the steps, do them in her order, then again with eyes shut
    const p = g.page;
    await p.waitForFunction(() => window.knotDebug.state.mode === 'you', null, { timeout: 15000 });
    await p.evaluate(() => KNOT.steps.forEach(s => window.knotDebug.move(s)));
    await p.waitForFunction(() => window.knotDebug.state.mode === 'blind', null, { timeout: 3000 });
    await p.evaluate(() => KNOT.steps.forEach(s => window.knotDebug.move(s)));
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async pause(g){                                  // The Rehearsal: hold Space for four drips of the tap, then let go
    const p = g.page;
    await p.keyboard.down(' '); await p.waitForTimeout(2700); await p.keyboard.up(' ');
    await p.waitForSelector('#next', { timeout: 6000 });
  },
  async scissors(g){                               // The Snowflake: three cuts across the wedge, then unfold it
    const p = g.page;
    await p.evaluate(() => { window.flakeDebug.cut(0, -.5, 'snip'); window.flakeDebug.cut(.05, -.75, 'hole'); window.flakeDebug.cut(-.08, -.3, 'slit'); });
    await p.click('#flakeopen');
    await p.waitForSelector('#next', { timeout: 6000 });
  },
  async corpse(g){                                 // The Exquisite Corpse: pick a head, wait for the folds, unfold it
    const p = g.page;
    await p.keyboard.press('2');
    await p.waitForSelector('#corpseopen', { timeout: 9000 });
    await p.click('#corpseopen');
    await p.waitForSelector('#next', { timeout: 8000 });
  },
  async still(g){                                  // Still Life: four things on the table, then paint it
    const p = g.page;
    for (const k of ['1', '5', '6', '8']) await p.keyboard.press(k);
    await p.click('#stillpaint');
    await p.waitForSelector('#next', { timeout: 8000 });
  },
  async goodroom(g){                               // A Good Room: vote on one thing to add, then sit down
    await g.page.keyboard.press('2');
    await g.page.click('#grsit');
    await g.page.waitForSelector('#next', { timeout: 3000 });
  },
  async coatcheck(g){                              // The Coat Check: three tickets, three coats, then his own
    const p = g.page;
    await p.evaluate(() => { window.coatcheckDebug.pick('mustard'); window.coatcheckDebug.pick('red'); window.coatcheckDebug.pick('green'); });
    await p.click('#cctake');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async marquee(g){                                // The Marquee: vote on the line, then climb down
    await g.page.keyboard.press('3');
    await g.page.click('#mqdown');
    await g.page.waitForSelector('#next', { timeout: 3000 });
  },
  async faucet(g){                                 // The Faucet: pass each tool Joy calls for, before the drip lands
    const p = g.page;
    for (const tool of await p.evaluate(() => FAUCET.steps)){
      await p.click(`[data-tool="${tool}"]`);
      await p.waitForFunction(() => window.faucetDebug.state.phase !== 'pass', null, { timeout: 3000 });
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async prom(g){                                   // The Last Song: vote three songs, then dance the last one
    const p = g.page;
    for (const k of ['1', '3', '2']){ await p.keyboard.press(k); await p.click('#prmmore'); }
    await p.click('[data-last="danced"]');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async birthday(g){                               // The Surprise: blow every candle out (the trick one relights), then wish
    const p = g.page;
    for (let round = 0; round < 6; round++){
      await p.evaluate(() => { for (let i = 0; i < 9; i++) while (window.birthdayDebug.state.lit[i] > 0) window.birthdayDebug.blowAt(i); });
      if (await p.evaluate(() => window.birthdayDebug.state.phase) === 'wish') break;
      await p.waitForTimeout(1400);               // let the trick candle relight, then blow it out again
    }
    await p.click('[data-wish="again"]');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async couch(g){                                  // The Couch: pivot, thump once, then line it up through every opening
    const p = g.page;
    await p.keyboard.press('ArrowRight'); await p.click('#cvpush');
    for (let turn = 0; turn < 4; turn++) await p.evaluate(() => window.couchDebug.solve());
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async ask(g){                                    // The Ask: say something small too soon, then ask her three times, plainer each time
    const p = g.page;
    await p.evaluate(() => window.askDebug.press());   // too soon: she is still turned to the sunset
    for (let round = 0; round < 3; round++){
      await p.waitForFunction(r => window.askDebug.state.phase === 'play' && window.askDebug.state.round === r, round, { timeout: 6000 });   // her reply plays out before the next ask
      await p.waitForTimeout(400);                     // past the short lock after a too-soon press
      await p.evaluate(() => { window.askDebug.warp(); window.askDebug.press(); });
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async signing(g){                                // The Signing: sign two, stamp two, sign one, stamp at the kid, then sign the napkin
    const p = g.page;
    for (const how of ['sign', 'stamp', 'stamp', 'sign', 'sign']){
      await p.evaluate(h => h === 'sign' ? window.signingDebug.sign() : window.signingDebug.stamp(), how);
      await p.waitForTimeout(1150);
    }
    await p.evaluate(() => window.signingDebug.stamp());   // the kid: the stamp needs a photo
    await p.evaluate(() => window.signingDebug.sign());
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async hundred(g){                                // The Hundred: tap twenty shows to nine ninety-nine, going home twice
    const p = g.page;
    for (const k of ['home', 'tape', 'home']){
      await p.evaluate(() => { while (window.hundredDebug.state.phase === 'play') window.hundredDebug.press(); });
      await p.evaluate(h => window.hundredDebug.choose(h), k);
    }
    await p.evaluate(() => { while (window.hundredDebug.state.phase === 'play') window.hundredDebug.press(); });
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async drive(g){                                  // The Drive Home: steer a bend, then warp each leg home
    const p = g.page;
    await p.keyboard.down('ArrowRight'); await p.waitForTimeout(350); await p.keyboard.up('ArrowRight');
    for (let leg = 0; leg < 4; leg++){
      await p.evaluate(() => window.driveDebug.warp());
      if (leg < 3){ await p.waitForSelector('#dron', { timeout: 3000 }); await p.click('#dron'); }
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async elevator(g){                               // The Elevator: hold two doors, close two, let the stairs deliver the rest
    const p = g.page;
    await p.click('#elvdown');
    for (const k of ['1', '2', '1', '2']){ await p.keyboard.press(k); await p.click('#elvdown'); }
    await p.click('#elvin');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async cubist(g){                                 // The Portrait: turn two parts of the face, then unveil it
    const p = g.page;
    await p.click('.cubehot[data-i="1"]'); await p.click('.cubehot[data-i="3"]');
    await p.click('#cubeshow');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async balance(g){                                // The Mobile: slide both knots to their balance points, then again once the sock lands
    const p = g.page;
    await p.evaluate(() => window.mobileDebug.solve());
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async comic(g){                                  // The Contract: two panels on, say something, then hold Sign
    const p = g.page;
    await p.click('#cnext'); await p.click('#cnext');
    await p.keyboard.press('2');
    await p.evaluate(() => window.contractDebug.sign());
    await p.waitForSelector('#next', { timeout: 5000 });
  },
  async gallery(g){                                // The Retrospective: walk to the empty frame at the end
    const p = g.page;
    await p.evaluate(() => window.galleryDebug.end());
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async star(g){                                   // The Star: line the star up over the swaying tip, then put it on
    const p = g.page;
    await p.evaluate(() => window.starDebug.aim());
    await p.keyboard.press(' ');
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async bells(g){                                  // The Bell Choir: press Ready, then ring each of Regis's notes as it reaches the line
    const p = g.page;
    await p.click('#belgo');
    await p.evaluate(() => new Promise(done => {
      const D = window.bellsDebug, left = D.mine.slice();
      const tick = () => { while (left.length && D.state.t >= D.times[left[0]]) D.strike(BELLS.tune[left.shift()][2]); if (left.length) requestAnimationFrame(tick); else done(); };
      tick();
    }));
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async quiet(g){                                  // Dead Air: say something once, then say nothing until the break
    const p = g.page;
    await p.click('#dafill');
    await p.waitForSelector('#next', { timeout: 20000 });
  },
  async porch(g){                                  // The Porch Light: jiggle the bulb whenever it goes out, until he's at the gate
    const p = g.page;
    for (let n = 0; n < 200 && !(await p.$('#next')); n++){
      if (!(await p.evaluate(() => window.porchDebug.state.on))) await p.keyboard.press(' ');
      await p.waitForTimeout(150);
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async angel(g){                                  // Five to Midnight: hold Space to raise the arms, let go to bring them down, four times
    const p = g.page;
    for (let n = 0; n < 6 && !(await p.$('#next')); n++){
      await p.keyboard.down(' '); await p.waitForTimeout(800);
      await p.keyboard.up(' '); await p.waitForTimeout(700);
    }
    await p.waitForSelector('#next', { timeout: 3000 });
  },
  async crayon(g){                                 // The Card: pick a crayon, draw a line with Shift and the arrows, then fold it
    const p = g.page;
    await p.keyboard.press('1');
    for (const k of ['ArrowRight', 'ArrowDown']) for (let i = 0; i < 7; i++) await p.keyboard.press('Shift+' + k);   // fourteen squares: Fold wakes at twelve
    await p.click('#cardfold');
  },
  async shadows(g){                                // The Shadow Show: make each animal the toys ask for, then wait for the sleigh and the lights
    const p = g.page;
    for (let k = 0; k < 3; k++){
      const [l, r] = await p.evaluate(() => window.shadowsDebug.need());
      for (let i = 0; i < l; i++) await p.keyboard.press('1');
      for (let i = 0; i < r; i++) await p.keyboard.press('2');
      await p.waitForTimeout(1900);
    }
    await p.waitForSelector('#next', { timeout: 9000 });
  },
  async commercial(g, t, run){                     // one run sits through the ad, the others wait out the countdown and chase Skip ad
    const p = g.page;
    if (run.right){ for (let n = 0; n < 10 && await p.$('#more'); n++) await p.click('#more'); return; }
    await p.waitForSelector('#skip:not([disabled])', { timeout: 9000 });
    for (let n = 0; n < 6 && await p.$('#skip'); n++) await p.click('#skip');
  },
  async wheel(g){                                   // The Pilot: roll camera, then spin for each contestant (short spins) and wrap the show
    const p = g.page;
    await p.evaluate(() => { PILOT.seconds = [0.1, 0.2]; });
    await p.click('#pgo');
    for (let n = 0; n < 40 && !(await p.$('#next')); n++){
      const id = await p.evaluate(() => { const e = document.querySelector('#pspin, #pnext, #pmore'); return e && e.id; });
      if (id) await p.click('#' + id); else await p.waitForTimeout(100);
    }
  },
  async cue(g){                                     // The Warm-Up: places, then the right sign for every line, and wrap
    const p = g.page;
    await p.click('#wgo');
    const cues = await p.evaluate(() => wordList('warmup.cue'));
    for (let n = 0, at = 0; n < 20 && !(await p.$('#next')); n++){
      if (await p.$('#wmore')) await p.click('#wmore');
      else await p.click(`#controls [data-k=${cues[at++]}]`);
    }
  },
  async feud(g){                                    // Ask a Hundred: every answer on the board, top to bottom
    const p = g.page;
    await p.click('#sgo');
    for (const id of await p.evaluate(() => SURVEY.board.map(b => b[0]))) await p.click(`#controls [data-k=${id}]`);
    await p.click('#smore');
  },
  async cards(g){                                   // Five Minutes to Air: every card in order
    const p = g.page;
    await p.click('#cgo');
    for (const id of await p.evaluate(() => CUE.cards)) await p.click(`#controls [data-k=${id}]`);
    await p.click('#cmore');
  },
  async prompter(g){                                // The Blizzard Show: the right word under the ice, every line
    const p = g.page;
    await p.click('#bgo');
    for (const id of await p.evaluate(() => BLIZZ.lines)){
      const word = await p.evaluate(id => words('blizzard.word.' + id), id);
      const n = await p.evaluate(w => [...document.querySelectorAll('#controls [data-n]')].findIndex(b => b.textContent.endsWith(w)), word);
      await p.click(`#controls [data-n="${n}"]`); await p.click('#bnext');
    }
  },
  async diff(g){                                    // The Rerun: one miss, then every difference in turn
    const p = g.page;
    await p.click('[data-hot=screen]');
    for (const id of await p.evaluate(() => RERUN.diffs.map(d => d.id))) await p.click(`[data-hot=${id}]`);
    await p.click('#rmore'); await p.click('.choices [data-k=first]');
  },
  async themesong(g){                             // The Theme Song: let the band play it big, then conduct it plainly, one note as each block reaches the ring
    const p = g.page;
    await p.click('#tsgo');
    await p.waitForSelector('#tsagain', { timeout: 9000 }); await p.click('#tsagain');
    for (let n = 0; n < 9; n++){
      await p.waitForFunction(() => { const s = themesongDebug.state; return s.phase !== 'plain' || performance.now() - s.t0 > THEME.travel - THEME.window + 80; }, null, { timeout: 9000 });
      await p.evaluate(() => themesongDebug.tap());
    }
    await p.waitForSelector('#next', { timeout: 6000 });
  },
  async truck(g){ await g.page.click('#truckwait'); },
  async rescue(g){                                  // Both Hands: reach, one one-handed pull, let go, then pull them up
    const p = g.page;
    for (const k of ['reach', 'one', 'drop']) await p.click(`.choices [data-k=${k}]`);
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) await p.click('.choices [data-k=pull]');
  },
  async match(g){                                   // the Big Board: one miss, then every pair in turn
    const p = g.page;
    const deck = await p.evaluate(() => matchDebug.deck);
    const other = deck.findIndex((id, i) => i && id !== deck[0]);
    await p.click('[data-hot=t0]'); await p.click(`[data-hot=t${other}]`);
    await p.evaluate(() => { MATCH.back = 50; }); await p.waitForTimeout(1100);
    for (const id of new Set(deck)){ for (const i of deck.map((d, i) => d === id ? i : -1).filter(i => i >= 0)) await p.click(`[data-hot=t${i}]`); }
  },
  async dance(g){ await g.page.click('#dstart'); await g.page.evaluate(() => danceDebug.finish()); },   // The First Dance: wind it up, then let the waltz end
  async machine(g){ await g.page.click('#mplay'); await g.page.evaluate(() => machineDebug.all(true)); },   // The Answering Machine: play them all and save every one
  async darkroom(g){ for (let i = 0; i < 3; i++){ await g.page.click(i ? '#dknext' : '#dkstart'); await g.page.evaluate(() => { darkDebug.at(1); darkDebug.pull(); }); } },   // The Darkroom: pull every print when it's clear
  async frost(g){ await g.page.evaluate(() => frostDebug.finish()); },   // The Window: wipe the frost off
  async speech(g){ await g.page.evaluate(() => speechDebug.cutAllBut(speechDebug.poem())); await g.page.click('#readit'); },   // The Speech: cut down to the hidden poem, then read it
  async lights(g){ for (const i of await g.page.evaluate(() => wingsDebug.solve())) await g.page.click(`#controls [data-i="${i}"]`); },   // The Wings: the switches that light the whole row
  async makeup(g){ for (let i = 0; i < 40 && !(await g.page.$('#next')); i++) await g.page.click('#mpowder'); },   // the Green Room: powder until he's all there   // Regis wakes up in the back, waits out the ride, then Continue
  async jungle(g, t, run){                          // take the statue, then run, or wait and pet the jaguar or leave it
    const p = g.page;
    await p.focus('.jungle__hot[data-hot="idol"]'); await p.keyboard.press('Enter');
    if (run.jungle === 'run'){ await p.keyboard.press('1'); return; }
    await p.keyboard.press('2');
    await p.waitForSelector('#controls [data-k="pet"]');
    await p.keyboard.press(run.jungle === 'pet' ? '1' : '2');
  },
  async portal(g, t, run){
    const p = g.page;
    if (!run.portals++){                            // first visit: a dead end and back out, then the cave
      await p.click('[data-hot=party]'); await p.click('#enter'); await p.click('#back');
      await p.click('[data-hot=cave]'); await p.click('#enter');
      await p.waitForSelector('#creep'); await p.evaluate(() => tiptoeDebug.win());   // the tiptoe over the ice, skipped
      return;
    }
    await p.click('[data-hot=kitchen]'); await p.click('#enter');   // second visit: the kitchen
    await p.click('#ovenopen'); for (const i of [0, 2, 4, 1, 3]) await p.click(`[data-hot=p${i}]`);   // ice the star, point to point
    await p.click('#takeshard');
  },
  async dating(g, t, run){                        // the rooftop and the park: tap through, picking run.joy's answers in turn
    const p = g.page;
    await p.waitForTimeout(1300);
    const picks = t.id === 'rooftop' ? (run.joy || [run.route, 0, 0, 0]).slice() : [];
    for (let n = 0; n < 80 && !(await p.$('#vnend')); n++){
      if (await p.$('#vnchoices:not([hidden]) .vn__choice')){ await p.click(`.vn__choice[data-n="${picks.length ? picks.shift() : 0}"]`); continue; }
      await p.click('#vnbox');
    }
    await p.click('#vnend');
  },
  async triviaroom(g, t, run){
    for (let n = 0; n < 10 && await g.page.$('#more'); n++) await g.page.click('#more');   // the host and Regis talk first
    for (const a of t.answers){ await g.page.keyboard.press(String((run.right ? a : (a + 1) % 4) + 1)); await g.page.waitForTimeout(60); }
  },
  async finale(g, t, run){                        // the talk, then one run tries every lifeline and the other answers straight
    const p = g.page;
    for (let n = 0; n < 10 && await p.$('#more'); n++) await p.click('#more');
    if (run.right){
      await p.click('[data-life=fifty]'); await p.click('[data-life=audience]');
      await p.click('[data-life=phone]'); await p.click('#more');
      const star = String(t.answers[0] + 1);
      await p.keyboard.press(star); await p.click('.choices [data-k=no]');   // Let me think, then the same answer again
      await p.keyboard.press(star);
    } else await p.keyboard.press('1');
    await p.click('.choices [data-k=yes]');
    await p.click('#open');
  },
  async mmo(g, t, run){                           // FriendScape by keyboard: the newbie, a tree, the logs, the cracker
    const p = g.page;
    const hot = async sel => { await p.focus(sel); await p.keyboard.press('Enter'); };
    await p.evaluate(() => { mmoDebug.speed = 8; });
    await hot('[data-hot="tim"]'); await p.waitForFunction(() => mmoDebug.state.asked, null, { timeout: 12000 });
    await hot('[data-hot="tree1"]'); await p.waitForFunction(() => mmoDebug.state.bag.includes('logs'), null, { timeout: 12000 });
    await hot('#mmoinv button[data-i="3"]'); await p.waitForFunction(() => mmoDebug.state.warm, null, { timeout: 15000 });
    await hot('#mmoinv button[data-i="0"]'); await hot('[data-hot="tim"]');
    await p.waitForFunction(() => document.querySelectorAll('#controls .mmo__opt').length === 2, null, { timeout: 15000 });
    await p.keyboard.press(run.right ? '1' : '2');                  // let him keep the hat, or take it
    await p.waitForSelector('#next', { timeout: 15000 });
  },
  async maze(g){
    const p = g.page;
    await p.evaluate(() => Object.assign(mazeDebug.me, { x: MAZE_PORTAL.x, y: MAZE_PORTAL.y - 1.9, a: Math.PI / 2 }));   // facing the portal's corridor
    await p.keyboard.down('ArrowUp'); await p.waitForSelector('#next'); await p.keyboard.up('ArrowUp');
  },
  async vault(g, t, run){
    const p = g.page;
    for (const h of await p.evaluate(() => VAULT_HOTS.map(v => v.id).filter(id => id !== 'mirror' && id !== 'boxes' && document.querySelector(`[data-hot=${id}]`)))) await p.click(`[data-hot=${h}]`);
    await p.click('[data-hot=mirror]'); await p.click('#remember');
    for (let i = 0; i < 12 && await p.$('#fwd'); i++) await p.click('#fwd');
    await p.keyboard.press(String(run.self));
  },
  async castle(g){                                // a fast battle: good lobs at the kid's chest until it ends
    const p = g.page;
    await p.evaluate(() => { castleDebug.speed = 8; });
    for (let i = 0; i < 600 && !(await p.$('#next')); i++){
      if (await p.evaluate(() => castleDebug.state === 'aim')) await p.evaluate(() => castleDebug.shoot(castleDebug.solve(0.6)));
      await p.waitForTimeout(100);
    }
  },
  async fling(g){                                 // aimed shots at the snowmen, sped up, until the room ends
    const p = g.page;
    await p.evaluate(() => { flingDebug.speed = 8; });
    for (let i = 0; i < 600 && !(await p.$('#next')); i++){
      if (await p.evaluate(() => flingDebug.state === 'aim'))
        await p.evaluate(() => flingDebug.shoot(flingDebug.solve(0, 0.45) || flingDebug.solve(0, 0.8) || { angle: 0.5, power: 0.8 }));
      await p.waitForTimeout(100);
    }
  },
  async stash(g){
    const p = g.page;
    for (let i = 0; i < 3 && !(await p.$('#next')); i++){ const b = await p.$('.giftbtn[data-i]'); if (b) await b.click(); await p.waitForTimeout(60); }
  }
};
/* A full game follows the path the game itself takes: ten times it leaves an anchor room for a
   choice of three middle rooms (the diamonds), plays the one picked, and lands on the converge
   room. Each of the three runs picks a different middle in every diamond (run.pick), so between
   them they play all thirty middles. The phone picks by number key, the others by tapping. */
async function checkPlay(browser){
  for (const run of [
    { name: 'phone', viewport: { width: 390, height: 760 }, branch: 'bin', jungle: 'run', route: 2, joy: [2, 0, 0, 1], right: true, self: 2, pick: 0 },
    { name: 'laptop', viewport: { width: 1280, height: 720 }, branch: 'door', jungle: 'pet', route: 1, joy: [1, 2, 1, 2], right: false, self: 1, pick: 1 },
    { name: 'tablet', viewport: { width: 820, height: 1180 }, branch: 'club', club: 'drink', jungle: 'leave', route: 0, joy: [0, 1, 0, 0], right: true, self: 3, pick: 2 }]){
    const g = await open(browser, { viewport: run.viewport, random: 0.5 }), p = g.page;
    run.portals = 0;
    const rooms = await p.evaluate(() => ROOMS.map(t => ({ id: t.id, type: t.type, answers: t.questions.map(q => q.answer) })));
    const diamonds = await p.evaluate(() => DIAMONDS.map(d => ({ anchor: d.anchor, middles: d.middles, converge: d.converge, prompt: d.prompt, labels: d.labels })));
    const byId = Object.fromEntries(rooms.map(t => [t.id, t]));
    const want = [];                                  // the rooms this run should play, in order
    for (let i = 0; i < rooms.length; i++){
      const id = rooms[i].id, mid = diamonds.find(d => d.middles.includes(id));
      if (mid && mid.middles[run.pick] !== id) continue;
      want.push(id);
    }
    let stuck = '', at = '';
    const wide = [], wiped = [], played = [], choices = [];
    try {
      await p.click('button[type=submit]');
      for (let n = 0; n < rooms.length + 5 && await g.phase() === 'play'; n++){
        const id = await p.evaluate(() => ROOMS[S.room].id), t = byId[id];
        at = id; played.push(id);
        if (!PLAYERS[t.type]){ stuck = `no player for room type "${t.type}" (${t.id}): add one to PLAYERS in dev/check.js`; break; }
        const here = await p.evaluate(() => S.room);
        await PLAYERS[t.type](g, t, run);
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) wide.push(t.id);
        const moved = await p.evaluate(was => S.phase !== 'play' || S.room !== was, here);   // some rooms, like the dating sim, move on by themselves
        if (!moved){
          await p.waitForSelector('#next');
          // once a room has ended, tapping its picture or pressing a number key mustn't wipe out how it ended
          const end = await p.evaluate(() => $('#dialog').textContent), hots = await p.evaluate(() => [...document.querySelectorAll('[data-hot]')].filter(b => !b.closest('[hidden]')).map(b => b.dataset.hot));   // a room may hide its spots once it ends
          for (const h of hots){ await p.click(`[data-hot=${h}]`); if (await p.evaluate(() => $('#dialog').textContent) !== end){ wiped.push(`${t.id} (${h})`); break; } }
          const end2 = await p.evaluate(() => $('#dialog').textContent + '|' + S.room);
          for (const k of ['1', '2', '3']){ await p.keyboard.press(k); if (await p.evaluate(() => $('#dialog').textContent + '|' + S.room) !== end2){ wiped.push(`${t.id} (key ${k})`); break; } }
          await p.click('#next');
        }
        if (here === rooms.length - 1) break;           // the last room knocks, and the ending opens on its own after the knocks
        const d = diamonds.find(x => x.anchor === id);
        if (d && await g.phase() === 'play' && await p.evaluate(was => S.room === was, here)){   // leaving an anchor: the choice of three middles
          await p.waitForSelector('.choices--diamond .btn');
          const shown = await p.evaluate(() => ({ say: $('#dialog').textContent.replace(/\s+/g, ' ').trim(), buttons: [...document.querySelectorAll('.choices--diamond .btn')].map(b => ({ k: b.dataset.k, text: b.textContent.replace(/\s+/g, ' ').trim() })) }));
          const norm = x => String(x).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
          const right = shown.buttons.length === 3 && shown.buttons.every((b, i) => b.k === d.middles[i] && b.text === `${i + 1}${norm(d.labels[i])}`) && shown.say.includes(norm(d.prompt).slice(0, 40));
          choices.push({ anchor: id, right, shown });
          const pick = d.middles[run.pick];
          if (run.name === 'phone') await p.keyboard.press(String(run.pick + 1)); else await p.click(`.choices--diamond [data-k="${pick}"]`);
          await p.waitForTimeout(80);
          const got = await p.evaluate(a => [ROOMS[S.room].id, (S.diamonds || {})[a]], id);
          if (got[0] !== pick || got[1] !== pick){ stuck = `the choice after ${id} went to ${got[0]} (remembered as ${got[1]}), not ${pick}`; break; }
        }
      }
    } catch (e) { stuck = `stopped during ${at}: ${e.message.split('\n')[0]}`; }
    await p.waitForTimeout(1600);   // the last button knocks on the door, and the ending opens after the knocks
    const phase = await g.phase();
    expect('play', `${run.name}: a full game reaches the ending (${played.length} rooms played)`, !stuck && phase === 'win', stuck || 'ended in phase ' + phase);
    expect('play', `${run.name}: it plays the ${want.length} rooms of its path, in order, through ten diamonds`, JSON.stringify(played) === JSON.stringify(want),
      'played: ' + played.join(' ') + '\nwanted: ' + want.join(' '));
    expect('play', `${run.name}: each diamond offers its three rooms, in order, with the couch's prompt`, choices.length === diamonds.length && choices.every(c => c.right),
      JSON.stringify(choices.filter(c => !c.right)) + (choices.length !== diamonds.length ? ` (${choices.length} choices seen)` : ''));
    expect('play', `${run.name}: no room makes the page scroll sideways`, !wide.length, 'too wide during: ' + wide.join(', '));
    expect('play', `${run.name}: a tap on the picture or a number key after a room ends leaves its ending in place`, !wiped.length, 'wiped in: ' + wiped.join(', '));
    expect('play', `${run.name}: no errors or warnings on the way`, !g.problems.length, g.problems.join('\n'));
    await g.ctx.close();
  }
}

/* ---------------------------------------------------------------- dating */
/* The rooftop's talk with Joy, every path through it (3 first answers, 3 second, 2 third and 3
   last: 54), each from a fresh game: the hearts end full for tier 1 and empty for tier 3, the
   corner names the ending, its own lines play, and the button leads to A Month Later, which opens
   with that tier's scene and then goes on to the Trivia Room. The tier each path should get is
   worked out here from the script's points, apart from the game's own sums. Also: each of the six
   third answers can end in any tier, a reload in the park picks it up with the same tier, and a
   reload on the rooftop starts the talk over. */
async function checkDating(browser){
  const g = await open(browser, { still: true, random: 0.5 }), p = g.page;
  const tree = await p.evaluate(() => {
    const pts = sec => { const c = (SCRIPT.sections[sec] || []).find(l => l.key === 'points'); return c ? +c.text : 0; };
    const nxt = sec => ((SCRIPT.sections[sec] || []).find(l => l.key === 'next') || { text: '' }).text.split(',').map(x => x.trim()).filter(Boolean).map(x => 'rooftop.' + x);
    const answers = sec => { const out = []; (SCRIPT.sections[sec] || []).forEach(({ key, text }) => { if (key === 'answer') out.push(0); else if (key === 'points' && out.length) out[out.length - 1] = +text; }); return out; };
    const paths = [];
    nxt('rooftop.scene').forEach((a, ia) => nxt(a).forEach((b, ib) => nxt(b).forEach((c, ic) => answers(c).forEach((d, id) => paths.push({ picks: [ia, ib, ic, id], third: c.slice(8), sum: pts(a) + pts(b) + pts(c) + d })))));
    const scene = k => (SCRIPT.sections['monthlater.' + k] || []).filter(l => !['choice', 'points', 'answer', 'next'].includes(l.key)).map(l => l.text);
    const end = n => (SCRIPT.sections['rooftop.end.' + n] || []).map(l => l.text);
    return { paths, warm: JOY.warm, cold: JOY.cold, scenes: { 1: scene('warm'), 2: scene('maybe'), 3: scene('cold') }, ends: { 1: end(1), 2: end(2), 3: end(3) }, words: { 1: words('rooftop.tier.1'), 2: words('rooftop.tier.2'), 3: words('rooftop.tier.3') }, park: words('monthlater.title') };
  });
  const tierOf = n => n >= tree.warm ? 1 : n <= tree.cold ? 3 : 2;
  const room = () => p.evaluate(() => ROOMS[S.room].id);
  const placeAt = id => p.evaluate(id => { newRun(); S.room = roomIndex(id); show(); }, id);
  // tap through to the next choice or the exit, keeping every line seen
  const talk = async () => {
    const seen = [];
    for (let n = 0; n < 40; n++){
      if (await p.$('#vnend') || await p.$('#vnchoices:not([hidden]) .vn__choice')) return seen;
      seen.push(await g.txt('#vntext')); await p.click('#vnbox');
    }
    throw new Error('the talk never got to a choice');
  };
  const bad = [], reached = {};
  expect('dating', `the rooftop has ${tree.paths.length} paths through it (3 x 3 x 2 x 3 = 54)`, tree.paths.length === 54, tree.paths.length);
  for (const path of tree.paths){
    const want = tierOf(path.sum), id = path.picks.join('');
    (reached[path.third] = reached[path.third] || new Set()).add(want);
    try {
      await placeAt('rooftop'); await p.waitForTimeout(40);
      for (const k of path.picks){ await talk(); await p.click(`#vnchoices .vn__choice[data-n="${k}"]`); }
      const seen = await talk();
      const st = await p.evaluate(() => ({ tier: S.joyTier, joy: S.joy, steps: S.joyPath.length, route: S.route }));
      const hearts = (await g.txt('#vnlove')).replace(/[^♥]/g, '').length, corner = await g.txt('#vncorner');
      const problems = [];
      if (st.tier !== want) problems.push(`tier ${st.tier}, not ${want} (points ${st.joy}, expected ${path.sum})`);
      if ((want === 1) !== (hearts === 3) || (want === 3) !== (hearts === 0)) problems.push(`${hearts} hearts for tier ${want}`);
      if (corner !== tree.words[want]) problems.push(`the corner says "${corner}"`);
      if (!tree.ends[want].every(line => seen.some(t => line.endsWith(t) && t))) problems.push('its ending lines did not all play');
      if (st.steps !== 4 || !st.route) problems.push('the path was not kept in S.joyPath and S.route');
      await p.click('#vnend'); await p.waitForTimeout(60);
      if (await room() !== 'monthlater') problems.push('the button went to ' + await room());
      else {
        const park = await talk();
        if (await p.evaluate(() => vnDebug.tier) !== want) problems.push('the park opened with tier ' + await p.evaluate(() => vnDebug.tier));
        if (park[0] !== tree.scenes[want][0]) problems.push(`the park opened with "${park[0]}"`);
        await p.click('#vnend'); await p.waitForTimeout(60);
        if (await room() !== 'triviaroom') problems.push('the park went on to ' + await room());
      }
      if (problems.length) bad.push(id + ': ' + problems.join('; '));
    } catch (e) { bad.push(id + ': stopped: ' + e.message.split('\n')[0]); }
  }
  expect('dating', 'every path ends in the tier its points give, with the hearts, the corner and the ending lines to match, then the park opens by that tier and goes on to the Trivia Room', !bad.length, bad.join('\n'));
  const short = Object.entries(reached).filter(([, s]) => s.size < 3).map(([k, s]) => `${k} reaches only ${[...s].join(', ')}`);
  expect('dating', 'each of the six third answers can still end in any of the three tiers', Object.keys(reached).length === 6 && !short.length, short.join('; ') || Object.keys(reached).join(', '));
  expect('dating', 'the first answers lead to three, then two, then three choices', [...new Set(tree.paths.map(x => x.third))].length === 6, JSON.stringify([...new Set(tree.paths.map(x => x.third))]));
  // a reload in the park picks it up with the same tier; a reload on the rooftop starts the talk over
  const pick = [];
  try {
    const harsh = tree.paths.find(x => tierOf(x.sum) === 3);
    await placeAt('rooftop'); await p.waitForTimeout(40);
    for (const k of harsh.picks){ await talk(); await p.click(`#vnchoices .vn__choice[data-n="${k}"]`); }
    await talk(); await p.click('#vnend'); await p.waitForTimeout(80);
    await p.reload(); await p.waitForTimeout(300);
    const offer = await g.txt('#resume');
    if (!offer.includes(tree.park)) pick.push(`the title offers "${offer}"`);
    await p.click('#resume'); await p.waitForTimeout(100);
    if (await room() !== 'monthlater' || await p.evaluate(() => vnDebug.tier) !== 3) pick.push('picking up did not land in the cold park');
    await p.evaluate(() => localStorage.setItem('final-answer-run', JSON.stringify(Object.assign({}, S, { phase: 'play', room: roomIndex('rooftop'), at: 'rooftop', joy: 5, joyPath: ['thanks'], joyTier: 1 }))));   // a game saved on the rooftop with points already in it
    await p.reload(); await p.waitForTimeout(300);
    await p.click('#resume'); await p.waitForTimeout(100);
    const fresh = await p.evaluate(() => ({ joy: S.joy, steps: S.joyPath.length, id: ROOMS[S.room].id }));
    if (fresh.id !== 'rooftop' || fresh.joy !== 0 || fresh.steps) pick.push('picking up on the rooftop kept old points: ' + JSON.stringify(fresh));
  } catch (e) { pick.push('stopped: ' + e.message.split('\n')[0]); }
  expect('dating', 'a reload in the park picks it up with the same tier, and the rooftop starts its talk over', !pick.length, pick.join('; '));
  expect('dating', 'no errors or warnings on the way', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- diamonds */
/* Each diamond, from a fresh game placed at its anchor: the anchor ends on the choice, a reload
   there picks the game up at the anchor again (nothing is saved mid-choice), the choice by key
   starts the middle, a reload in the middle picks up at the middle, and leaving the middle lands
   on the converge room, remembering the pick. */
async function checkDiamonds(browser){
  const g = await open(browser, { random: 0.5 }), p = g.page;
  const diamonds = await p.evaluate(() => DIAMONDS.map(d => ({ anchor: d.anchor, middles: d.middles, converge: d.converge })));
  const rooms = await p.evaluate(() => ROOMS.map(t => ({ id: t.id, type: t.type, answers: t.questions.map(q => q.answer) })));
  const byId = Object.fromEntries(rooms.map(t => [t.id, t]));
  const run = { branch: 'door', jungle: 'run', route: 0, right: true, self: 1, portals: 0 };
  const placeAt = id => p.evaluate(id => { newRun(); S.room = roomIndex(id); show(); }, id);
  const title = id => p.evaluate(id => words('title.resume', { room: ROOMS[roomIndex(id)].title }), id);
  const finishRoom = async id => {
    const was = await p.evaluate(() => S.room);
    await PLAYERS[byId[id].type](g, byId[id], run);
    if (await p.evaluate(w => S.phase === 'play' && S.room === w, was)){ await p.waitForSelector('#next'); await p.click('#next'); }
    await p.waitForTimeout(80);
  };
  for (const [i, d] of diamonds.entries()){
    const pick = d.middles[i % 3], bad = [];
    try {
      await placeAt(d.anchor); await p.waitForTimeout(100);
      await finishRoom(d.anchor);
      if (!(await p.$('.choices--diamond'))) bad.push('no choice after the anchor');
      await p.reload(); await p.waitForTimeout(300);
      const r1 = await g.txt('#resume');
      if (r1 !== await title(d.anchor)) bad.push(`mid-choice the title offers "${r1}"`);
      await p.click('#resume'); await p.waitForTimeout(100);
      if (await p.evaluate(() => ROOMS[S.room].id) !== d.anchor) bad.push('picking up mid-choice did not land on the anchor');
      await finishRoom(d.anchor);
      await p.keyboard.press(String(i % 3 + 1)); await p.waitForTimeout(150);
      if (await p.evaluate(() => ROOMS[S.room].id) !== pick) bad.push(`key ${i % 3 + 1} did not start ${pick}`);
      await p.reload(); await p.waitForTimeout(300);
      const r2 = await g.txt('#resume');
      if (r2 !== await title(pick)) bad.push(`mid-middle the title offers "${r2}"`);
      await p.click('#resume'); await p.waitForTimeout(100);
      if (await p.evaluate(() => ROOMS[S.room].id) !== pick) bad.push('picking up mid-middle did not land on the middle');
      await finishRoom(pick);
      const [now, kept] = await p.evaluate(a => [ROOMS[S.room].id, (S.diamonds || {})[a]], d.anchor);
      if (now !== d.converge) bad.push(`leaving ${pick} went to ${now}, not ${d.converge}`);
      if (kept !== pick) bad.push(`the pick was remembered as ${kept}`);
    } catch (e) { bad.push('stopped: ' + e.message.split('\n')[0]); }
    expect('diamonds', `${d.anchor}: the choice, a pick-up mid-choice and mid-${pick}, then on to ${d.converge}`, !bad.length, bad.join('; '));
  }
  expect('diamonds', 'no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- order */
async function checkOrder(browser){
  const g = await open(browser), p = g.page;
  const w = (k, v = {}) => p.evaluate(([k, v]) => words(k, v), [k, v]);
  const look = () => p.evaluate(() => ({ phase: S.phase, id: (ROOMS[S.room] || {}).id, top: (document.querySelector('#stage .eyebrow') || {}).textContent || '',
    title: (document.getElementById('roomtitle') || {}).textContent || '', frame: (document.querySelector('.bgslot') || {}).textContent || '',
    button: (document.getElementById('next') || {}).textContent || '' }));
  const fields = await p.$$eval('#stage input, #stage textarea', x => x.length);
  const lede = await g.txt('.lede');
  await p.keyboard.press('Enter'); await p.waitForTimeout(80);   // the Start button has focus
  const a = await look();
  await p.click('#next'); await p.waitForTimeout(80);
  const b0 = await look();
  await PLAYERS.void(g);                                              // The Void is played first: catch the wisps, hear the voice
  const b = Object.assign(await look(), { top: b0.top, title: b0.title, id: b0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const c = await look();
  const first = await p.evaluate(() => ROOMS[2]);
  expect('order', 'the title screen asks for no names, and Start (Enter works) opens on Previously on Friendsmas',
    !fields && !/turn/i.test(lede) && a.phase === 'play' && a.id === 'previously' && a.top === await w('previously.kind') && a.title === await w('previously.title')
    && a.frame.includes(a.title) && a.button === await w('room.next'), JSON.stringify({ fields, lede, a }));
  expect('order', 'Continue goes on to The Void, and from there straight into the first room, with its kind above its title',
    b.id === 'void' && b.title === await w('void.title') && b.top === await w('void.kind') && b.button === await w('room.next')
    && c.phase === 'play' && c.id === first.id && c.top === first.kind && c.title === first.title, JSON.stringify({ b, c }));
  await p.reload(); await p.waitForTimeout(300);                        // the page reloads part way through: the title offers to pick the game up
  const pick = await g.txt('#resume');
  await p.click('#resume'); await p.waitForTimeout(80);
  const c2 = await look();
  expect('order', 'after a reload, the title offers to pick the game up at the room it was in, and does',
    pick === await w('title.resume', { room: first.title }) && c2.phase === 'play' && c2.id === first.id, JSON.stringify({ pick, c2 }));

  await g.jump('stash');
  for (let i = 0; i < 3 && !(await p.$('#next')); i++){ const box = await p.$('.giftbtn[data-i]'); if (box) await box.click(); await p.waitForTimeout(60); }
  const d = await look();
  await p.click('#next'); await p.waitForTimeout(80);
  const le0 = await look();
  await PLAYERS.rescue(g);                                            // Both Hands: let go of the envelope and pull them up
  const le = Object.assign(await look(), { top: le0.top, title: le0.title, id: le0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const gr0 = await look();
  await PLAYERS.makeup(g);                                            // the Green Room: powder him back in
  const gr = Object.assign(await look(), { top: gr0.top, title: gr0.title, id: gr0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const sp0 = await look();
  await PLAYERS.speech(g);                                            // The Speech: cut it down and read it
  const sp = Object.assign(await look(), { top: sp0.top, title: sp0.title, id: sp0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const wi0 = await look();
  await PLAYERS.lights(g);                                            // The Wings: light the row
  const wi = Object.assign(await look(), { top: wi0.top, title: wi0.title, id: wi0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const e0 = await look();
  await PLAYERS.finale(g, {}, {});                                   // The Finale has one question to answer first
  const e = Object.assign(await look(), { top: e0.top, title: e0.title, id: e0.id });
  await p.click('#next'); await p.waitForTimeout(80);
  const fr0 = await look();
  await PLAYERS.frost(g);                                             // The Window: wipe the frost and look in
  const fr = Object.assign(await look(), { top: fr0.top, title: fr0.title, id: fr0.id });
  await p.click('#next'); await p.waitForTimeout(1600);               // Knock: the ending opens after three knocks
  const end = await g.phase();
  expect('order', 'the Stash leads into Both Hands, then the Green Room, The Speech, The Wings, The Finale and The Window, and The Window into the ending',
    d.id === 'stash' && d.button === await w('room.next') && le.id === 'ledge' && le.title === await w('ledge.title') && le.button === await w('room.next') && gr.id === 'greenroom' && gr.title === await w('greenroom.title') && gr.button === await w('room.next') && sp.id === 'speech' && sp.title === await w('speech.title') && sp.button === await w('room.next') && wi.id === 'wings' && wi.title === await w('wings.title') && wi.button === await w('room.next') && e.id === 'finale' && e.top === await w('finale.kind') && e.title === await w('finale.title')
    && e.button === await w('room.next') && fr.id === 'frost' && fr.title === await w('frost.title') && fr.button === await w('room.last') && end === 'win', JSON.stringify({ d, le, gr, sp, wi, e, fr, end }));
  await p.click('#again'); await p.waitForTimeout(80);
  const f = await look();
  expect('order', 'Play again starts over at Previously on Friendsmas', f.phase === 'play' && f.id === 'previously', JSON.stringify(f));

  await p.keyboard.press('Backquote'); await p.waitForTimeout(80);
  const list = await p.evaluate(() => ({ order: [...document.querySelectorAll('.dbg__grid')[0].querySelectorAll('.dbg__room')].map(b => b.dataset.room),
    want: ROOMS.map(t => t.id), numbered: [...document.querySelectorAll('.dbg__room')].filter(b => /^\d+ · /.test(b.textContent)).length,
    ending: (document.querySelector('.dbg__room[data-room="ending"]') || {}).textContent }));
  expect('order', 'the room select lists the main path in order, with no turn numbers, and the ending by its name',
    JSON.stringify(list.order) === JSON.stringify(list.want) && !list.numbered && list.ending === await w('ending.title'), JSON.stringify(list));
  await g.jump('void'); await p.waitForTimeout(60);
  await p.keyboard.press('Backquote'); await p.waitForTimeout(80);
  const back = await g.txt('#dbgback');
  await p.click('#dbgback'); await p.waitForTimeout(80);
  const again = await look();
  expect('order', 'opened from a room, the room select offers to go back to it by name, and does', back === 'Back to ' + await w('void.title') && again.id === 'void' && again.phase === 'play', JSON.stringify({ back, again }));
  expect('order', 'no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- rooms */
async function checkRooms(browser){
  const g = await open(browser, { random: 0.5 }), p = g.page;
  await p.click('#todebug'); await p.waitForTimeout(150);
  const rooms = await p.evaluate(() => [...document.querySelectorAll('.dbg__room')].map(b => ({ id: b.dataset.room, label: b.textContent })));
  expect('rooms', `the room select lists ${rooms.length} rooms, each with its own id`, rooms.length && rooms.every(r => r.id) && new Set(rooms.map(r => r.id)).size === rooms.length, JSON.stringify(rooms));
  const bad = [];
  for (const r of rooms){
    const before = g.problems.length;
    try {
      await g.jump(r.id);
      const phase = await g.phase(), want = { arena: 'arena', ending: 'win', title: 'title' }[r.id] || 'play';
      if (phase !== want) bad.push(`${r.id}: opened as ${phase}, not ${want}`);
      if (/dead end/.test(r.label) && !(await p.$('#back'))) bad.push(`${r.id}: no way back out`);
    } catch (e) { bad.push(`${r.id}: ${e.message.split('\n')[0]}`); }
    if (g.problems.length > before) bad.push(`${r.id}: ${g.problems.slice(before).join(' / ')}`);
  }
  expect('rooms', 'every room opens without errors, and the ` key comes back each time', !bad.length, bad.join('\n'));
  await g.jump('alley', { buddy: 'pigeon', bag: 'all' });
  const st = await p.evaluate(() => ({ buddy: S.buddy, items: S.items.length, all: Object.keys(ITEMS).length, hud: !!document.querySelector('#hud .hearts') }));
  expect('rooms', 'arriving with a companion and every item works, and the top bar shows no hearts', st.buddy === 'pigeon' && st.items === st.all && !st.hud, JSON.stringify(st));
  await g.jump('arena'); await p.waitForTimeout(400);
  const x0 = await p.evaluate(() => arenaDebug.player.x);
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(450); await p.keyboard.up('ArrowRight');
  const x1 = await p.evaluate(() => arenaDebug.player.x);
  expect('rooms', 'in the Controller Room the arrow keys move the fighter', x1 > x0 + 20, `x ${Math.round(x0)} -> ${Math.round(x1)}`);
  await p.keyboard.press('Backquote'); await p.waitForTimeout(100); await p.click('#dbgoff'); await p.waitForTimeout(100);
  const off = await p.evaluate(() => ({ phase: S.phase, debug: !!S.debug, tabHidden: document.getElementById('dbgtab').hidden }));
  expect('rooms', 'turning debug off goes back to the title and hides the Rooms tab', off.phase === 'title' && !off.debug && off.tabHidden, JSON.stringify(off));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- edit */
async function checkEdit(browser){
  const home = path.dirname(GAME);
  const lines = fs.readFileSync(path.join(home, 'script.js'), 'utf8').split('\n');   // the words
  const page = fs.readFileSync(GAME, 'utf8').split('\n');                           // the code, for the Trivia Room's picture setting
  const find = (sec, key) => {                      // every "key:" line in [sec] of the script
    let i = lines.findIndex(l => l.trim().toLowerCase() === `[${sec}]`);
    if (i < 0) throw new Error(`no [${sec}] in the script`);
    const out = [], re = new RegExp(`^\\s*${key.replace(/\./g, '\\.')}\\s*:`, 'i');
    for (i++; i < lines.length && !/^\s*\[/.test(lines[i]) && !/^`/.test(lines[i]); i++) if (re.test(lines[i])) out.push(i);
    if (!out.length) throw new Error(`no ${key}: line in [${sec}]`);
    return out;
  };
  const value = i => lines[i].slice(lines[i].indexOf(':') + 1).trim();

  const [ti] = find('snowman', 'title'), title = value(ti) + ', Again';
  lines[ti] = 'title: ' + title;                                            // rename a room
  const opts = find('triviaroom', 'option').slice(0, 4), was = opts.findIndex(i => value(i).startsWith('*')), now = (was + 1) % opts.length;
  lines[opts[was]] = 'option: ' + value(opts[was]).slice(1); lines[opts[now]] = 'option: *' + value(opts[now]);   // move the star
  const win = value(find('triviaroom', 'right')[0]).replace(/^[a-z]+(\.[a-z]+)?:\s*/, '');   // the words, without who says them
  const wrong = find('triviaroom', 'wrong');                               // add a question, right after the first one
  lines[wrong[0]] += '\nquestion: What falls in winter?\noption: Leaves\noption: *Snow\nright: "Snow. Obviously."\nwrong: "Snow, friend."';
  const [wi] = find('shed', 'window'); lines[wi] = '';                     // delete a line
  const [ci] = find('shed', 'crate.again'), crate = value(ci); lines[ci] = 'crate.again:    ' + crate + '   ';   // sloppy spacing
  const scene = lines.findIndex(l => l.trim() === '[rooftop.scene]');      // capitals, and a new first line
  lines[scene] = '[Rooftop.Scene]\nnarrator: A brand new opening line.';
  const [li] = find('waiting', 'look'), look = value(li);                  // a capital key
  lines[li] = 'Look: ' + look;
  const talk = find('triviaroom', 'talk');                                 // an extra line on the end of a list
  lines[talk[talk.length - 1]] += '\ntalk: One more line, just for the check.';
  const [ni] = find('voices', 'joy'); lines[ni] = 'joy: Hinata';           // rename the speaker
  const [di] = find('shed', 'door'), door = value(di); lines[di] = 'door: regis.thinks: ' + door;   // say who is talking
  const [vi] = find('voices', 'regis.thinks'), thinking = value(vi);
  const bg = page.findIndex(l => /id: 'triviaroom',.*background: ''/.test(l));    // give the Trivia Room a picture
  if (bg < 0) throw new Error("no background: '' on the triviaroom room");
  page[bg] = page[bg].replace("background: ''", "background: 'trivia-room.png'");
  // the edited game goes in a folder of its own, with the same library and pictures
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'final-answer-edited-')), file = path.join(dir, 'index.html');
  fs.writeFileSync(file, page.join('\n'));
  fs.writeFileSync(path.join(dir, 'script.js'), lines.join('\n'));
  for (const sub of ['lib', 'art']) fs.cpSync(path.join(home, sub), path.join(dir, sub), { recursive: true });

  const g = await open(browser, { file, still: true }), p = g.page;
  const say = () => g.txt('#dialog');
  await g.jump('snowman');
  expect('edit', 'a renamed room shows its new title', (await g.txt('#roomtitle')) === title, await g.txt('#roomtitle'));
  await g.jump('triviaroom');
  expect('edit', "a room's background setting shows its picture", await p.$('#scene img.bgimg[src="trivia-room.png"]'), await p.evaluate(() => document.getElementById('scene').innerHTML.slice(0, 200)));
  for (let n = 0; n < 10 && await p.$('#more'); n++) await p.click('#more');   // through the talk to the question
  expect('edit', 'a line added to the end of a list plays last, here beside the question',
    (await g.txt('#dialog .dialog__words')) === 'One more line, just for the check.', await say());
  await p.keyboard.press(String(now + 1));
  expect('edit', 'moving the * changes the right answer', (await g.txt('#dialog .dialog__words')).startsWith(win), await say());
  expect('edit', 'an added question block is asked next', (await say()).includes('What falls in winter?') && (await g.txt('#controls')).includes('Leaves'), await say());
  await p.keyboard.press('2');
  expect('edit', '...with its own answers and lines', (await say()).startsWith('"Snow. Obviously."'), await say());
  await g.jump('shed');
  await p.click('[data-hot="window"]'); await p.waitForTimeout(50);
  expect('edit', 'a deleted line shows its name in brackets', (await say()) === '[shed.window]', await say());
  expect('edit', '...and warns in the console', g.problems.some(w => w.includes('Missing script line: shed.window')), g.problems.join(' / '));
  await p.click('[data-hot="crate"]'); await p.click('[data-hot="crate"]'); await p.waitForTimeout(50);
  expect('edit', 'spaces around a line do not matter', (await say()) === crate, await say());
  await p.click('[data-hot="door"]'); await p.waitForTimeout(50);
  const voiced = await p.evaluate(() => { const d = document.getElementById('dialog'), q = s => (d.querySelector(s) || {}).textContent || ''; return { who: q('.dialog__who'), words: q('.dialog__words'), voice: d.dataset.voice, how: d.dataset.how }; });
  expect('edit', "a name from [voices] at the start of a line shows that voice's name tag over the words",
    voiced.who === thinking && voiced.words === door && voiced.voice === 'regis' && voiced.how === 'thinks', JSON.stringify(voiced));
  await g.jump('rooftop'); await p.waitForTimeout(250);
  expect('edit', 'section names ignore capitals, and a new first line plays first', (await g.txt('#vntext')) === 'A brand new opening line.', await g.txt('#vntext'));
  for (let i = 0; i < 10 && (await g.txt('#vnname')) !== 'Hinata'; i++){ await p.click('#vnbox'); await p.waitForTimeout(80); }   // past Regis's own lines to Joy's first
  expect('edit', 'a renamed speaker shows on her name tag', (await g.txt('#vnname')) === 'Hinata', await g.txt('#vnname'));
  await g.jump('waiting'); await p.waitForTimeout(50);
  expect('edit', 'line names ignore capitals', (await say()) === look, await say());
  const other = g.problems.filter(w => !w.includes('shed.window') && !w.includes('trivia-room.png'));
  expect('edit', 'no other errors or warnings', !other.length, other.join('\n'));
  await g.ctx.close();

  // give the narrator a name, and every line with no voice shows it
  const [na] = find('voices', 'narrator'); lines[na] = 'narrator: The Spirit of Christmas';
  fs.writeFileSync(path.join(dir, 'script.js'), lines.join('\n'));
  const n = await open(browser, { file, still: true });
  await n.jump('shed');
  expect('edit', 'naming the narrator in [voices] puts that name over every line with no voice', (await n.txt('#dialog .dialog__who')) === 'The Spirit of Christmas', await n.txt('#dialog'));
  await n.ctx.close();
  fs.rmSync(dir, { recursive: true, force: true });
}

/* ---------------------------------------------------------------- castle */
async function checkCastle(browser){
  const g = await open(browser, { random: 0.5 }), p = g.page;
  await g.jump('playroom'); await p.waitForTimeout(300);
  const before = await p.evaluate(() => castleDebug.blocks());
  await p.evaluate(() => castleDebug.wakeAll()); await p.waitForTimeout(3000);
  const awake = await p.evaluate(() => castleDebug.blocks());
  const drift = Math.max(...before.map((b, i) => Math.hypot(b[0] - awake[i][0], b[1] - awake[i][1], b[2] - awake[i][2])));
  expect('castle', `both castles stand on their own with every block awake (${before.length} bodies)`, drift < 0.05, 'moved ' + drift.toFixed(3));
  await p.evaluate(() => { castleDebug.speed = 6; castleDebug.shoot(castleDebug.solve(0.3)); });
  for (let i = 0; i < 150 && await p.evaluate(() => castleDebug.state === 'flight'); i++) await p.waitForTimeout(100);
  const hit = await p.evaluate(() => castleDebug.blocks());
  const moved = awake.filter((b, i) => Math.hypot(b[0] - hit[i][0], b[1] - hit[i][1], b[2] - hit[i][2]) > 0.3).length;
  const turn = await p.evaluate(() => ({ state: castleDebug.state, round: castleDebug.round }));
  expect('castle', `a shot at the kid's castle knocks blocks loose (${moved}), then the kid takes a turn`, moved > 0 && turn.state === 'kid' && turn.round === 1, JSON.stringify(turn));
  for (let i = 0; i < 600 && !(await p.$('#next')); i++){
    if (await p.evaluate(() => castleDebug.state === 'aim')) await p.evaluate(() => castleDebug.shoot(castleDebug.solve(0.6)));
    await p.waitForTimeout(100);
  }
  const done = await p.evaluate(() => ({ state: castleDebug.state, round: castleDebug.round, next: !!document.getElementById('next') }));
  expect('castle', `the battle ends with a result and a Next button (round ${done.round})`, done.state === 'over' && done.next, JSON.stringify(done));
  const seen = g.problems.length;
  for (let i = 0; i < 18; i++) await g.jump('playroom');
  expect('castle', 'opening the room 18 times in a row hands each 3D context back', g.problems.length === seen, g.problems.slice(seen).join('\n'));
  expect('castle', 'no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- fling */
async function checkFling(browser){
  const g = await open(browser, { random: 0.5 }), p = g.page;
  const st = () => p.evaluate(() => ({ state: flingDebug.state, used: flingDebug.used, standing: flingDebug.standing }));
  const waitShot = async () => { for (let i = 0; i < 150 && (await st()).state === 'flight'; i++) await p.waitForTimeout(100); return st(); };
  await g.jump('snowfort'); await p.waitForTimeout(300);
  const before = await p.evaluate(() => flingDebug.things());
  await p.evaluate(() => flingDebug.wakeAll()); await p.waitForTimeout(3000);
  const awake = await p.evaluate(() => flingDebug.things());
  const drift = Math.max(...before.map((b, i) => awake[i] ? Math.hypot(b[1] - awake[i][1], b[2] - awake[i][2]) : 99));
  expect('fling', `the fort stands on its own with every piece awake (${before.length} pieces, ${(await st()).standing} snowmen)`,
    drift < 0.05 && awake.length === before.length, 'moved ' + drift.toFixed(3));
  await p.evaluate(() => { flingDebug.speed = 6; if (document.activeElement) document.activeElement.blur(); });
  await p.keyboard.down('Space'); await p.waitForTimeout(400);
  const charging = await p.evaluate(() => document.getElementById('fpow').style.width);
  await p.keyboard.up('Space');
  const fired = (await st()).state;
  const one = await waitShot(), said = await g.txt('#dialog');
  expect('fling', `holding Space fills the power bar (${charging}) and letting go flings a fruitcake, then the next one is ready`,
    parseInt(charging) > 0 && fired === 'flight' && one.state === 'aim' && one.used === 1 && /Next fruitcake/.test(said), JSON.stringify({ charging, fired, one, said }));
  const box = await p.locator('#flingview').boundingBox(), x = box.x + box.width / 2, y = box.y + box.height / 2;
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - box.width * 0.12, y + box.width * 0.1, { steps: 5 });
  const pulling = await p.evaluate(() => document.getElementById('flingview').classList.contains('pulling'));
  await p.mouse.up();
  const dragged = (await st()).state, two = await waitShot();
  expect('fling', 'dragging back on the picture and letting go flings a fruitcake', pulling && dragged === 'flight' && two.used === 2, JSON.stringify({ pulling, dragged, two }));
  await p.evaluate(() => { flingDebug.speed = 8; });
  for (let i = 0; i < 300 && !(await p.$('#next')); i++){
    if ((await st()).state === 'aim') await p.evaluate(() => flingDebug.shoot(flingDebug.solve(0, 0.45) || flingDebug.solve(0, 0.8)));
    await p.waitForTimeout(100);
  }
  const end = await p.evaluate(() => ({ result: flingDebug.result, used: flingDebug.used, standing: flingDebug.standing, mitten: S.items.includes('mitten'), next: !!document.getElementById('next') }));
  const paid = end.result === 'win' ? end.standing === 0 && end.mitten : end.used === 4 && end.standing > 0;   // losing costs nothing
  expect('fling', `the turn ends with a Next button, a ${end.result} after ${end.used} fruitcakes, with its prize or cost`, end.next && paid, JSON.stringify(end));
  await p.evaluate(() => { window.oldFling = flingDebug; });
  for (let i = 0; i < 6; i++) await g.jump('snowfort');
  await g.jump('pond');
  const gone = await p.evaluate(() => window.oldFling.live === false && flingDebug.live === false);
  expect('fling', 'leaving the room lets go of it each time', gone, 'a room was still live after leaving');
  expect('fling', 'no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- jungle */
async function checkJungle(browser){
  const state = p => p.evaluate(() => ({ scene: jungleDebug.scene, step: jungleDebug.step, statue: jungleDebug.statue, jaguar: jungleDebug.jaguar,
    bag: S.items.slice(), said: document.getElementById('dialog').textContent.replace(/\s+/g, ' ').trim(),
    title: document.getElementById('roomtitle').textContent,
    spots: [...document.querySelectorAll('.jungle__hot')].filter(b => !b.hidden).length,
    buttons: [...document.querySelectorAll('#controls button')].map(b => b.dataset.k || b.id) }));
  const drawn = p => p.evaluate(() => { const d = document.getElementById('jover').getContext('2d').getImageData(0, 0, 960, 540).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; });
  for (const [kind, viewport] of [['laptop', { width: 1280, height: 720 }], ['phone', { width: 390, height: 844 }]]){
    const g = await open(browser, { viewport }), p = g.page;
    const say = k => p.evaluate(x => words(x), k);
    await g.jump('jungle'); await p.waitForTimeout(400);
    const top = await g.txt('.stage--jungle .eyebrow');
    const cover = await p.evaluate(() => { const r = document.getElementById('jframe').getBoundingClientRect(); return r.left <= 0.5 && r.top <= 0.5 && r.right >= innerWidth - 0.5 && r.bottom >= innerHeight - 0.5; });
    expect('jungle', `${kind}: the picture fills the window, with the room's kind above its title`, cover && top === await say('jungle.kind'), top);
    if (kind === 'laptop'){
      const a = await p.evaluate(() => document.getElementById('jart').toDataURL()); await p.waitForTimeout(300);
      expect('jungle', 'the jungle keeps moving', a !== await p.evaluate(() => document.getElementById('jart').toDataURL()), 'two frames 300 ms apart were the same');
      const said = [];
      for (const id of ['macaw', 'vine', 'idol']){
        const b = await (await p.$(`.jungle__hot[data-hot="${id}"]`)).boundingBox();
        await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(60);
        const lit = await p.evaluate(() => ({ hot: jungleDebug.hot, tag: document.getElementById('jtag').hidden ? '' : document.getElementById('jtag').textContent }));
        const name = await say(`jungle.${id}.name`);
        if (id === 'idol'){ said.push(lit.hot === id && lit.tag === name ? id : `${id} (${JSON.stringify(lit)})`); break; }   // clicking the statue takes it, below
        await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(60);
        const line = await g.txt('#dialog'), want = await say('jungle.' + id);
        said.push(lit.hot === id && lit.tag === name && line === want ? id : `${id} (${JSON.stringify(lit)}, said "${line.slice(0, 40)}")`);
      }
      expect('jungle', 'pointing at each spot lights it up with its name, and clicking the macaw or the vine says its line', said.every(x => !x.includes('(')), said.join(', '));
      await p.mouse.move(5, 5);
      await p.focus('.jungle__hot[data-hot="idol"]'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
      const kb = await p.evaluate(() => ({ hot: jungleDebug.hot, focus: document.activeElement.dataset.hot, said: document.getElementById('dialog').textContent.trim() }));
      expect('jungle', 'Tab moves between the spots and Enter says the line', kb.hot === 'vine' && kb.focus === 'vine' && kb.said === await say('jungle.vine'), JSON.stringify(kb));

      // the statue: take it, then wait for what is coming
      await p.click('.jungle__hot[data-hot="idol"]'); await p.waitForTimeout(80);
      let s = await state(p);
      const chip = await g.txt('#hud'), monkey = await say('items.monkey');
      expect('jungle', 'clicking the statue takes it: gone from the altar, in the bag, the spots put away, and the run-or-wait question asked',
        !s.statue && s.bag.includes('monkey') && chip.includes(monkey) && !s.spots && s.said === await say('jungle.take') &&
        JSON.stringify(s.buttons) === '["run","wait"]' && (await g.txt('#controls')).includes(await say('jungle.run')) && (await g.txt('#controls')).includes(await say('jungle.wait')),
        JSON.stringify(Object.assign(s, { chip })));
      await p.keyboard.press('2');
      await p.waitForSelector('#controls [data-k="pet"]', { timeout: 5000 }).catch(() => {});
      s = await state(p);
      expect('jungle', 'pressing 2 waits: the jaguar comes out of the leaves and asks pet or leave it alone',
        s.jaguar && await drawn(p) && s.said === await say('jaguar.appear') && JSON.stringify(s.buttons) === '["pet","leave"]', JSON.stringify(s));
      const j1 = await p.evaluate(() => document.getElementById('jover').toDataURL()); await p.waitForTimeout(400);
      expect('jungle', 'the jaguar keeps wobbling', j1 !== await p.evaluate(() => document.getElementById('jover').toDataURL()), 'two frames 400 ms apart were the same');
      await p.click('#controls [data-k="pet"]'); await p.waitForTimeout(80);
      s = await state(p);
      expect('jungle', 'petting it says so and ends with a Continue button', s.said === await say('jaguar.petted') && !!(await p.$('#next')), JSON.stringify(s));
      await p.click('#next'); await p.waitForTimeout(150);
      const on = await p.evaluate(() => ({ phase: S.phase, id: (ROOMS[S.room] || {}).id, before: (ROOMS[S.room - 1] || {}).id, title: document.getElementById('roomtitle').textContent }));
      expect('jungle', 'Continue goes on to the next room on the path, the portal room', on.phase === 'play' && on.before === 'jungle' && on.id === 'portal', JSON.stringify(on));

      // the other way: run
      await g.jump('jungle'); await p.waitForTimeout(150);
      await p.click('.jungle__hot[data-hot="idol"]'); await p.waitForTimeout(80);
      await p.click('#controls [data-k="run"]');
      const mid = await p.evaluate(() => new Promise(r => setTimeout(() => r(jungleDebug.step), 250)));
      await p.waitForFunction(() => jungleDebug.step === 'end', null, { timeout: 5000 }).catch(() => {});
      s = await state(p);
      expect('jungle', 'Run fades to the lake: its title, its story and a Continue button',
        mid === 'run' && s.scene === 'lake' && s.title === await say('lake.title') && s.said === await say('lake.story') && !!(await p.$('#next')) && !(await drawn(p)), JSON.stringify(Object.assign(s, { mid })));
      const l1 = await p.evaluate(() => document.getElementById('jart').toDataURL()); await p.waitForTimeout(300);
      expect('jungle', 'the lake keeps moving after the story', l1 !== await p.evaluate(() => document.getElementById('jart').toDataURL()), 'two frames 300 ms apart were the same');

      // the room select marks the jungle, goes back to it, and opens each branch by itself
      await g.jump('jungle');
      await p.keyboard.press('Backquote'); await p.waitForTimeout(80);
      const back = await g.txt('#dbgback'), here = await g.txt('.dbg__room--here');
      await p.click('#dbgback'); await p.waitForTimeout(200);
      expect('jungle', 'the room select marks it and goes back to it', back === 'Back to The Jungle' && here === 'The Jungle' && !!(await p.$('#jart')), JSON.stringify({ back, here }));
      await g.jump('jaguar'); await p.waitForTimeout(100);
      s = await state(p);
      const jaguarAtOnce = s.jaguar && s.step === 'jaguar' && !s.statue && s.bag.includes('monkey') && JSON.stringify(s.buttons) === '["pet","leave"]';
      await p.keyboard.press('2'); await p.waitForTimeout(80);
      s = await state(p);
      expect('jungle', 'The Jaguar in the room select opens with the jaguar already there, and 2 leaves it alone', jaguarAtOnce && s.said === await say('jaguar.left') && !!(await p.$('#next')), JSON.stringify(s));
      await g.jump('lake'); await p.waitForTimeout(100);
      s = await state(p);
      expect('jungle', 'Above the Lake in the room select opens on the lake', s.scene === 'lake' && s.title === await say('lake.title') && s.said === await say('lake.story') && s.bag.includes('monkey'), JSON.stringify(s));
    } else {
      const before = await p.evaluate(() => jungleDebug.pan);
      await p.focus('.jungle__hot[data-hot="macaw"]'); await p.waitForTimeout(60);
      const b = await (await p.$('.jungle__hot[data-hot="macaw"]')).boundingBox();
      expect('jungle', 'phone: the picture opens on the statue and pans to a spot off the edge when it gets focus', before < 0 && b.x >= 0 && b.x + b.width <= 390, JSON.stringify({ before, x: Math.round(b.x) }));
      const sx = await p.evaluate(() => document.documentElement.scrollWidth);
      expect('jungle', 'phone: the page does not scroll sideways', sx <= 390, 'scrollWidth ' + sx);
      await g.jump('jaguar'); await p.waitForTimeout(100);
      const face = await p.evaluate(() => { const r = document.getElementById('jframe').getBoundingClientRect(), h = JAGUAR.head;
        return [h.x - h.rx, h.x + h.rx].map(x => Math.round(r.left + (JAGUAR_AT.x + x) / 960 * r.width)); });
      expect('jungle', 'phone: the picture turns to the jaguar, so its whole head is on screen', face[0] > 0 && face[1] < 390, 'head from x ' + face.join(' to '));
    }
    expect('jungle', `${kind}: no errors or warnings`, !g.problems.length, g.problems.join('\n'));
    await g.ctx.close();
  }
  // reduced motion: no fade and no wait
  const g = await open(browser, { still: true }), p = g.page;
  await g.jump('jungle'); await p.waitForTimeout(100);
  await p.click('.jungle__hot[data-hot="idol"]'); await p.click('#controls [data-k="wait"]'); await p.waitForTimeout(80);
  let s = await state(p);
  const now = s.jaguar && JSON.stringify(s.buttons) === '["pet","leave"]';
  await g.jump('jungle'); await p.waitForTimeout(100);
  await p.click('.jungle__hot[data-hot="idol"]'); await p.click('#controls [data-k="run"]'); await p.waitForTimeout(80);
  s = await state(p);
  expect('jungle', 'with reduced motion, the jaguar is there at once and Run goes straight to the lake', now && s.scene === 'lake' && s.step === 'end', JSON.stringify(Object.assign(s, { now })));
  expect('jungle', 'reduced motion: no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- mmo */
async function checkMmo(browser){
  const state = p => p.evaluate(() => Object.assign(mmoDebug.state, {
    said: document.getElementById('dialog').textContent.replace(/\s+/g, ' ').trim(),
    controls: [...document.querySelectorAll('#controls button')].map(b => b.textContent.replace(/\s+/g, ' ').trim()),
    friends: document.getElementById('mmofriends').textContent.replace(/\s+/g, ' ').trim(),
    scroll: document.getElementById('mmoscroll').hidden ? '' : document.getElementById('mmoscroll').textContent.replace(/\s+/g, ' ').trim() }));
  const picture = p => p.evaluate(() => document.getElementById('mmoart').toDataURL());
  for (const [kind, viewport] of [['laptop', { width: 1280, height: 720 }], ['phone', { width: 390, height: 844 }]]){
    const g = await open(browser, { viewport }), p = g.page;
    const say = (k, v) => p.evaluate(([x, w]) => words(x, w), [k, v]);
    await g.jump('mmo'); await p.waitForTimeout(400);
    const top = await g.txt('.stage--mmo .eyebrow'), sx = await p.evaluate(() => document.documentElement.scrollWidth);
    const fits = await p.evaluate(() => [document.getElementById('mmo'), ...document.querySelectorAll('#mmoinv button')]
      .every(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; }));
    expect('mmo', `${kind}: the game's window and the bag fit the screen, with no sideways scrolling, with its kind above its title`, fits && sx <= viewport.width && top === await p.evaluate(() => words('mmo.kind')), JSON.stringify({ fits, sx, top }));
    const a = await picture(p); await p.waitForTimeout(300);
    expect('mmo', `${kind}: the town keeps moving`, a !== await picture(p), 'two frames 300 ms apart were the same');
    if (kind === 'laptop'){
      // pointing at someone names the first option in the corner; a right-click lists them all
      await p.evaluate(() => mmoDebug.look(-0.9, 0.8)); await p.waitForTimeout(100);
      const s = await p.evaluate(() => mmoDebug.spot('tim')), tim = await p.evaluate(() => VOICES.tim);
      await p.mouse.move(s.x, s.y); await p.waitForTimeout(80);
      const over = await p.evaluate(() => mmoDebug.over);
      expect('mmo', 'pointing at the newbie names what a click will do, in the top corner', over === `${await say('mmo.menu.talk')} ${tim} ${await say('mmo.menu.level', { n: 3 })}`, over);
      await p.mouse.click(s.x, s.y, { button: 'right' }); await p.waitForTimeout(80);
      const menu = await p.evaluate(() => [...document.querySelectorAll('#mmomenu .mmo__mopt')].map(b => b.textContent));
      await p.keyboard.press('Escape');
      const shut = await p.evaluate(() => document.getElementById('mmomenu').hidden);
      expect('mmo', 'a right-click opens Choose Option with every option and Cancel, and Escape shuts it',
        menu.length === 5 && menu[0] === over && menu[4] === await say('mmo.menu.cancel') && shut, JSON.stringify({ menu, shut }));
      // the whole quest by mouse and keyboard, four times as fast
      await p.evaluate(() => { mmoDebug.speed = 4; });
      await p.mouse.click(s.x, s.y);
      await p.waitForFunction(() => mmoDebug.state.asked, null, { timeout: 8000 });
      await p.waitForTimeout(900);
      let st = await state(p);
      expect('mmo', 'clicking the newbie walks over to him: he asks for a fire, and the next line says how', st.said === await say('mmo.tim.how'), st.said);
      await p.focus('[data-hot="tree1"]'); await p.keyboard.press('Enter');
      await p.waitForFunction(() => mmoDebug.state.bag.includes('logs'), null, { timeout: 8000 });
      st = await state(p);
      expect('mmo', 'Enter on one of his trees chops it, and the logs go in the bag', st.bag.join() === 'cracker,axe,tinderbox,logs', JSON.stringify(st));
      await p.click('#mmoinv button[data-i="3"]');
      await p.waitForFunction(() => mmoDebug.state.warm, null, { timeout: 12000 });
      await p.waitForTimeout(900);
      st = await state(p);
      expect('mmo', 'clicking the logs lights them, and the newbie comes over to the fire', st.fires === 1 && st.bag.join() === 'cracker,axe,tinderbox' && st.said === await say('mmo.tim.hint'), JSON.stringify(st));
      await p.click('#mmoinv button[data-i="0"]');
      const t2 = await p.evaluate(() => mmoDebug.spot('tim'));
      await p.mouse.move(t2.x, t2.y); await p.waitForTimeout(80);
      const use = await p.evaluate(() => [mmoDebug.state.using, mmoDebug.over]);
      await p.mouse.click(t2.x, t2.y);
      await p.waitForFunction(() => document.querySelectorAll('#controls .mmo__opt').length === 2, null, { timeout: 12000 });
      st = await state(p);
      expect('mmo', 'click the cracker, then him: you pull it together, he gets a party hat and offers it to you',
        use[0] === 'cracker' && use[1].startsWith(`${await say('mmo.menu.use')} ${await say('mmo.cracker')} -> ${tim}`) && st.pulled && st.hat === 'tim' && !st.bag.includes('cracker') &&
        st.controls.join('|') === `1${await say('mmo.keep')}|2${await say('mmo.take')}`, JSON.stringify(Object.assign(st, { use })));
      await p.keyboard.press('1');
      await p.waitForSelector('#next', { timeout: 12000 });
      st = await state(p);
      expect('mmo', 'pressing 1 lets him keep it: he goes on your friends list, the quest scroll shows, and a Continue button',
        st.friend && st.friends.includes(tim) && st.scroll.includes(await say('mmo.quest.done')) && st.said.startsWith(await say('mmo.kept.end')), JSON.stringify(st));
      await p.click('#next'); await p.waitForTimeout(100);
      const [on, after] = await p.evaluate(() => [S.phase + ' ' + (ROOMS[S.room] || {}).id + ' ' + S.mmo, ROOMS[ROOMS.findIndex(r => r.id === 'mmo') + 1].id]);
      expect('mmo', 'Continue goes on to the next room, and the game remembers he let the newbie keep the hat', on === `play ${after} keep`, on);
    }
    expect('mmo', `${kind}: no errors or warnings`, !g.problems.length, g.problems.join('\n'));
    await g.ctx.close();
  }
  // reduced motion: walking and chopping happen at once. Take the hat this time, then try the Wilderness
  const g = await open(browser, { still: true }), p = g.page;
  const say = (k, v) => p.evaluate(([x, w]) => words(x, w), [k, v]);
  const hot = async id => { await p.focus(`[data-hot="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(40); };
  const slot = async i => { await p.focus(`#mmoinv button[data-i="${i}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(40); };
  await g.jump('mmo'); await p.waitForTimeout(150);
  await hot('tim'); await hot('tree1'); await slot(3); await slot(0); await hot('tim');
  let st = await state(p);
  const offered = st.controls.length === 2;
  await p.keyboard.press('2'); await p.waitForTimeout(60);
  st = await state(p);
  const bag = await p.evaluate(() => S.items.slice());
  expect('mmo', 'with reduced motion the quest runs at once by keyboard alone, and taking the hat puts it on you and in the bag',
    offered && st.done && st.hat === 'you' && bag.includes('partyhat') && st.said.startsWith(await say('mmo.took.end')) && !!(await p.$('#next')), JSON.stringify(Object.assign(st, { offered, bag })));
  await g.jump('mmo'); await p.waitForTimeout(100);
  await hot('ditch');
  st = await state(p);
  const warned = st.said === await say('mmo.wild.warn') && st.controls.length === 2;
  await p.keyboard.press('1'); await p.waitForTimeout(60);
  st = await state(p);
  expect('mmo', 'crossing the ditch warns first; going on gets you killed, and you wake by the Christmas tree',
    warned && !st.wild && st.me.join() === '13,15' && st.said.startsWith(await say('mmo.dead')), JSON.stringify(Object.assign(st, { warned })));
  expect('mmo', 'reduced motion: no errors or warnings', !g.problems.length, g.problems.join('\n'));
  await g.ctx.close();
}

/* ---------------------------------------------------------------- map */
async function checkMap(){
  const { promisify } = require('util'), run = promisify(require('child_process').execFile);
  const { stdout } = await run(process.execPath, [path.join(__dirname, 'pathmap.js'), GAME], { encoding: 'utf8' });
  expect('map', 'the path map shows every room the game has, by its current name', /The board already matches the game\./.test(stdout),
    stdout.trim() + '\nSync the map to fix this: see dev/README.md.');
}

/* ---------------------------------------------------------------- run */
(async () => {
  if (!fs.existsSync(GAME)){ console.error('No game at ' + GAME); process.exit(2); }
  const browser = await playwright().chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  const ALL = { script: checkScript, text: checkText, play: checkPlay, dating: checkDating, diamonds: checkDiamonds, order: checkOrder, rooms: checkRooms, edit: checkEdit, castle: checkCastle, fling: checkFling, jungle: checkJungle, mmo: checkMmo, map: checkMap };
  const run = Object.keys(ALL).filter(k => !ONLY.length || ONLY.includes(k));
  const t0 = Date.now();
  await Promise.all(run.map(k => ALL[k](browser).catch(e => expect(k, 'ran to the end', false, e.stack || e.message))));
  await browser.close();
  for (const k of run) for (const r of results.filter(x => x.section === k)){
    console.log(`${k.padEnd(7)}${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`);
    if (!r.ok && r.got) console.log(r.got.split('\n').map(l => '             ' + l).join('\n'));
  }
  const failed = results.filter(r => !r.ok).length;
  console.log(`\n${failed ? `${failed} of ${results.length} checks failed` : `All ${results.length} checks passed`} in ${Math.round((Date.now() - t0) / 1000)}s.`);
  process.exit(failed ? 1 : 0);
})();
