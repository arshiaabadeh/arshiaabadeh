// Real 3D geometry (Three.js), drawn on black and screen-blended over the panels.
import * as THREE from '../node_modules/three/build/three.module.js';

THREE.ColorManagement.enabled = false;
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// Fresnel glass: clear facing the camera, bright at grazing edges, sharp specular.
// `color2` blends along x (axis 0) or y (axis 1) over `range`.
const glass = (color, { edge = 1.3, base = 0.1, pow = 2, color2 = color, axis = 0, range = [0, 1] } = {}) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: {
    a: { value: new THREE.Color(color) }, b: { value: new THREE.Color(color2) }, e: { value: edge }, f: { value: base },
    p: { value: pow }, r: { value: new THREE.Vector2(...range) }, ax: { value: axis },
  },
  vertexShader: 'varying vec3 n; varying vec3 q; void main(){ n = normalMatrix * normal; q = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform vec3 a, b; uniform float e, f, p, ax; uniform vec2 r; varying vec3 n; varying vec3 q;
    void main(){ vec3 N = normalize(n);
      float k = clamp(((ax < .5 ? q.x : q.y) - r.x) / (r.y - r.x), 0., 1.);
      float spec = pow(max(dot(N, normalize(vec3(-.35, .75, .55))), 0.), 26.);
      gl_FragColor = vec4(mix(a, b, k) * (f + pow(1. - abs(N.z), p) * e) + spec * .75, 1.); }`,
});
const solid = (color) => new THREE.MeshBasicMaterial({ color });
const tint = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const occluder = () => new THREE.MeshBasicMaterial({ color: 0x000000, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
const mesh = (geo, mat, at = [0, 0, 0]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...at); return m; };

function rod(a, b, r, mat) {
  const d = b.clone().sub(a), m = mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1), d.normalize());
  return m;
}
// wireframe solid: black occluder (hides far edges), tinted faces, thick bright edges
function wire(geo, color, { r = 0.8, fill = 0.16, threshold = 20, occlude = true } = {}) {
  const g = new THREE.Group();
  if (occlude) g.add(mesh(geo, occluder()));
  const face = tint(color, fill); face.side = THREE.FrontSide;
  g.add(mesh(geo, face));
  const p = new THREE.EdgesGeometry(geo, threshold).attributes.position, mat = solid(color);
  for (let i = 0; i < p.count; i += 2) g.add(rod(V().fromBufferAttribute(p, i), V().fromBufferAttribute(p, i + 1), r, mat));
  return g;
}
const box = (w, h, d, c, opt, at = [0, 0, 0]) => { const g = wire(new THREE.BoxGeometry(w, h, d), c, opt); g.position.set(...at); return g; };
const shape = (pts) => new THREE.Shape(pts.map((p) => new THREE.Vector2(...p)));
const quad = (pts, c, o) => mesh(new THREE.BufferGeometry().setFromPoints([0, 1, 2, 0, 2, 3].map((i) => V(...pts[i]))), tint(c, o));

const scenes = {
  // coordinates are panel pixels; the canvas origin sits at (960, 56)
  pipes(s, w, h) {
    const P = (x, y, z = 0) => V(x - 960 - w / 2, h / 2 - (y - 56), z);
    const pipe = (pts, c) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => P(x, y)), false, 'centripetal');
      s.add(mesh(new THREE.TubeGeometry(curve, 160, 8.2, 28), glass(c, { edge: 0.85, base: 0.1, pow: 1.8 })));
      s.add(mesh(new THREE.TubeGeometry(curve, 160, 2, 10), tint(c, 0.16)));
      const pulse = solid(new THREE.Color(c).lerp(new THREE.Color('#fff'), 0.65));
      for (let k = 0.12; k < 0.95; k += 0.17) for (const [o, l] of [[0, 0.035], [0.052, 0.016]]) {
        const seg = new THREE.CatmullRomCurve3([0, 0.5, 1].map((t) => curve.getPoint(Math.min(1, k + o + t * l))));
        s.add(mesh(new THREE.TubeGeometry(seg, 8, 2, 8), pulse));
      }
    };
    const node = (x, y, a, c) => {
      const g = new THREE.Group();
      g.add(box(a, a, a, c, { r: 1, fill: 0.34 }));
      const core = box(a * 0.5, a * 0.5, a * 0.5, '#ffffff', { r: 0.5, fill: 0.2, occlude: false });
      core.traverse((m) => { if (m.material) { m.material.depthTest = false; m.material.transparent = true; m.material.opacity *= 0.6; } });
      g.add(core); g.position.copy(P(x, y, 60)); g.rotation.set(0.62, Math.PI / 4, 0); s.add(g);
    };
    pipe([[990, 138], [1040, 166], [1093, 192]], '#39c8ee');
    pipe([[1093, 192], [1150, 190], [1219, 154], [1345, 84]], '#35dcee');
    pipe([[1093, 192], [1150, 212], [1200, 202], [1250, 186], [1296, 206], [1345, 226]], '#ff4fb4');
    pipe([[1093, 192], [1170, 232], [1256, 278], [1350, 328]], '#ff9a3d');
    pipe([[1093, 192], [1130, 218], [1142, 262], [1189, 300], [1250, 326], [1310, 360]], '#a25cff');
    node(1093, 192, 27, '#5fdcff'); node(1219, 154, 20, '#4fe6f2'); node(1296, 206, 20, '#ff5cb8'); node(1256, 278, 20, '#ffa64d'); node(1189, 300, 20, '#b277ff');
  },

  kerayeban(s) {
    const g = new THREE.Group(), T = '#41e6d4', C = '#58cfff', o = { r: 0.62, fill: 0.13 }, rib = solid('#1f7f78');
    g.add(box(88, 48, 38, T, { ...o, fill: 0.2 }, [-20, 12, 0]));
    for (let i = 1; i < 8; i++) g.add(rod(V(-64 + i * 11, -11, 19.4), V(-64 + i * 11, 35, 19.4), 0.22, rib));
    for (let i = 1; i < 4; i++) g.add(rod(V(-63, -12 + i * 12, 19.4), V(23, -12 + i * 12, 19.4), 0.22, rib));
    g.add(box(122, 5, 34, T, o, [-3, -16, 0]));
    const cab = new THREE.ExtrudeGeometry(shape([[28, -16], [61, -16], [61, 0], [56, 22], [28, 22]]), { depth: 36, bevelEnabled: false });
    cab.translate(0, 0, -18);
    g.add(wire(cab, C, { ...o, fill: 0.2 }));
    const wx = (y) => 61.4 - (y / 22) * 5;
    g.add(quad([[wx(3), 3, -15], [wx(3), 3, 15], [wx(19), 19, 15], [wx(19), 19, -15]], '#9fe9ff', 0.5));
    g.add(quad([[36, 4, 18.4], [55, 4, 18.4], [52, 18, 18.4], [36, 18, 18.4]], '#9fe9ff', 0.42));
    for (const z of [-12, 12]) g.add(mesh(new THREE.BoxGeometry(1.5, 4.5, 8), solid('#ffa030'), [62, -8, z]));
    for (const y of [-4, -7, -10, -13]) g.add(rod(V(62, y, -6), V(62, y, 6), 0.35, solid(C)));
    for (const x of [-50, -30, 43]) for (const z of [19, -19]) {
      const face = z + Math.sign(z) * 3.2;
      g.add(mesh(new THREE.CylinderGeometry(9.5, 9.5, 6, 32).rotateX(Math.PI / 2), occluder(), [x, -20, z]));
      for (const [r, t] of [[9.5, 0.8], [5.5, 0.55], [1.8, 0.6]]) g.add(mesh(new THREE.TorusGeometry(r, t, 8, 40), solid(C), [x, -20, face]));
      for (let a = 0; a < TAU; a += TAU / 6) g.add(rod(V(x + Math.cos(a) * 2, -20 + Math.sin(a) * 2, face), V(x + Math.cos(a) * 5.4, -20 + Math.sin(a) * 5.4, face), 0.3, solid(C)));
    }
    for (const [y, l] of [[30, 22], [20, 30], [8, 20], [-3, 14]]) g.add(rod(V(-69 - l, y, 19), V(-69, y, 19), 0.5, solid('#2aa79b')));
    g.rotation.set(0.42, -0.62, 0); g.scale.setScalar(1.04); g.position.set(8, 4, 0); s.add(g);
  },

  eigenvoid(s) {
    const at = (x, y) => [x - 156.5, 75 - (y - 34), 0]; // card pixels
    const cube = new THREE.Group();
    cube.add(box(29, 29, 29, '#57b4ff', { r: 0.7, fill: 0.24 }));
    for (const p of [[14.8, 0, 0], [0, 14.8, 0], [0, 0, 14.8]]) cube.add(mesh(new THREE.SphereGeometry(3.4, 16, 12), solid('#a8ddff'), p));
    cube.position.set(...at(80, 132)); cube.rotation.set(0.5, -Math.PI / 4, 0); s.add(cube);

    const tube = new THREE.Group(), len = 54, shell = new THREE.CylinderGeometry(12, 12, len, 40, 1, true);
    tube.add(mesh(shell, occluder()), mesh(shell, glass('#3f7dff', { edge: 1.3, base: 0.3, color2: '#7fd6ff', axis: 1, range: [-len / 2, len / 2] })));
    for (const y of [-27, -21, 21, 27]) tube.add(mesh(new THREE.TorusGeometry(Math.abs(y) === 27 ? 13 : 12.4, 0.8, 8, 48).rotateX(Math.PI / 2), solid('#9ad8ff'), [0, y, 0]));
    for (let a = 0; a < TAU; a += TAU / 6) tube.add(rod(V(Math.cos(a) * 12, -20, Math.sin(a) * 12), V(Math.cos(a) * 12, 20, Math.sin(a) * 12), 0.35, solid('#3f86e0')));
    tube.position.set(...at(156, 109)); tube.rotation.set(0.45, 0, -1.25, 'ZXY'); s.add(tube);

    const play = new THREE.Group();
    play.add(box(33, 33, 6, '#b06cff', { r: 0.7, fill: 0.28 }), box(33, 33, 4, '#7a4fd0', { r: 0.5, fill: 0.12 }, [5, -4, -9]));
    const tri = new THREE.ExtrudeGeometry(shape([[-5, -7], [8, 0], [-5, 7]]), { depth: 2, bevelEnabled: false });
    tri.translate(0, 0, 3.5);
    play.add(wire(tri, '#e7b5ff', { r: 0.6, fill: 0.6 }));
    play.position.set(...at(233, 85)); play.rotation.set(0.2, -0.45, 0); s.add(play);

    const gear = shape(Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * TAU, r = i % 4 < 2 ? 14 : 10.5; return [Math.cos(a) * r, Math.sin(a) * r]; }));
    gear.holes.push(new THREE.Path().absarc(0, 0, 5, 0, TAU, true));
    const gm = wire(new THREE.ExtrudeGeometry(gear, { depth: 5, bevelEnabled: false, curveSegments: 20 }), '#b76cff', { r: 0.5, fill: 0.2, threshold: 30 });
    gm.position.set(...at(212, 133)); gm.rotation.set(0.3, -0.5, 0); s.add(gm);
  },

  eldergalaxy(s) {
    const g = new THREE.Group(), L = 148, R = 23, turns = 1.55;
    const cy = new THREE.Color('#37dcf5'), mg = new THREE.Color('#d65cff'), white = new THREE.Color('#fff');
    const strand = (ph) => new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => { const t = i / 89, a = t * turns * TAU + ph; return V((t - 0.5) * L, Math.cos(a) * R, Math.sin(a) * R); }));
    const A = strand(0.5), B = strand(0.5 + Math.PI * 0.82);
    for (const c of [A, B]) {
      g.add(mesh(new THREE.TubeGeometry(c, 220, 3.5, 18), occluder()));
      g.add(mesh(new THREE.TubeGeometry(c, 220, 3.8, 18), glass(cy, { edge: 1, base: 0.42, pow: 1.5, color2: mg, range: [-L / 2, L / 2] })));
    }
    for (let i = 1; i < 23; i++) {
      const t = i / 23, c = cy.clone().lerp(mg, t), a = A.getPointAt(t), b = B.getPointAt(t), m = a.clone().lerp(b, 0.5);
      g.add(rod(a, m, 1.05, solid(c.clone().multiplyScalar(0.85))), rod(m, b, 1.05, solid(c.clone().lerp(white, 0.35).multiplyScalar(0.8))));
      g.add(mesh(new THREE.SphereGeometry(1.6, 10, 8), solid('#e9d8ff'), m.toArray()));
    }
    g.rotation.set(0.25, 0.3, 0.36, 'ZYX'); g.position.y = 3; s.add(g);
  },
};

const DPR = 3; // supersampled, downscaled by the browser
for (const cv of document.querySelectorAll('canvas[data-scene]')) {
  const w = +cv.dataset.w, h = +cv.dataset.h;
  const gl = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  gl.outputColorSpace = THREE.LinearSRGBColorSpace;
  gl.setPixelRatio(DPR); gl.setSize(w, h, false); gl.setClearColor(0, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, -1000, 1000);
  scenes[cv.dataset.scene](scene, w, h);
  gl.render(scene, cam);

  cv.width = w * DPR; cv.height = h * DPR;
  const ctx = cv.getContext('2d');
  ctx.drawImage(gl.domElement, 0, 0);
  ctx.globalCompositeOperation = 'lighter'; // bloom
  for (const [radius, alpha] of [[4, 0.5], [13, 0.55], [33, 0.4]]) {
    ctx.filter = `blur(${radius}px)`; ctx.globalAlpha = alpha; ctx.drawImage(gl.domElement, 0, 0);
  }
}
window.__ready = true;
