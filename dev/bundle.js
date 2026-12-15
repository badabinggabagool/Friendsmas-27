#!/usr/bin/env node
/* =========================================================================
   ONE FILE TO TAKE AWAY. The game lives in a folder: index.html, its words in script.js,
   the physics library in lib/ and pictures in art/. This puts them all back into a single
   HTML file that works on its own, for downloading, sending, or opening without the folder.
     node dev/bundle.js                    writes friendsmas-final-answer.html beside the game's folder
     node dev/bundle.js path/to/out.html   writes it there
   Every <script src="..."> goes inside the page, every picture in art/ that the code names
   (like 'art/happy.webp') becomes a data: address, and the fonts in fonts/ go inside the page
   too, so the file plays with no internet. The game itself is not changed.
   ========================================================================= */
const fs = require('fs'), path = require('path');
const HOME = path.join(__dirname, '..');
const out = path.resolve(process.argv[2] || path.join(HOME, '..', 'friendsmas-final-answer.html'));
const MIME = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml' };

let html = fs.readFileSync(path.join(HOME, 'index.html'), 'utf8');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  const code = fs.readFileSync(path.join(HOME, src), 'utf8');
  if (/<\/script/i.test(code)) throw new Error(src + ' contains "</script", so it cannot go inside the page');
  return `<script>/* ${src} */\n${code}</script>`;
});
html = html.replace(/<link href="(fonts\/[\w.-]+\.css)" rel="stylesheet">/g, (m, href) => {
  const dir = path.dirname(path.join(HOME, href));
  const css = fs.readFileSync(path.join(HOME, href), 'utf8').replace(/url\('([\w.-]+\.woff2)'\)/g, (u, f) =>
    `url('data:font/woff2;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}')`);
  return `<style>/* ${href} */\n${css}</style>`;
});
html = html.replace(/(['"])(art\/[\w.-]+\.(webp|png|jpe?g|gif|svg))\1/g, (m, q, file, ext) =>
  q + `data:${MIME[ext]};base64,` + fs.readFileSync(path.join(HOME, file)).toString('base64') + q);

const left = html.match(/<script src=|['"]art\/|<link [^>]*href=|https?:\/\/fonts\./g);
if (left) throw new Error('the page still points at a file outside it: ' + left.join(', '));
fs.writeFileSync(out, html);
console.log(`${out}: ${Math.round(fs.statSync(out).size / 1024)} KB, all in one file`);
