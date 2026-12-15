import { esc, svg, blur, tinted } from './lib.mjs';

const CW = 313, CH = 260;

function dashboard() {
  const bar = (x, y, w, o = 0.5) => `<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="#8fc4ff" opacity="${o}"/>`;
  const tile = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#8fa6ff" fill-opacity=".13" stroke="#b5c4ff" stroke-opacity=".5"/>`;
  const slab = [8, 7, 6, 5, 4, 3, 2, 1].map((d) => `<rect x="${d * 0.8}" y="${d * 0.8}" width="156" height="92" rx="6" fill="#141a38" stroke="url(#ws)" stroke-opacity=".28"/>`).join('');
  const nav = [21, 30, 39, 48, 57].map((y, i) => `<circle cx="8" cy="${y + 1}" r="2" fill="#8fd0ff"/>${bar(13, y, 13, i ? 0.5 : 1)}`).join('');
  const chart = [9, 15, 11, 20, 16, 25].map((h, i) => `<rect x="${113 + i * 5.8}" y="${82 - h}" width="3.8" height="${h}" rx="1" fill="${['#58b4ff', '#6fa0ff', '#8f8cff', '#b07cff', '#d66cf0', '#ff62c8'][i]}"/>`).join('');
  const trend = 'M113 41L121 35L127 38L135 29L145 24';
  return `<svg width="156" height="92" viewBox="0 0 156 92" style="left:78px;top:60px;overflow:visible"><defs>${blur('wg', 6)}<linearGradient id="w" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#2b6cb8"/><stop offset="1" stop-color="#8b3fb0"/></linearGradient><linearGradient id="ws"><stop offset="0" stop-color="#6fc3ff"/><stop offset="1" stop-color="#f07be0"/></linearGradient></defs>
    <g transform="matrix(1 -.035 .02 1 0 2)"><rect width="156" height="92" rx="6" fill="url(#w)" opacity=".75" filter="url(#wg)"/>${slab}
    <rect width="156" height="92" rx="6" fill="#131a33"/><rect width="156" height="92" rx="6" fill="url(#w)" fill-opacity=".34" stroke="url(#ws)" stroke-width="1.8"/>
    <path d="M1 13V6A5 5 0 0 1 6 1H150A5 5 0 0 1 155 6V13Z" fill="#cfe0ff" opacity=".2"/><path d="M1 13H155" stroke="url(#ws)" stroke-opacity=".7"/>
    <circle cx="8" cy="7" r="2" fill="#ff6b6b"/><circle cx="15" cy="7" r="2" fill="#ffd25e"/><circle cx="22" cy="7" r="2" fill="#5fe08a"/>
    <path d="M32 13V91" stroke="#9fc4ff" stroke-opacity=".45"/>${nav}
    ${tile(38, 19, 66, 32)}${tile(38, 56, 66, 30)}${tile(109, 19, 41, 28)}${tile(109, 52, 41, 34)}
    ${bar(43, 25, 30, 0.95)}${bar(43, 32, 52)}${bar(43, 38, 44)}${bar(43, 44, 24, 0.4)}${bar(43, 62, 26, 0.95)}${bar(43, 69, 54)}${bar(43, 75, 38)}
    <path d="${trend}" stroke="#ff4f8f" stroke-width="4" fill="none" opacity=".5" filter="url(#wg)"/><path d="${trend}" stroke="#ff6b9e" stroke-width="2" fill="none"/>${chart}
    <path d="M3 3L60 3L24 90L3 90Z" fill="#fff" opacity=".06"/></g></svg>`;
}

const pipelineOverlay = () => {
  const c = '#9ad1ff';
  return `<img class="abs" src="node_modules/devicon/icons/docker/docker-original.svg" style="left:86px;top:50px;width:46px;filter:drop-shadow(0 0 8px #2c9bf0)">
  ${svg(CW, CH, `<defs><marker id="ar" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 0L7 4L1 8" fill="none" stroke="${c}" stroke-width="1.6"/></marker></defs><g fill="none" stroke="${c}" stroke-width="1.7"><path d="M105 126L121 120" marker-end="url(#ar)"/><path d="M135 70Q152 68 155 86" marker-end="url(#ar)"/><path d="M190 99L208 91" marker-end="url(#ar)"/><path d="M194 138Q172 142 166 127" stroke="#c79bff" marker-end="url(#ar)"/></g>`)}`;
};

export function card(r) {
  const c = r.color, a = r.accent;
  const line = r.spark.map((v, i) => `${i ? 'L' : 'M'}${23 + i * 44.5} ${(200 - v * 48).toFixed(1)}`).join('');
  const art = r.id === 'daneshmand' ? dashboard()
    : `<canvas data-scene="${r.id}" data-w="313" data-h="150" style="left:0;top:34px;width:313px;height:150px;clip-path:inset(0 5px);mix-blend-mode:screen"></canvas>${r.id === 'eigenvoid' ? pipelineOverlay() : ''}`;
  const hot = (x, y, w, h) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:radial-gradient(50% 50%,#fff,${c} 35%,transparent)"></div>`;
  return { w: CW, h: CH, html: `
    <div class="abs" style="inset:1px;border-radius:17px;overflow:hidden;background:linear-gradient(160deg,${c}38,transparent 34%,transparent 70%,${c}2e),#0e1622;border:2px solid ${c}88;box-shadow:inset 0 0 34px ${c}40,inset 0 1px 0 #ffffff55">
      <div class="abs" style="inset:6px;border-radius:11px;border:1.5px solid ${c}55;box-shadow:inset 0 0 14px ${c}24"></div>
      <div class="abs" style="inset:8px 8px 55%;border-radius:10px 10px 60% 40%;background:linear-gradient(#ffffff17,transparent)"></div>
    </div>
    ${hot(44, -1, 138, 5)}${hot(150, CH - 4, 130, 5)}${hot(-1, 120, 5, 94)}${hot(CW - 4, 36, 5, 94)}
    ${svg(CW, CH, `<defs>${blur('gs', 4)}<linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".42"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient></defs><path d="${line}V212H23Z" fill="url(#sp)"/><path d="${line}" fill="none" stroke="${a}" stroke-width="5" opacity=".7" filter="url(#gs)"/><path d="${line}" fill="none" stroke="${a}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="filter:brightness(1.2)"/>`)}
    ${art}
    <div class="abs" style="left:23px;top:22px;font:600 19.5px/26px Sans;letter-spacing:-.25px;color:${c};white-space:nowrap;text-shadow:0 0 12px ${c}77;filter:brightness(1.15)">${r.title}</div>
    <div class="abs" style="left:23px;top:213px;font:400 16.5px/22px Sans;color:#a9b5c2;white-space:nowrap">${esc(r.stack)}</div>` };
}

export function connect({ color: c, icon, label }) {
  return { w: 313, h: 62, html: `
    <div class="abs" style="inset:3px;border-radius:13px;border:2px solid ${c}99;background:linear-gradient(#34435c,#141d2b 55%,#1d2a40);box-shadow:0 0 3px ${c},inset 0 0 18px ${c}55,inset 0 1px 0 #ffffff88"></div>
    <div class="abs" style="inset:8px;border-radius:9px;border:1.5px solid ${c}44;background:linear-gradient(#ffffff1c,transparent 48%)"></div>
    <div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;gap:12px;font:500 20px Sans;color:#f2f6fa;text-shadow:0 0 10px ${c}88"><img src="${tinted(icon, '#ffffff')}" width="25" style="filter:drop-shadow(0 0 6px ${c})">${esc(label)}</div>` };
}
