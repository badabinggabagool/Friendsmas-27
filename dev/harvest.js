/* Visit every room, tap every spot, take every choice, and record all the text the game shows.
   check.js compares the result with baseline.txt. Rooms are found by their id in the room select
   (data-room), so renaming a room in the script does not break this. Lines starting with ~ change
   from run to run (the pond depends on timing), so they are left out of the comparison.
   Math.random is replaced by a fixed sequence that starts over at each section, from a seed made
   from the section's name, so a room added to the tour cannot change what another room rolls. */
module.exports = async function harvest(browser, file) {
  const url = 'file://' + file;
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); p.setDefaultTimeout(9000);
  await p.addInitScript(() => {
    let seed = 12345;
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    window.reseed = s => { seed = s; };
  });
  const L = [], errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (/missing|warn/i.test(m.text()) || m.type() === 'warning' || m.type() === 'error') { if (!/fonts|ERR_|Failed to load|GL Driver Message/.test(m.text())) errors.push('console: ' + m.text()); } });
  const norm = v => String(v).replace(/\s+/g, ' ').trim();
  const rec = (k, v) => L.push(`${k}: ${norm(v)}`);
  const txt = sel => p.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent : ''; }, sel);
  const all = sel => p.evaluate(s => [...document.querySelectorAll(s)].map(e => e.textContent.replace(/\s+/g, ' ').trim()).join(' | '), sel);
  const dlg = () => txt('#dialog'), ctl = () => txt('#controls');
  const snap = async tag => { rec(tag + ' title', await txt('#roomtitle')); rec(tag + ' eyebrow', await txt('#stage .eyebrow')); rec(tag + ' say', await dlg()); rec(tag + ' controls', await ctl()); rec(tag + ' scene', await txt('#scene')); };
  const phase = () => p.evaluate(() => S.phase);
  const openSelect = async () => { if (await phase() !== 'debug') { await p.keyboard.press('Backquote'); await p.waitForTimeout(80); } };
  const set = async (key, v) => p.click(`.segbtn[data-key="${key}"][data-v="${v}"]`);
  const jump = async (id, opts = {}) => {
    await openSelect();
    await set('buddy', opts.buddy || ''); await set('bag', opts.bag || 'empty');
    const b = await p.$(`.dbg__room[data-room="${id}"]`);
    if (!b) throw new Error('no room with id ' + id);
    await b.click(); await p.waitForTimeout(120);
  };
  const tap = async (id, tag) => { await p.click(`[data-hot="${id}"]`); await p.waitForTimeout(30); rec(`${tag} tap ${id}`, await dlg()); };
  const seedOf = name => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
  const section = async (name, fn) => { try { await p.evaluate(s => window.reseed(s), seedOf(name)); await fn(); } catch (e) { errors.push(`${name}: ${e.message.split('\n')[0]}`); rec(name + ' FAILED', e.message.split('\n')[0]); } };
  const hud = async tag => rec(tag + ' hud', await all('#hud .chip'));

  await p.goto(url); await p.waitForTimeout(300);
  await section('title', async () => {
    rec('title eyebrow', await txt('#stage .eyebrow')); rec('title h1', await txt('#stage h1')); rec('title lede', await txt('.lede'));
    rec('title buttons', await all('#startform button'));
    await p.click('button[type=submit]');
    await snap('previously'); await p.click('#next');               // each room leads straight into the next
    await snap('void');
    for (let i = 0; i < 12 && await p.$('.void__wisp:not([disabled])'); i++) { await p.click('.void__wisp:not([disabled])'); rec('void memory', await dlg()); rec('void count', await ctl()); }
    for (let i = 0; i < 10 && await p.$('#more'); i++) { await p.click('#more'); rec('void talk', await dlg()); }
    rec('void controls', await ctl()); await p.click('#next');
  });
  await section('snowman', async () => {
    await snap('snowman'); await p.click('#more'); rec('snowman think', await dlg()); rec('snowman options', await ctl());
    await p.keyboard.press('1'); rec('snowman money', await dlg()); rec('snowman next', await ctl()); await hud('snowman');
    await p.click('#next'); rec('after snowman', await txt('#roomtitle'));
    await jump('snowman'); await p.click('#more'); await p.keyboard.press('2'); rec('snowman love', await dlg());
    await jump('snowman'); await p.click('[data-hot=list]'); rec('snowman guest list', await dlg()); rec('snowman list label', await p.evaluate(() => document.querySelector('[data-hot=list]').getAttribute('aria-label')));
  });
  await section('pond', async () => {
    await jump('pond'); await snap('pond'); await p.click('#stop'); rec('~pond result', await dlg());
  });
  await section('snowfort', async () => {
    // shots are fast-forwarded in one go, so the same shot always ends the same way
    const shoot = s => p.evaluate(s => { const d = flingDebug; d.shoot(s.pick === undefined ? s : d.solve(s.pick, s.angle)); d.fast(12); }, s);
    for (const shots of [[{ angle: 0.5, power: 0.05 }, { angle: 0.5, power: 0.05 }, { pick: 0, angle: 0.45 }], [{ pick: 0, angle: 0.3 }], [{ pick: 1, angle: 0.6 }]]) {
      await jump('snowfort'); await p.waitForTimeout(100);
      if (shots.length > 1) await snap('snowfort');
      for (const s of shots) { await shoot(s); rec('snowfort shot', await dlg()); }
    }
    for (const [how, spare, bag] of [['win', 2, 'empty'], ['win', 1, 'all'], ['win', 0, 'all'], ['lose', 0, 'empty'], ['lose', 0, 'all']]) {
      await jump('snowfort', { bag }); await p.waitForTimeout(100);
      await p.evaluate(([h, n]) => flingDebug.finish(h, n), [how, spare]); await p.waitForSelector('#next', { timeout: 5000 });
      rec(`snowfort ${how}, ${spare} spare, bag ${bag}`, await dlg()); await hud(`snowfort ${how}`);
    }
    await jump('snowfort'); await p.evaluate(() => { S.soaked = true; show(); }); await p.waitForTimeout(100);   // after falling through the pond
    rec('snowfort story, soaked from the pond', await dlg());
  });
  await section('shed', async () => {
    await jump('shed'); await snap('shed');
    for (const id of ['window', 'door', 'crate', 'crate', 'rug', 'rug', 'door']) await tap(id, 'shed');
    rec('shed hand', await ctl()); await hud('shed');
    await p.click('#keybtn'); rec('shed key up', await dlg()); rec('shed hand2', await ctl());
    for (const id of ['window', 'plate', 'crate', 'rug', 'goose']) await tap(id, 'shed key on');   // the key, tried on the wrong things
    await p.click('#keybtn'); rec('shed key down', await dlg());
    await tap('goose', 'shed'); await tap('goose', 'shed');
    await p.click('#keybtn'); await tap('goose', 'shed key on awake'); await p.click('#keybtn');
    await tap('plate', 'shed');
    await tap('peek', 'shed'); rec('shed peek gone', String(!(await p.$('[data-hot=peek]'))));
    await p.click('#keybtn'); await tap('door', 'shed'); rec('shed end', await ctl());
  });
  await section('alley', async () => {
    await jump('alley'); await snap('alley');
    for (const id of ['train', 'escape', 'sign', 'bin', 'door', 'club', 'peek']) await tap(id, 'alley');
    await p.keyboard.press('1'); await snap('bin');
    // the bin: the eyes before and after digging, every piece of garbage, and the cat coming out
    await tap('eyes', 'bin');
    for (const id of ['paper', 'box']) await tap(id, 'bin');
    await tap('eyes', 'bin'); await hud('bin, still digging');
    await jump('bin'); for (const id of ['carton', 'ticket', 'fish']) await tap(id, 'bin');
    rec('bin end', await ctl()); await snap('bin, the cat');
    await hud('bin');
    await jump('alley'); await p.keyboard.press('2'); await snap('backroom');
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('[data-g=higher]'); rec('backroom higher', await dlg()); rec('backroom controls', await ctl()); }
    await hud('backroom');
    await jump('backroom'); for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('[data-g=lower]'); rec('backroom lower', await dlg()); }
    // played by the pigeon's tell, it's two in a row, and he knows how
    await jump('backroom');
    for (let i = 0; i < 4 && !(await p.$('#next')); i++){
      const up = await p.evaluate(() => document.querySelector('svg.room').getAttribute('aria-label').includes('tipped back'));
      await p.click(up ? '[data-g=higher]' : '[data-g=lower]');
    }
    rec('backroom, reading the hat', await dlg());
    await jump('alley'); await p.keyboard.press('3'); await snap('club'); await hud('club');
    for (const id of ['bar', 'bills', 'king']) await tap(id, 'club');
    await p.keyboard.press('1'); rec('club king', await dlg()); rec('club king controls', await ctl());
    await jump('club'); await p.keyboard.press('2'); rec('club drink', await dlg());
  });
  await section('truck', async () => {
    // every way out of the alley ends in the back of the truck, and Regis's first line says how he got in
    await jump('bin'); for (let i = 0; i < 6 && !(await p.$('#next')); i++) await p.click('.hot:not([data-hot=eyes])');
    await p.click('#next'); await snap('truck'); await hud('truck'); rec('truck controls', await ctl());
    await jump('backroom'); for (let i = 0; i < 4 && !(await p.$('#next')); i++) await p.click('[data-g=higher]');
    await p.click('#next'); rec('truck after the back room', await dlg());
    for (const [k, n] of [['king', '1'], ['drink', '2']]) { await jump('club'); await p.keyboard.press(n); await p.click('#next'); rec(`truck after the ${k}`, await dlg()); }
    await jump('truck', { buddy: 'cat' }); rec('truck from the room select, with the cat', await dlg());
    // tapping around while it drives, the crates twice, and the cat
    for (const id of ['door', 'bulb', 'photo', 'clipboard', 'crates', 'crates', 'buddy']) await tap(id, 'truck');
    await jump('truck', { buddy: 'pigeon' }); await tap('buddy', 'truck, with the pigeon');
    await p.click('#truckwait'); rec('truck arrive', await dlg()); rec('truck arrive controls', await ctl());
    await p.click('#next'); rec('after truck', await txt('#roomtitle')); rec('after truck eyebrow', await txt('#stage .eyebrow'));
  });
  await section('jungle', async () => {
    // the tour runs with reduced motion, so the jaguar shows up at once and Run goes straight to the lake
    await jump('jungle'); await p.waitForTimeout(150); await snap('jungle');
    for (const id of ['macaw', 'vine']){
      await p.focus(`.jungle__hot[data-hot="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
      rec(`jungle ${id}`, (await txt('#jtag')) + ' | ' + (await dlg()));
    }
    // tapped again, the macaw repeats what Regis said in the truck, then asks the show's question
    for (let i = 2; i <= 3; i++){ await p.click('.jungle__hot[data-hot="macaw"]'); rec('jungle macaw tap ' + i + ', no truck', await dlg()); }
    for (const how of ['bin', 'door', 'king', 'drink']){
      await jump('jungle'); await p.waitForTimeout(60); await p.evaluate(h => { S.truck = h; }, how);
      for (let i = 1; i <= 4; i++){ await p.click('.jungle__hot[data-hot="macaw"]'); if (i > 1) rec('jungle macaw tap ' + i + ', truck ' + how, await dlg()); }
    }
    await jump('jungle'); await p.waitForTimeout(100);
    await p.focus('.jungle__hot[data-hot="idol"]'); rec('jungle idol', await txt('#jtag'));
    await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    rec('jungle take', await dlg()); rec('jungle take controls', await ctl()); await hud('jungle take');
    await p.keyboard.press('2'); await p.waitForTimeout(60); await snap('jaguar');
    await p.keyboard.press('1'); await p.waitForTimeout(60); rec('jaguar pet', await dlg()); rec('jaguar pet controls', await ctl());
    await jump('jaguar'); await p.waitForTimeout(100); await snap('jaguar room');
    await p.keyboard.press('2'); await p.waitForTimeout(60); rec('jaguar leave', await dlg()); rec('jaguar leave controls', await ctl());
    // looked at the vine first: a third button, and the vine doesn't hold
    await jump('jungle'); await p.waitForTimeout(100);
    await p.click('.jungle__hot[data-hot="vine"]'); await p.click('.jungle__hot[data-hot="idol"]'); await p.waitForTimeout(60);
    rec('jungle take, looked at the vine, controls', await ctl());
    await p.keyboard.press('3'); await p.waitForTimeout(60); rec('jungle climb', await dlg()); rec('jungle climb controls', await ctl());
    await jump('jungle'); await p.waitForTimeout(100);
    await p.click('.jungle__hot[data-hot="idol"]'); await p.keyboard.press('1'); await p.waitForTimeout(60);
    await snap('lake'); await hud('lake');
    await jump('lake'); await p.waitForTimeout(100); await snap('lake room');
    await p.click('#next'); rec('after jungle', await txt('#roomtitle'));   // each ending's stone ring leads on to the portal room
  });
  await section('portal', async () => {
    await jump('portal'); await snap('portal');
    await tap('portal', 'portal'); await tap('vault', 'portal'); await tap('peek', 'portal');
    for (const id of ['kitchen', 'cave', 'roof', 'waiting', 'party', 'laundro']) { await tap(id, 'portal'); }
    rec('portal tuned controls', await ctl());
    await p.click('#enter'); await snap('laundro-from-hub');
    await p.click('#back'); rec('portal back', await dlg()); rec('portal back controls', await ctl());
    await tap('laundro', 'portal crossed');
    await jump('portal', { buddy: 'cat' }); rec('portal cat arrive', await dlg());
    await jump('portal.again'); await snap('portal2'); await tap('kitchen', 'portal2'); await tap('vault', 'portal2');
  });
  // the places behind the portal: one look each; a dead end then leads back out, its rune crossed out
  for (const id of ['kitchen', 'cave', 'roof', 'waiting', 'party', 'laundro']) {
    await section(id, async () => {
      await jump(id); await snap(id);
      if (id === 'waiting') rec('waiting room, the ticket goes in the bag', await p.evaluate(() => S.items.join(', ')));
      if (await p.$('#back')) { await p.click('#back'); rec(id + ' back', await dlg()); rec(id + ' back controls', await ctl()); await tap(id, id + ' crossed'); }
    });
  }
  for (const [n, buddy] of [[0, ''], [1, 'cat'], [2, 'pigeon']]) {
    await section('dating' + n, async () => {
      await jump('rooftop', { buddy }); await p.waitForTimeout(200);
      rec('vn pills', await all('.vn__pill'));
      for (let i = 0; i < 14 && !(await p.$('#vnchoices:not([hidden]) .vn__choice')); i++) { rec('vn line', (await txt('#vnname')) + ' :: ' + (await txt('#vntext')) + ' :: ' + await p.evaluate(() => document.getElementById('vnart').dataset.face)); await p.click('#vnbox'); }
      rec('vn choices', await all('.vn__choice'));
      await p.click(`.vn__choice[data-n="${n}"]`); rec('vn reply', (await txt('#vnname')) + ' :: ' + (await txt('#vntext'))); rec('vn love', await txt('#vnlove'));
      for (let i = 0; i < 40 && !(await p.$('#vnend')); i++){          // then the first answer every time, to the end
        if (await p.$('#vnchoices:not([hidden]) .vn__choice')){ rec('vn choices', await all('.vn__choice')); await p.click('.vn__choice[data-n="0"]'); continue; }
        await p.click('#vnbox'); rec('vn line', (await txt('#vnname')) + ' :: ' + (await txt('#vntext')));
      }
      rec('vn love', await txt('#vnlove')); rec('vn end', await all('.vn__choice'));
    });
  }
  await section('triviaroom', async () => {
    await jump('triviaroom'); await snap('triviaroom');
    for (let i = 0; i < 10 && await p.$('#more'); i++) { await p.click('#more'); rec('triviaroom talk', await dlg()); }
    rec('triviaroom options', await ctl());
    await p.keyboard.press('2'); rec('triviaroom right', await dlg());
    await jump('triviaroom'); for (let i = 0; i < 10 && await p.$('#more'); i++) await p.click('#more');
    await p.keyboard.press('1'); rec('triviaroom wrong', await dlg());
  });
  await section('commercial', async () => {
    // the ad, one tap at a time, with the golden monkey statue in the bag and then without
    for (const bag of ['all', 'empty']){
      await jump('commercial', { bag }); await snap('commercial, bag ' + bag); rec('commercial skip', await txt('#skip'));
      for (let n = 0; n < 8 && await p.$('#more'); n++){ await p.click('#more'); rec('commercial ad', await dlg()); }
      rec('commercial end controls', await ctl()); rec('commercial skip gone', String(!(await p.$('#skip'))));
    }
    // no countdown: chase Skip ad round the corners until it gives up
    await p.evaluate(() => { COMMERCIAL.skipAfter = 0; });
    await jump('commercial');
    for (let n = 0; n < 6 && await p.$('#skip'); n++){ rec('commercial skip button', (await txt('#skip')) + ' | ' + await p.evaluate(() => $('#skip').className)); await p.click('#skip'); }
    rec('commercial skipped', await dlg()); rec('commercial skipped controls', await ctl());
    await p.evaluate(() => { COMMERCIAL.skipAfter = 5; });
  });
  await section('survey', async () => {
    // Ask a Hundred: the whole board in order, then three strikes first, then one strike and the rest
    const board = await p.evaluate(() => SURVEY.board.map(b => b[0])), decoys = await p.evaluate(() => SURVEY.decoys);
    const play = async (name, picks) => {
      await jump('survey'); if (name === 'clean') { await snap('survey'); rec('survey start', await dlg()); rec('survey start controls', await ctl()); for (const id of await p.evaluate(() => SURVEY.hots.map(h => h.id))) { await p.click(`[data-hot=${id}]`); rec('survey look ' + id, await dlg()); } for (const n of ['again', 'done']) { await p.click('[data-hot=knobs]'); rec('survey look knobs ' + n, await dlg()); } }
      await p.click('#sgo');
      if (name === 'clean') rec('survey question', await dlg());
      for (const k of picks){
        if (!(await p.$(`#controls [data-k=${k}]`))) break;
        await p.click(`#controls [data-k=${k}]`); rec(`survey ${name} ${k}`, await dlg());
      }
      await p.click('#smore'); rec(`survey ${name} ending`, await dlg()); rec(`survey ${name} S.survey`, await p.evaluate(() => S.survey + ' points, ' + S.surveyStrikes + ' strikes'));
      if (name === 'clean') { await snap('survey end'); rec('survey ending controls', await ctl()); }
    };
    await play('clean', board);
    await play('out', decoys.concat(board));
    await play('one strike', [decoys[0]].concat(board));
  });

  // play Five Minutes to Air straight through, from its first screen to The Pilot
  const cueThrough = async () => { await p.click('#cgo'); for (const k of await p.evaluate(() => CUE.cards)) await p.click(`#controls [data-k=${k}]`); await p.click('#cmore'); await p.click('#next'); };
  await section('warmup', async () => {
    // The Warm-Up: every sign right, then every sign wrong, then a mixed show for the middle ending
    const cues = await p.evaluate(() => wordList('warmup.cue')), signs = await p.evaluate(() => WARMUP.signs);
    const play = async (name, pick) => {
      await jump('warmup'); if (name === 'right') { await snap('warmup'); rec('warmup start', await dlg()); rec('warmup start controls', await ctl()); }
      await p.click('#wgo');
      for (let i = 0; i < cues.length; i++){
        if (name === 'right') { rec('warmup line ' + (i + 1), await dlg()); if (!i) rec('warmup sign buttons', await ctl()); }
        await p.click(`#controls [data-k=${pick(i)}]`);
        rec(`warmup ${name} ${i + 1}`, await dlg());
        await p.click('#wmore');
      }
      rec(`warmup ${name} ending`, await dlg()); rec(`warmup ${name} ending controls`, await ctl());
    };
    await play('right', i => cues[i]);
    await play('wrong', i => signs[(signs.indexOf(cues[i]) + 1) % signs.length]);
    await play('mixed', i => i < 4 ? cues[i] : signs[(signs.indexOf(cues[i]) + 1) % signs.length]);
    // The Pilot remembers the signs: go on from the mixed show (four right), then from a perfect one
    await p.click('#next'); await cueThrough(); await p.waitForTimeout(120); rec('pilot after the warm-up and the cue cards, four right', await dlg());
    await jump('warmup'); await p.click('#wgo');
    for (const k of cues){ await p.click(`#controls [data-k=${k}]`); await p.click('#wmore'); }
    await p.click('#next'); await cueThrough(); await p.waitForTimeout(120); rec('pilot after the warm-up and the cue cards, six right', await dlg());
    await jump('warmup'); await p.evaluate(() => { S.survey = 38; go('play'); }); rec('warmup start, after Ask a Hundred', await dlg());
  });
  await section('rerun', async () => {
    // The Rerun: misses until the hint, then every difference, on the left screen or the right
    await jump('rerun'); await snap('rerun'); rec('rerun picture', await p.evaluate(() => document.querySelector('#scene svg').getAttribute('aria-label')));
    for (let i = 0; i < 3; i++){ await p.click('[data-hot=screen]'); rec('rerun miss ' + (i + 1), await dlg()); }
    rec('rerun glint', String(!!(await p.evaluate(() => document.querySelector('#scene .twinkle')))));
    const ids = await p.evaluate(() => RERUN.diffs.map(d => d.id));
    for (const [i, id] of ids.entries()){
      await p.evaluate(([id, n]) => document.querySelectorAll(`[data-hot=${id}]`)[n].click(), [id, i % 2]); await p.waitForTimeout(30);
      rec('rerun found ' + id, await dlg()); rec('rerun status after ' + id, await ctl());
    }
    await p.click('#rmore'); rec('rerun end', await dlg()); rec('rerun end controls', await ctl());
    await p.click('.choices [data-k=first]'); rec('rerun kept first', await dlg()); rec('rerun kept first, S.tape', await p.evaluate(() => S.tape));
    await jump('rerun');   // again, quickly, for the other tape
    for (const id of ids) await p.evaluate(id => document.querySelector(`[data-hot=${id}]`).click(), id);
    await p.click('#rmore'); await p.keyboard.press('2'); rec('rerun kept last', await dlg());
    // after The Pilot, the audience line finds its first contestant in the crowd
    await jump('rerun'); await p.evaluate(() => { S.pilot = [{}, {}, {}]; });
    await p.evaluate(() => document.querySelector('[data-hot=audience]').click()); await p.waitForTimeout(30);
    rec('rerun found audience after the pilot', await dlg());
  });
  await section('cuecards', async () => {
    // Five Minutes to Air: in order, then backwards (every card too soon once), then one card too soon
    const cards = await p.evaluate(() => CUE.cards);
    const play = async (name, picks) => {
      await jump('cuecards'); if (name === 'clean') { await snap('cuecards'); rec('cuecards start', await dlg()); rec('cuecards start controls', await ctl()); }
      if (name === 'clean') for (const id of await p.evaluate(() => CUE.hots.map(h => h.id))) { await p.click(`[data-hot=${id}]`); rec('cuecards look ' + id, await dlg()); }
      await p.click('#cgo'); if (name === 'clean') { rec('cuecards ask', await dlg()); rec('cuecards controls', await ctl()); }
      for (const k of picks){ await p.click(`#controls [data-k=${k}]`); rec(`cuecards ${name} ${k}`, await dlg()); }
      await p.click('#cmore'); rec(`cuecards ${name} ending`, await dlg()); rec(`cuecards ${name} S.cue`, await p.evaluate(() => S.cue));
      if (name === 'clean') { await snap('cuecards end'); rec('cuecards ending controls', await ctl()); }
    };
    await play('clean', cards);
    const back = []; for (let i = 0; i < cards.length; i++) back.push(...cards.slice(i).reverse());
    await play('backwards', back);
    await play('one early', [cards[1]].concat(cards));
    // The Pilot right after: he's already down the stairs
    await p.click('#next'); rec('pilot after the cue cards', await dlg());
    // the Green Room, years later: he straightens the tie himself
    await jump('greenroom'); const tie = await p.evaluate(() => { S.cue = 0; return words('greenroom.tie'); });
    for (let i = 0; i < 40 && !(await p.$('#next')); i++){ const was = await dlg(); await p.click('#mpowder'); const now = await dlg(); if (now !== was && now.includes(tie)) rec('greenroom after the cue cards', now); }
    // the Vault: the scorched cue card is in the same handwriting
    await jump('vault'); await p.evaluate(() => { S.cue = 0; document.querySelector('[data-hot=recipe]').click(); }); await p.waitForTimeout(30); rec('vault recipe after the cue cards', await dlg());
    await p.evaluate(() => { S.cue = null; });
  });
  await section('pilot', async () => {
    // The Pilot: each spin is aimed at one wedge by working out the power that stops it there
    await p.evaluate(() => { PILOT.seconds = [0.05, 0.05]; });
    const land = async (w, tag) => {
      await p.evaluate(w => {
        const step = 360 / PILOT.wedges.length, a = +/rotate\(([-\d.]+)/.exec($('#pilotwheel').getAttribute('transform'))[1];
        let F = -step * w; while (F < a + 360 * (PILOT.turns[0] + 0.2 * (PILOT.turns[1] - PILOT.turns[0]))) F += 360;
        const pw = ((F - a) / 360 - PILOT.turns[0]) / (PILOT.turns[1] - PILOT.turns[0]);
        const charge = Math.acos(1 - 2 * (pw - 0.12) / 0.88) * PILOT.chargeTime / (2 * Math.PI);
        const was = Math.random; Math.random = () => charge / (PILOT.chargeTime / 2);
        $('#pspin').click(); Math.random = was;
      }, w);
      await p.waitForSelector('#pnext, #pspin', { timeout: 5000 });
      rec(tag, await dlg());
    };
    const wedge = id => p.evaluate(id => PILOT.wedges.indexOf(id), id);
    await jump('pilot'); await snap('pilot'); rec('pilot start', await ctl());
    await p.click('#pgo'); rec('pilot intro 1', await dlg()); rec('pilot controls', await ctl());
    // every prize twice in one show (its first line, then its second), then the wedge after it
    for (const id of ['pie', 'five', 'hug', 'song', 'car', 'box', 'high5']){
      const w = await wedge(id);
      if (id !== 'pie'){ await jump('pilot'); await p.click('#pgo'); }
      await land(w, `pilot ${id} first`); await p.click('#pnext'); if (id === 'pie') rec('pilot intro 2', await dlg());
      await land(w, `pilot ${id} again`); await p.click('#pnext'); if (id === 'pie') rec('pilot intro 3', await dlg());
      await land((w + 1) % 8, `pilot ${id}, then the next wedge`); rec(`pilot ${id} wrap button`, await ctl());
    }
    // SPIN AGAIN twice, and the third time the pointer tips it on to the next wedge
    await jump('pilot'); await p.click('#pgo');
    const again = await wedge('again');
    for (let i = 1; i <= 3; i++) await land(again, 'pilot spin again ' + i);
    rec('pilot after spin again', await ctl());
    await p.click('#pnext'); await land(0, 'pilot second contestant'); await p.click('#pnext'); await land(0, 'pilot third contestant');
    await p.click('#pnext');
    for (let n = 0; n < 6 && await p.$('#pmore'); n++){ rec('pilot end', await dlg()); await p.click('#pmore'); }
    rec('pilot last', await dlg()); rec('pilot last controls', await ctl());
    rec('pilot won', await p.evaluate(() => S.pilot.map(c => c.name + ': ' + c.prize).join(', ')));
    // the floor manager steps in after a long wait
    await jump('pilot'); await p.click('#pgo'); await p.evaluate(() => { PILOT.hintAfter = 0.2; }); await p.waitForTimeout(400);
    rec('pilot hint', await dlg()); await p.evaluate(() => { PILOT.hintAfter = 25; PILOT.seconds = [2.2, 4.8]; });
  });
  await section('blizzard', async () => {
    // The Blizzard Show: every right word, then every first fake, every second fake, and every line too late
    const lines = await p.evaluate(() => BLIZZ.lines);
    const play = async (name, choose) => {
      await jump('blizzard'); if (name === 'right') { await snap('blizzard'); rec('blizzard start', await dlg()); rec('blizzard start controls', await ctl()); for (const id of await p.evaluate(() => BLIZZ.hots.map(h => h.id))) { await p.click(`[data-hot=${id}]`); rec('blizzard look ' + id, await dlg()); } }
      await p.click('#bgo');
      for (const id of lines){
        if (name === 'right') rec('blizzard prompter ' + id, await txt('.prompter'));
        if (name === 'late') await p.evaluate(() => blizzDebug.late());
        else {
          const w = await p.evaluate(([id, k]) => k < 0 ? words('blizzard.word.' + id) : wordAt('blizzard.fake.' + id, k), [id, choose]);
          const n = await p.evaluate(w => [...document.querySelectorAll('#controls [data-n]')].findIndex(b => b.textContent.endsWith(w)), w);
          await p.click(`#controls [data-n="${n}"]`);
        }
        rec(`blizzard ${name} ${id}`, await dlg());
        await p.click('#bnext');
      }
      rec(`blizzard ${name} ending`, await dlg()); rec(`blizzard ${name} S.storm`, await p.evaluate(() => S.storm));
      if (name === 'right') { await snap('blizzard end'); rec('blizzard ending controls', await ctl()); }
    };
    await play('right', -1); await play('first fake', 0); await play('second fake', 1); await play('late', 0);
    // one wrong line, for the singular ending
    await jump('blizzard'); await p.click('#bgo');
    for (const [i, id] of lines.entries()){
      const w = await p.evaluate(([id, i]) => i ? words('blizzard.word.' + id) : wordAt('blizzard.fake.' + id, 0), [id, i]);
      await p.click(`#controls [data-n="${await p.evaluate(w => [...document.querySelectorAll('#controls [data-n]')].findIndex(b => b.textContent.endsWith(w)), w)}"]`); await p.click('#bnext');
    }
    rec('blizzard one wrong ending', await dlg());
    // the bar runs out by itself
    await jump('blizzard'); await p.evaluate(() => { BLIZZ.seconds = 0.2; }); await p.click('#bgo'); await p.waitForTimeout(500); rec('blizzard ran out', await dlg());
    await p.evaluate(() => { BLIZZ.seconds = 9; S.storm = null; });
  });
  await section('wings', async () => {               // The Wings, from a set start: the middle three off
    await jump('wings'); await p.evaluate(() => wingsDebug.set([1, 1, 1, 0, 0, 0, 1, 1, 1]));
    rec('wings picture', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
    await p.click('#controls [data-i="0"]'); rec('wings first flip', await dlg());
    await p.click('#controls [data-i="1"]'); rec('wings second flip', await dlg());
    for (let k = 3; k <= 10; k++) await p.click('#controls [data-i="8"]');
    rec('wings hint', await dlg());
    for (const i of await p.evaluate(() => wingsDebug.solve())) await p.click(`#controls [data-i="${i}"]`);
    rec('wings ending, the long way', await dlg()); rec('wings S.lights', await p.evaluate(() => S.lights));
    rec('wings picture at the end', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
    await jump('wings'); await p.evaluate(() => wingsDebug.set([1, 1, 1, 0, 0, 0, 1, 1, 1])); await p.click('#controls [data-i="4"]');
    rec('wings ending, one flip', await dlg());
    await jump('wings'); await p.evaluate(() => wingsDebug.set([0, 1, 0, 0, 0, 0, 0, 1, 1])); await p.click('#controls [data-i="8"]'); await p.click('#controls [data-i="0"]');
    rec('wings one light on', await dlg());
    await jump('wings'); await p.evaluate(() => wingsDebug.set([1, 1, 1, 0, 0, 0, 1, 1, 1])); await p.click('[data-hot=l4]');
    rec('wings ending, a tap on the fifth light in the picture', await dlg());
  });
  await section('bigboard', async () => {
    await jump('bigboard'); await snap('bigboard'); rec('bigboard controls', await ctl());
    rec('bigboard tiles', await p.evaluate(() => [...document.querySelectorAll('.hot')].map(b => b.getAttribute('aria-label')).join(' | ')));
    const deck = await p.evaluate(() => { matchDebug.deck.splice(0, 12, 'car', 'trip', 'tv', 'watch', 'sofa', 'trophy', 'car', 'trip', 'tv', 'watch', 'sofa', 'trophy'); MATCH.back = 50; return matchDebug.deck; });
    for (let m = 0; m < 4; m++){ await p.click('[data-hot=t0]'); await p.click('[data-hot=t1]'); rec('bigboard miss ' + (m + 1), await dlg()); await p.waitForTimeout(150); }
    for (let i = 0; i < 6; i++){ await p.click(`[data-hot=t${i}]`); await p.click(`[data-hot=t${i + 6}]`); rec('bigboard ' + deck[i], await dlg()); }
    rec('bigboard tiles after', await p.evaluate(() => [...document.querySelectorAll('.hot')].map(b => b.getAttribute('aria-label')).join(' | ')));
    rec('bigboard picture', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
    rec('bigboard last controls', await ctl());
    // after The Pilot, a light finds its first contestant in the audience
    await jump('bigboard'); await p.evaluate(() => { S.pilot = wordList('pilot.name').map(name => ({ name, prize: 'a hug' })); MATCH.back = 50; });
    const deck2 = await p.evaluate(() => matchDebug.deck);
    for (const id of new Set(deck2)) for (let i = 0; i < 12; i++) if (deck2[i] === id) await p.click(`[data-hot=t${i}]`);
    rec('bigboard after the pilot', await dlg());
    rec('bigboard picture after the pilot', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
    // and after The Blizzard Show, she was in the front row that night too
    await jump('bigboard'); await p.evaluate(() => { S.pilot = wordList('pilot.name').map(name => ({ name, prize: 'a hug' })); S.storm = 0; MATCH.back = 50; });
    const deck3 = await p.evaluate(() => matchDebug.deck);
    for (const id of new Set(deck3)) for (let i = 0; i < 12; i++) if (deck3[i] === id) await p.click(`[data-hot=t${i}]`);
    rec('bigboard after the pilot and the blizzard', await dlg());
    await p.evaluate(() => { S.storm = null; });
  });
  await section('playroom', async () => {
    await jump('playroom'); await p.waitForTimeout(200); await snap('playroom');
    for (const [how, bag] of [['win', 'empty'], ['win', 'all'], ['lose', 'empty'], ['draw', 'empty']]) {
      await jump('playroom', { bag }); await p.waitForTimeout(150);
      await p.evaluate(h => castleDebug.finish(h), how); await p.waitForSelector('#next', { timeout: 5000 });
      rec(`playroom ${how}, bag ${bag}`, await dlg()); await hud(`playroom ${how}`);
    }
    // with 3D graphics turned off, the room offers a way past it
    await p.evaluate(() => { const g = HTMLCanvasElement.prototype.getContext; window.__getContext = g; HTMLCanvasElement.prototype.getContext = function (type, o) { return /webgl/.test(type) ? null : g.call(this, type, o); }; });
    await jump('playroom'); await p.waitForTimeout(150); rec('playroom no 3D', await dlg()); rec('playroom no 3D controls', await ctl());
    await p.click('#castleskip'); rec('playroom skipped', await dlg());
    await p.evaluate(() => { HTMLCanvasElement.prototype.getContext = window.__getContext; });
  });
  for (const buddy of ['', 'cat', 'pigeon']) {
    await section('maze ' + buddy, async () => {
      await jump('maze', { buddy }); await snap('maze ' + buddy); rec('maze hintbtn', await txt('#mazehint'));
      for (const [x, y] of [[1.5, 7.5], [3.5, 9.5], [13.5, 5.5], [7.5, 11.5], [9.5, 11.5]]) { await p.evaluate(([x, y]) => Object.assign(mazeDebug.me, { x, y, a: 0 }), [x, y]); await p.waitForTimeout(120); rec('maze spot', await dlg()); }
      for (const [x, y, a] of [[1.5, 1.5, Math.PI / 2], [5.5, 5.5, Math.PI], [13.5, 9.5, Math.PI / 2], [13.5, 9.5, -Math.PI / 2]]) { await p.evaluate(([x, y, a]) => { Object.assign(mazeDebug.me, { x, y, a }); }, [x, y, a]); await p.waitForTimeout(60); await p.evaluate(() => mazeDebug.giveHint()); rec('maze hint', await dlg()); }
      await p.evaluate(() => Object.assign(mazeDebug.me, { x: 13.5, y: 10.6, a: Math.PI / 2 })); await p.keyboard.down('ArrowUp'); await p.waitForSelector('#next'); await p.keyboard.up('ArrowUp');
      rec('maze win', await dlg());
    });
  }
  for (const [n, buddy] of [[1, ''], [2, 'cat'], [3, 'pigeon']]) {
    await section('vault' + n, async () => {
      await jump('vault', { buddy }); await snap('vault');
      if (n === 1) { await p.evaluate(() => { S.storm = 0; show(); }); rec('vault picture after the blizzard', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label'))); await tap('photo', 'vault'); await p.evaluate(() => { S.storm = null; S.survey = 38; show(); }); await p.click('[data-hot=drawing]'); rec('vault drawing after Ask a Hundred', await dlg()); await p.evaluate(() => { S.survey = null; show(); }); await tap('peek', 'vault'); await tap('wheel', 'vault'); await tap('trophy', 'vault'); await tap('sign', 'vault'); rec('vault status after the wheel, trophy and sign', await ctl()); }
      for (const id of ['mirror', 'scarf', 'drawing', 'boxes', 'recipe']) { await tap(id, 'vault'); rec('vault status', await ctl()); }
      await tap('mirror', 'vault'); rec('vault remember', await ctl());
      await p.click('#remember');
      for (let i = 0; i < 4; i++) { rec('flash title', await txt('#roomtitle')); rec('flash say', await dlg()); rec('flash controls', await ctl()); await p.click('#fwd'); await p.waitForTimeout(40); }
      rec('vault after', await dlg()); rec('vault choices', await ctl());
      await p.keyboard.press(String(n)); rec('vault answer', await dlg()); await hud('vault answer');
    });
  }
  await section('ledge', async () => {                 // Both Hands, with the cat and with the pigeon
    for (const buddy of ['cat', 'pigeon']) {
      await jump('ledge', { buddy }); rec('ledge ' + buddy, await dlg()); rec('ledge picture ' + buddy, await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
      for (const k of ['reach', 'drop', 'pull', 'pull']) await p.click(`.choices [data-k=${k}]`);
      rec('ledge saved ' + buddy, await dlg());
    }
  });
  await section('stash', async () => {
    await jump('stash'); await snap('stash');
    for (let i = 0; i < 3 && !(await p.$('#next')); i++) { await p.locator('.giftbtn[data-i]').first().click(); await p.waitForTimeout(40); rec('stash open', await dlg()); rec('stash boxes', await all('.giftbtn span')); }
    rec('stash controls', await ctl()); await p.click('#next');
    // Both Hands: whoever fell (the boy, with nobody along), every one-handed slip, letting go, pulling up
    await snap('ledge'); rec('ledge controls', await ctl());
    for (const k of ['reach', 'one', 'one', 'one']) { await p.click(`.choices [data-k=${k}]`); rec('ledge ' + k, await dlg()); rec('ledge choices', await ctl()); }
    await p.click('.choices [data-k=drop]'); rec('ledge drop', await dlg()); rec('ledge choices', await ctl());
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('.choices [data-k=pull]'); rec('ledge pull', await dlg()); }
    rec('ledge picture', await p.evaluate(() => document.querySelector('.roomwrap svg').getAttribute('aria-label')));
    rec('ledge last controls', await ctl()); await p.click('#next');
    // the Green Room: powder him back in, a line at each step, then on to the show
    await snap('greenroom');
    for (let i = 0; i < 40 && !(await p.$('#next')); i++){ const was = await dlg(); await p.click('#mpowder'); const now = await dlg(); if (now !== was) rec('greenroom powder', now); }
    rec('greenroom controls', await ctl()); await p.click('#next');
    await snap('wings'); rec('wings start', await dlg()); rec('wings switches', await ctl());
    for (const i of await p.evaluate(() => wingsDebug.solve())) await p.click(`#controls [data-i="${i}"]`);
    rec('wings ending', await dlg()); rec('wings ending controls', await ctl()); await p.click('#next');
    await snap('finale');
    for (let i = 0; i < 10 && await p.$('#more'); i++) { await p.click('#more'); rec('finale talk', await dlg()); }
    await p.keyboard.press('1'); rec('finale final', await dlg()); rec('finale final controls', await ctl());
    await p.click('.choices [data-k=yes]'); rec('finale reveal', await dlg()); rec('finale reveal controls', await ctl());
    await p.click('#open'); rec('finale card', await dlg());
    await p.click('#next'); rec('win', await txt('#stage'));
    await jump('stash', { bag: 'all' }); rec('stash tools', await ctl());
    for (let i = 0; i < 3 && await p.$('#tool'); i++) { rec('stash tool', await txt('#tool')); await p.click('#tool'); rec('stash reveal', await dlg()); rec('stash boxes', await all('.giftbtn span')); }
    rec('stash after tools', await ctl());
  });
  await section('finale', async () => {
    const talked = async () => { for (let i = 0; i < 10 && await p.$('#more'); i++) await p.click('#more'); };
    await jump('finale', { buddy: 'cat' }); await talked(); rec('finale options', await ctl());
    await p.click('[data-life=fifty]'); rec('finale fifty', await dlg()); rec('finale fifty controls', await ctl());
    await p.click('[data-life=audience]'); rec('finale audience', await dlg());
    await p.click('[data-life=phone]'); rec('finale phone', await dlg()); await p.click('#more'); rec('finale phone end', await dlg());
    await p.keyboard.press('4'); await p.click('.choices [data-k=no]'); rec('finale think', await dlg());
    await p.keyboard.press('4'); await p.click('.choices [data-k=yes]'); rec('finale reveal', await dlg());
    await p.click('#open'); rec('finale card', await dlg());
    await jump('finale', { bag: 'all' }); await talked(); await p.click('[data-life=audience]'); rec('finale audience, golden monkey in the bag', await dlg());
    // after The Pilot, its three contestants sit at the end of the row
    await jump('finale'); await p.evaluate(() => { S.pilot = wordList('pilot.name').map(name => ({ name, prize: 'a hug' })); show(); });
    await talked(); await p.click('[data-life=audience]'); rec('finale audience, after The Pilot', await dlg());
    await jump('finale'); await p.evaluate(() => { S.pilot = wordList('pilot.name').map(name => ({ name, prize: 'a hug' })); S.warmup = 5; show(); });
    await talked(); await p.click('[data-life=audience]'); rec('finale audience, after The Warm-Up and The Pilot', await dlg());
    await jump('finale'); await p.evaluate(() => { S.pilot = wordList('pilot.name').map(name => ({ name, prize: 'a hug' })); S.storm = 1; show(); });
    await talked(); await p.click('[data-life=audience]'); rec('finale audience, after The Pilot and The Blizzard Show', await dlg());
    await p.evaluate(() => { S.storm = null; });
    // the Snowman Bouncer's question comes back: the money twice, or the love and the starred answer
    await jump('finale'); await p.evaluate(() => { S.rope = 'money'; show(); });
    await talked(); await p.keyboard.press('1'); await p.click('.choices [data-k=yes]'); rec('finale reveal, the money at the rope too', await dlg());
    await jump('finale'); await p.evaluate(() => { S.rope = 'love'; show(); });
    await talked(); await p.keyboard.press('4'); await p.click('.choices [data-k=yes]'); await p.click('#open'); rec('finale card, the love at the rope', await dlg());
    await jump('finale'); await p.evaluate(() => { S.survey = 3; show(); });
    await talked(); await p.keyboard.press('4'); await p.click('.choices [data-k=yes]'); await p.click('#open'); rec('finale card, after Ask a Hundred', await dlg());
    await p.evaluate(() => { S.survey = null; });
    await jump('finale'); await p.evaluate(() => { S.goose = true; show(); });
    await talked(); await p.click('[data-life=audience]'); rec('finale audience, the goose woken in the shed', await dlg());
    await jump('finale'); await p.evaluate(() => { S.visited = ['kitchen', 'roof']; show(); });
    await talked(); await p.click('[data-life=audience]'); rec('finale audience, never went to the Ice Cave', await dlg());
    // the host mentions how many times you caught him peeking, just before the question
    for (let n = 1; n <= 4; n++) {
      await jump('finale'); await p.evaluate(n => { S.peeked = Object.keys(PEEK).slice(0, n); show(); }, n);
      for (let i = 0; i < 4; i++) await p.click('#more');   // the story, three talk lines, then his line
      rec('finale caught peeking ' + n, await dlg());
    }
    // with the Waiting Room's ticket in the bag, the host calls its number just before the question
    await jump('finale'); await p.evaluate(() => { S.items = ['ticket']; show(); });
    for (let i = 0; i < 4; i++) await p.click('#more');   // the story, then three talk lines
    for (let k = 1; k <= 3; k++) { rec('finale ticket called ' + k, await dlg()); await p.click('#more'); }
    // after Both Hands, if the contestant let the envelope go, the host brings it up before the question
    await jump('finale'); await p.evaluate(() => { S.letGo = true; show(); });
    for (let i = 0; i < 10 && await p.$('#more'); i++) { rec('finale talk, let go ' + i, await dlg()); await p.click('#more'); }
    for (const [n, buddy] of [[2, 'pigeon'], [3, '']]) {
      await jump('finale', { buddy }); await p.evaluate(m => { S.mmo = m; }, buddy ? 'take' : 'keep'); await talked();
      await p.click('[data-life=audience]'); rec('finale audience ' + (buddy || 'none') + ', FriendScape ' + (buddy ? 'take' : 'keep'), await dlg());
      await p.keyboard.press(String(n)); await p.click('.choices [data-k=yes]'); rec('finale reveal', await dlg());
      await p.click('#open'); rec('finale card', await dlg());
    }
  });
  await section('ending', async () => {
    await jump('ending', { buddy: 'pigeon' }); rec('ending pigeon', await txt('#stage'));
    await jump('ending', { bag: 'all' }); await hud('ending'); rec('ending', await txt('#stage'));
    await p.click('#credits'); rec('credits, bag all', await txt('#stage'));
    await p.evaluate(() => { S.visited = ['kitchen', 'roof']; go('credits'); }); rec('credits, never went to the Ice Cave', await txt('#stage'));
    await p.evaluate(() => { S.phoned = false; go('credits'); }); rec('credits, no phone call', await txt('#stage .credit'));
    await p.evaluate(() => { Object.assign(S, { buddy: 'cat', truck: 'king', mmo: 'keep', peeked: ['shed', 'vault'], visited: ['party', 'cave', 'laundro', 'kitchen'], pilot: [{ name: 'Gus', prize: 'a pie' }, { name: 'Tess', prize: 'a hug' }], letGo: true, goose: true, phoned: true, warmup: 2, tape: 'first', cue: 0, storm: 0, lights: 0 }); go('credits'); });
    rec('credits, cat, the Jackpot King, newbie kept the hat, 2 peeks, office party and laundromat, two contestants, let go, goose woken, phoned Joy, held up the signs, kept Episode 1, picked up the cue cards, read through the blizzard, lit the wings', await txt('#stage'));
    await p.evaluate(() => { Object.assign(S, { tape: null, soaked: true, goose: true, warmup: 5, surveyStrikes: 2, cue: 3, storm: 2, lights: 2, snowballs: 2, detours: 3 }); go('credits'); });
    rec('credits bloopers, soaked, goose, one wrong sign, two strikes, three cards early, two lines iced, two extra flips, two snowballs, three wrong turns', await p.evaluate(() => { const r = [...document.querySelectorAll('.roll > *')]; const i = r.findIndex(e => e.textContent === words('credits.bloopers')); return r.slice(i, -2).map(e => e.textContent).join(' / '); }));
    await p.evaluate(() => { Object.assign(S, { soaked: false, goose: false, warmup: 0, surveyStrikes: 1, cue: 1, storm: 1, lights: 1, snowballs: 1, detours: 1 }); go('credits'); });
    rec('credits bloopers, six wrong signs, one strike, one card early, one line iced, one extra flip, one snowball, one wrong turn', await p.evaluate(() => { const r = [...document.querySelectorAll('.roll > *')]; const i = r.findIndex(e => e.textContent === words('credits.bloopers')); return r.slice(i, -2).map(e => e.textContent).join(' / '); }));
    await p.evaluate(() => { Object.assign(S, { warmup: null, surveyStrikes: 0, cue: null, storm: null, lights: null, snowballs: 0, detours: 0 }); go('credits'); });
    rec('credits bloopers, none', await p.evaluate(() => { const r = [...document.querySelectorAll('.roll > *')]; const i = r.findIndex(e => e.textContent === words('credits.bloopers')); return r.slice(i, -2).map(e => e.textContent).join(' / '); }));
    await p.evaluate(() => { S.tape = 'last'; go('credits'); }); rec('credits, kept Episode 1000', await p.evaluate(() => [...document.querySelectorAll('.credit')].map(c => c.textContent).filter(t => t.startsWith('Archive')).join(' / ')));
    await p.evaluate(() => { S.tape = null; });
    await p.click('#back'); rec('credits back', await txt('#stage h1'));
    await p.evaluate(() => { S.mmo = 'take'; go('win'); }); rec('ending, took the party hat in FriendScape', await txt('#stage .lede'));
    for (const tape of ['first', 'last']){ await p.evaluate(t => { S.tape = t; go('win'); }, tape); rec('ending, kept the tape of episode ' + (tape === 'first' ? '1' : '1000'), await txt('#stage .lede')); }
    // around the table: tap everyone in the picture
    const table = async tag => { rec('ending table, ' + tag, await p.evaluate(() => { const out = [$('.tablesay').textContent]; document.querySelectorAll('.endart .hot').forEach(b => { b.click(); out.push(b.getAttribute('aria-label') + ': ' + $('.tablesay').textContent); }); return out.join(' / '); })); };
    await p.evaluate(() => { Object.assign(S, { tape: 'first', mmo: 'keep', buddy: 'cat', goose: true, visited: ['cave'], monkeyBack: true }); go('win'); }); await table('kept Episode 1, newbie kept the hat, cat, goose woken, Ice Cave, statue back');
    await p.evaluate(() => { Object.assign(S, { tape: null, mmo: 'take', buddy: 'pigeon', goose: false, visited: [], monkeyBack: false, items: [] }); go('win'); }); await table('no tape, took the hat, pigeon, goose asleep, no Ice Cave');
    await p.evaluate(() => { Object.assign(S, { mmo: null, buddy: null }); go('win'); }); await table('nobody along');
    await p.evaluate(() => { Object.assign(S, { survey: 3, tape: 'first' }); go('win'); }); rec('ending, the shelf after Ask a Hundred', await p.evaluate(() => { $('.endart [data-hot=shelf]').click(); return $('.tablesay').textContent + ' / ' + $('.endart svg').getAttribute('aria-label'); }));
    await p.evaluate(() => { S.tape = null; S.survey = null; });
  });
  // FriendScape, which comes right after the Playroom; its tour runs here, after the ending
  await section('mmo', async () => {
    // the tour runs with reduced motion, so walking, chopping and lighting happen at once
    const hot = async id => { await p.focus(`[data-hot="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(40); };
    const slot = async i => { await p.focus(`#mmoinv button[data-i="${i}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(40); };
    const lines = () => all('#mmolog .mmo__line');
    const menu = async (sel, tag) => {             // open a menu by keyboard, record it, and pick its second option
      await p.focus(sel); await p.keyboard.press('Shift+F10'); await p.waitForTimeout(40);
      rec(tag + ' menu', await all('#mmomenu .mmo__mopt'));
      await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(40);
      rec(tag, await dlg());
    };
    await jump('mmo'); await p.waitForTimeout(150); await snap('mmo');
    await p.focus('[data-hot="tim"]'); await p.waitForTimeout(80); rec('mmo over tim', await p.evaluate(() => mmoDebug.over));
    for (const id of ['rich', 'doubler', 'bot', 'pker', 'fisher']){ await hot(id); rec(`mmo talk ${id}`, await dlg()); }
    for (const id of ['rich', 'doubler', 'pker', 'tim']) await menu(`[data-hot="${id}"]`, `mmo trade ${id}`);
    for (const id of ['tree1', 'pine', 'ditch']) await menu(`[data-hot="${id}"]`, `mmo second ${id}`);
    for (const i of [0, 1, 2]) await menu(`#mmoinv button[data-i="${i}"]`, `mmo item ${i}`);
    for (const id of ['rich', 'doubler', 'pker', 'tim']){ await slot(0); await hot(id); rec(`mmo cracker ${id}`, await dlg() + ' | ' + await lines()); }
    // the quest: talk to him, chop, light, pull; let him keep the hat
    await jump('mmo'); await p.waitForTimeout(100);
    await hot('tim'); rec('mmo tim', await dlg()); rec('mmo tim log', await lines());
    await hot('tree1'); rec('mmo chop', await dlg()); rec('mmo chop log', await lines());
    rec('mmo chop bag', await p.evaluate(() => [...document.querySelectorAll('#mmoinv button')].map(b => b.getAttribute('aria-label')).join(', ')));
    await slot(3); rec('mmo light', await dlg()); rec('mmo light log', await lines());
    await slot(0); await hot('tim'); rec('mmo pull', await dlg()); rec('mmo pull controls', await ctl()); rec('mmo pull log', await lines());
    await p.keyboard.press('1'); await p.waitForTimeout(60);
    rec('mmo keep', await dlg()); rec('mmo keep controls', await ctl()); rec('mmo keep log', await lines());
    rec('mmo keep scroll', await txt('#mmoscroll')); rec('mmo keep friends', await txt('#mmofriends')); await hud('mmo keep');
    // again, taking the hat this time
    await jump('mmo'); await p.waitForTimeout(100);
    await hot('tim'); await hot('tree1'); await slot(3); await slot(0); await hot('tim');
    await p.keyboard.press('2'); await p.waitForTimeout(60);
    rec('mmo take', await dlg()); rec('mmo take log', await lines()); rec('mmo take scroll', await txt('#mmoscroll')); await hud('mmo take');
    // the Wilderness
    await jump('mmo'); await p.waitForTimeout(100);
    await hot('ditch'); rec('mmo ditch', await dlg()); rec('mmo ditch controls', await ctl());
    await p.keyboard.press('2'); await p.waitForTimeout(40); rec('mmo stay', await dlg());
    await hot('ditch'); await p.keyboard.press('1'); await p.waitForTimeout(60);
    rec('mmo dead', await dlg()); rec('mmo dead log', await lines()); await hud('mmo dead');
  });
  await ctx.close();
  return { lines: L, errors };
};
