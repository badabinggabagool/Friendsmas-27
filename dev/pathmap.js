#!/usr/bin/env node
/* =========================================================================
   PATH MAP SYNC. Brings the Pie Heist Path Map whiteboard up to date with the game.
     node dev/pathmap.js [index.html] --board=now.jsonl                 lists what is out of date
     node dev/pathmap.js [index.html] --board=now.jsonl --ops=ops.json  also writes the changes
     node dev/pathmap.js --commit                                       after the writes succeed

   It reads the game (the main path from Start to the ending, the rooms inside it, places,
   routes, items and companions, named as the script names them, and rooms not on the path yet, which get a white block above the Controller Room;
   the scenes they branch into go in a column to their left, with arrows named after the buttons)
   and dev/board.json, the board as of the last sync. The changes in ops.json come
   in batches of at most 50, each ready to send as one db_write call. It also saves
   dev/board.next.json; --commit makes that the new dev/board.json once the writes succeed.

   It only changes what the game changed. A renamed room is renamed everywhere on the board.
   A new room gets a block next to the rooms it connects to, with arrows. A room the game no
   longer has is removed with its arrows. Everything else, including what people moved,
   wrote or added by hand, stays as it is.

   --board is the board as it is right now, so that nothing anyone did by hand gets lost.
   Read it with db_get board/meta and db_list elements (limit 1000), then save it one JSON
   object per line: each element line exactly as db_list prints it, plus one line for the
   meta, {"id":"board/meta","version":<its version>,"data":<its data line>}. Without --board
   the sync trusts dev/board.json, which is only safe if nobody has touched the board since.
   ========================================================================= */
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2);
const RECORD = path.join(__dirname, 'board.json'), NEXT = path.join(__dirname, 'board.next.json');
if (args.includes('--commit')){
  if (!fs.existsSync(NEXT)){ console.error('Nothing to commit: run a sync with --ops first.'); process.exit(2); }
  fs.renameSync(NEXT, RECORD); console.log('dev/board.json now matches the board.'); process.exit(0);
}
const GAME = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'index.html'));
const OPS = (args.find(a => a.startsWith('--ops=')) || '').slice(6);
const NOW = (args.find(a => a.startsWith('--board=')) || '').slice(8);

/* What a new block of each kind looks like, matching the blocks already on the board. */
const LOOK = {
  start:   { kind: 'pill',    color: 'blue',  w: 230, sub: 'Press start' },
  main:    { kind: 'rounded', color: 'blue',  w: 230 },                  // a room on the main path
  branch:  { kind: 'rounded', color: 'green', w: 230, sub: 'Branch room' },
  place:   { kind: 'rounded', color: 'green', w: 220, sub: 'Ends with a star shard' },
  dead:    { kind: 'rounded', color: 'pink',  w: 220, sub: 'Dead end' },
  route:   { kind: 'rounded', color: 'white', w: 220, sub: 'Not built yet' },
  offpath: { kind: 'rounded', color: 'white', w: 230, sub: 'Not on the path yet' },
  ending:  { kind: 'pill',    color: 'blue',  w: 250, sub: 'The one ending', stroke: 'terracotta' }
};

/* ---------------------------------------------------------------- the game, as a map */
async function readGame(){
  let pw;
  for (const m of ['playwright', '/opt/npm-tools/node_modules/playwright']) { try { pw = require(m); break; } catch (e) {} }
  if (!pw){ console.error('Playwright is missing. Run: npm i playwright'); process.exit(2); }
  const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));
  const browser = await pw.chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('file://' + GAME); await page.waitForTimeout(300);
  const game = await page.evaluate(() => {
    const rooms = [], edges = [];
    const room = (id, title, kind, from, more = {}) => { rooms.push(Object.assign({ id, title, kind }, more)); if (from) edges.push([from, id, more.edge]); };
    room('title', 'Title screen', 'start');
    room('arena', 'Controller Room', 'offpath', 'title');
    const offPath = debugRooms().find(gr => gr.name === 'Not on the path yet');   // built, but nothing on the path leads to them yet
    if (offPath) offPath.rooms.forEach(r => room(r.id, r.from ? words(r.id + '.title') : TEST_ROOMS.find(t => t.id === r.id).title, 'offpath', r.from, r.edge ? { edge: r.edge } : {}));
    ROOMS.forEach((t, i) => room(t.id, t.title, 'main', i ? ROOMS[i - 1].id : 'title', { sub: t.kind }));
    room('ending', words('ending.title'), 'ending', ROOMS[ROOMS.length - 1].id);
    debugRooms()[1].rooms.forEach(r => room(r.id, DEST[r.id] ? DEST[r.id].title : r.id === 'flashback' ? 'Flashback' : words(r.id + '.title'),
      DEST[r.id] ? (DEST[r.id].dead ? 'dead' : 'place') : 'branch', r.from));
    const dating = ROOMS.find(t => t.type === 'dating');
    if (dating) VN_CHOICES.forEach(c => room('route.' + c.k, c.route, 'route', dating.id));
    const items = Object.entries(ITEMS).map(([k, v]) => ({ id: 'item:' + k, name: v.name, hint: v.hint + '.' }))
      .concat(Object.entries(BUDDY).map(([k, v]) => ({ id: 'buddy:' + k, name: v.name, hint: '' })));
    return { rooms, edges, items, main: ['title'].concat(ROOMS.map(t => t.id), ['ending']) };
  });
  await browser.close();
  const seen = {};                                   // a room on the main path that repeats a title says so
  game.rooms.filter(r => r.kind === 'main').forEach(r => { if (seen[r.title]) r.title += ' again'; seen[r.title.replace(/ again$/, '')] = true; });
  game.rooms.forEach(r => { r.line = `**${r.title}**`; });
  return game;
}

/* ---------------------------------------------------------------- the board */
const SIZE = { small: 14, body: 16, large: 28, title: 48, huge: 96 };
function box(d){                                     // where an element sits, as {x, y, w, h}
  if (!d || d.type === 'arrow' || d.type === 'sticker') return null;
  if (d.type === 'link') return { x: d.x, y: d.y, w: 320, h: 56 };
  if (d.type === 'stroke'){
    if (!d.points || d.points.length < 2) return null;
    const xs = d.points.filter((_, i) => i % 2 === 0), ys = d.points.filter((_, i) => i % 2 === 1);
    return { x: d.x + Math.min(...xs), y: d.y + Math.min(...ys), w: Math.max(...xs) - Math.min(...xs) || 1, h: Math.max(...ys) - Math.min(...ys) || 1 };
  }
  if (d.type === 'text'){
    const s = SIZE[d.size || 'body'], lines = (d.text || '').split('\n');
    const w = d.wrap || Math.max(...lines.map(l => l.length)) * s / 2;
    const rows = d.wrap ? lines.reduce((n, l) => n + Math.max(1, Math.ceil(l.length * s / 2 / d.wrap)), 0) : lines.length;
    return { x: d.x, y: d.y, w, h: rows * s * 1.5 };
  }
  if (d.type === 'table'){
    const w = Object.values(d.cols).reduce((n, c) => n + c.w, 0);
    return { x: d.x, y: d.y, w, h: Object.keys(d.rows).length * 44 };
  }
  return d.w ? { x: d.x, y: d.y, w: d.w, h: d.h } : null;
}
const overlaps = (a, b, gap = 0) => a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;
const within = (a, c) => a.x >= c.x && a.y >= c.y && a.x + a.w <= c.x + c.w && a.y + a.h <= c.y + c.h;
const firstLine = t => (t || '').split('\n')[0];
const core = line => line.replace(/\*\*/g, '').replace(/^\d+\s*·\s*/, '').replace(/^the\s+/i, '').trim();
function sides(a, b){
  if (b.x >= a.x + a.w) return ['right', 'left'];
  if (b.x + b.w <= a.x) return ['left', 'right'];
  return b.y >= a.y ? ['bottom', 'top'] : ['top', 'bottom'];
}

(async () => {
  const game = await readGame();
  const rec = JSON.parse(fs.readFileSync(RECORD, 'utf8'));
  if (rec.meta.version === undefined) rec.meta.version = rec.meta.v;   // older records kept the meta's version in v
  const handNotes = [];
  if (NOW){                                          // the board as it is now replaces the record's copy of it
    const fresh = {};
    for (const line of fs.readFileSync(NOW, 'utf8').split('\n').map(l => l.trim()).filter(Boolean)){
      const o = JSON.parse(line);
      if (o.id === 'board/meta'){ rec.meta = { version: o.version, title: o.data.title, order: o.data.order || [] }; continue; }
      if (!o.id || !o.data) continue;
      fresh[o.id] = { v: o.version, d: o.data };
    }
    const was = rec.elements;
    const edited = Object.keys(fresh).filter(id => was[id] && was[id].v !== fresh[id].v);
    const made = Object.keys(fresh).filter(id => !was[id]), gone = Object.keys(was).filter(id => !fresh[id]);
    if (edited.length) handNotes.push(`changed on the board since the last sync, kept as they are: ${edited.join(', ')}`);
    if (made.length) handNotes.push(`added on the board since the last sync, left alone: ${made.join(', ')}`);
    if (gone.length) handNotes.push(`removed on the board since the last sync: ${gone.join(', ')}`);
    rec.elements = fresh;
    for (const [rid, id] of Object.entries(rec.rooms)) if (!fresh[id]) delete rec.rooms[rid];   // put back below, from the game
    if (rec.table && !fresh[rec.table]){ handNotes.push('the items table is gone from the board, so its rows are not checked'); rec.table = null; }
  }
  const baseV = {}, baseD = {};                      // the board as the record found it, to work out what changed
  for (const [id, e] of Object.entries(rec.elements)){ baseV[id] = e.v; baseD[id] = JSON.parse(JSON.stringify(e.d)); }
  const els = rec.elements, links = rec.rooms, report = [], changed = new Set(), added = [], removed = [];
  const el = id => els[id] && els[id].d;
  const touch = id => changed.add(id);
  let next = Math.max(...Object.keys(els).map(id => +(id.match(/^e(\d+)$/) || [0, 0])[1])) + 1;
  const make = d => { const id = 'e' + next++; els[id] = { v: 0, d }; added.push(id); return id; };
  const containers = () => Object.keys(els).filter(id => el(id).type === 'container');
  const holders = id => { const b = box(el(id)); return b ? containers().filter(c => c !== id && within(b, box(el(c)))) : []; };
  const members = c => { const cb = box(el(c)); return Object.keys(els).filter(id => id !== c && box(el(id)) && within(box(el(id)), cb)); };
  const arrows = () => Object.keys(els).filter(id => el(id).type === 'arrow');

  // Is there a way along the arrows from a to b? An arrow into a section reaches everything in it,
  // and an arrow out of a section leaves from everything in it.
  function reaches(a, b){
    const seen = new Set([a]), todo = [a];
    while (todo.length){
      const x = todo.shift();
      if (x === b) return true;
      const from = [x].concat(holders(x));
      for (const ar of arrows()){
        const d = el(ar);
        if (!from.includes(d.from) || typeof d.to !== 'string' || !els[d.to]) continue;
        for (const y of [d.to].concat(el(d.to).type === 'container' ? members(d.to) : [])) if (!seen.has(y)){ seen.add(y); todo.push(y); }
      }
    }
    return false;
  }
  // A free spot for a box of size w x h, trying to the right of the anchor first, then below, then further out.
  function freeSpot(anchor, w, h, inside){
    const a = box(el(anchor)), others = Object.keys(els).filter(id => box(el(id)) && id !== inside && !(inside && el(id).type === 'container' && within(box(el(inside)), box(el(id)))));
    for (let ring = 1; ring < 12; ring++) for (const [dx, dy] of [[ring, 0], [0, ring], [ring, ring], [-ring, ring], [ring, -ring], [0, -ring], [-ring, 0]]){
      const spot = { x: a.x + dx * (a.w + 64), y: a.y + dy * (Math.max(a.h, h) + 64), w, h };
      if (!others.some(id => overlaps(spot, box(el(id)), 24))) return spot;
    }
    return { x: a.x, y: a.y + 400, w, h };
  }
  const addArrow = (from, to, why, label) => {
    const [fs_, ts] = sides(box(el(from)), box(el(to)));
    make(Object.assign({ type: 'arrow', from, to, fromSide: fs_, toSide: ts }, label ? { label: label[0].toLowerCase() + label.slice(1) } : {}));
    report.push(`arrow: ${why}`);
  };
  const block = (r, at) => {
    const look = LOOK[r.kind];
    const d = { type: 'shape', kind: look.kind, color: look.color, size: 'body', x: Math.round(at.x), y: Math.round(at.y), w: look.w, h: at.h || 88,
      text: r.line + '\n' + (r.sub || look.sub) };
    if (look.stroke) d.stroke = look.stroke;
    return make(d);
  };

  // 1. adopt blocks someone already made for a room the board does not link yet, by name
  const linked = new Set(Object.values(links));
  for (const r of game.rooms) if (!els[links[r.id]]){
    const match = Object.keys(els).find(id => !linked.has(id) && el(id).type === 'shape' && core(firstLine(el(id).text)).toLowerCase() === core(r.line).toLowerCase());
    if (match){ links[r.id] = match; linked.add(match); report.push(`linked: ${r.title} to the block already on the board (${match})`); }
  }

  // 2. renames: the block's first line follows the game, and the old name changes everywhere it appears
  const renames = [];
  for (const r of game.rooms){
    const id = links[r.id];
    if (!el(id)) continue;
    const cur = firstLine(el(id).text);
    if (cur === r.line) continue;
    el(id).text = [r.line].concat(el(id).text.split('\n').slice(1)).join('\n'); touch(id);
    report.push(`renamed: "${cur.replace(/\*\*/g, '')}" is now "${r.line.replace(/\*\*/g, '')}"`);
    if (core(cur) !== core(r.line)) renames.push([core(cur), core(r.line)]);
  }
  const table = el(rec.table);
  for (const it of game.items){
    const row = table && rec.items[it.id] && table.rows[rec.items[it.id]];
    if (row && row.c1 !== it.name){ renames.push([row.c1, it.name]); report.push(`renamed: item "${row.c1}" is now "${it.name}"`); }
  }
  for (const [from, to] of renames){
    for (const id of Object.keys(els)){
      const d = el(id), own = Object.values(links).includes(id);
      for (const f of ['text', 'label']) if (typeof d[f] === 'string' && d[f].includes(from)){
        const lines = d[f].split('\n');                // a room block's own first line is already right
        d[f] = lines.map((l, i) => own && f === 'text' && i === 0 ? l : l.split(from).join(to)).join('\n');
        if (d[f] !== lines.join('\n')){ touch(id); }
      }
      if (d.type === 'table') for (const row of Object.values(d.rows)) for (const k of Object.keys(row)) if (k !== 'at' && typeof row[k] === 'string' && row[k].includes(from)){ row[k] = row[k].split(from).join(to); touch(id); }
    }
  }

  // 3. rooms the game no longer has go, with their arrows
  const ids = new Set(game.rooms.map(r => r.id)), goneNames = [];
  for (const [rid, id] of Object.entries(links)) if (!ids.has(rid)){
    if (els[id]){
      const gone = box(el(id));
      if (el(id).color === 'blue' && !holders(id).length){   // a room on the main path leaves no gap: the rest of its row moves left
        Object.keys(els).filter(o => { const b = box(el(o)); return o !== id && b && b.x > gone.x && b.y < gone.y + gone.h && b.y + b.h > gone.y; })
          .forEach(o => { el(o).x -= gone.w + 64; touch(o); });
      } else {                                       // a room in a row inside a section: its neighbours to the right close up
        const home = holders(id).sort((a, b) => box(el(a)).w - box(el(b)).w)[0];
        if (home) Object.keys(els).filter(o => { const d = el(o), b = box(d); return o !== id && d.type === 'shape' && b && b.y === gone.y && b.x > gone.x && holders(o).includes(home); })
          .forEach(o => { el(o).x -= gone.w + 24; touch(o); });
      }
      holders(id).forEach(c => report.push(`check: the section "${el(c).text}" now holds one less, so its title may need a new count`));
      goneNames.push(core(firstLine(el(id).text)));
      removed.push(id);
      arrows().filter(a => el(a).from === id || el(a).to === id).forEach(a => removed.push(a));
      report.push(`removed: ${firstLine(el(id).text).replace(/\*\*/g, '')}, which the game no longer has`);
    }
    delete links[rid];
  }
  removed.forEach(id => delete els[id]);
  for (const name of goneNames){                     // words about a removed room are left for a person to decide on
    const where = Object.keys(els).filter(id => JSON.stringify(el(id)).includes(name));
    if (where.length) report.push(`check: "${name}" is gone from the game but still mentioned in ${where.join(', ')}`);
  }

  // 4. new rooms on the main path go where they belong: in the spot of the room after them,
  //    which moves right along with the rest of its row, and the arrows into it now come to the new room
  const main = game.main;
  for (const [i, rid] of main.entries()){
    if (links[rid]) continue;
    const r = game.rooms.find(x => x.id === rid);
    const after = main.slice(i + 1).find(x => links[x]), before = main.slice(0, i).reverse().find(x => links[x]);
    if (!after){ const at = freeSpot(links[before], LOOK[r.kind].w, 88); links[rid] = block(r, at); addArrow(links[before], links[rid], `${before} to ${rid}`); continue; }
    const B = box(el(links[after])), w = LOOK[r.kind].w, dx = w + 64;
    const row = Object.keys(els).filter(id => { const b = box(el(id)); return b && b.x >= B.x - 1 && b.y < B.y + B.h && b.y + b.h > B.y; });
    const moving = new Set(row);
    row.filter(id => el(id).type === 'container').forEach(c => members(c).forEach(m => moving.add(m)));
    moving.forEach(id => { el(id).x += dx; touch(id); });
    links[rid] = block(r, { x: B.x, y: B.y, h: B.h });
    if (moving.size) report.push(`moved: ${moving.size} things in that row ${dx} to the right, to make room`);
    report.push(`added: ${r.line.replace(/\*\*/g, '')}, between ${before} and ${after}`);
    const into = before ? arrows().filter(a => el(a).to === links[after] && (reaches(links[before], el(a).from) || el(a).from === links[before])) : [];
    into.forEach(a => { el(a).to = links[rid]; el(a).toSide = 'left'; touch(a); });
    if (!into.length && before) addArrow(links[before], links[rid], `${before} to ${rid}`);
    addArrow(links[rid], links[after], `${rid} to ${after}`);
  }

  // 5. new rooms off the main path go beside the rooms like them, or next to where they are reached from
  for (const r of game.rooms){
    if (links[r.id] || main.includes(r.id)) continue;
    const from = (game.edges.find(e => e[1] === r.id) || [])[0];
    if (!from){                                      // nothing leads there yet: stack it above the others of its kind, or near the title
      const others = game.rooms.filter(x => x.kind === r.kind && x.id !== r.id && links[x.id]).map(x => box(el(links[x.id])));
      const at = others.length ? (b => ({ x: b.x, y: b.y - 88 - 32, w: LOOK[r.kind].w, h: 88 }))(others.reduce((m, b) => b.y < m.y ? b : m))
        : freeSpot(links.title, LOOK[r.kind].w, 88);
      links[r.id] = block(r, at);
      report.push(`added: ${r.title} (${r.kind}), not reached from anywhere yet`);
      continue;
    }
    if (r.kind === 'offpath'){                       // the branches of a room off the path go in a column to its left
      const p = box(el(links[from])), sibs = game.rooms.filter(x => x.kind === 'offpath' && x.id !== r.id && links[x.id] && (game.edges.find(e => e[1] === x.id) || [])[0] === from);
      links[r.id] = block(r, { x: p.x - LOOK.offpath.w - 64, y: p.y + sibs.length * (88 + 32), w: LOOK.offpath.w, h: 88 });
      report.push(`added: ${r.title} (${r.kind}), reached from ${from}`);
      continue;
    }
    const kin = game.rooms.filter(x => x.kind === r.kind && x.id !== r.id && links[x.id] && (game.edges.find(e => e[1] === x.id) || [])[0] === from).map(x => links[x.id]);
    const w = LOOK[r.kind].w;
    let at = null, inside = null;
    if (kin.length){
      const boxes = kin.map(k => box(el(k)));
      const column = boxes.every(b => b.x === boxes[0].x) && boxes.length > 1;
      const last = boxes.reduce((m, b) => column ? (b.y > m.y ? b : m) : (b.x > m.x || b.x === m.x && b.y > m.y ? b : m));
      inside = holders(kin[0]).sort((a, b) => box(el(a)).w - box(el(b)).w)[0] || null;
      const clear = s => !Object.keys(els).some(id => { const b = box(el(id)); return b && id !== inside && !(el(id).type === 'container' && within(s, b)) && overlaps(s, b, 0); });   // the row sets the spacing, so only a real overlap blocks a gap
      const line = boxes.filter(b => column ? b.x === last.x : b.y === last.y).sort((a, b) => column ? a.y - b.y : a.x - b.x);
      for (let i = 0; i + 1 < line.length && !at; i++){   // a gap someone left between two of them
        const s = column ? { x: last.x, y: line[i].y + line[i].h + 32, w, h: 88 } : { x: line[i].x + line[i].w + 24, y: last.y, w, h: 88 };
        if ((column ? line[i + 1].y - s.y - 88 >= 32 : line[i + 1].x - s.x - w >= 24) && clear(s)) at = s;
      }
      if (!at) at = column ? { x: last.x, y: last.y + last.h + 32, w, h: 88 } : { x: last.x + last.w + 24, y: last.y, w, h: 88 };
      if (inside){                                   // the section grows to hold it
        report.push(`check: the section "${el(inside).text}" now holds one more, so its title may need a new count`);
        const c = el(inside), cb = box(c);
        if (at.x + w + 24 > cb.x + cb.w){ c.w = at.x + w + 24 - c.x; touch(inside); }
        if (at.y + 88 + 24 > cb.y + cb.h){ c.h = at.y + 88 + 24 - c.y; touch(inside); }
      }
    } else at = freeSpot(links[from], w, 88);
    links[r.id] = block(r, at);
    report.push(`added: ${r.title} (${r.kind}), reached from ${from}`);
  }

  // 6. every connection in the game has a way along the arrows on the board
  for (const [a, b, label] of game.edges){
    if (!links[a] || !links[b] || reaches(links[a], links[b])) continue;
    addArrow(links[a], links[b], `${a} to ${b}`, label);
  }

  // 7. items and companions the table does not list yet get a row
  if (table) for (const it of game.items) if (!rec.items[it.id]){
    const at = Math.max(...Object.values(table.rows).map(r => r.at)) + 1, rid = 'r' + (Math.max(...Object.keys(table.rows).map(k => +k.slice(1))) + 1);
    table.rows[rid] = { at, c1: it.name, c2: '', c3: it.hint };
    rec.items[it.id] = rid; touch(rec.table);
    report.push(`added: a row for ${it.name} in the table`);
  }

  // ---------------------------------------------------------------- the writes, and the record they lead to
  const ops = [];
  for (const id of removed) if (rec.elements[id] === undefined && !added.includes(id)) ops.push({ op: 'delete', path: 'elements/' + id, ifVersion: baseV[id] });
  for (const id of changed) if (els[id] && !added.includes(id)){
    const before = baseD[id], now = el(id), data = {};
    for (const k of Object.keys(now)) if (JSON.stringify(now[k]) !== JSON.stringify(before[k])) data[k] = now[k];
    if (Object.keys(data).length){ ops.push({ op: 'update', path: 'elements/' + id, ifVersion: els[id].v, data }); els[id].v++; }
  }
  for (const id of added){ ops.push({ op: 'set', path: 'elements/' + id, data: el(id) }); els[id].v = 1; }
  const num = id => +(id.match(/\d+/) || [0])[0];
  if (removed.length){                               // the board's order lists every element, back to front
    rec.meta.order = rec.meta.order.filter(id => els[id]).concat(Object.keys(els).filter(id => !rec.meta.order.includes(id)).sort((a, b) => num(a) - num(b)));
    ops.push({ op: 'update', path: 'board/meta', ifVersion: rec.meta.version, data: { order: rec.meta.order } }); rec.meta.version++;
  } else if (added.length) rec.meta.order = rec.meta.order.concat(added);
  const batches = [];
  for (let i = 0; i < ops.length; i += 50) batches.push(ops.slice(i, i + 50));

  if (handNotes.length) console.log(handNotes.map(l => '  note: ' + l).join('\n'));
  console.log(report.length ? report.map(l => '  ' + l).join('\n') : '  The board already matches the game.');
  console.log(`\n${ops.length} write${ops.length === 1 ? '' : 's'} in ${batches.length} batch${batches.length === 1 ? '' : 'es'} for board ${rec.slug}.`);
  if (OPS && ops.length){
    fs.writeFileSync(OPS, JSON.stringify(batches, null, 1));
    fs.writeFileSync(NEXT, JSON.stringify(rec, null, 1));
    console.log(`Wrote ${OPS} and dev/board.next.json. Send each batch with db_write, then run: node dev/pathmap.js --commit`);
  }
})();
