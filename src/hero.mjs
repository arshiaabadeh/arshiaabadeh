import { C, M, V, VT, INK, n, poly, text, linear, glow, doc, rng, tw } from './svg.mjs';

// Display letterforms drawn for this banner, 100 units tall
function letter(ch, W = 98, s = 24) {
  const H = 100, r = W - s, c = 22, i = 9, m = W / 2;
  if (ch === 'I') return [[[[0, 0], [s, 0], [s, H], [0, H]]], s];
  return [{
    A: [[[0, H], [0, c], [c, 0], [W - c, 0], [W, c], [W, H], [r, H], [r, 74], [s, 74], [s, H]], [[s, 53], [s, 22 + i], [s + i, 22], [r - i, 22], [r, 22 + i], [r, 53]]],
    R: [[[0, 0], [W - 18, 0], [W, 18], [W, 46], [W - 18, 64], [W - 14, 64], [W, 78], [W, H], [r, H], [r, 84], [r - 16, 66], [s, 66], [s, H], [0, H]], [[s, 21], [r - 8, 21], [r, 29], [r, 37], [r - 8, 45], [s, 45]]],
    S: [[[19, 0], [W, 0], [W - 9, 21], [s + 6, 21], [s, 27], [s, 33], [s + 6, 39], [W - 19, 39], [W, 58], [W, 81], [W - 19, H], [0, H], [9, 79], [r - 6, 79], [r, 73], [r, 67], [r - 6, 61], [19, 61], [0, 42], [0, 19]]],
    H: [[[0, 0], [s, 0], [s, 39], [r, 39], [r, 0], [W, 0], [W, H], [r, H], [r, 61], [s, 61], [s, H], [0, H]]],
    Y: [[[0, 0], [s, 0], [s, 30], [s + 9, 39], [r - 9, 39], [r, 30], [r, 0], [W, 0], [W, 42], [W - 19, 61], [m + s / 2, 61], [m + s / 2, H], [m - s / 2, H], [m - s / 2, 61], [19, 61], [0, 42]]],
    B: [[[0, 0], [W - 18, 0], [W - 3, 15], [W - 3, 38], [W - 14, 49], [W, 62], [W, 82], [W - 18, H], [0, H]], [[s, 20], [r - 9, 20], [r - 3, 26], [r - 3, 34], [r - 9, 40], [s, 40]], [[s, 60], [r - 6, 60], [r, 66], [r, 74], [r - 6, 80], [s, 80]]],
    D: [[[0, 0], [W - c, 0], [W, c], [W, H - c], [W - c, H], [0, H]], [[s, 21], [r - i, 21], [r, 21 + i], [r, 79 - i], [r - i, 79], [s, 79]]],
    E: [[[0, 0], [W, 0], [W - 9, 21], [s, 21], [s, 39], [W - 16, 39], [W - 16, 61], [s, 61], [s, 79], [W - 9, 79], [W, H], [0, H]]],
  }[ch], W];
}
const GAP = 17, SPACE = 46;
const width = (s) => [...s].reduce((a, ch) => a + (ch === ' ' ? SPACE : letter(ch)[1] + GAP), -GAP);
function word(s, cx, y, k) {
  let x = cx - (width(s) * k) / 2, d = '';
  for (const ch of s) {
    if (ch === ' ') { x += SPACE * k; continue; }
    const [shapes, w] = letter(ch);
    for (const p of shapes) d += poly(p.map(([a, b]) => [x + a * k, y + b * k]));
    x += (w + GAP) * k;
  }
  return d;
}

// One soft ribbon: the same periodic curve stroked wide-to-narrow, drifting by exactly one period
function aurora(w, y, amp, P, phase, size, stroke, cls) {
  let d = '';
  for (let x = -P - 60; x <= w + P + 60; x += 20) {
    const a = (2 * Math.PI * x) / P + phase;
    d += `${d ? 'L' : 'M'}${x} ${n(y + amp * Math.sin(a) + amp * 0.42 * Math.sin(2 * a + 1.3))}`;
  }
  return `<g class="${cls}" fill="none" stroke="url(#${stroke})" stroke-linejoin="round"><defs><path id="${cls}" d="${d}"/></defs>${Array.from({ length: 13 }, (_, i) => `<use href="#${cls}" stroke-width="${n(size * (1 - i / 13.5))}" stroke-opacity="${(0.022 + i * 0.0035).toFixed(3)}"/>`).join('')}<use href="#${cls}" stroke-width="2.600" stroke-opacity=".8"/></g>`;
}
export const ribbon = aurora;
const loop = (id, P, stops) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${P}" y2="0" spreadMethod="repeat">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
export const AURORA = (P) => loop('a1', P, [[0, C], [0.35, V], [0.65, '#1f4bff'], [1, C]]) + loop('a2', P, [[0, V], [0.4, M], [0.7, '#2b3cff'], [1, V]]) + loop('a3', P, [[0, '#1636c9'], [0.5, C], [1, '#1636c9']]);
export const DRIFT = (P) => `.d1{animation:dr 17s linear infinite}.d2{animation:dr 25s linear infinite reverse}.d3{animation:dr 33s linear infinite}@keyframes dr{to{transform:translateX(-${P}px)}}`;

function build(w, h, lines, k, y0, lead, subs) {
  const P = 800, cx = w / 2, r = rng(5);
  let gridD = '', spark = '';
  for (let x = cx % 40; x < w; x += 40) gridD += `M${x} 0V${h}`;
  for (let y = 20; y < h; y += 40) gridD += `M0 ${y}H${w}`;
  for (let i = 0; i < (w > 900 ? 34 : 20); i++) {
    const x = cx % 40 + 40 * Math.floor(r() * (w / 40)), y = 20 + 40 * Math.floor(r() * (h / 40));
    spark += `<path class="tw" style="animation-delay:-${n(r() * 5)}s" d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="${[C, VT, M][i % 3]}" stroke-width="1.400"/>`;
  }
  const face = lines.map((s, i) => word(s, cx, y0 + i * lead, k)).join('');
  const half = (Math.max(...lines.map(width)) * k) / 2, bottom = y0 + (lines.length - 1) * lead + 100 * k;
  const body = `<rect width="${w}" height="${h}" fill="url(#bg)"/>${glow(cx, h * 0.45, w * 0.5, h * 0.75, V, 0.55)}
${aurora(w, h * 0.3, 34, P, 0, 190, 'a1', 'd1')}${aurora(w, h * 0.78, 30, P, 2.1, 170, 'a2', 'd2')}${aurora(w, h * 0.55, 46, P, 4, 130, 'a3', 'd3')}
<path class="gr" d="${gridD}" stroke="#9fe8ff" stroke-opacity=".12"/>${spark}
<ellipse cx="${cx}" cy="${n((y0 + bottom) / 2 + 12)}" rx="${n(half * 1.25)}" ry="${n((bottom - y0) * 0.95 + 36)}" fill="url(#shade)"/>
<g class="halo" fill="none" stroke="url(#face)" stroke-linejoin="round">${[[26, 0.07], [16, 0.1], [9, 0.18], [4, 0.35]].map(([s, o]) => `<path d="${face}" stroke-width="${s}" stroke-opacity="${o}"/>`).join('')}</g>
<path d="${face}" fill-rule="evenodd" fill="url(#face)"/><path d="${face}" fill-rule="evenodd" fill="url(#sheen)"/><path d="${face}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.100"/>
<g clip-path="url(#tc)"><path class="shine" d="M${n(cx - half - 130)} ${y0 - 4}h44l-34 ${n(bottom - y0 + 8)}h-44z" fill="#fff" opacity=".75"/></g>
${subs}<g fill="none" stroke-width="2.200"><path d="M18 44V18H44M18 ${h - 44}V${h - 18}H44" stroke="${C}"/><path d="M${w - 44} 18H${w - 18}V44M${w - 18} ${h - 44}V${h - 18}H${w - 44}" stroke="${M}"/></g>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="15" fill="none" stroke="url(#edge)" stroke-width="2"/>`;
  return doc(w, h, 'Arshiya Abadeh', 'Full-Stack Web Developer. React, TypeScript, Node.js.', body, {
    css: `${DRIFT(P)}.tw{animation:tw 5s ease-in-out infinite}@keyframes tw{0%,100%{opacity:.1}50%{opacity:1}}.gr{animation:gr 6s ease-in-out infinite}@keyframes gr{50%{stroke-opacity:.24}}`
      + `.halo{animation:ha 4s ease-in-out infinite}@keyframes ha{50%{opacity:.55}}.shine{animation:sh 7s cubic-bezier(.6,0,.3,1) infinite}@keyframes sh{0%,50%{transform:none}85%,100%{transform:translateX(${n(half * 2 + 260)}px)}}`,
    defs: `${AURORA(P)}<linearGradient id="face" gradientUnits="userSpaceOnUse" x1="${n(cx - half)}" y1="0" x2="${n(cx + half)}" y2="0"><stop offset="0" stop-color="${C}"/><stop offset=".5" stop-color="#a45bff"/><stop offset="1" stop-color="#ff2f97"/></linearGradient>`
      + `<linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${n(y0 + (lines.length > 1 ? lead : 100 * k))}" spreadMethod="repeat"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
      + `<radialGradient id="shade"><stop offset="0" stop-color="#05060e" stop-opacity=".78"/><stop offset=".6" stop-color="#05060e" stop-opacity=".5"/><stop offset="1" stop-color="#05060e" stop-opacity="0"/></radialGradient><clipPath id="tc"><path clip-rule="evenodd" d="${face}"/></clipPath>`,
  });
}
function subtitle(cx, y, parts, size) {
  const sep = '  •  ', all = parts.join(sep);
  let x = cx - tw(all, size) / 2, out = '';
  parts.forEach((p, i) => {
    if (i) { out += text(x, y, sep, size, [C, VT, M][(i - 1) % 3], { bold: true }); x += tw(sep, size); }
    out += text(x, y, p, size, INK, { bold: p.startsWith('Full') }); x += tw(p, size);
  });
  return out;
}
export const hero = (mobile) => (mobile
  ? build(600, 340, ['ARSHIYA', 'ABADEH'], 0.72, 60, 90, subtitle(300, 264, ['Full-Stack Web Developer'], 24) + subtitle(300, 300, ['React', 'TypeScript', 'Node.js'], 20))
  : build(1200, 280, ['ARSHIYA ABADEH'], 0.7, 82, 0, subtitle(600, 206, ['Full-Stack Web Developer', 'React', 'TypeScript', 'Node.js'], 20)));
