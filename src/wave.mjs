// 30-day contribution wave, drawn from data/telemetry.json.
import { C, M, VT, INK, DIM, n, text, panel, frame, glow, linear, doc, mix } from './svg.mjs';

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const day = (d) => `${MONTHS[+d.slice(5, 7) - 1]} ${+d.slice(8)}`;

// Monotone cubic (Fritsch-Carlson): smooth, but never dips below zero or overshoots a real value
function spline(p) {
  const s = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0]));
  const m = p.map((_, i) => (i === 0 ? s[0] : i === p.length - 1 ? s.at(-1) : s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i])));
  return `M${n(p[0][0])} ${n(p[0][1])}` + p.slice(1).map((q, i) => {
    const h = (q[0] - p[i][0]) / 3;
    return `C${n(p[i][0] + h)} ${n(p[i][1] + m[i] * h)} ${n(q[0] - h)} ${n(q[1] - m[i + 1] * h)} ${n(q[0])} ${n(q[1])}`;
  }).join('');
}
export function wave(t, mobile) {
  const days = t.weeks.flat().slice(-30), total = days.reduce((a, d) => a + d.count, 0);
  const best = days.reduce((a, d) => (d.count > a.count ? d : a)), max = Math.max(4, Math.ceil(best.count / 4) * 4);
  const w = mobile ? 600 : 1200, h = mobile ? 360 : 300, fs = mobile ? 17 : 14.5, x0 = mobile ? 50 : 58, x1 = w - (mobile ? 28 : 36), y0 = mobile ? 120 : 92, y1 = h - (mobile ? 50 : 46);
  const P = days.map((d, i) => [x0 + ((x1 - x0) * i) / 29, y1 - ((y1 - y0) * d.count) / max]);
  const d = spline(P), area = `${d}V${y1}H${n(x0)}Z`, at = (i) => mix(C, M, i / 29);
  let gridD = P.map(([x]) => `M${n(x)} ${y0}V${y1}`).join(''), ys = '';
  for (let k = 0; k <= 4; k++) { const y = y1 - ((y1 - y0) * k) / 4; gridD += `M${x0} ${n(y)}H${x1}`; if (k % 2 === 0) ys += text(x0 - 12, y + fs * 0.35, String((max * k) / 4), fs, DIM, { anchor: 'end' }); }
  const every = mobile ? 7 : 4;
  const xs = P.map(([x], i) => ((29 - i) % every ? '' : text(Math.min(x, w - 14 - day(days[i].date).length * fs * 0.3), y1 + fs + 13, day(days[i].date), fs, i === 29 ? INK : DIM, { anchor: 'middle' }))).join('');
  const dots = P.map(([x, y], i) => (days[i].count
    ? `<g class="pt" style="animation-delay:-${n((i % 7) * 0.5)}s"><circle cx="${n(x)}" cy="${n(y)}" r="15" fill="${at(i)}" opacity=".16"/><circle cx="${n(x)}" cy="${n(y)}" r="9" fill="${at(i)}" opacity=".3"/></g><circle cx="${n(x)}" cy="${n(y)}" r="5" fill="#fff" stroke="${at(i)}" stroke-width="2.500"/>`
    : `<circle cx="${n(x)}" cy="${n(y)}" r="3" fill="#0b1119" stroke="${at(i)}" stroke-width="1.600"/>`)).join('');
  const bi = days.indexOf(best), [bx, by] = P[bi], tip = `${best.count} on ${day(best.date)}`;
  const peak = best.count ? text(Math.max(x0 + 40, Math.min(bx, w - 22 - tip.length * fs * 0.3)), by - 20, tip, fs, '#fff', { bold: true, anchor: 'middle' }) : '';
  const sum = `${total} contribution${total === 1 ? '' : 's'} in 30 days`;
  const cap = mobile ? text(20, 82, sum, 19, C, { bold: true }) : text(w - 20, 32, sum, 16, C, { bold: true, anchor: 'end' });
  return doc(w, h, 'Contribution activity, last 30 days', `${sum}${best.count ? `, busiest day ${tip}` : ''}. Synced ${t.synced}.`, `${panel(w, h, 'wave', mobile ? 'ACTIVITY WAVE' : 'ACTIVITY WAVE // LAST 30 DAYS')}${glow(w * 0.25, h * 0.75, w * 0.35, h * 0.4, C, 0.22)}${glow(w * 0.8, h * 0.6, w * 0.3, h * 0.5, M, 0.28)}
<path d="${gridD}" stroke="#6fa8c8" stroke-opacity=".13"/><path d="${area}" fill="url(#ar)"/><g fill="none" stroke="url(#ln)" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke-width="16" stroke-opacity=".1"/><path d="${d}" stroke-width="9" stroke-opacity=".2"/><path d="${d}" stroke-width="3.200"/></g>
<path class="run" d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 96"/>${dots}${ys}${xs}${peak}${cap}${frame(w, h)}`, {
    css: '.run{animation:rn 6s linear infinite}@keyframes rn{to{stroke-dashoffset:-100}}.pt{animation:pt 3s ease-in-out infinite}@keyframes pt{50%{opacity:.35}}',
    defs: `<linearGradient id="ln" gradientUnits="userSpaceOnUse" x1="${x0}" y1="0" x2="${x1}" y2="0"><stop offset="0" stop-color="${C}"/><stop offset=".5" stop-color="${VT}"/><stop offset="1" stop-color="${M}"/></linearGradient><linearGradient id="ar" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="${M}" stop-opacity=".45"/><stop offset="1" stop-color="${V2}" stop-opacity=".02"/></linearGradient>`,
  });
}
const V2 = '#5a2bff';
