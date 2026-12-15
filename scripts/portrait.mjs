// portrait.jpg -> src/portrait-dots.png
// Removes the white studio background, then samples a brightness grid into neon dots.
import sharp from 'sharp';

const SRC = process.argv[2] ?? 'portrait.jpg';
const OUT = 'src/portrait-dots.png';
const PITCH = 2.75;  // source pixels per dot
const SCALE = 2.6;   // output pixels per source pixel
const PAD = 42;      // shoulders are cropped by the photo: extend them this far each side

const { data: rgb, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const gray = new Float32Array(N);
for (let i = 0; i < N; i++) gray[i] = (0.3 * rgb[i * 3] + 0.59 * rgb[i * 3 + 1] + 0.11 * rgb[i * 3 + 2]) / 255;

// --- background: flood fill near-white from the top and side borders
const bg = new Uint8Array(N), stack = [];
const white = (i) => Math.min(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]) > 222;
const visit = (i) => { if (!bg[i] && white(i)) { bg[i] = 1; stack.push(i); } };
for (let x = 0; x < W; x++) visit(x);
for (let y = 0; y < H; y++) { visit(y * W); visit(y * W + W - 1); }
while (stack.length) {
  const i = stack.pop(), x = i % W;
  if (x > 0) visit(i - 1);
  if (x < W - 1) visit(i + 1);
  if (i >= W) visit(i - W);
  if (i < N - W) visit(i + W);
}

// --- helpers
function blur(src, r) {
  let a = Float32Array.from(src);
  for (let pass = 0; pass < 2; pass++) {
    const b = new Float32Array(N), c = new Float32Array(N);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let s = 0, n = 0;
      for (let d = -r; d <= r; d++) { const q = x + d; if (q >= 0 && q < W) { s += a[y * W + q]; n++; } }
      b[y * W + x] = s / n;
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let s = 0, n = 0;
      for (let d = -r; d <= r; d++) { const q = y + d; if (q >= 0 && q < H) { s += b[q * W + x]; n++; } }
      c[y * W + x] = s / n;
    }
    a = c;
  }
  return a;
}
const mask = Float32Array.from(bg, (b) => 1 - b);
const masked = gray.map((g, i) => g * mask[i]);
const mWide = blur(mask, 12), gWide = blur(masked, 12);
const mRim = blur(mask, 5);
const m7 = blur(mask, 7), g7 = blur(masked, 7), q7 = blur(masked.map((g) => g * g), 7);
const fine = blur(masked, 1);

// silhouette top per column, to continue the shoulder line past the photo edge
const top = new Int32Array(W);
for (let x = 0; x < W; x++) { let y = 0; while (y < H && bg[y * W + x]) y++; top[x] = y; }

function sample(px, y) {
  let x = Math.round(px), yy = y, out = 0;
  if (x < 0 || x >= W) {
    out = x < 0 ? -x : x - W + 1;
    const edge = x < 0 ? 2 : W - 3;
    x = x < 0 ? Math.min(W - 1, 2 + out) : Math.max(0, W - 3 - out);
    const line = top[edge] + out * 0.62 + (out * out) / 42;
    if (y < line) return null;
    yy = Math.min(H - 1, top[x] + (y - line));
  }
  const i = Math.round(yy) * W + Math.round(x);
  if (mask[i] < 0.5) return null;
  const local = fine[i] - gWide[i] / Math.max(mWide[i], 0.05);
  // contrast-normalised detail: pulls hair strands and shirt folds out of near-black
  const mw = Math.max(m7[i], 0.05), mean = g7[i] / mw;
  const sd = Math.sqrt(Math.max(0, q7[i] / mw - mean * mean));
  const detail = Math.max(-1.6, Math.min(2.2, (fine[i] - mean) / (sd + 0.012)));
  return { g: fine[i], local, detail, rim: Math.min(1, Math.max(0, (1 - mRim[i]) * 2)) };
}

const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
const CYAN = hex('#00F5FF'), BLUE = hex('#2F8CFF'), VIOLET = hex('#8F00FF'), MAGENTA = hex('#FF007F'), WHITE = [255, 255, 255];
const STOPS = [[0, CYAN], [0.36, CYAN], [0.5, BLUE], [0.6, mix(VIOLET, WHITE, 0.18)], [0.76, MAGENTA], [1, MAGENTA]];
function ramp(t) {
  t = Math.min(1, Math.max(0, t));
  for (let k = 1; k < STOPS.length; k++) {
    const [a, ca] = STOPS[k - 1], [b, cb] = STOPS[k];
    if (t <= b) return mix(ca, cb, (t - a) / (b - a));
  }
  return MAGENTA;
}

const dots = [];
const bodyW = W + PAD * 2;
for (let y = PITCH / 2; y < H; y += PITCH) {
  for (let cx = PITCH / 2; cx < bodyW; cx += PITCH) {
    const s = sample(cx - PAD, y);
    if (!s) continue;
    // expand skin contrast, lift black hair / cloth to a visible floor, keep local detail
    const skin = Math.pow(Math.min(1, s.g * 1.04), 2.1);
    const dark = Math.max(0, 1 - s.g / 0.32);
    let v = 0.13 + 0.06 * dark + 0.4 * dark * Math.pow(s.g / 0.32, 0.65) + 0.78 * skin + s.local * 1.1 * (1 - dark) + s.detail * (0.035 + 0.13 * dark) + s.rim * 0.5;
    v = Math.min(1, Math.max(0.1, v));
    const t = (cx - PAD) / W;                         // light: cyan key left, magenta right
    let c = ramp(0.5 + (t - 0.5) * 1.15 + (0.5 - v) * 0.06);
    const mid = Math.max(0, 1 - Math.abs(v - 0.42) * 4) * (t > 0.42 ? 0.45 : 0.12);
    c = mix(c, mix(VIOLET, WHITE, 0.2), mid);
    c = mix(c, WHITE, Math.pow(v, 3) * 0.5);
    const r = PITCH * SCALE * (0.2 + 0.28 * v);
    dots.push(`<circle cx="${(cx * SCALE).toFixed(1)}" cy="${(y * SCALE).toFixed(1)}" r="${r.toFixed(2)}" fill="rgb(${c.map(Math.round)})" fill-opacity="${Math.min(1, 0.22 + v * 0.95).toFixed(2)}"/>`);
  }
}
const w = Math.round(bodyW * SCALE), h = Math.round(H * SCALE);
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${dots.join('')}</svg>`), { unlimited: true })
  .png({ compressionLevel: 9 }).toFile(OUT);
console.log(`${OUT}: ${dots.length} dots, ${w}x${h}`);
