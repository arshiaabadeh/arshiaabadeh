// Featured repositories: three glass cards with isometric wireframe scenes.
import { REPOS } from './config.mjs';
import { C, M, V, VT, INK, DIM, n, line, poly, text, tw, panel, frame, grid, glow, linear, doc, mix } from './svg.mjs';

const K = 0.866, A = '#FF7A00', iso = (x, y, z) => [(x - y) * K, (x + y) * 0.5 - z];
function box(x, y, z, w, d, h, c, o = 0.16, s = 1.4) {
  const I = iso, faces = [
    [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)],
    [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)],
    [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)]];
  const back = line([I(x, y, z + h), I(x, y, z), I(x + w, y, z)]) + line([I(x, y, z), I(x, y + d, z)]);
  return `<path d="${back}" fill="none" stroke="${c}" stroke-opacity=".28" stroke-dasharray="2 3"/>` + faces.map((f, i) => `<path d="${poly(f)}" fill="${c}" fill-opacity="${n(o * [1, 0.55, 1.9][i] * 10) / 10}" stroke="${mix(c, '#ffffff', 0.2)}" stroke-width="${s}" stroke-linejoin="round"/>`).join('');
}
function plate(c) {
  const W = 48, q = (z) => [iso(-W, -W, z), iso(W, -W, z), iso(W, W, z), iso(-W, W, z)], a = q(-34), b = q(-43);
  let g = '';
  for (let i = 1; i < 6; i++) { const t = -W + (i * W) / 3; g += line([iso(t, -W, -34), iso(t, W, -34)]) + line([iso(-W, t, -34), iso(W, t, -34)]); }
  return `<path d="${poly([a[1], a[2], b[2], b[1]])}" fill="${mix(c, '#0a0320', 0.8)}"/><path d="${poly([a[3], a[2], b[2], b[3]])}" fill="${mix(c, '#0a0320', 0.65)}"/><path d="${poly(a)}" fill="#0f0a28" stroke="${c}" stroke-width="1.300"/><path d="${g}" stroke="${c}" stroke-opacity=".3"/>`;
}
const SCENES = {
  dashboard(c) { // two upright glass screens: the dual dashboards
    return plate(c) + [[-26, 8, VT], [16, 0, c]].map(([y, lift, col], k) => {
      const [tx, ty] = iso(-34, y + 5, 28 + lift);
      const g = k ? [14, 24, 18, 32, 22, 28].map((v, i) => `<rect class="bar" style="animation-delay:-${i * 0.5}s" x="${6 + i * 10}" y="${50 - v}" width="6" height="${v}" fill="${[C, M, VT][i % 3]}"/>`).join('')
        : `<path d="M6 46l12-12 12 6 14-18 16 8" stroke="${M}" stroke-width="2.200" fill="none"/>`;
      return `${box(-34, y, -30 + lift, 68, 5, 58, col, 0.2)}<g transform="matrix(.866 .5 0 1 ${n(tx)} ${n(ty)})"><path d="M5 6h20M5 11h12" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>${g}</g>`;
    }).join('');
  },
  pipeline(c) { // containers riding a conveyor through scanner gates to a play button
    let o = plate(c) + box(-46, -13, -34, 92, 26, 6, c);
    o += `<clipPath id="cv"><path d="${poly([iso(-44, -30, -30), iso(44, -30, -30), iso(44, 30, -30), iso(44, 30, 30), iso(-44, 30, 30), iso(-44, -30, 30)])}"/></clipPath><g clip-path="url(#cv)"><g class="conv">`;
    for (let i = -3; i < 3; i++) o += box(i * 34 - 6, -6, -28, 12, 12, 12, A, 0.35, 1.2);
    o += '</g></g>';
    [-30, 4, 38].forEach((x, i) => {
      const col = [C, c, M][i], g = (a, t) => poly([iso(x, -a, -30), iso(x, a, -30), iso(x, a, t), iso(x, -a, t)]);
      o += `<path fill-rule="evenodd" d="${g(24, 30)}${g(16, 20)}" fill="${col}" fill-opacity=".28" stroke="${mix(col, '#ffffff', 0.25)}" stroke-width="1.500"/>`;
    });
    const [X, Y] = iso(38, 0, 44);
    return `${o}<g class="bob"><circle cx="${n(X)}" cy="${n(Y)}" r="15" fill="#12072c" stroke="${M}" stroke-width="2"/><path d="M${n(X - 4)} ${n(Y - 7)}l11 7l-11 7z" fill="#fff"/></g>`;
  },
  helix(c) { // a helix sliding by one full turn reads as continuous rotation
    const L = 46, R = 32, top = -72, bot = 34;
    const strand = (ph, front) => {
      let d = '', pen = false;
      for (let y = -60; y <= 180; y += 2) {
        const a = (2 * Math.PI * y) / L + ph, z = Math.cos(a);
        if ((z >= 0) === front) { d += `${pen ? 'L' : 'M'}${n(R * Math.sin(a))} ${n(y + 4 * z)}`; pen = true; } else pen = false;
      }
      return d;
    };
    const two = [[0, C], [Math.PI, M]];
    let g = two.map(([ph, col]) => `<path d="${strand(ph, false)}" stroke="${mix(col, '#080a13', 0.5)}" stroke-width="2.500"/>`).join('');
    for (let i = -10; i < 32; i++) { const y = (i * L) / 8, a = (2 * Math.PI * y) / L, s = R * Math.sin(a), z = Math.cos(a) * 4; g += `<path d="M${n(s)} ${n(y + z)}L${n(-s)} ${n(y - z)}" stroke="${VT}" stroke-opacity=".7" stroke-width="1.500"/>`; }
    g += two.map(([ph, col]) => `<path d="${strand(ph, true)}" stroke="${col}" stroke-width="5"/><path d="${strand(ph, true)}" stroke="#fff" stroke-opacity=".7" stroke-width="1.400"/>`).join('');
    const ring = (y) => `<ellipse cx="0" cy="${y}" rx="44" ry="13" fill="none" stroke="${VT}" stroke-width="1.600"/>`;
    return `${plate(c)}<clipPath id="ch"><rect x="-44" y="${top}" width="88" height="${bot - top}"/></clipPath><g clip-path="url(#ch)"><g class="hlx" fill="none" stroke-linecap="round"><g transform="translate(0 ${top})">${g}</g></g></g>${ring(top)}${ring(bot)}`;
  },
};
const wrap = (s, max) => s.split(' ').reduce((a, w) => ((a.at(-1) + ' ' + w).trim().length <= max ? [...a.slice(0, -1), (a.at(-1) + ' ' + w).trim()] : [...a, w]), ['']);

function card(r, i, x, y, w, h, wide) {
  const c = r.color, t = c === V ? VT : c, k = { [C]: 'c', [M]: 'm', [V]: 'v' }[c], R = (d, attr) => `<rect x="${d}" y="${d}" width="${w}" height="${h}" rx="16" ${attr}/>`;
  const scene = SCENES[r.scene](t);
  const art = wide ? `${glow(104, h / 2, 110, 110, c, 0.7)}<g transform="translate(104 ${h / 2 + 2}) scale(1.080)">${scene}</g>` : `${glow(w / 2, 142, 150, 95, c, 0.8)}<g transform="translate(${w / 2} 142) scale(.830)">${scene}</g>`;
  const X = wide ? 204 : 20, fs = wide ? 17 : 15, lines = wrap(r.desc, wide ? 34 : 36), ty = wide ? 36 : 32;
  const words = wide
    ? text(X, 40, r.title, 22, '#fff', { bold: true }) + text(X, 66, r.site, 17, t) + lines.map((s, j) => text(X, 98 + j * 24, s, fs, '#c3cfdd')).join('') + text(X, h - 22, r.stack, 16, DIM)
    : text(X, ty, r.title, 20, '#fff', { bold: true }) + text(X, ty + 22, r.site, 15, t) + lines.map((s, j) => text(X, h - 56 + (j - (lines.length - 1)) * 20, s, fs, '#c3cfdd')).join('') + text(X, h - 20, r.stack, 14.5, DIM);
  return `<g transform="translate(${x} ${y})">${R(8, `fill="${mix(c, '#080a13', 0.76)}" stroke="${t}" stroke-opacity=".6"`)}${R(0, 'fill="#0b0f1e"')}${R(0, `fill="url(#p${k})"`)}${R(0, 'fill="url(#glass)"')}${R(0, `fill="none" stroke="${t}" stroke-opacity=".18" stroke-width="7"`)}${R(0, `fill="none" stroke="${t}" stroke-width="1.800"`)}
<rect class="run" style="animation-delay:-${i * 2}s" pathLength="100" width="${w}" height="${h}" rx="16" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-dasharray="6 94"/><path d="M18 2.500H${w - 18}" stroke="#fff" stroke-opacity=".45"/>${art}${words}</g>`;
}
export function repos(mobile) {
  const w = mobile ? 600 : 1200, h = mobile ? 62 + REPOS.length * 224 + 6 : 380, gap = 22, cw = (1200 - 28 - 8 - gap * 2) / 3;
  const cards = REPOS.map((r, i) => (mobile ? card(r, i, 12, 64 + i * 224, 566, 204, true) : card(r, i, 14 + i * (cw + gap), 62, cw, 300, false))).join('');
  return doc(w, h, 'Featured repositories', REPOS.map((r) => `${r.title} (${r.site}): ${r.desc}`).join('; '), panel(w, h, 'repo', 'FEATURED REPOSITORIES //', mobile ? '' : 'gh repo list --pinned') + grid(w, h) + cards + frame(w, h), {
    css: `.run{animation:rn 7s linear infinite}@keyframes rn{to{stroke-dashoffset:-100}}.bob{animation:bb 3s ease-in-out infinite}@keyframes bb{50%{transform:translateY(-3px)}}.bar{transform-box:fill-box;transform-origin:bottom;animation:ba 2.600s ease-in-out infinite}@keyframes ba{50%{transform:scaleY(.55)}}.conv{animation:cv 2.400s linear infinite}@keyframes cv{to{transform:translate(${(34 * K).toFixed(2)}px,17px)}}.hlx{animation:hx 4s linear infinite}@keyframes hx{to{transform:translateY(-46px)}}`,
    defs: [['c', C], ['m', M], ['v', V]].map(([k, c]) => linear(`p${k}`, [[0, c, 0.2], [0.5, c, 0.03], [1, c, 0.13]], 1, 1)).join(''),
  });
}
