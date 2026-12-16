import { C, M, V, n, text, linear, doc, glow } from './svg.mjs';
import { DRIFT } from './hero.mjs';

export function footer(mobile) {
  const w = mobile ? 600 : 1200, h = 120, P = 600;
  const crest = (y, amp, ph, fill, cls, o) => {
    let d = '';
    for (let x = -P; x <= w + P; x += 20) d += `${d ? 'L' : 'M'}${x} ${n(y + amp * Math.sin((2 * Math.PI * x) / P + ph) + amp * 0.35 * Math.sin((4 * Math.PI * x) / P + ph * 2))}`;
    return `<g class="${cls}"><path d="${d}V${h + 10}H${-P}Z" fill="url(#${fill})" opacity="${o}"/><path d="${d}" fill="none" stroke="url(#${fill}l)" stroke-width="7" stroke-opacity=".2"/><path d="${d}" fill="none" stroke="url(#${fill}l)" stroke-width="2"/></g>`;
  };
  const u = (id, a, b) => linear(id, [[0, a, 0.55], [1, '#080a13', 0.2]], 0, 1) + `<linearGradient id="${id}l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${P}" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>`;
  return doc(w, h, 'Thanks for stopping by!', 'Animated neon wave footer', `<rect width="${w}" height="${h}" fill="url(#bg)"/>${glow(w / 2, 40, w * 0.45, 80, V, 0.7)}${crest(62, 15, 0.4, 'w3', 'd3', 0.8)}${crest(76, 13, 2.2, 'w2', 'd2', 0.8)}${crest(92, 10, 4.1, 'w1', 'd1', 0.9)}${text(w / 2, 42, 'Thanks for stopping by!', mobile ? 26 : 25, '#fff', { bold: true, anchor: 'middle', cls: 'th' })}`, {
    css: `${DRIFT(P)}.th{animation:th 4s ease-in-out infinite}@keyframes th{50%{fill:#9ffbff}}`, defs: u('w1', C, V) + u('w2', V, M) + u('w3', '#1f4bff', C),
  });
}
