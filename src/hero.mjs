import { W, svg, blur, rng } from './lib.mjs';

const H = 530;
const TITLE = 'ARSHIYA ABADEH';
const FACE = 'linear-gradient(90deg,#63e3f2 0%,#86cdf8 22%,#a79bf6 46%,#cf95f4 66%,#f59ae0 84%,#f0b9c4 100%)';

const corners = (x, y, w, h, l, c, sw = 2) =>
  `<path d="M${x} ${y + l}V${y}H${x + l}M${x + w - l} ${y}H${x + w}V${y + l}M${x + w} ${y + h - l}V${y + h}H${x + w - l}M${x + l} ${y + h}H${x}V${y + h - l}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
const plus = (x, y, s, c) => `<path d="M${x - s} ${y}h${2 * s}M${x} ${y - s}v${2 * s}" stroke="${c}" stroke-width="1.6"/>`;
const callout = (x, y, w, h, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0b2a35" fill-opacity=".78"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-opacity=".35"/>${corners(x, y, w, h, 9, c)}`;
const streak = (x, y, w, c) =>
  `<rect x="${x}" y="${y - 3}" width="${w}" height="8" rx="4" fill="${c}" opacity=".75" filter="url(#b5)"/><rect x="${x}" y="${y}" width="${w}" height="2.2" rx="1" fill="${c}"/><rect x="${x + w * 0.25}" y="${y}" width="${w * 0.5}" height="2.2" rx="1" fill="#fff" opacity=".85"/>`;

function microText() {
  const r = rng(7);
  let out = '';
  const block = (x, y, rows, max, c, o) => {
    for (let i = 0; i < rows; i++) {
      const end = x + max * (0.55 + r() * 0.45);
      for (let cx = x; cx < end;) {
        const w = 3 + r() * 13;
        out += `<rect x="${cx.toFixed(1)}" y="${y + i * 6.5}" width="${w.toFixed(1)}" height="2" rx="1" fill="${c}" opacity="${o}"/>`;
        cx += w + 3;
      }
    }
  };
  block(146, 60, 3, 46, '#5c93a8', 0.45);
  block(26, 330, 6, 36, '#58d7e6', 0.55);
  block(404, 160, 4, 46, '#ff9a6b', 0.6);
  block(80, 312, 2, 34, '#e05bd8', 0.6);
  block(512, 428, 5, 66, '#e05bd8', 0.65);
  block(30, 210, 1, 44, '#bfe9f2', 0.8);
  return out;
}

const pill = (x, w, c, icon, text) =>
  `<div class="abs mono" style="left:${x}px;top:360px;width:${w}px;height:36px;border-radius:7px;border:2px solid ${c}cc;background:linear-gradient(${c}4d,${c}24);box-shadow:0 0 18px ${c}66,inset 0 0 12px ${c}33,inset 0 1px 0 #ffffff55;color:${c};font-size:16px;letter-spacing:-.25px;display:flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;text-shadow:0 0 10px ${c}88;filter:brightness(1.12)">${icon}${text}</div>`;
const glyph = (w, h, d, c) => `<svg style="position:static" width="${w}" height="${h}" viewBox="0 0 24 24" preserveAspectRatio="none"><path d="${d}" fill="${c}"/></svg>`;

export function hero() {
  const behind = svg(W, H, `<defs>${blur('b5', 4)}</defs>
    ${corners(66, 112, 56, 54, 13, '#6fc9d6')}<rect x="78" y="124" width="32" height="30" rx="3" fill="#6fc9d622" stroke="#6fc9d688"/>${plus(94, 139, 10, '#bdf4fb')}
    ${microText()}${plus(142, 182, 5, '#ff6a7d')}${plus(446, 216, 7, '#b9c9ff')}${plus(440, 300, 5, '#ff4fa3')}${plus(136, 139, 5, '#4ea7b6')}
    ${streak(118, 207, 44, '#ff3d9a')}${streak(498, 484, 46, '#ffb84d')}
    <path d="M474 308v44M481 296v52M486 308v34" stroke="#c45cff" stroke-width="2.4" opacity=".85"/>`);
  const front = svg(W, H, `<defs>${blur('b5', 4)}</defs>
    <path d="M372 126L396 99H410" stroke="#bdf4fb" stroke-width="1.8" fill="none"/><circle cx="370" cy="128" r="9" fill="#00f5ff" opacity=".6" filter="url(#b5)"/><circle cx="370" cy="128" r="4" fill="#d9fdff"/>
    ${callout(410, 74, 108, 50, '#7fe3ee')}
    ${callout(46, 222, 88, 68, '#7fe3ee')}<path d="M134 240H158L166 246M134 272L188 366" stroke="#9fe6ee" stroke-width="1.5" fill="none" opacity=".85"/><circle cx="167" cy="247" r="3.5" fill="#d9fdff"/><circle cx="189" cy="368" r="3.5" fill="#d9fdff"/>
    <path d="M412 252v34M412 270L390 368" stroke="#ff9ad8" stroke-width="1.8" fill="none"/><circle cx="389" cy="371" r="3.5" fill="#ffd1ee"/>
    ${streak(100, 408, 62, '#35e6f5')}${streak(380, 452, 68, '#ff4fd0')}${streak(462, 412, 28, '#ff3d9a')}${streak(150, 478, 26, '#35e6f5')}`);

  const tcss = 'left:534px;top:150px;font:800 84px/96px Sans;letter-spacing:-3.2px;white-space:nowrap;-webkit-background-clip:text;color:transparent;';
  const layer = (bg, extra = '') => `<div class="abs" style="background:${bg};${tcss}${extra}" data-fit="704">${TITLE}</div>`;
  let extrude = '';
  for (let i = 7; i >= 1; i--) extrude += layer('linear-gradient(90deg,#2a7fa8,#4c53c4 45%,#9a3fb8 72%,#c9825a 94%,#4fae9a)', `margin:${i * 0.75}px 0 0 ${i * 0.75}px;`);

  return { h: H, html: `<div class="abs" style="inset:0;border-radius:22px;overflow:hidden">
  <div class="abs" style="inset:3px;border-radius:20px;overflow:hidden;background:radial-gradient(60% 110% at 0 40%,#0d4650 0%,#0a2531 32%,transparent 70%),radial-gradient(60% 110% at 100% 60%,#47205a 0%,#23143a 40%,transparent 78%),#070b15">
    <div class="grid" style="background-size:42px 42px"></div>
    ${behind}
    <img class="abs" src="src/portrait-dots.png" style="left:16px;top:26px;width:494px;filter:blur(9px) saturate(1.5);mix-blend-mode:screen;opacity:.42">
    <img class="abs" src="src/portrait-dots.png" style="left:16px;top:26px;width:494px;filter:drop-shadow(0 0 1.5px #7fd6ff66)">
    <div class="abs" style="left:16px;top:26px;width:494px;height:504px;background:repeating-linear-gradient(0deg,#00000038 0 1px,transparent 1px 4px);-webkit-mask:radial-gradient(closest-side,#000 70%,transparent)"></div>
    ${front}
    <div class="abs mono" style="left:419px;top:80px;font-size:16px;line-height:19px;color:#c9fbff;letter-spacing:-.3px;white-space:nowrap;text-shadow:0 0 8px #00f5ff">SYS_RECOG:<br>ARSHIYA</div>
    <div class="abs mono" style="left:50px;top:227px;width:79px;font-size:8px;line-height:9.8px;color:#a8eef5;text-align:right;white-space:nowrap"><b style="font-size:11px">ID_LOCK</b><br>grid: 2.75px<br>mode: dotmtx<br>lum: adaptive<br>rgb: c/v/m<br>src: photo</div>
    <div class="abs mono" style="left:419px;top:253px;font-size:8.5px;line-height:11px;color:#ff9ad8;white-space:nowrap">CHANNEL: RGB<br>MODULE: 01<br>RENDER: OK</div>
    ${layer(FACE, 'filter:blur(15px);opacity:.85;')}${extrude}
    ${layer(FACE, '-webkit-text-stroke:3px #e6e9ff;')}${layer(FACE)}
    ${layer('linear-gradient(#ffffff80 22%,#ffffff10 50%,transparent 52%)')}
    <div class="abs" style="left:537px;top:247px;font:400 22px/30px Sans;color:#c3ccd8;white-space:nowrap" data-fit="702">FULL-STACK WEB ENGINEER // COMPUTER ENGINEERING STUDENT</div>
    <div class="abs mono" style="left:537px;top:299px;font-size:21px;line-height:30px;letter-spacing:-.1px;color:#63e08a;text-shadow:0 0 12px #35d06a88;white-space:nowrap">&gt; npx arshiaabadeh --status=active</div>
    ${pill(536, 188, '#ff5a63', '<i style="width:11px;height:11px;border-radius:9px;background:#ff5a63;box-shadow:0 0 8px #ff5a63"></i>', 'LIVE COMMITTING')}
    ${pill(736, 248, '#4fdc7c', glyph(14, 18, 'M15 0L0 14h9L7 24 24 9h-10z', '#ffc53d'), 'OPEN TO COLLABORATION')}
    ${pill(996, 240, '#a974ff', glyph(17, 17, 'M12 1l3.4 7.2 7.6 1-5.6 5.4 1.4 7.8L12 18.6 5.2 22.4l1.4-7.8L1 9.2l7.6-1z', '#b98bff'), 'FULL-STACK // DEVOPS')}
    ${svg(W, H, `<path d="M28 74V30H72" fill="none" stroke="#7fd0da" stroke-width="2.6" opacity=".7"/><path d="M1246 30H1290V74M1290 456V500H1246" fill="none" stroke="#b79be0" stroke-width="2.6" opacity=".65"/><path d="M72 500H28V456" fill="none" stroke="#7fd0da" stroke-width="2.6" opacity=".5"/>`)}
  </div>
  ${svg(W, H, `<defs>${blur('g', 7)}<linearGradient id="bd"><stop offset="0" stop-color="#3fe9f0"/><stop offset=".35" stop-color="#4fb6e6"/><stop offset=".6" stop-color="#9a7af0"/><stop offset="1" stop-color="#f05fd6"/></linearGradient></defs>
    <rect x="5" y="5" width="${W - 10}" height="${H - 10}" rx="19" fill="none" stroke="url(#bd)" stroke-width="9" filter="url(#g)" opacity=".75"/>
    <rect x="3.5" y="3.5" width="${W - 7}" height="${H - 7}" rx="20" fill="none" stroke="url(#bd)" stroke-width="3.4"/>
    <rect x="3.5" y="3.5" width="${W - 7}" height="${H - 7}" rx="20" fill="none" stroke="#fff" opacity=".4"/>`)}</div>` };
}
