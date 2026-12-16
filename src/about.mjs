// Dossier HUD: five modules come online one after another, hold, then reset together.
import { ABOUT } from './config.mjs';
import { C, M, VT, INK, DIM, n, text, tw, panel, frame, grid, glow, linear, doc, mix } from './svg.mjs';

const T = 18, STEP = 12, COL = [C, VT, M, C, VT]; // seconds per loop, % between modules
const BAD = '#b9c6d6';

function chips(x, y, maxW, items, size, c) {
  let out = '', cx = x, cy = y;
  for (const s of items) {
    const w = tw(s, size) + 22, h = size * 1.75;
    if (cx + w > x + maxW) { cx = x; cy += h + 7; }
    out += `<rect x="${n(cx)}" y="${n(cy)}" width="${n(w)}" height="${n(h)}" rx="7" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-opacity=".65"/>${text(cx + 11, cy + size * 1.22, s, size, INK)}`;
    cx += w + 8;
  }
  return [out, cy + size * 1.75];
}
const bodies = {
  identity: () => text(18, 63, ABOUT.name, 25, '#fff', { bold: true }) + text(18, 90, ABOUT.role, 16, BAD) + text(18, 112, ABOUT.location, 16, C),
  education: () => text(18, 63, ABOUT.degree, 21, '#fff', { bold: true }) + text(18, 92, '@', 16, M, { bold: true }) + text(18 + 2 * 9.6, 92, ABOUT.school, 16, BAD),
  building: () => ABOUT.building.map((s, i) => text(18, 58 + i * 25, i ? ' ' : '[', 17, M, { bold: true }) + text(28.2, 58 + i * 25, `"${s}"`, 17, INK) + text(28.2 + tw(`"${s}"`, 17), 58 + i * 25, i === ABOUT.building.length - 1 ? ']' : ',', 17, M, { bold: true })).join(''),
  stack: (w, tall) => {
    let y = 42, out = '';
    for (const [label, items] of Object.entries(ABOUT.stack)) {
      const c = label === 'Frontend' ? C : VT;
      if (tall) { const [s, end] = chips(18, y + 24, w - 34, items, 15, c); out += text(18, y + 15, label, 16, c, { bold: true }) + s; y = end + 10; }
      else { out += text(18, y + 22, label, 18, c, { bold: true }) + chips(130, y, w - 140, items, 18, c)[0]; y += 41; }
    }
    return out;
  },
  environment: () => ABOUT.environment.map((s, i) => text(18, 58 + i * 23, s, 16, INK)).join('') + text(18, 110, 'Status', 16, DIM) + `<circle class="ping" cx="97" cy="104.500" r="9" fill="${C}" opacity=".3"/><circle cx="97" cy="104.500" r="5" fill="${C}"/>` + text(112, 110, ABOUT.status, 16, C, { bold: true }),
};
const MODULES = [['IDENTITY', 'identity'], ['EDUCATION', 'education'], ['BUILDING', 'building'], ['CORE STACK', 'stack'], ['ENVIRONMENT', 'environment']];

function module(i, x, y, w, h, scale = 1, tall = false) {
  const [title, key] = MODULES[i], c = COL[i], id = i + 1;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><rect x="5" y="6" width="${w}" height="${h}" rx="12" fill="${mix(c, '#080a13', 0.8)}"/><rect width="${w}" height="${h}" rx="12" fill="#0c1120"/><rect width="${w}" height="${h}" rx="12" fill="url(#glass)" stroke="#2d424f" stroke-width="1.500"/>
<rect class="b${id}" width="${w}" height="${h}" rx="12" fill="${c}" fill-opacity=".05" stroke="${c}" stroke-width="2"/><path class="b${id}" d="M0 30V12A12 12 0 0 1 12 0H60M${w - 60} ${h}H${w - 12}A12 12 0 0 0 ${w} ${h - 12}V${h - 30}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>
${text(18, 27, `0${id}`, 15, c, { bold: true })}${text(18 + 3 * 9, 27, `// ${title}`, 15, '#c8d3df', { bold: true })}
<circle cx="${w - 20}" cy="22" r="5" fill="${mix(c, '#0c1120', 0.75)}" stroke="${c}" stroke-opacity=".5"/><g class="l${id}"><circle cx="${w - 20}" cy="22" r="13" fill="${c}" opacity=".22"/><circle cx="${w - 20}" cy="22" r="5" fill="${c}"/><circle cx="${w - 21.5}" cy="20.500" r="1.600" fill="#fff"/></g>
<g class="k${id}">${bodies[key](w, tall)}</g><clipPath id="m${id}"><rect width="${w}" height="${h}" rx="12"/></clipPath><g clip-path="url(#m${id})"><g class="s${id}" style="--h:${h + 44}px" opacity="0"><rect y="-44" width="${w}" height="42" fill="url(#sw${i})"/><path d="M0 -2H${w}" stroke="${c}" stroke-width="2.500"/></g></g></g>`;
}

function css() {
  let out = `.ping{transform-box:fill-box;transform-origin:center;animation:pg 2s ease-out infinite}@keyframes pg{0%{transform:scale(.6);opacity:.6}100%{transform:scale(1.700);opacity:0}}`;
  for (let i = 0; i < 5; i++) {
    const id = i + 1, s = 2 + i * STEP, p = (d) => `${n(s + d)}%`;
    out += `.k${id}{animation:k${id} ${T}s linear infinite}@keyframes k${id}{0%,${p(3)}{opacity:.06}${p(4)}{opacity:.75}${p(4.6)}{opacity:.2}${p(5.6)}{opacity:.95}${p(6.2)}{opacity:.55}${p(7.5)},96%{opacity:1}99%,100%{opacity:.06}}`
      + `.b${id}{animation:b${id} ${T}s linear infinite}@keyframes b${id}{0%,${p(0)}{opacity:.08}${p(1.5)}{opacity:1}${p(3)}{opacity:.4}${p(5)}{opacity:1}${p(9)},96%{opacity:.62}99%,100%{opacity:.08}}`
      + `.l${id}{animation:l${id} ${T}s linear infinite}@keyframes l${id}{0%,${p(0.5)}{opacity:0}${p(1)}{opacity:1}${p(1.8)}{opacity:.15}${p(2.4)},96%{opacity:1}99%,100%{opacity:0}}`
      + `.s${id}{animation:s${id} ${T}s linear infinite}@keyframes s${id}{0%,${p(1)}{opacity:0;transform:none}${p(1.2)}{opacity:1;transform:none}${p(8.5)}{opacity:1;transform:translateY(var(--h))}${p(8.8)},100%{opacity:0;transform:translateY(var(--h))}}`;
  }
  return out;
}
export function about(mobile) {
  const defs = COL.map((c, i) => linear(`sw${i}`, [[0, c, 0], [1, c, 0.34]], 0, 1)).join('');
  const ticks = (x, y) => COL.map((c, i) => `<rect x="${x + i * 26}" y="${y}" width="20" height="6" rx="3" fill="#2a3745"/><rect class="l${i + 1}" x="${x + i * 26}" y="${y}" width="20" height="6" rx="3" fill="${c}"/>`).join('');
  const desc = `${ABOUT.name}, ${ABOUT.role}, ${ABOUT.location}. ${ABOUT.degree} at ${ABOUT.school}. Building ${ABOUT.building.join(', ')}. Stack: ${Object.values(ABOUT.stack).flat().join(', ')}. ${ABOUT.environment.join(', ')}.`;
  if (mobile) {
    const k = 1.32, w = 426, hs = [126, 112, 124, 202, 126];
    let y = 64, out = '';
    hs.forEach((h, i) => { out += module(i, 16, y, w, h, k, i === 3); y += h * k + 16; });
    const H = Math.round(y + 2);
    return doc(600, H, 'About me', desc, panel(600, H, 'user', 'SYSTEM DOSSIER') + grid(600, H) + ticks(454, 22) + out + frame(600, H), { css: css(), defs });
  }
  const w = 384, out = module(0, 14, 62, w, 126) + module(1, 406, 62, w, 126) + module(2, 798, 62, w, 126) + module(3, 14, 200, 776, 126) + module(4, 798, 200, w, 126);
  return doc(1200, 340, 'About me', desc, panel(1200, 340, 'user', 'SYSTEM DOSSIER // ABOUT ME') + grid(1200, 340) + glow(600, 200, 560, 190, VT, 0.35) + ticks(1052, 22) + out + frame(1200, 340), { css: css(), defs });
}
