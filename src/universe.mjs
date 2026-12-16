// Orbital language map. Order comes from live GitHub byte counts once there is enough of it.
import { LANGUAGE_FALLBACK } from './config.mjs';
import { C, M, V, VT, INK, DIM, n, text, tw, panel, frame, glow, linear, doc, rng, mix } from './svg.mjs';

// [orbit, angle in degrees] by rank, spaced so pills never touch
const SLOTS = {
  wide: { c: [600, 196], r: [[236, 46], [392, 82], [530, 118]], at: [[0, 168], [0, -12], [1, 212], [1, -32], [1, 112], [2, 24], [2, 166], [2, 124], [2, 52]] },
  tall: { c: [300, 322], r: [[150, 88], [205, 160], [222, 232]], at: [[0, 232], [0, 52], [1, 300], [1, 128], [1, -28], [2, 62], [2, 236], [2, 118], [2, 284]] },
};
export function universe(t, mobile) {
  const live = t.universe?.length >= 4; // fewer languages than this is not a map yet
  const list = (live ? t.universe : LANGUAGE_FALLBACK.map((name) => ({ name }))).slice(0, mobile ? 8 : 10);
  const note = live ? 'closer to the core = more code written' : 'curated order until public repos cover 4+ languages';
  const S = mobile ? SLOTS.tall : SLOTS.wide, [cx, cy] = S.c, w = mobile ? 600 : 1200, h = mobile ? 600 : 340, f = mobile ? 1.25 : 1, r = rng(9);
  let stars = '';
  for (let i = 0; i < 60; i++) stars += `<circle${i % 3 ? '' : ` class="tw" style="animation-delay:-${n(r() * 5)}s"`} cx="${n(r() * w)}" cy="${n(56 + r() * (h - 62))}" r="${n(0.6 + r() * 1.1)}" fill="#cfe9ff" opacity="${n(0.25 + r() * 0.5)}"/>`;
  const OC = [C, VT, M];
  const orbits = S.r.map(([rx, ry], i) => {
    const d = `M${cx - rx} ${cy}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0`;
    return `<path d="${d}" fill="none" stroke="${OC[i]}" stroke-opacity=".12" stroke-width="7"/><path class="o${i}" d="${d}" fill="none" stroke="url(#or${i})" stroke-width="1.600" stroke-dasharray="${['2 7', '10 8', '3 9'][i]}"/><path class="e" style="animation-duration:${[9, 14, 20][i]}s" d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1.200 98.800"/>`;
  }).join('');
  const label = (l) => (live ? `${l.name} ${l.pct < 1 ? '<1' : Math.round(l.pct)}%` : l.name);
  const sats = list.slice(1).map((l, i) => {
    const [o, deg] = S.at[i], a = (deg * Math.PI) / 180, x = cx + S.r[o][0] * Math.cos(a), y = cy + S.r[o][1] * Math.sin(a);
    const size = (17.5 - o * 1.3) * f, s = label(l), pw = tw(s, size) + 40 * f, ph = size * 1.95, c = OC[i % 3], px = Math.max(pw / 2 + 14, Math.min(w - pw / 2 - 14, x));
    return `<g class="fl" style="animation-delay:-${n(i * 0.9)}s">${glow(px, y, pw * 0.75, ph * 1.2, c, 0.7)}<rect x="${n(px - pw / 2 + 3)}" y="${n(y - ph / 2 + 5)}" width="${n(pw)}" height="${n(ph)}" rx="${n(ph / 2)}" fill="${mix(c, '#080a13', 0.7)}"/><rect x="${n(px - pw / 2)}" y="${n(y - ph / 2)}" width="${n(pw)}" height="${n(ph)}" rx="${n(ph / 2)}" fill="#0d1122"/><rect x="${n(px - pw / 2)}" y="${n(y - ph / 2)}" width="${n(pw)}" height="${n(ph)}" rx="${n(ph / 2)}" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.600"/><circle cx="${n(px - pw / 2 + 16 * f)}" cy="${n(y)}" r="${n(4 * f)}" fill="${c}"/>${text(px - pw / 2 + 28 * f, y + size * 0.36, s, size, INK)}</g>`;
  }).join('');
  const s0 = label(list[0]), z = (live ? 22 : 25) * (mobile ? 1.08 : 1), cw = tw(s0, z) + 52, ch = 58;
  const core = `${glow(cx, cy, 210, 95, C, 0.95, 'pu')}${glow(cx, cy, 250, 70, V, 0.9)}<rect x="${n(cx - cw / 2 + 5)}" y="${cy - ch / 2 + 8}" width="${n(cw)}" height="${ch}" rx="29" fill="#0a4d66"/><rect x="${n(cx - cw / 2)}" y="${cy - ch / 2}" width="${n(cw)}" height="${ch}" rx="29" fill="#071424"/><rect x="${n(cx - cw / 2)}" y="${cy - ch / 2}" width="${n(cw)}" height="${ch}" rx="29" fill="url(#core)" stroke="${C}" stroke-width="2.500"/><path d="M${n(cx - cw / 2 + 28)} ${cy - ch / 2 + 5}H${n(cx + cw / 2 - 28)}" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>${text(cx, cy + z * 0.35, s0, z, '#fff', { bold: true, anchor: 'middle' })}`;
  const cap = mobile ? text(300, h - 16, note, 17, DIM, { anchor: 'middle' }) : text(1180, 32, note, 15, DIM, { anchor: 'end' });
  return doc(w, h, 'Language universe', `${list.map(label).join(', ')}. ${note}.`, `${panel(w, h, 'orbit', mobile ? 'LANGUAGE UNIVERSE' : 'LANGUAGE UNIVERSE // ORBITAL MAP')}${glow(cx, cy, w * 0.5, h * 0.5, V, 0.5)}${stars}${orbits}${core}${sats}${cap}${frame(w, h)}`, {
    css: '.tw{animation:tw 5s ease-in-out infinite}@keyframes tw{50%{opacity:1}}.fl{animation:fl 6s ease-in-out infinite}@keyframes fl{50%{transform:translateY(-6px)}}.pu{transform-box:fill-box;transform-origin:center;animation:pu 4s ease-in-out infinite}@keyframes pu{50%{transform:scale(1.150)}}'
      + '.e{animation:e linear infinite}@keyframes e{to{stroke-dashoffset:-100}}.o0,.o1,.o2{animation:o 5s linear infinite}.o1{animation-direction:reverse}@keyframes o{to{stroke-dashoffset:-36}}',
    defs: OC.map((c, i) => linear(`or${i}`, [[0, c], [0.5, '#5a6cff'], [1, OC[(i + 1) % 3]]])).join('') + linear('core', [[0, C, 0.6], [0.5, '#2b6cff', 0.35], [1, V, 0.6]], 1, 1),
  });
}
