#!/usr/bin/env node
/* =========================================================================
   THE PATH MAP AS A PICTURE. The Pie Heist Path Map is a whiteboard in the Claude project, and
   dev/board.json keeps a snapshot of it. This draws that snapshot as docs/path-map.svg, with the
   board's own layout, colours, arrows and table, and writes docs/path-map.md around it, so
   GitHub or any browser shows the map.
     node dev/mapdraw.js     writes docs/path-map.svg and docs/path-map.md
   Run it after syncing the board (dev/README.md). It needs Playwright, only to measure text, so
   long lines wrap the way they will in the picture.
   ========================================================================= */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const HOME = path.join(__dirname, '..');
const board = JSON.parse(fs.readFileSync(path.join(__dirname, 'board.json'), 'utf8'));

/* Runs in the browser: the whole board as one SVG. */
function drawBoard(board){
  const SIZE = { title: 44, large: 28, body: 16, small: 13 };
  const COLOR = { blue: ['#e3ecff', '#4a72d9'], green: ['#e1f5e7', '#3a9a5c'], pink: ['#ffe3ec', '#d6507e'],   // fill and edge
    white: ['#ffffff', '#9aa1ad'], terracotta: ['#ffffff', '#c8553d'] };
  const INK = '#23262f', LINE = '#5b6170', MUTED = '#555b68';
  const els = Object.entries(board.elements).map(([id, e]) => Object.assign({ id }, e.d));
  const byId = Object.fromEntries(els.map(d => [d.id, d]));
  const c = document.createElement('canvas').getContext('2d');
  const measure = (s, px, bold) => { c.font = (bold ? 'bold ' : '') + px + 'px Arial'; return c.measureText(s).width; };
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const num = v => +v.toFixed(1);

  /* Board text: "**bold**" marks bold words, and "\n" starts a new line. Lines wrap at max pixels,
     breaking only at spaces. Each line comes back as runs of plain and bold text. */
  const para = (text, px, max) => {
    const out = [];
    String(text).split('\n').forEach(line => {
      const words = [];
      line.split('**').forEach((part, i) => part.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)){ if (words.length) words[words.length - 1].space = true; return; }
        words.push({ w: tok, b: i % 2 === 1, space: false });
      }));
      const chunks = [];   // words joined with no space between them never split
      let cur = [];
      words.forEach(wd => { cur.push(wd); if (wd.space){ chunks.push(cur); cur = []; } });
      if (cur.length) chunks.push(cur);
      const space = measure(' ', px, false), width = ch => ch.reduce((n, wd) => n + measure(wd.w, px, wd.b), 0);
      let row = [], rw = 0;
      const flush = () => {
        if (!row.length) return;
        const runs = [];
        row.forEach((ch, i) => ch.forEach((wd, k) => {
          const s = (i && !k ? ' ' : '') + wd.w, last = runs[runs.length - 1];
          if (last && last.b === wd.b) last.s += s; else runs.push({ s, b: wd.b });
        }));
        out.push({ runs, w: rw });
        row = []; rw = 0;
      };
      chunks.forEach(ch => {
        const w = width(ch);
        if (row.length && rw + space + w > max) flush();
        rw += (row.length ? space : 0) + w; row.push(ch);
      });
      flush();
    });
    return out;
  };
  // lines of text whose block starts at top; x is the left edge, or the middle with anchor "middle"
  const lineHeight = px => px * 1.28;
  const textLines = (lines, x, top, px, anchor, color, lh = lineHeight(px)) => lines.map((l, i) =>
    `<text x="${num(x)}" y="${num(top + (i + 0.5) * lh + px * 0.35)}" font-size="${px}"${anchor ? ` text-anchor="${anchor}"` : ''} fill="${color}">` +
    l.runs.map(r => r.b ? `<tspan font-weight="bold">${esc(r.s)}</tspan>` : esc(r.s)).join('') + '</text>').join('');

  const bounds = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const grow = (x, y, w, h) => { bounds.x0 = Math.min(bounds.x0, x); bounds.y0 = Math.min(bounds.y0, y); bounds.x1 = Math.max(bounds.x1, x + w); bounds.y1 = Math.max(bounds.y1, y + h); };

  /* ---- the pieces ---- */
  const container = d => {
    grow(d.x, d.y, d.w, d.h);
    return `<rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" rx="18" fill="#f3f4f8" stroke="#c9cdd8" stroke-width="1.5"/>` +
      textLines(para('**' + d.text + '**', 13, d.w - 28), d.x + 14, d.y + 3, 13, null, MUTED);
  };
  const shape = d => {
    grow(d.x, d.y, d.w, d.h);
    const [fill, edge] = COLOR[d.color] || COLOR.white, px = SIZE[d.size] || SIZE.body, pill = d.kind === 'pill';
    const pad = pill ? Math.min(d.h / 2, 20) : 12, lines = para(d.text || '', px, d.w - pad * 2), lh = lineHeight(px);
    return `<rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" rx="${pill ? d.h / 2 : 14}" fill="${fill}" stroke="${d.stroke ? COLOR[d.stroke][1] : edge}" stroke-width="${d.stroke ? 3 : 2}"/>` +
      textLines(lines, d.x + d.w / 2, d.y + (d.h - lines.length * lh) / 2, px, 'middle', INK);
  };
  const words = d => {
    const px = SIZE[d.size] || SIZE.body, heading = d.size === 'title' || d.size === 'large';
    const lines = para(heading ? '**' + d.text.replace(/\*\*/g, '') + '**' : d.text, px, d.wrap || 4000);
    grow(d.x, d.y, Math.max(...lines.map(l => l.w)), lines.length * lineHeight(px));
    return textLines(lines, d.x, d.y, px, null, INK);
  };
  const table = d => {
    const cols = Object.entries(d.cols).sort((a, b) => a[1].at - b[1].at), rows = Object.values(d.rows).sort((a, b) => a.at - b.at);
    const px = 14, pad = 10, lh = lineHeight(px);
    let y = d.y, s = '';
    rows.forEach((r, i) => {
      let x = d.x;
      const cells = cols.map(([k, col]) => { const cell = { x, w: col.w, lines: para(i ? r[k] || '' : '**' + (r[k] || '') + '**', px, col.w - pad * 2) }; x += col.w; return cell; });
      const h = Math.max(1, ...cells.map(cl => cl.lines.length)) * lh + pad * 2;
      cells.forEach(cl => { s += `<rect x="${cl.x}" y="${num(y)}" width="${cl.w}" height="${num(h)}" fill="${i ? '#ffffff' : '#eef1f7'}" stroke="#c9cdd8"/>` + textLines(cl.lines, cl.x + pad, y + pad, px, null, INK, lh); });
      y += h;
    });
    grow(d.x, d.y, cols.reduce((n, [, col]) => n + col.w, 0), y - d.y);
    return s;
  };

  /* ---- arrows: straight, or with right-angle bends between the sides they join ---- */
  const solid = els.filter(d => d.w && d.h);
  const side = (b, s) => s === 'left' ? [b.x, b.y + b.h / 2] : s === 'right' ? [b.x + b.w, b.y + b.h / 2] : s === 'top' ? [b.x + b.w / 2, b.y] : [b.x + b.w / 2, b.y + b.h];
  // the middle of the widest gap between y0 and y1 that nothing between x0 and x1 crosses
  const clearLane = (x0, x1, y0, y1) => {
    const cuts = solid.filter(b => b.x < x1 && b.x + b.w > x0 && b.y < y1 && b.y + b.h > y0).map(b => [Math.max(y0, b.y), Math.min(y1, b.y + b.h)]).sort((p, q) => p[0] - q[0]);
    const free = [];
    let at = y0;
    for (const [a, b] of cuts){ if (a > at) free.push([at, a]); at = Math.max(at, b); }
    if (at < y1) free.push([at, y1]);
    const g = free.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]))[0] || [y0, y1];
    return (g[0] + g[1]) / 2;
  };
  const across = s => s === 'left' || s === 'right';
  const route = d => {
    const A = byId[d.from], B = byId[d.to];
    if (!d.fromSide || !d.toSide){        // from the end of one row down to the start of another, along the clearest lane
      const [sx, sy] = side(A, 'bottom'), [tx, ty] = side(B, 'top'), lane = clearLane(Math.min(sx, tx), Math.max(sx, tx), sy, ty);
      return [[sx, sy], [sx, lane], [tx, lane], [tx, ty]];
    }
    const [sx, sy] = side(A, d.fromSide), [tx, ty] = side(B, d.toSide);
    if (across(d.fromSide) && across(d.toSide)){ if (Math.abs(sy - ty) < 1) return [[sx, sy], [tx, ty]]; const mx = (sx + tx) / 2; return [[sx, sy], [mx, sy], [mx, ty], [tx, ty]]; }
    if (!across(d.fromSide) && !across(d.toSide)){ if (Math.abs(sx - tx) < 1) return [[sx, sy], [tx, ty]]; const my = (sy + ty) / 2; return [[sx, sy], [sx, my], [tx, my], [tx, ty]]; }
    return across(d.fromSide) ? [[sx, sy], [tx, sy], [tx, ty]] : [[sx, sy], [sx, ty], [tx, ty]];
  };
  const labels = [];
  const arrow = d => {
    const pts = route(d);
    pts.forEach(([x, y]) => grow(x, y, 0, 0));
    if (d.label){                          // the label sits halfway along the arrow
      const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      let half = lens.reduce((a, b) => a + b, 0) / 2, i = 0;
      while (i < lens.length - 1 && half > lens[i]){ half -= lens[i]; i++; }
      const k = lens[i] ? half / lens[i] : 0, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
      const w = measure(d.label, 13, false);
      labels.push(`<rect x="${num(x - w / 2 - 6)}" y="${num(y - 10)}" width="${num(w + 12)}" height="20" rx="6" fill="#ffffff" stroke="#d5d8e0"/>` +
        `<text x="${num(x)}" y="${num(y + 4.5)}" font-size="13" text-anchor="middle" fill="${MUTED}">${esc(d.label)}</text>`);
    }
    return `<polyline points="${pts.map(p => num(p[0]) + ',' + num(p[1])).join(' ')}" fill="none" stroke="${LINE}" stroke-width="2" marker-end="url(#head)"/>`;
  };

  /* ---- everything, from the back to the front ---- */
  const of = type => els.filter(d => d.type === type);
  const layers = [of('container').map(container), of('arrow').map(arrow), of('shape').map(shape), of('text').map(words), of('table').map(table), labels];
  const pad = 40, x = bounds.x0 - pad, y = bounds.y0 - pad, w = Math.ceil(bounds.x1 - bounds.x0 + pad * 2), h = Math.ceil(bounds.y1 - bounds.y0 + pad * 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" font-family="Arial, Helvetica, sans-serif">\n` +
    `<title>${esc(board.meta.title || 'Path map')}</title>\n` +
    `<defs><marker id="head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${LINE}"/></marker></defs>\n` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff"/>\n` +
    layers.map(l => l.join('\n')).join('\n') + '\n</svg>\n';
}

/* The page around the picture: what the colours mean, and the table again as text you can read on a phone. */
function page(board){
  const t = board.elements[board.table].d;
  const cols = Object.keys(t.cols).sort((a, b) => t.cols[a].at - t.cols[b].at), rows = Object.values(t.rows).sort((a, b) => a.at - b.at);
  const cell = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return `# ${board.meta.title || 'Path map'}

How the rooms connect. It is drawn by \`node dev/mapdraw.js\` from \`dev/board.json\`, the
snapshot of the "Pie Heist Path Map" whiteboard in the Claude project. Click the picture to open
it on its own, then zoom in.

![The path map: every room and how they connect](path-map.svg)

Blue: the main path. Green: rooms you branch into. Pink: dead ends. White: not on the path yet.

## What carries between rooms

| ${cols.map(k => cell(rows[0][k])).join(' | ')} |
| ${cols.map(() => '---').join(' | ')} |
${rows.slice(1).map(r => '| ' + cols.map(k => cell(r[k])).join(' | ') + ' |').join('\n')}

To redraw this page after the whiteboard changes, sync the board (see \`dev/README.md\`), then
run \`node dev/mapdraw.js\`.
`;
}

(async () => {
  const browser = await chromium.launch();
  const tab = await browser.newPage();
  const svg = await tab.evaluate(drawBoard, board);
  await browser.close();
  fs.writeFileSync(path.join(HOME, 'docs', 'path-map.svg'), svg);
  fs.writeFileSync(path.join(HOME, 'docs', 'path-map.md'), page(board));
  console.log(`docs/path-map.svg: ${Math.round(svg.length / 1024)} KB, and docs/path-map.md`);
})();
