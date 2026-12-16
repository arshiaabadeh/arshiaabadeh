// Toolkit for the animated SVG panels. No dependencies, no scripts, no external
// fonts: GitHub shows SVGs through <img>, where only inline CSS animation runs.
import { readFileSync } from 'node:fs';

export const C = '#00F5FF', M = '#FF007F', V = '#8F00FF';
export const VT = '#BE7BFF'; // violet tint for text: pure violet is too dark on obsidian
export const INK = '#eef6ff', DIM = '#9aa8b8';
const GLYPHS = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8'));

export const n = (v) => String(+v.toFixed(1));
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const line = (p) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
export const poly = (p) => line(p) + 'Z';
export const tw = (s, size) => s.length * size * 0.6;
export const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => {
  const x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16);
  return Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
}).join('');
export const rng = (seed) => () => { // deterministic, so re-renders are stable
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
};

/** Text as outlined JetBrains Mono glyphs: nothing to load, so it can never flash or go missing. */
export function text(x, y, s, size = 16, fill = INK, { bold = false, anchor = 'start', cls = '' } = {}) {
  const left = x - { start: 0, middle: 0.5, end: 1 }[anchor] * tw(s, size);
  const uses = [...s].map((ch, i) => (ch === ' ' ? '' : `<use href="#${bold ? 'b' : 'r'}${ch.codePointAt(0).toString(16)}"${i ? ` x="${i * 600}"` : ''}/>`)).join('');
  return `<g data-text="${esc(s)}"${cls && ` class="${cls}"`} fill="${fill}" transform="translate(${n(left)} ${n(y)}) scale(${+(size / 1000).toFixed(5)})">${uses}</g>`;
}

export const linear = (id, stops, x2 = 1, y2 = 0, attr = '') =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"${attr}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const radial = (id, c) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".45" stop-color="${c}" stop-opacity=".19"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const KEY = { [C]: 'c', [M]: 'm', [V]: 'v', [VT]: 'v' };
export const glow = (x, y, rx, ry, color, o = 1, cls = '') => `<ellipse${cls && ` class="${cls}"`} cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#h${KEY[color]})" opacity="${o}"/>`;

/** Final document. No blur filters: an <img> SVG repaints every frame and gradients stay cheap. */
export function doc(w, h, title, desc, body, { css = '', defs = '', clip = 16 } = {}) {
  const used = [...new Set([...body.matchAll(/href="#([rb][0-9a-f]{2,4})"/g)].map((m) => m[1]))].sort();
  for (const g of used) if (!(g in GLYPHS)) throw new Error(`${title}: no glyph for U+${g.slice(1)}, use a Latin character`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d"><title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>`
    + `<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
    + `<defs>${radial('hc', C)}${radial('hm', M)}${radial('hv', V)}${linear('edge', [[0, C], [0.5, V], [1, M]])}${linear('bg', [[0, '#10131f'], [0.5, '#080a13'], [1, '#0d0818']], 1, 1)}${linear('hd', [[0, '#1d2832'], [1, '#141c27']], 0, 1)}${linear('glass', [[0, '#ffffff', 0.12], [0.5, '#ffffff', 0.02], [1, '#ffffff', 0.06]], 0.5, 1)}`
    + `<clipPath id="card"><rect width="${w}" height="${h}" rx="${clip}"/></clipPath>${used.map((g) => `<path id="${g}" d="${GLYPHS[g]}"/>`).join('')}${defs}</defs><g clip-path="url(#card)">${body}</g></svg>\n`;
}

export const ICON = {
  user: 'M12 12a4.5 4.5 0 1 0 0-9 4.500 4.500 0 0 0 0 9M3.500 21c.6-4.500 4-6.500 8.500-6.500s7.900 2 8.500 6.500',
  orbit: 'M12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M2 12c0-3 4.500-5 10-5s10 2 10 5-4.500 5-10 5-10-2-10-5',
  wave: 'M2 15c3 0 3-8 6-8s3 11 6 11 3-9 8-9',
  repo: 'M5 4.500A2.500 2.500 0 0 1 7.500 2H20v15H7.500A2.500 2.500 0 0 0 5 19.500zM5 19.500A2.500 2.500 0 0 0 7.500 22H20v-5',
  snake: 'M3 19h9a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h10M18 7l3-2M18 7l3 2',
};
const HEAD = 50;
/** Panel shell with the same title bar as the Tech Spectrum and Telemetry panels. Content starts at y=50. */
export function panel(w, h, icon, title, sub = '') {
  return `<rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${HEAD}" fill="url(#hd)"/><path d="M0 ${HEAD}H${w}" stroke="#2d424f" stroke-width="2"/>`
    + `<g transform="translate(18 13)" fill="none" stroke="${C}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[icon]}"/></g>${text(54, 32, title, 19.5, '#f2f6fa', { bold: true })}${sub ? text(54 + tw(title + ' ', 19.5), 32, sub, 19.5, '#8b98a5') : ''}`;
}
export const frame = (w, h) => `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="15" fill="none" stroke="#2d424f" stroke-width="2"/><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="15" fill="none" stroke="url(#edge)" stroke-opacity=".55" stroke-width="1.500"/>`;
export const grid = (w, h, y = HEAD, step = 37) => {
  let d = '';
  for (let x = step; x < w; x += step) d += `M${x} ${y}V${h}`;
  for (let yy = y + step; yy < h; yy += step) d += `M0 ${yy}H${w}`;
  return `<path d="${d}" stroke="#6fa8c8" stroke-opacity=".09"/>`;
};
export const headerBar = (w, icon, title, sub) => doc(w, 52, title, title, panel(w, 52, icon, title, sub) + frame(w, 52), { clip: 10 });
