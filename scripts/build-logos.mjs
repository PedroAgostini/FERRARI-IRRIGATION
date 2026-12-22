// Builds every logo variation from the client's original files (LOGO_1.svg, LOGO_2.svg).
// If the master artwork changes, replace those files and run: node scripts/build-logos.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync(new URL('../../LOGO_2.svg', import.meta.url), 'utf8');
const defs = src.match(/<defs>[\s\S]*?<\/defs>/)[0].replace(/\n\s*/g, '');
const p = [...src.matchAll(/<path [^>]*\/>/g)].map((m) => m[0].replace(/ vector-effect="[^"]*"/, ''));
const drop = p[0], base = p[3], cap = p[4], jets = p.slice(5, 11), ferrari = p.slice(12, 19), irrigation = p.slice(19);
const paint = (list, c) => [].concat(list).map((x) => x.replace(/class="[^"]*"/, `fill="${c}"`)).join('');
const raw = (list) => [].concat(list).join('');
const NAVY = '#124672';
const svg = (vb, body, d = defs) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb}">${d}${body}</svg>`;
const out = (n, s) => writeFileSync(new URL(`../public/brand/${n}.svg`, import.meta.url), s);
const symbol = raw([drop, base, cap]) + raw(jets);
const symbolDark = raw([drop, base, cap]) + paint(jets, '#fff');
// Symbol 0..559 x 0..212, wordmark 0..559 x 216..294
const lockup = (sym, word) => svg('0 0 905 152', `<g transform="translate(0 9) scale(.63)">${sym}</g><g transform="translate(388 -146) scale(.925)">${word}</g>`);
out('logo-horizontal', lockup(symbol, raw(ferrari) + paint(irrigation, NAVY)));
out('logo-horizontal-white', lockup(symbolDark, paint(ferrari, '#fff') + paint(irrigation, '#fff')));
out('logo-stacked', svg('0 0 558.97 356.55', raw(p.slice(0, 19)) + paint(irrigation, NAVY)));
out('logo-stacked-white', svg('0 0 558.97 356.55', raw(p.slice(0, 5)) + paint(jets, '#fff') + raw(p[11]) + paint(ferrari, '#fff') + paint(irrigation, '#fff')));
out('mark', svg('0 0 559 212', symbol));
out('mark-white', svg('0 0 559 212', symbolDark));
out('mark-mono', svg('0 0 559 212', paint([drop, base, cap, ...jets], 'currentColor'), ''));
writeFileSync(new URL('../public/favicon.svg', import.meta.url),
  svg('0 0 64 64', `<rect width="64" height="64" rx="14" fill="#0b2c49"/><g transform="translate(5 21) scale(.0966)">${symbolDark}</g>`));
