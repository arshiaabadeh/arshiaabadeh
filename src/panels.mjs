import { SKILLS, RADAR } from './config.mjs';
import { W, esc, svg, blur, tinted, lineIcon, head } from './lib.mjs';

/* ---------------------------------------------------------- pedestals */
function rhomb(cx, cy, rx, ry, k = 0.16) {
  const v = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
  const at = (a, b) => [(a[0] + (b[0] - a[0]) * k).toFixed(1), (a[1] + (b[1] - a[1]) * k).toFixed(1)];
  return v.map((p, i) => `${i ? 'L' : 'M'}${at(p, v[(i + 3) % 4])}Q${p} ${at(p, v[(i + 1) % 4])}`).join('') + 'Z';
}
function pedestal(cx, cy, c, i) {
  const rx = 72, ry = 42, T = 13;
  const top = rhomb(cx, cy, rx, ry);
  let side = '';
  for (let d = T; d > 0; d--) side += `<path d="${rhomb(cx, cy + d, rx, ry)}" fill="url(#sd${i})"/>`;
  const beams = [-58, -42, -25, 27, 44, 60].map((x, k) => {
    const y0 = cy - 44 + Math.abs(x) * 0.5, len = 46 + (k * 17) % 24;
    return `<rect x="${cx + x - 1.5}" y="${y0 - len}" width="3" height="${len}" fill="url(#bm${i})" opacity=".8"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="sd${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".3" stop-color="#0c141d"/><stop offset=".5" stop-color="${c}"/><stop offset=".7" stop-color="#0c141d"/><stop offset="1" stop-color="${c}" stop-opacity=".55"/></linearGradient>
    <linearGradient id="tp${i}" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset=".45" stop-color="${c}" stop-opacity=".24"/><stop offset="1" stop-color="${c}" stop-opacity=".5"/></linearGradient>
    <linearGradient id="bm${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>
    <linearGradient id="rm${i}"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${c}"/><stop offset=".5" stop-color="#fff"/><stop offset=".78" stop-color="${c}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
    <ellipse cx="${cx}" cy="${cy + 12}" rx="${rx}" ry="${ry * 0.9}" fill="${c}" opacity=".5" filter="url(#g14)"/>
    <path d="M${cx - rx} ${cy}L${cx - rx - 3} ${cy - 88}H${cx + rx + 3}L${cx + rx} ${cy}L${cx} ${cy + 20}Z" fill="url(#bm${i})" opacity=".62"/>
    ${beams}${side}
    <path d="${rhomb(cx, cy + T, rx, ry)}" fill="none" stroke="${c}" stroke-width="2"/>
    <path d="${top}" fill="#0b121b"/><path d="${top}" fill="url(#tp${i})"/>
    <path d="${rhomb(cx, cy, rx - 13, ry - 7.5)}" fill="#ffffff0d" stroke="${c}" stroke-width="1.3" stroke-opacity=".75"/>
    <path d="M${cx - 48} ${cy - 8}L${cx - 4} ${cy - 33}L${cx + 14} ${cy - 23}L${cx - 32} ${cy + 3}Z" fill="#fff" opacity=".09"/>
    <path d="${top}" fill="none" stroke="${c}" stroke-width="6" opacity=".65" filter="url(#g4)"/>
    <path d="${top}" fill="none" stroke="url(#rm${i})" stroke-width="2.3"/>
    <path d="M${cx - 12} ${cy + ry - 5}Q${cx} ${cy + ry + 1} ${cx + 12} ${cy + ry - 5}M${cx - 12} ${cy + ry + T - 5}Q${cx} ${cy + ry + T + 1} ${cx + 12} ${cy + ry + T - 5}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".9"/>`;
}

function radar(cx, cy, R) {
  const pt = (k, v) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; return [(cx + Math.cos(a) * R * v).toFixed(1), (cy + Math.sin(a) * R * v).toFixed(1)]; };
  const poly = (vs) => vs.map((v, k) => pt(k, v)).join(' ');
  const full = (v) => poly(Array(6).fill(v));
  const rings = [1, 0.75, 0.5, 0.25].map((v) => `<polygon points="${full(v)}" fill="none" stroke="#8fb6cc" stroke-opacity="${v === 1 ? 0.65 : 0.28}" stroke-width="1.3"/>`).join('');
  const spokes = RADAR.axes.map((_, k) => `<path d="M${cx} ${cy}L${pt(k, 1)}" stroke="#8fb6cc" stroke-opacity=".28"/>`).join('');
  const series = RADAR.series.map((s) => `<polygon points="${poly(s.values)}" fill="none" stroke="${s.color}" stroke-width="6" opacity=".85" filter="url(#g4)"/><polygon points="${poly(s.values)}" fill="${s.color}" fill-opacity=".2" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round"/>${s.values.map((v, k) => (v > 0.7 ? `<circle cx="${pt(k, v)[0]}" cy="${pt(k, v)[1]}" r="2.8" fill="#fff"/>` : '')).join('')}`).join('');
  const labels = RADAR.axes.map((t, k) => {
    const [x, y] = pt(k, 1).map(Number);
    const [anchor, dx, dy] = k === 0 ? ['middle', 0, -8] : k === 3 ? ['middle', 0, 20] : k < 3 ? ['start', 9, 5] : ['end', -9, 5];
    return `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-family="Sans" font-size="14.5" fill="#b3c0cd">${t}</text>`;
  }).join('');
  return `<circle cx="${cx}" cy="${cy}" r="${R * 0.9}" fill="#5a4bd8" opacity=".4" filter="url(#g14)"/><polygon points="${full(1)}" fill="#0c1520cc"/>${rings}${spokes}${series}${labels}`;
}

export function tech() {
  const H = 424;
  const pos = SKILLS.map((_, i) => [102 + (i % 8) * 160, i < 8 ? 186 : 348]);
  const peds = SKILLS.map((s, i) => pedestal(...pos[i], s.color, i)).join('');
  const icons = SKILLS.map((s, i) => {
    const [x, y] = pos[i], sz = s.size ?? 74;
    const f = `${s.invert ? 'invert(1) ' : ''}drop-shadow(0 0 1px #ffffffaa) drop-shadow(0 5px 5px #000a) drop-shadow(0 0 11px ${s.color}cc)`;
    return `<img class="abs" src="${s.tint ? tinted(s.icon, s.tint, 0.4) : s.icon}" style="left:${x - sz / 2}px;top:${y - 53 - sz / 2}px;width:${sz}px;height:${sz}px;filter:${f}">
      <div class="abs" style="left:${x - 90}px;top:${y - 10}px;width:180px;text-align:center;font:500 20.5px/26px Sans;letter-spacing:-.35px;color:#fff;text-shadow:0 1px 3px #000,0 0 7px #000c,0 0 2px #000">${s.name}</div>`;
  }).join('');
  const chip = lineIcon('M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4', '#58a6ff');
  return { h: H, html: `<div class="panel"><div class="grid"></div>${svg(W, H, `<defs>${blur('g4', 4)}${blur('g14', 14)}</defs>${peds}${radar(1142, 334, 60)}`)}${icons}${head(chip, 'TECH SPECTRUM // SKILLS MATRIX')}</div>` };
}

/* ---------------------------------------------------------- telemetry */
function cylinder(x, label, n, lo, hi, i) {
  const top = 104, bot = 272, rx = 29, ry = 10;
  // log scale: 1 is visible, 1000 fills the tube, 0 leaves it empty
  const f = n ? Math.max(0.07, Math.min(1, Math.log10(1 + n) / 3)) : 0;
  const y = bot - (bot - top - 8) * f;
  const body = (a) => `M${x - rx} ${a}V${bot}A${rx} ${ry} 0 0 0 ${x + rx} ${bot}V${a}A${rx} ${ry} 0 0 1 ${x - rx} ${a}Z`;
  const ellipse = (cy, dx, dy, attr) => `<ellipse cx="${x}" cy="${cy}" rx="${rx - dx}" ry="${ry - dy}" ${attr}/>`;
  const liquid = f
    ? `<path d="${body(y)}" fill="${hi}" opacity=".7" filter="url(#g10)"/><path d="${body(y)}" fill="url(#lq${i})"/><path d="${body(y)}" fill="url(#cyl)"/>
      ${ellipse(y, 0, 0, `fill="${hi}"`)}${ellipse(y, 0, 0, 'fill="url(#lid)"')}${ellipse(y, 1, 0.5, 'fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"')}`
    : `${ellipse(bot, 3, 2, `fill="${hi}" opacity=".55" filter="url(#g4)"`)}${ellipse(bot, 4, 2.5, `fill="${hi}" fill-opacity=".22" stroke="${hi}" stroke-width="1.6"`)}`;
  return `<defs><linearGradient id="lq${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient></defs>
    <path d="${body(top)}" fill="url(#tube)"/>${liquid}
    <rect x="${x - rx + 6}" y="${top + 8}" width="6" height="${bot - top - 2}" rx="3" fill="#fff" opacity=".3"/><rect x="${x + rx - 8}" y="${top + 8}" width="2.5" height="${bot - top - 4}" rx="1" fill="#fff" opacity=".28"/>
    <path d="${body(top)}" fill="none" stroke="#b9cbd6" stroke-opacity=".7" stroke-width="1.8"/>
    <path d="M${x - rx} ${bot}A${rx} ${ry} 0 0 0 ${x + rx} ${bot}" fill="none" stroke="${hi}" stroke-width="2.4"/>
    ${ellipse(top, 0, 0, 'fill="#1b2732" fill-opacity=".85" stroke="#d5e2ea" stroke-opacity=".85" stroke-width="1.8"')}${ellipse(top + 1.5, 5, 3.5, 'fill="none" stroke="#fff" stroke-opacity=".25"')}
    <text x="${x}" y="309" text-anchor="middle" font-family="Sans" font-size="16.5" fill="#aab6c2">${label}</text>
    <text x="${x}" y="331" text-anchor="middle" font-family="Mono" font-weight="700" font-size="16" fill="${hi}">${n.toLocaleString('en-US')}</text>`;
}

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const LEVELS = ['#202c38', '#8e2138', '#d42c48', '#ff4d7e', '#35e3ee'];
const shortDate = (d) => `${MONTHS[+d.slice(5, 7) - 1]} ${+d.slice(8)}`;
const plural = (n) => `${n} day${n === 1 ? '' : 's'}`;

function heatmap(allWeeks) {
  const weeks = allWeeks.slice(-34), px = 15.9, py = 17.8, x0 = 468, y0 = 121, s = 13;
  const best = Math.max(0, ...weeks.flat().map((d) => d.count));
  let cells = '', glow = '', labels = '', lastX = -99, prev;
  weeks.forEach((w, i) => {
    const x = x0 + i * px, m = w[0].date.slice(5, 7);
    const next = weeks[i + 1]?.[0].date.slice(5, 7) ?? m, next2 = weeks[i + 2]?.[0].date.slice(5, 7) ?? m;
    const stub = i === 0 && (next !== m || next2 !== m); // a month with no room for its label
    if (m !== prev && !stub && x - lastX > 34) { labels += `<text x="${x}" y="109" font-family="Sans" font-size="16" fill="#aab6c2">${MONTHS[+m - 1]}</text>`; lastX = x; }
    prev = m;
    for (const d of w) {
      const y = y0 + new Date(`${d.date}T00:00Z`).getUTCDay() * py;
      if (!d.count) {
        cells += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="3" fill="${LEVELS[0]}" stroke="#3a4a59"/><path d="M${x + 3} ${y + 1}h${s - 6}" stroke="#fff" stroke-opacity=".12"/>`;
        continue;
      }
      const k = d.count === best ? 4 : Math.min(3, Math.ceil((d.count / best) * 4));
      const c = LEVELS[k], up = k * 1.5; // busier days are extruded taller
      glow += `<rect x="${x - 3}" y="${y - 3 - up}" width="${s + 6}" height="${s + 6}" rx="6" fill="${c}" opacity="${0.35 + k * 0.15}" filter="url(#g4)"/>`;
      cells += `<rect x="${x}" y="${y - up}" width="${s}" height="${s + up}" rx="3.5" fill="${c}"/><rect x="${x}" y="${y - up}" width="${s}" height="${s + up}" rx="3.5" opacity=".4"/><rect x="${x}" y="${y - up}" width="${s}" height="${s}" rx="3.5" fill="${c}" stroke="#fff" stroke-opacity=".5"/><rect x="${x + 2.5}" y="${y - up + 2.5}" width="${s - 5}" height="${s - 5}" rx="2" fill="#fff" opacity=".32"/>`;
    }
  });
  labels += ['Mon', 'Wed', 'Fri'].map((d, k) => `<text x="424" y="${y0 + (1 + k * 2) * py + 12}" font-family="Sans" font-size="16" fill="#aab6c2">${d}</text>`).join('');
  return labels + glow + cells;
}

export function telemetry(t) {
  const H = 350;
  const colors = ['#f7cf2e', '#3b8eea', '#a05bff', '#ff4fa3'];
  let lx = 424;
  const langs = t.languages.slice(0, 4).map((l, i) => {
    const out = `<rect x="${lx}" y="300" width="15" height="15" rx="3.5" fill="${colors[i]}" opacity=".8" filter="url(#g4)"/><rect x="${lx}" y="300" width="15" height="15" rx="3.5" fill="${colors[i]}"/><text x="${lx + 22}" y="313" font-family="Sans" font-size="16" fill="#b5c0cb">${esc(l.name)} ${l.pct}%</text>`;
    lx += 22 + (l.name.length + 4) * 8.6 + 16;
    return out;
  }).join('') || '<text x="424" y="313" font-family="Sans" font-size="16" fill="#8b98a5">No public language data yet</text>';
  const legend = LEVELS.map((c, i) => `<rect x="${888 + i * 18}" y="301" width="13" height="13" rx="3" fill="${c}" stroke="#fff" stroke-opacity=".25"/>`).join('');
  const stat = (y, v, l, c = '#fff') => `<text x="1058" y="${y}" font-family="Sans" font-weight="600" font-size="27" letter-spacing="-.6" fill="${c}"${c === '#fff' ? '' : ` style="filter:drop-shadow(0 0 8px ${c}99)"`}>${v}</text><text x="1058" y="${y + 24}" font-family="Sans" font-size="16.5" letter-spacing="-.2" fill="#a3afbb">${l}</text>`;
  const s = t.streak;
  return { h: H, html: `<div class="panel">${svg(W, H, `<defs>${blur('g4', 4)}${blur('g10', 10)}
    <linearGradient id="tube"><stop offset="0" stop-color="#9fb4c2" stop-opacity=".42"/><stop offset=".3" stop-color="#3a4854" stop-opacity=".3"/><stop offset=".7" stop-color="#2a3641" stop-opacity=".3"/><stop offset="1" stop-color="#9fb4c2" stop-opacity=".42"/></linearGradient>
    <linearGradient id="cyl"><stop offset="0" stop-opacity=".4"/><stop offset=".25" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-opacity=".42"/></linearGradient>
    <radialGradient id="lid"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    ${cylinder(68, 'Commits', t.commits, '#1c5d8f', '#3fd3ea', 0)}${cylinder(153, 'PRs', t.prs, '#6a3fd0', '#ff4fa8', 1)}${cylinder(238, 'Issues', t.issues, '#a01f35', '#ff4656', 2)}${cylinder(323, 'Stars', t.stars, '#a8780f', '#ffd23f', 3)}
    <path d="M388 92V322" stroke="#3a4a57" stroke-width="2"/>${heatmap(t.weeks)}
    <text x="424" y="283" font-family="Sans" font-weight="600" font-size="16.5" fill="#f2f6fa">Languages</text>${langs}
    ${legend}<text x="881" y="312" text-anchor="end" font-family="Sans" font-size="13" fill="#8b98a5">Less</text><text x="982" y="312" font-family="Sans" font-size="13" fill="#8b98a5">More</text>
    ${stat(116, t.total.toLocaleString('en-US'), 'contributions, last 12 months', '#ff5260')}
    ${stat(190, plural(s.current), s.current ? `current streak (${[...new Set([s.currentStart, s.currentEnd])].map(shortDate).join(' - ')})` : 'current streak')}
    ${stat(263, plural(s.longest), 'longest streak')}
    <text x="1058" y="324" font-family="Mono" font-size="13" fill="#76838f">synced ${t.synced}</text>`)}${head(lineIcon('M2 12h4l3-8 5 16 3-8h5'), 'TELEMETRY // CONTRIBUTION STREAK')}</div>` };
}
