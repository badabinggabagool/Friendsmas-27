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
    await set('buddy', opts.buddy || ''); await set('hearts', String(opts.hearts || 3)); await set('bag', opts.bag || 'empty');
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
    await snap('void'); await p.click('#next');
  });
  await section('snowman', async () => {
    await snap('snowman'); await p.click('#more'); rec('snowman think', await dlg()); rec('snowman options', await ctl());
    await p.keyboard.press('1'); rec('snowman money', await dlg()); rec('snowman next', await ctl()); await hud('snowman');
    await p.click('#next'); rec('after snowman', await txt('#roomtitle'));
    await jump('snowman'); await p.click('#more'); await p.keyboard.press('2'); rec('snowman love', await dlg());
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
    for (const [how, spare, hearts, bag] of [['win', 2, 3, 'empty'], ['win', 1, 2, 'all'], ['win', 0, 3, 'all'], ['lose', 0, 3, 'empty'], ['lose', 0, 2, 'all']]) {
      await jump('snowfort', { hearts, bag }); await p.waitForTimeout(100);
      await p.evaluate(([h, n]) => flingDebug.finish(h, n), [how, spare]); await p.waitForSelector('#next', { timeout: 5000 });
      rec(`snowfort ${how}, ${spare} spare, ${hearts} hearts, bag ${bag}`, await dlg()); await hud(`snowfort ${how}`);
    }
  });
  await section('shed', async () => {
    await jump('shed'); await snap('shed');
    for (const id of ['window', 'door', 'crate', 'crate', 'rug', 'rug', 'door']) await tap(id, 'shed');
    rec('shed hand', await ctl()); await hud('shed');
    await p.click('#keybtn'); rec('shed key up', await dlg()); rec('shed hand2', await ctl());
    await p.click('#keybtn'); rec('shed key down', await dlg());
    await tap('goose', 'shed'); await tap('goose', 'shed');
    await p.click('#keybtn'); await tap('door', 'shed'); rec('shed end', await ctl());
  });
  await section('alley', async () => {
    await jump('alley'); await snap('alley');
    for (const id of ['train', 'escape', 'sign', 'bin', 'door']) await tap(id, 'alley');
    await p.keyboard.press('1'); await snap('bin'); rec('bin bags', await all('.trashbag span'));
    for (let i = 0; i < 6 && !(await p.$('#next')); i++) {
      await p.locator('.trashbag[data-i]:not([disabled])').first().click(); await p.waitForTimeout(30);
      rec('bin dig', await dlg()); rec('bin bags', await all('.trashbag span')); rec('bin controls', await ctl());
    }
    await hud('bin');
    await jump('bin'); await p.click('#lid'); rec('bin lid', await dlg());
    await jump('alley'); await p.keyboard.press('2'); await snap('backroom');
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('[data-g=higher]'); rec('backroom higher', await dlg()); rec('backroom controls', await ctl()); }
    await hud('backroom');
    await jump('backroom'); for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('[data-g=lower]'); rec('backroom lower', await dlg()); }
  });
  await section('portal', async () => {
    await jump('portal'); await snap('portal');
    await tap('portal', 'portal'); await tap('vault', 'portal');
    for (const id of ['kitchen', 'cave', 'roof', 'waiting', 'party', 'laundro']) { await tap(id, 'portal'); }
    rec('portal tuned controls', await ctl());
    await p.click('#enter'); await snap('laundro-from-hub');
    await p.click('#back'); rec('portal back', await dlg()); rec('portal back controls', await ctl());
    await tap('laundro', 'portal crossed');
    await jump('portal', { buddy: 'cat' }); rec('portal cat arrive', await dlg());
    await jump('portal.again'); await snap('portal2'); await tap('kitchen', 'portal2'); await tap('vault', 'portal2');
  });
  await section('kitchen', async () => {
    await jump('kitchen', { hearts: 2 }); await snap('kitchen');
    for (const id of ['jar', 'mug', 'mug']) await tap(id, 'kitchen');
    await tap('oven', 'kitchen'); await p.waitForSelector('.pad:not([disabled])'); rec('cookie game', await ctl()); rec('cookie game pads', await all('.pad'));
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) { await p.click('.pad--0'); rec('memory press', await ctl()); }
    rec('memory result', await dlg());
    await jump('kitchen', { buddy: 'cat', hearts: 2 }); await tap('jar', 'kitchen cat'); await tap('jar', 'kitchen cat');
    await jump('kitchen', { buddy: 'cat', hearts: 3 }); await tap('jar', 'kitchen cat full'); await tap('mug', 'kitchen full');
    await jump('kitchen', { buddy: 'pigeon' }); await tap('oven', 'kitchen pigeon'); await p.waitForSelector('#encore'); rec('memory encore', await ctl());
    await p.click('#encore'); rec('memory encore2', await ctl()); await p.waitForSelector('.pad:not([disabled])');
    for (let i = 0; i < 4 && !(await p.$('#next')); i++) await p.click('.pad--3');
    rec('memory result2', await dlg());
  });
  await section('cave', async () => {
    await jump('cave'); await snap('cave');
    for (const id of ['icicles', 'pile', 'fish']) await tap(id, 'cave');
    await tap('tunnel', 'cave'); rec('den options', await ctl()); rec('den title', await txt('#roomtitle'));
    await p.keyboard.press('1'); rec('den nice', await dlg());
    await jump('den'); await p.keyboard.press('2'); rec('den rude', await dlg());
    await jump('den', { bag: 'all', hearts: 2 }); rec('den options items', await ctl()); await p.keyboard.press('3'); rec('den trade', await dlg());
    await jump('den', { buddy: 'cat' }); rec('den options cat', await ctl()); await p.keyboard.press('3'); rec('den cat', await dlg());
    await jump('den', { buddy: 'pigeon' }); rec('den options pigeon', await ctl()); await p.keyboard.press('3'); rec('den pigeon', await dlg());
  });
  await section('roof', async () => {
    await jump('roof'); await snap('roof');
    for (const id of ['moon', 'chimney', 'telescope', 'chest']) await tap(id, 'roof');
    rec('roof lock', await ctl()); await p.click('#try'); rec('roof wrong', await dlg());
    await jump('roof', { buddy: 'cat' }); await tap('chest', 'roof cat'); await p.click('#try'); rec('roof cat forgive', await dlg()); await p.click('#try'); rec('roof cat wrong', await dlg());
    await jump('roof', { buddy: 'pigeon' }); await tap('chest', 'roof pigeon'); await p.click('#try'); rec('roof pigeon forgive', await dlg());
    await jump('roof'); await tap('telescope', 'roof right');
    const words = { one: 1, two: 2, three: 3, four: 4, five: 5 };
    const code = (await dlg()).match(/count (\w+) star.*?, (\w+) star.*? and (\w+) star/).slice(1).map(w => words[w]);
    await tap('chest', 'roof right');
    for (let d = 0; d < 3; d++) for (let i = 1; i < code[d]; i++) await p.click(`.lock .btn[data-d="${d}"]`);
    rec('roof dials', await ctl()); await p.click('#try'); rec('roof right', await dlg());
  });
  for (const id of ['waiting', 'party', 'laundro']) {
    await section(id, async () => {
      await jump(id, { buddy: id === 'party' ? 'cat' : id === 'laundro' ? 'pigeon' : '' }); await snap(id);
      const hots = await p.evaluate(() => [...document.querySelectorAll('.hot')].map(b => b.dataset.hot));
      for (const h of hots) { await tap(h, id); await tap(h, id); await tap(h, id); rec(id + ' status', await ctl()); }
      rec(id + ' stamp', await txt('.stamp'));
      await p.click('#back'); rec(id + ' back', await dlg()); rec(id + ' back controls', await ctl());
      await tap(id, id + ' crossed');
    });
  }
  for (const [n, buddy] of [[0, ''], [1, 'cat'], [2, 'pigeon']]) {
    await section('dating' + n, async () => {
      await jump('rooftop', { buddy }); await p.waitForTimeout(200);
      rec('vn pills', await all('.vn__pill'));
      for (let i = 0; i < 14 && !(await p.$('#vnchoices:not([hidden]) .vn__choice')); i++) { rec('vn line', (await txt('#vnname')) + ' :: ' + (await txt('#vntext')) + ' :: ' + await p.evaluate(() => document.getElementById('vnart').dataset.face)); await p.click('#vnbox'); }
      rec('vn choices', await all('.vn__choice'));
      await p.click(`.vn__choice[data-n="${n}"]`); rec('vn reply', (await txt('#vnname')) + ' :: ' + (await txt('#vntext'))); rec('vn love', await txt('#vnlove'));
      await p.click('#vnbox'); rec('vn outro', await txt('#vntext')); await p.click('#vnbox'); rec('vn end', await all('.vn__choice'));
    });
  }
  await section('triviaroom', async () => {
    await jump('triviaroom'); await snap('triviaroom'); await p.keyboard.press('2'); rec('triviaroom right', await dlg());
    await jump('triviaroom'); await p.keyboard.press('1'); rec('triviaroom wrong', await dlg());
  });
  await section('playroom', async () => {
    await jump('playroom'); await p.waitForTimeout(200); await snap('playroom');
    for (const [how, hearts, bag] of [['win', 3, 'empty'], ['win', 2, 'all'], ['win', 3, 'all'], ['lose', 3, 'empty'], ['draw', 3, 'empty']]) {
      await jump('playroom', { hearts, bag }); await p.waitForTimeout(150);
      await p.evaluate(h => castleDebug.finish(h), how); await p.waitForSelector('#next', { timeout: 5000 });
      rec(`playroom ${how}, ${hearts} hearts, bag ${bag}`, await dlg()); await hud(`playroom ${how}`);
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
      await jump('vault', { buddy, hearts: 2 }); await snap('vault');
      for (const id of ['mirror', 'scarf', 'drawing', 'boxes', 'recipe']) { await tap(id, 'vault'); rec('vault status', await ctl()); }
      await tap('mirror', 'vault'); rec('vault remember', await ctl());
      await p.click('#remember');
      for (let i = 0; i < 4; i++) { rec('flash title', await txt('#roomtitle')); rec('flash say', await dlg()); rec('flash controls', await ctl()); await p.click('#fwd'); await p.waitForTimeout(40); }
      rec('vault after', await dlg()); rec('vault choices', await ctl());
      await p.keyboard.press(String(n)); rec('vault answer', await dlg()); await hud('vault answer');
    });
  }
  await section('stash', async () => {
    await jump('stash'); await snap('stash');
    for (let i = 0; i < 3 && !(await p.$('#next')); i++) { await p.locator('.giftbtn[data-i]').first().click(); await p.waitForTimeout(40); rec('stash open', await dlg()); rec('stash boxes', await all('.giftbtn span')); }
    rec('stash controls', await ctl()); await p.click('#next');
    await snap('finale'); await p.click('#next'); rec('win', await txt('#stage'));
    await jump('stash', { bag: 'all' }); rec('stash tools', await ctl());
    for (let i = 0; i < 3 && await p.$('#tool'); i++) { rec('stash tool', await txt('#tool')); await p.click('#tool'); rec('stash reveal', await dlg()); rec('stash boxes', await all('.giftbtn span')); }
    rec('stash after tools', await ctl());
  });
  await section('rescue', async () => {
    for (const buddy of ['', 'cat', 'pigeon']) {
      await jump('gameover', { buddy });
      for (let k = 0; k < (buddy ? 1 : 3); k++) {
        if (k) await p.evaluate(() => { S.items = []; S.hearts = 1; hurt(); });
        await p.waitForSelector('#over:not([hidden]) h1'); rec('over 1', await txt('#over'));
        await p.waitForSelector('#pull'); rec('over 2', (await txt('#over')).replace(/\d+( \. \. \. hanging on)?\s*$/, ''));
        for (let i = 0; i < 12; i++) if (await p.$('#pull')) await p.click('#pull').catch(() => {});
        await p.waitForSelector('#resume:not([disabled])'); rec('over 3', await txt('#over')); await p.click('#resume');
      }
    }
  });
  await section('ending', async () => {
    await jump('ending', { buddy: 'pigeon' }); rec('ending pigeon', await txt('#stage'));
    await jump('ending', { bag: 'all' }); await hud('ending'); rec('ending', await txt('#stage'));
  });
  // rooms not on the path yet
  await section('jungle', async () => {
    // the tour runs with reduced motion, so the jaguar shows up at once and Run goes straight to the lake
    await jump('jungle'); await p.waitForTimeout(150); await snap('jungle');
    for (const id of ['macaw', 'vine']){
      await p.focus(`.jungle__hot[data-hot="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
      rec(`jungle ${id}`, (await txt('#jtag')) + ' | ' + (await dlg()));
    }
    await p.focus('.jungle__hot[data-hot="idol"]'); rec('jungle idol', await txt('#jtag'));
    await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    rec('jungle take', await dlg()); rec('jungle take controls', await ctl()); await hud('jungle take');
    await p.keyboard.press('2'); await p.waitForTimeout(60); await snap('jaguar');
    await p.keyboard.press('1'); await p.waitForTimeout(60); rec('jaguar pet', await dlg()); rec('jaguar pet controls', await ctl());
    await jump('jaguar'); await p.waitForTimeout(100); await snap('jaguar room');
    await p.keyboard.press('2'); await p.waitForTimeout(60); rec('jaguar leave', await dlg()); rec('jaguar leave controls', await ctl());
    await jump('jungle'); await p.waitForTimeout(100);
    await p.click('.jungle__hot[data-hot="idol"]'); await p.keyboard.press('1'); await p.waitForTimeout(60);
    await snap('lake'); await hud('lake');
    await jump('lake'); await p.waitForTimeout(100); await snap('lake room');
  });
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
    // the quest: talk to him, chop, light, pull; let him keep the hat (arriving a heart down, to get it back)
    await jump('mmo', { hearts: 2 }); await p.waitForTimeout(100);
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
