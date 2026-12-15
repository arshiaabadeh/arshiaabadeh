import { readFileSync } from 'node:fs';

export const W = 1324; // authoring width of every full-width panel

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const svg = (w, h, body) =>
  `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="left:0;top:0">${body}</svg>`;

export const blur = (id, s) =>
  `<filter id="${id}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="${s}"/></filter>`;

// single-colour Simple Icons logo as a data URI
export const tinted = (path, color, stroke = 0) =>
  `data:image/svg+xml;base64,${Buffer.from(readFileSync(path, 'utf8').replace('<svg ', `<svg fill="${color}" stroke="${color}" stroke-width="${stroke}" `)).toString('base64')}`;

export const lineIcon = (d, c = '#8b98a5') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

export const head = (icon, title, sub = '') =>
  `<div class="head">${icon}<div>${esc(title)}${sub && ` <span>${esc(sub)}</span>`}</div></div>`;

// deterministic noise, so re-renders are stable
export const rng = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2 ** 32;
};
