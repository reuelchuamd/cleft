import * as THREE from './vendor/three.module.js';

export const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
const mats = [];
function M(color, o) { o = o || {}; const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .62, metalness: 0, side: o.transparent ? THREE.FrontSide : THREE.DoubleSide }, o)); m.userData.op = m.opacity; m.userData.tr = m.transparent; mats.push(m); return m; }
export function setCut(on) { for (const m of mats) { m.clippingPlanes = on ? [clipPlane] : []; m.clipShadows = on; m.needsUpdate = true; } }

function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(42);
const FX = -4.1, FZ = -.15, SX = 4.2, SZ = -.1;
const EPI = ['corneum', 'granular', 'spinous', 'basal', 'dsgL', 'dsgU', 'hd'];
const NX = 20, NZ = 12, SP = .5, X0 = -(NX - 1) * SP / 2, Z0 = -(NZ - 1) * SP / 2, W = NX * SP, D = NZ * SP;
const LI = { reticular: 0, papillary: 0, tg3: 0, col7: 0, vessel: 0, fibro: 0, infl: 0, bm: 1, hd: 1.5, basal: 2, dsgL: 2.5, spinous: 3, dsgU: 3.5, granular: 4, corneum: 5, tel: 5 };
const _m = new THREE.Matrix4(), _b = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _c = new THREE.Color(), _n = new THREE.Vector3(), _q2 = new THREE.Quaternion(), _h = new THREE.Color();
const UP = new THREE.Vector3(0, 1, 0), ID = new THREE.Quaternion();
const ARM_L = new THREE.Matrix4().makeRotationZ(.6), ARM_R = new THREE.Matrix4().makeRotationZ(-.6);
const ACOL = new THREE.Color('#fde6da');
const INFL_COL = { eos: '#ef6c4a', neut: '#9583c9', lymph: '#4f6db3' };
const INFL_SIZE = { eos: .1, neut: .088, lymph: .072 };
const jit = a => (R() - .5) * a;
const hsl = (h, s, l) => '#' + _c.setHSL(h, s, l).getHexString();
const randQ = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 6.28, R() * 6.28, R() * 6.28));
const clampX = x => Math.max(-W / 2 + .1, Math.min(W / 2 - .1, x)), clampZ = z => Math.max(-D / 2 + .1, Math.min(D / 2 - .1, z));
const ULK = new Set([...EPI, 'tel']);
const ROOFK = new Set(['corneum', 'granular', 'spinous', 'basal', 'dsgL', 'dsgU', 'hd', 'tel']); // layers that lift with the roof in salt-split skin

// ---- tumour generators: each returns cells {x,y,z,s,col,ph,o} (+ optional nests for clefts) ----
const GEN = {
  bcc(r) {
    const cells = [], nests = [[-1.1, -.72, -.25, .75, .5, .7, 0], [.5, -1.1, .2, .85, .62, .78, .15], [1.75, -.62, -.45, .55, .42, .55, .08], [-.15, -2.05, -.15, .72, .5, .62, .1]];
    nests.forEach(([cx, cy, cz, rx, ry, rz, o0]) => {
      const ph = cy > -1 ? 'grow' : 'invade';
      for (let x = -rx; x <= rx; x += .19) for (let y = -ry; y <= ry; y += .19) for (let z = -rz; z <= rz; z += .19) {
        const q = (x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2; if (q > 1) continue;
        const edge = q > .55;
        cells.push({ x: cx + x + (r() - .5) * .04, y: cy + y + (r() - .5) * .04, z: cz + z + (r() - .5) * .04, s: edge ? .095 : .085, ex: edge ? .7 : 1, ey: edge ? 1.25 : 1, ez: edge ? .7 : 1,
          col: edge ? '#3b3275' : (r() < .5 ? '#6a5ca8' : '#5d5099'), ph, o: o0 + (cy + y > cy ? 0 : .1) + r() * .3 });
      }
      if (ph === 'grow') for (let y = cy + ry - .05; y < .22; y += .14) cells.push({ x: cx, y, z: cz, s: .09, col: '#3b3275', ph, o: 0 });
    });
    return { cells, nests };
  },
  scc(r) {
    const cells = [], tone = ['#cf8a78', '#c47767', '#d99a86'];
    for (let t = 0; t < 5; t++) {
      let x = -1.6 + t * .8 + (r() - .5) * .3, z = (r() - .5) * 1.2, y = .05;
      for (let b = 0; b < 5; b++) {
        const rad = .22 + r() * .14, pearl = b > 1 && r() < .45;
        for (let dx = -rad; dx <= rad; dx += .16) for (let dy = -rad; dy <= rad; dy += .16) for (let dz = -rad; dz <= rad; dz += .16) {
          const q = (dx * dx + dy * dy + dz * dz) / (rad * rad); if (q > 1 || (pearl && q < .3)) continue;
          cells.push({ x: x + dx, y: y + dy, z: z + dz, s: .085 + r() * .03, col: pearl && q < .6 ? '#e9a0a8' : tone[Math.floor(r() * 3)], ph: 'invade', o: b * .16 + r() * .12 });
        }
        if (pearl) cells.push({ x, y, z, s: rad * .55, col: '#f2b6c4', ph: 'invade', o: b * .16 + .1 });
        x += (r() - .5) * .5; z += (r() - .5) * .5; y -= .28 + r() * .15;
      }
    }
    return { cells };
  },
  mel(r) {
    const cells = [], sh = () => ['#2a1810', '#3d2418', '#55331f', '#1d1512'][Math.floor(r() * 4)];
    for (let i = 0; i < 140; i++) { const a = r() * 6.28, rr = Math.sqrt(r()); cells.push({ x: Math.cos(a) * rr * 2.3 * (1 + .25 * Math.sin(3 * a)), y: .16 + (r() - .5) * .06, z: Math.sin(a) * rr * 1.55, s: .09, col: sh(), ph: 'grow', o: rr * .6 + r() * .15 }); }
    for (let n = 0; n < 6; n++) { const a = r() * 6.28, rr = .3 + r() * .6, cx = Math.cos(a) * rr * 2, cz = Math.sin(a) * rr * 1.4; for (let i = 0; i < 9; i++) cells.push({ x: cx + (r() - .5) * .35, y: .12 + (r() - .5) * .2, z: cz + (r() - .5) * .35, s: .1, col: sh(), ph: 'grow', o: .2 + r() * .3 }); }
    for (let i = 0; i < 70; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * .85; cells.push({ x: Math.cos(a) * rr * 2, y: .5 + r() * 1.75, z: Math.sin(a) * rr * 1.3, s: .09, col: sh(), ph: 'pag', o: r() * .6 }); }
    const [cx, cy, cz, rx, ry, rz] = [.35, -1.15, -.2, 1, 1.05, .85];
    for (let x = -rx; x <= rx; x += .2) for (let y = -ry; y <= ry; y += .2) for (let z = -rz; z <= rz; z += .2) {
      const q = (x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2; if (q > 1) continue;
      cells.push({ x: cx + x, y: cy + y, z: cz + z, s: .095 + r() * .02, col: cy + y < -1.3 ? ['#5d4a5e', '#6e5a66', '#4a3a4e'][Math.floor(r() * 3)] : sh(), ph: 'invade', o: (-(cy + y) - .1) * .3 + r() * .15 });
    }
    return { cells };
  }
};
// ---- inflammatory lesions ----
const KER = r => hsl(.05, .6, .78 + (r() - .5) * .08);
function acanthLayer(r, A, cells, kind) { // extra keratinocytes that thicken the epidermis (acanthosis)
  for (let x = -2.5; x <= 2.5; x += .38) for (let z = -1.8; z <= 1.8; z += .38) {
    const q = Math.sqrt((x / 2.4) ** 2 + (z / 1.8) ** 2); if (q >= 1) continue;
    const top = 2.05 + A * Math.min(1, (1 - q) * 2.5);
    for (let y = 2.12; y < top - .1; y += .32) cells.push({ x: x + (r() - .5) * .08, y, z: z + (r() - .5) * .08, s: .17, ey: .85, col: KER(r), ph: 'acanth', o: (y - 2) * .5 / A + r() * .15, kind });
  }
}
// ---- infections and a benign naevus ----
const RND = (r, rx, rz, k) => { const a = r() * 6.28, rr = Math.sqrt(r()) * (k || 1); return [Math.cos(a) * rr * rx, Math.sin(a) * rr * rz]; };
Object.assign(GEN, {
  imp(r) { // bullous impetigo: Staph aureus clusters, toxin splits under the stratum corneum
    const cells = [];
    for (let n = 0; n < 16; n++) { const [cx, cz] = RND(r, 2.2, 1.6), y = n < 9 ? 2.74 : 2.2 + r() * .2;
      for (let i = 0; i < 9; i++) cells.push({ x: cx + (r() - .5) * .14, y: y + (r() - .5) * .08, z: cz + (r() - .5) * .14, s: .032, col: '#d9a521', ph: 'grow', o: r() * .6, kind: 0 }); }
    for (let i = 0; i < 34; i++) { const [x, z] = RND(r, 2, 1.4); cells.push({ x, y: 2.2 + r() * .25, z, s: .07, col: '#9583c9', ph: 'pag', o: r() * .6, kind: 1 }); }
    return { cells };
  },
  tin(r) { // tinea: septate hyphae (bead chains) in the stratum corneum, densest at the advancing edge
    const cells = [];
    for (let f = 0; f < 12; f++) {
      const a0 = f / 12 * 6.28 + r() * .4; let x = Math.cos(a0) * 2.4 * (.7 + r() * .25), z = Math.sin(a0) * 1.8 * (.7 + r() * .25), h = r() * 6.28;
      for (let i = 0; i < 28; i++) { cells.push({ x, y: 2.56 + (r() - .5) * .06, z, s: .026, col: i % 6 === 5 ? '#6f7f3a' : '#9aa85a', ph: 'grow', o: f / 12 * .5 + i / 28 * .3, kind: 0 }); x += Math.cos(h) * .05; z += Math.sin(h) * .05; h += (r() - .5) * .5; }
    }
    return { cells };
  },
  sca(r) { // scabies: mite at the end of a burrow in the stratum corneum, eggs and scybala behind it
    // burrow runs behind the default front-back cut (z <= 0) and is opened up (see BUR) so the mite is visible from above and on the cut face
    const cells = [], end = [1.1, -.3], start = [-1.7, -.35], Y = 2.58;
    cells.push({ x: end[0], y: Y + .06, z: end[1], s: .3, ex: 1.25, ey: .75, ez: 1.05, col: '#f6eedc', ph: 'grow', o: 0, kind: 0 }); // body
    cells.push({ x: end[0] + .4, y: Y + .06, z: end[1], s: .11, ex: 1.15, ey: .8, ez: 1, col: '#6e3f22', ph: 'grow', o: 0, kind: 0 }); // mouthparts, facing the direction of burrowing
    for (let l = 0; l < 8; l++) { const side = l < 4 ? 1 : -1, j = l % 4, lx = end[0] + (j < 2 ? .24 - j * .14 : -.12 - (j - 2) * .14);
      cells.push({ x: lx, y: Y + .03, z: end[1] + side * .37, s: .065, ex: 1.9, ey: .7, ez: .8, col: '#8a5634', ph: 'grow', o: 0, kind: 0 }); } // 4 pairs of stubby legs
    for (let i = 0; i < 7; i++) { const t = .12 + i * .1; cells.push({ x: start[0] + (end[0] - start[0]) * t, y: Y, z: start[1] + (end[1] - start[1]) * t + (r() - .5) * .08, s: .1, ex: 1.45, ey: .85, col: '#fffaf0', ph: 'grow', o: .2 + i * .05, kind: 1 }); }
    for (let i = 0; i < 20; i++) { const t = r() * .85; cells.push({ x: start[0] + (end[0] - start[0]) * t, y: Y - .02, z: start[1] + (end[1] - start[1]) * t + (r() - .5) * .16, s: .035, col: '#2a1c14', ph: 'grow', o: .3 + r() * .3, kind: 2 }); }
    return { cells };
  },
  hsv(r) { // herpes simplex: virus tracks up a sensory nerve, then infects keratinocytes
    const cells = [], path = [[1, -2.1, 1.8], [1.4, -1.1, 1.6], [.9, -.4, .9], [.2, .5, .2]];
    for (let i = 0; i < 46; i++) { const t = i / 45 * 3, k = Math.min(2, Math.floor(t)), f = t - k, a = path[k], b = path[k + 1];
      cells.push({ x: a[0] + (b[0] - a[0]) * f + (r() - .5) * .08, y: a[1] + (b[1] - a[1]) * f, z: a[2] + (b[2] - a[2]) * f + (r() - .5) * .08, s: .032, col: '#e04f8a', ph: 'grow', o: i / 45 * .8, kind: 0 }); }
    for (let i = 0; i < 18; i++) { const [x, z] = RND(r, 1.3, 1); cells.push({ x, y: .7 + r() * 1.2, z, s: .24, col: '#f2d3df', ph: 'pag', o: r() * .5, kind: 1 }); }
    for (let g = 0; g < 5; g++) { const [x, z] = RND(r, 1.1, .8), y = .9 + r() * .9;
      cells.push({ x, y, z, s: .3, col: '#f0c6d6', ph: 'pag', o: .4 + r() * .3, kind: 2 });
      for (let n = 0; n < 4; n++) { const a = n * 1.57 + r() * .4; cells.push({ x: x + Math.cos(a) * .25, y: y + (r() - .5) * .1, z: z + Math.sin(a) * .25, s: .08, col: '#5b3a72', ph: 'pag', o: .45 + r() * .3, kind: 2 }); } }
    return { cells };
  },
  nev(r) { // compound naevus: junctional nests, dermal cells that get smaller and paler with depth (maturation)
    const cells = [];
    for (let n = 0; n < 10; n++) { const a = n / 10 * 6.28, cx = Math.cos(a) * 1.15, cz = Math.sin(a) * .85;
      for (let i = 0; i < 8; i++) cells.push({ x: cx + (r() - .5) * .3, y: .12 + (r() - .5) * .14, z: cz + (r() - .5) * .3, s: .1, col: '#5a3a26', ph: 'grow', hp: 'mature', o: r() * .5, kind: 0 }); }
    for (let y = -.15; y > -1.9; y -= .22) { const w = 1.5 * (1 + y / 2.3), k = Math.min(1, -y / 1.8);
      for (let x = -w; x <= w; x += .22) for (let z = -w * .7; z <= w * .7; z += .22) { if ((x / w) ** 2 + (z / (w * .7)) ** 2 > 1) continue;
        _h.set('#5a3a26').lerp(_n2.set('#c9a184'), k); cells.push({ x, y, z, s: .11 - .05 * k, col: '#' + _h.getHexString(), ph: 'invade', o: -y * .35 + r() * .1, kind: k < .5 ? 1 : 2 }); } }
    return { cells };
  }
});
const _n2 = new THREE.Color();
Object.assign(GEN, {
  pso(r) {
    const cells = []; acanthLayer(r, 1, cells, 0);
    for (let x = -2.1; x <= 2.1; x += .95) for (let z = -1.5; z <= 1.5; z += .95) { // long, even rete ridges
      if ((x / 2.4) ** 2 + (z / 1.8) ** 2 > .75) continue;
      for (let y = -.14; y > -.9; y -= .26) for (const dx of [-.12, .12]) cells.push({ x: x + dx, y, z, s: .16, col: KER(r), ph: 'acanth', o: r() * .6, kind: 0 });
    }
    for (let n = 0; n < 6; n++) { // Munro microabscesses in the stratum corneum
      const a = r() * 6.28, rr = Math.sqrt(r()) * .5, cx = Math.cos(a) * rr * 2.4, cz = Math.sin(a) * rr * 1.8, w = Math.min(1, (1 - rr) * 2.5);
      for (let i = 0; i < 7; i++) cells.push({ x: cx + (r() - .5) * .3, y: 2.78 + w + (r() - .5) * .12, z: cz + (r() - .5) * .3, s: .065, col: '#9583c9', ph: 'munro', o: r() * .5, kind: 1 });
    }
    return { cells };
  },
  ecz(r) {
    const cells = [];
    for (let i = 0; i < 55; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * .9; cells.push({ x: Math.cos(a) * rr * 2.4, y: .45 + r() * 1.6, z: Math.sin(a) * rr * 1.7, s: .075, col: '#4f6db3', ph: 'grow', o: r() * .7, kind: 0 }); }
    acanthLayer(r, .55, cells, 1);
    return { cells };
  },
  lp(r) {
    const cells = [];
    for (let x = -2.4; x <= 2.4; x += .24) for (let z = -1.8; z <= 1.8; z += .24) {
      if ((x / 2.4) ** 2 + (z / 1.8) ** 2 > 1) continue;
      for (let row = 0; row < 2; row++) cells.push({ x: x + (r() - .5) * .1, y: -.15 - row * .22 - r() * .1, z: z + (r() - .5) * .1, s: .075, col: '#4f6db3', ph: 'grow', o: r() * .8, kind: 0 });
    }
    for (let i = 0; i < 30; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * .85; cells.push({ x: Math.cos(a) * rr * 2.4, y: .05 + r() * .3, z: Math.sin(a) * rr * 1.7, s: .09, col: '#f29aa6', ph: 'pag', o: r() * .6, kind: 1 }); }
    for (let i = 0; i < 30; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * .9; cells.push({ x: Math.cos(a) * rr * 2.4, y: -.35 - r() * .5, z: Math.sin(a) * rr * 1.7, s: .1, col: '#6b4634', ph: 'pag', o: .3 + r() * .5, kind: 2 }); }
    return { cells };
  },
  urt(r) {
    const cells = [], spots = [];
    [[1.2, -1.55], [-1.2, -2.5]].forEach(([vx, vy]) => { for (let i = 0; i < 6; i++) spots.push([vx + (r() - .5) * 2.4, vy + (r() - .5) * .5, (r() - .5) * 4.5]); });
    for (let i = 0; i < 12; i++) spots.push([(r() - .5) * 5, -1.15 - r() * 1.5, (r() - .5) * 3.6]);
    spots.forEach(([x, y, z]) => {
      cells.push({ x, y, z, s: .14, ex: 1.3, ey: .8, ez: 1.1, col: '#7d3f8f', ph: 'grow', o: r() * .5, kind: 0 });
      for (let k = 0; k < 6; k++) { const a = r() * 6.28, b = (r() - .5) * 2;
        cells.push({ x: x + Math.cos(a) * .1, y: y + b * .05 + .04, z: z + Math.sin(a) * .1, s: .035, col: '#4a2060', ph: 'grow', hp: 'pag', o: r() * .5, kind: 1 });
        const rr = .22 + r() * .3; cells.push({ x: x + Math.cos(a) * rr, y: y + b * .2, z: z + Math.sin(a) * rr, s: .035, col: '#b064c8', ph: 'pag', o: r() * .5, kind: 1 }); }
    });
    return { cells };
  }
});

export function buildSkin(root, LAYERS) {
  const G = {}, pick = [];
  function inst(key, geo, mat, items) {
    if (EPI.includes(key)) items = items.filter(it => Math.hypot(it.x - FX, it.z - FZ) > .4 && Math.hypot(it.x - SX, it.z - SZ) > .28);
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    mesh.userData.key = key; mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    items.forEach((it, i) => { it.r = R(); it.r2 = R(); it.r3 = R(); it.r4 = R(); it.r5 = R(); mesh.setColorAt(i, _c.set(it.col || '#ffffff')); });
    root.add(mesh); pick.push(mesh);
    return (G[key] = { mesh, items, key, pos: new Float32Array(items.length * 3) });
  }
  function grid(fn) { const a = []; for (let i = 0; i < NX; i++) for (let k = 0; k < NZ; k++) { const it = fn(X0 + i * SP, Z0 + k * SP, i, k); if (it) a.push(it); } return a; }
  const sph = new THREE.SphereGeometry(1, 16, 12), ico = new THREE.IcosahedronGeometry(1, 1), box = new THREE.BoxGeometry(1, 1, 1);

  // ---- epidermis ----
  const corn = [];
  for (let s = 0; s < 2; s++) for (let i = 0; i < NX - s; i++) for (let k = 0; k < NZ - s; k++)
    corn.push({ x: X0 + i * SP + s * SP / 2 + jit(.05), y: 2.5 + s * .12, z: Z0 + k * SP + s * SP / 2 + jit(.05), sx: .52, sy: .085, sz: .52,
      q: new THREE.Quaternion().setFromEuler(new THREE.Euler(jit(.08), jit(.3), jit(.08))), col: hsl(.09, .45, .86 + jit(.05)) });
  inst('corneum', box, M('#ffffff'), corn);
  inst('granular', sph, M('#ffffff'), grid((x, z) => ({ x: x + jit(.05), y: 2.25 + jit(.03), z: z + jit(.05), sx: .27, sy: .12, sz: .27, col: hsl(.06, .5, .68 + jit(.05)) })));
  const sp = [];
  for (let r = 0; r < 3; r++) grid((x, z) => { sp.push({ x: x + jit(.06) + (r % 2 ? .1 : 0), y: .84 + r * .5 + jit(.04), z: z + jit(.06), sx: .27, sy: .25, sz: .27, q: randQ(), row: r, col: hsl(.05, .6, .8 + jit(.05)) }); });
  inst('spinous', ico, M('#ffffff', { flatShading: true }), sp);
  inst('basal', sph, M('#ffffff'), grid((x, z) => { const mel = R() < .07; return { x: x + jit(.03), y: .33, z: z + jit(.03), sx: .21, sy: .3, sz: .21, col: mel ? '#6b4634' : hsl(.04, .55, .72 + jit(.04)) }; }));
  const bm = [];
  for (let i = 0; i < NX * 2; i++) for (let k = 0; k < NZ * 2; k++) bm.push({ x: X0 - SP / 4 + i * SP / 2, y: 0, z: Z0 - SP / 4 + k * SP / 2, sx: .25, sy: .05, sz: .25, col: '#7c6fa8' });
  inst('bm', box, M('#ffffff'), bm);

  // ---- junction / target markers ----
  const mk = new THREE.SphereGeometry(.05, 8, 6);
  const dL = [], dU = [], hd = [], tg = [], c7 = [];
  grid((x, z) => { dL.push({ x, y: .6, z }); hd.push({ x, y: .07, z }); dU.push({ x, y: 2.05, z }); });
  for (let i = 0; i < NX - 1; i++) for (let k = 0; k < NZ; k++) { const x = X0 + i * SP + SP / 2, z = Z0 + k * SP; dL.push({ x, y: .84, z }); dU.push({ x, y: 1.84, z }); dU.push({ x, y: 2.25, z }); }
  for (let i = 0; i < 170; i++) tg.push({ x: jit(W * .96), y: -.06 - R() * .35, z: jit(D * .96) });
  for (let i = 0; i < 320; i++) c7.push({ x: jit(W * .97), y: -.18, z: jit(D * .97), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(jit(.5), 0, jit(.5))) });
  inst('dsgL', mk, M('#ffffff'), dL); inst('dsgU', mk, M('#ffffff'), dU); inst('hd', mk, M('#ffffff'), hd); inst('tg3', mk, M('#ffffff'), tg);
  inst('col7', new THREE.CylinderGeometry(.018, .018, .28, 6), M('#ffffff'), c7);

  // ---- dermis ----
  const pap = new THREE.Mesh(new THREE.BoxGeometry(W, .95, D), M('#f4c3b4', { transparent: true, opacity: .36, depthWrite: false }));
  pap.position.y = -.5; pap.userData.key = 'papillary';
  const ret = new THREE.Mesh(new THREE.BoxGeometry(W, 2.4, D), M('#e7aa98', { transparent: true, opacity: .42, depthWrite: false }));
  ret.position.y = -2.175; ret.userData.key = 'reticular';
  pap.receiveShadow = ret.receiveShadow = true;
  root.add(pap, ret); pick.push(pap, ret);
  const vessels = [];
  [[-3, -.75, '#c9453f'], [1.2, -1.55, '#c9453f'], [3.6, -.9, '#6c5aa0'], [-1.2, -2.5, '#c9453f']].forEach(([x, y, c]) => {
    const v = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, D, 18), M(c)); v.rotation.x = Math.PI / 2; v.position.set(x, y, 0);
    v.userData.key = 'vessel'; v.castShadow = v.receiveShadow = true; root.add(v); pick.push(v); vessels.push(v);
  });
  const fib = [];
  for (let i = 0; i < 80; i++) fib.push({ x: jit(W * .95), y: -.4 - R() * 2.8, z: jit(D * .95), sx: .22, sy: .045, sz: .07, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 6.28, jit(.4))), col: '#c58b72' });
  inst('fibro', sph, M('#ffffff'), fib);

  // ---- dermal detail: collagen, elastin, capillary loops, red cells ----
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 7), lay = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 6.28, Math.PI / 2 + jit(.35)));
  const colg = [], ela = [], caps = [], rbc = [];
  for (let i = 0; i < 240; i++) { const s = .035 + R() * .035; colg.push({ x: jit(W * .94), y: -1.15 - R() * 2.1, z: jit(D * .94), sx: s, sy: .6 + R() * .7, sz: s, q: lay(), col: hsl(.04, .45, .84 + jit(.06)) }); }
  for (let i = 0; i < 90; i++) ela.push({ x: jit(W * .94), y: -.6 - R() * 2.7, z: jit(D * .94), sx: .012, sy: .5 + R() * .8, sz: .012, q: lay(), col: '#8e5a55' });
  for (let i = 0; i < 34; i++) caps.push({ x: jit(W * .92), y: -.5, z: jit(D * .92), sx: 1, sy: 2.4, sz: 1, q: new THREE.Quaternion().setFromAxisAngle(UP, R() * 6.28), col: hsl(0, .55, .52 + jit(.08)) });
  [[-3, -.75], [1.2, -1.55], [-1.2, -2.5]].forEach(([vx, vy]) => { for (let i = 0; i < 26; i++) { const a = R() * 6.28, r = R() * .09; rbc.push({ x: vx + Math.cos(a) * r, y: vy + Math.sin(a) * r, z: jit(D * .95), sx: .065, sy: .022, sz: .065, q: randQ(), col: '#a3171c' }); } });
  inst('collagen', cyl, M('#ffffff', { roughness: .8 }), colg);
  inst('elastic', cyl, M('#ffffff'), ela);
  inst('capillary', new THREE.TorusGeometry(.12, .022, 6, 14, Math.PI), M('#ffffff'), caps);
  inst('rbc', sph, M('#ffffff', { roughness: .4 }), rbc);

  // ---- hair follicle unit ----
  const fol = new THREE.Group(); fol.position.set(FX, 0, FZ); root.add(fol);
  const part = (key, geo, color, x, y, z) => { const m = new THREE.Mesh(geo, M(color)); m.position.set(x, y, z); m.userData.key = key; m.castShadow = m.receiveShadow = true; fol.add(m); pick.push(m); return m; };
  part('follicle', new THREE.CylinderGeometry(.3, .36, 5.1, 20, 1, true), '#e7b39c', 0, 0, 0);
  part('follicle', new THREE.SphereGeometry(.44, 20, 14), '#c98d6f', 0, -2.65, 0);
  part('follicle', new THREE.SphereGeometry(.17, 14, 10), '#f4c3b4', 0, -2.88, 0);
  part('hair', new THREE.CylinderGeometry(.065, .09, 6.6, 10), '#3b2a22', 0, .65, 0).rotation.z = -.05;
  [[.42, -.85, .05, .22], [.56, -1.1, -.12, .2], [.4, -1.25, .16, .18], [.62, -.8, .2, .17], [.48, -1.05, .28, .15]]
    .forEach(([x, y, z, r]) => part('sebaceous', new THREE.SphereGeometry(r, 14, 10), '#f0cf86', x, y, z));
  part('arrector', new THREE.CylinderGeometry(.04, .055, 1.5, 8), '#c96f6a', .78, -.8, 0).rotation.z = -.64;

  // ---- eccrine sweat gland & cutaneous nerve ----
  const tube = (key, pts, r, color) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 6, r, 8), M(color)); m.userData.key = key; m.castShadow = m.receiveShadow = true; root.add(m); pick.push(m); };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), coil = [], duct = [V3(SX, -2.75, SZ), V3(SX + .06, -1.9, SZ + .1), V3(SX - .05, -1, SZ), V3(SX, -.05, SZ)];
  for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 7; coil.push(V3(SX + Math.cos(t) * .28, -3.08 + Math.sin(t * .5) * .1 + i * .005, SZ + Math.sin(t) * .28)); }
  for (let i = 1; i <= 24; i++) { const t = i / 24 * Math.PI * 8; duct.push(V3(SX + Math.cos(t) * .09, i / 24 * 2.62, SZ + Math.sin(t) * .09)); }
  tube('sweat', coil, .075, '#8db7c9'); tube('sweat', duct, .045, '#a9cdd9');
  tube('nerve', [V3(-5, -2, 1.6), V3(-2, -1.8, 1.2), V3(1, -2.1, 1.8), V3(5, -1.9, 1.4)], .05, '#e3c35a');
  tube('nerve', [V3(1, -2.1, 1.8), V3(1.4, -1.1, 1.6), V3(1.6, -.25, 1.5)], .03, '#e3c35a');

  // ---- satellites that ride on cells: nuclei, keratohyalin granules, melanocyte dendrites ----
  const SATS = [], sph8 = new THREE.SphereGeometry(1, 8, 6);
  function sat(key, parentKey, geo, mk) { const items = []; G[parentKey].items.forEach((it, i) => mk(it, i, items)); const g = inst(key, geo, M('#ffffff', { roughness: .5 }), items); g.parent = G[parentKey]; SATS.push(g); }
  sat('nucleus', 'spinous', sph8, (it, i, a) => a.push({ p: i, ox: 0, oy: 0, oz: 0, sx: .1, sy: .1, sz: .1, col: '#6e4a66' }));
  sat('nucleus', 'basal', sph8, (it, i, a) => a.push({ p: i, ox: 0, oy: .02, oz: 0, sx: .085, sy: .12, sz: .085, col: '#5e3d5a' }));
  sat('nucleus', 'granular', sph8, (it, i, a) => a.push({ p: i, ox: 0, oy: 0, oz: 0, sx: .07, sy: .04, sz: .07, col: '#4f3049' }));
  sat('kgran', 'granular', sph8, (it, i, a) => { for (let k = 0; k < 3; k++) { const t = k * 2.1 + R(); a.push({ p: i, ox: Math.cos(t) * .24, oy: jit(.05), oz: Math.sin(t) * .24, sx: .035, sy: .035, sz: .035, col: '#4a2c2a' }); } });
  const dGeo = new THREE.CylinderGeometry(.014, .024, .42, 5).translate(0, .21, 0);
  sat('dendrite', 'basal', dGeo, (it, i, a) => { if (it.col !== '#6b4634') return; for (let k = 0; k < 4; k++) { const t = k * 1.57 + R(); a.push({ p: i, ox: 0, oy: 0, oz: 0, sx: 1, sy: 1, sz: 1, q: new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(Math.cos(t) * .75, .66, Math.sin(t) * .75).normalize()), col: '#6b4634' }); } });
  const infl = []; for (let i = 0; i < 100; i++) infl.push({ x: 0, y: 0, z: 0 });
  inst('infl', sph, M('#ffffff'), infl);

  // ---- antibodies (Y = stem + two arms) ----
  const NA = 230, ab = [];
  const abMat = M('#d4a017', { roughness: .35, metalness: .15 });
  const abMeshes = [new THREE.CylinderGeometry(.024, .024, .15, 6).translate(0, .075, 0), new THREE.CylinderGeometry(.022, .022, .13, 6).translate(0, -.065, 0), null]
    .map((g, i, a) => { const m = new THREE.InstancedMesh(g || a[1], abMat, NA); m.userData.key = 'ab'; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); root.add(m); pick.push(m); return m; });
  for (let i = 0; i < NA; i++) ab.push({ dir: new THREE.Vector3(jit(2), jit(2), jit(2)).normalize(), set: 'dsgL', idx: 0 });

  // ---- blister fluid ----
  const fluids = [];
  for (let i = 0; i < 5; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      M('#6fc0e4', { transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide, roughness: .1, emissive: '#2a8fc0', emissiveIntensity: .35 }));
    f.userData.key = 'fluid'; f.visible = false; root.add(f); pick.push(f); fluids.push(f);
  }
  // split-level frame around the block + shadow-catching ground
  const frameMat = new THREE.MeshBasicMaterial({ color: '#b4373b' }); mats.push(frameMat);
  const frame = new THREE.Group(); root.add(frame);
  [[W + .08, .045, .045, 0, D / 2], [W + .08, .045, .045, 0, -D / 2], [.045, .045, D + .08, W / 2, 0], [.045, .045, D + .08, -W / 2, 0]]
    .forEach(([a, b, c, x, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), frameMat); m.position.set(x, 0, z); frame.add(m); });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .16 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -3.5; ground.receiveShadow = true; root.add(ground);

  // ---- skin cancer components: tumour cells, retraction clefts, surface telangiectasia ----
  const NT = 900, tumItems = [];
  for (let i = 0; i < NT; i++) tumItems.push({ x: 0, y: -9, z: 0, ex: 1, ez: 1 });
  inst('tumour', sph, M('#ffffff', { roughness: .5 }), tumItems);
  const clefts = [];
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), M('#fbf1e6', { transparent: true, opacity: .4, depthWrite: false })); m.userData.key = 'cleft'; m.visible = false; root.add(m); pick.push(m); clefts.push(m); }
  const telItems = [];
  for (let b = 0; b < 9; b++) {
    const th = b / 9 * 6.28 + jit(.4); let x = Math.cos(th) * 2.1, z = Math.sin(th) * 1.5, h = th + Math.PI + jit(.6);
    for (let s = 0; s < 6; s++) {
      const nx = x + Math.cos(h) * .3, nz = z + Math.sin(h) * .3;
      telItems.push({ x: (x + nx) / 2, y: 2.69, z: (z + nz) / 2, sx: .02 - s * .002, sy: .32, sz: .02 - s * .002, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI - h, Math.PI / 2)), col: '#c22f33' });
      x = nx; z = nz; h += jit(1.1);
    }
  }
  inst('tel', cyl, M('#ffffff', { emissive: '#8a1014', emissiveIntensity: .35 }), telItems);
  let UL = 0, BR = 0, nests = null, deep = null, AC = 0, HG = 0, KG = 0, HGR = 0, IFC = 0, CAP = 0, SPG = 0, BUR = 0, SALT = 0;

  let dis = null, tAnchor = null, dome = [0, 3, 0], focus = false;
  let BL = [];
  function pickAnchor(d) {
    const ent = Object.entries(d.targets); if (!ent.length) return null;
    const k = ent.sort((a, b) => b[1] - a[1])[0][0], items = G[k].items; let best = 0, bs = 1e9;
    items.forEach((it, i) => { const q = dn(it.x, it.z); if (q < 1.1 || q > 1.8) return; const s = Math.abs(it.z + .25) + (it.x > 0 ? 2 : 0); if (s < bs) { bs = s; best = i; } });
    return { k, i: best };
  }
  function setDisease(d, layers) {
    dis = d; BL = d.blisters.map(b => ({ ...b }));
    ['dsgL', 'dsgU', 'hd', 'col7', 'tg3'].forEach(k => {
      const g = G[k], col = d.targets[k] ? d.color : layers[k].c;
      g.items.forEach((it, i) => { it.tgt = !!d.targets[k]; g.mesh.setColorAt(i, _c.set(col)); });
      g.mesh.instanceColor.needsUpdate = true;
    });
    G.spinous.items.forEach(it => it.acan = d.acanRow === 'sp0' && it.row === 0 && it.r < .35);
    G.granular.items.forEach(it => it.acan = d.acanRow === 'gran' && it.r < .4);
    ['spinous', 'granular', 'basal', 'corneum'].forEach(k => { const g = G[k]; g.items.forEach((it, i) => g.mesh.setColorAt(i, _c.set(it.col))); g.mesh.instanceColor.needsUpdate = true; });
    const gen = d.tumour ? GEN[d.tumour](rng(11)) : { cells: [] };
    nests = gen.nests || null; deep = null;
    G.tumour.items.forEach((it, i) => { const c = gen.cells[i]; if (c) { Object.assign(it, { ex: 1, ey: 1, ez: 1, hp: null, kind: 0 }, c); G.tumour.mesh.setColorAt(i, _c.set(c.col)); } else it.ph = null; });
    const tc = (d.fx && d.fx.telColor) || '#c22f33';
    G.tel.items.forEach((it, i) => G.tel.mesh.setColorAt(i, _c.set(tc))); G.tel.mesh.instanceColor.needsUpdate = true;
    G.tel.mesh.material.emissive.set(tc === '#c22f33' ? '#8a1014' : '#000000');
    G.tumour.mesh.instanceColor.needsUpdate = true;
    frame.visible = !d.noFrame;
    const sets = Object.entries(d.targets); if (!sets.length) sets.push(['hd', 1]);
    ab.forEach(a => {
      let u = R(), s = sets[0][0]; for (const [k, w] of sets) { if (u < w) { s = k; break; } u -= w; }
      const items = G[s].items; let idx = 0;
      for (let t = 0; t < 30; t++) { idx = Math.floor(R() * items.length); if (dn(items[idx].x, items[idx].z) < 1.15) break; }
      a.set = s; a.idx = idx;
    });
    abMat.color.set(d.abColor);
    frameMat.color.set(d.color);
    ['dsgL', 'dsgU', 'hd', 'col7', 'tg3'].forEach(k => G[k].mesh.material.emissive.set(d.targets[k] ? d.color : '#000000'));
    tAnchor = pickAnchor(d);
    setFocus(focus);
    const types = Object.entries(d.infl || {}); if (!types.length) types.push(["lymph", 1]); // conditions with no inflammation (e.g. naevus) still need a default
    G.infl.items.forEach((it, i) => {
      let u = it.r, t = types[0][0]; for (const [k, w] of types) { if (u < w) { t = k; break; } u -= w; }
      it.type = t; G.infl.mesh.setColorAt(i, _c.set(INFL_COL[t]));
    });
    G.infl.mesh.instanceColor.needsUpdate = true;
  }
  function F(x, z) { let m = 0; for (const b of BL) { const a = (x - b.x) / b.rx, c = (z - b.z) / b.rz, q = 1 - a * a - c * c; if (q > 0 && b.h * q > m) m = b.h * q; } return m; }
  function dn(x, z) { let m = 9; for (const b of BL) { const a = (x - b.x) / b.rx, c = (z - b.z) / b.rz; m = Math.min(m, Math.sqrt(a * a + c * c)); } return m; }
  // lesion footprint (may be wider than the vesicles, e.g. eczema) and a soft-edged weight across it
  const dA = (x, z) => dis.area ? Math.sqrt((x / dis.area.rx) ** 2 + (z / dis.area.rz) ** 2) : dn(x, z);
  const wl = (x, z) => Math.max(0, Math.min(1, (1 - dA(x, z)) * 2.5));
  const segD = (x, z) => { const [a, b, c, d] = dis.burrow, vx = c - a, vz = d - b, t = Math.max(0, Math.min(1, ((x - a) * vx + (z - b) * vz) / (vx * vx + vz * vz))); return Math.hypot(x - a - vx * t, z - b - vz * t); };
  const hidden = (k, x, z) => (BUR && k === 'corneum' && segD(x, z) < .3) || (UL && ULK.has(k) && dA(x, z) < UL) || (HG && k === 'granular' && dA(x, z) < HG) || (KG && k === 'kgran' && dA(x, z) < KG);

  const o = { x: 0, y: 0, z: 0, sx: 1, sy: 1, sz: 1, q: ID };
  function run(g, P, e, mod) {
    const { mesh, items, pos } = g, off = (LI[g.key] || 0) * e, sp = dis.split;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      o.x = it.x; o.z = it.z; o.y = it.y + (it.y > sp ? F(it.x, it.z) * P.lift : 0) + off;
      o.sx = it.sx ?? 1; o.sy = it.sy ?? 1; o.sz = it.sz ?? 1; o.q = it.q || ID;
      if (mod) mod(it, i, o, off);
      const k = g.key;
      if (SALT && ROOFK.has(k)) o.y += SALT;
      if (AC && (k === 'corneum' || k === 'granular')) o.y += AC * wl(o.x, o.z);
      if (HGR && k === 'granular') o.sy *= 1 + 1.6 * HGR * wl(o.x, o.z);
      if (IFC && k === 'basal' && dA(o.x, o.z) < .95) { o.sx *= 1 - .45 * IFC; o.sy *= 1 - .35 * IFC; o.sz *= 1 - .45 * IFC; }
      if (CAP && k === 'capillary') { const t = CAP * wl(o.x, o.z); o.sy *= 1 + 1.3 * t; o.sx *= 1 + .7 * t; o.sz *= 1 + .7 * t; }
      if (SPG && k === 'spinous' && dA(o.x, o.z) < 1) { o.x += (it.r3 - .5) * .16 * SPG; o.z += (it.r4 - .5) * .16 * SPG; }
      if (hidden(k, o.x, o.z)) o.sx = o.sy = o.sz = 0;
      if (BR && (g.key === 'bm' || g.key === 'col7') && dn(o.x, o.z) < BR) o.sx = o.sy = o.sz = 0;
      _p.set(o.x, o.y, o.z); _s.set(o.sx, o.sy, o.sz); _m.compose(_p, o.q, _s); mesh.setMatrixAt(i, _m);
      pos[i * 3] = o.x; pos[i * 3 + 1] = o.y; pos[i * 3 + 2] = o.z;
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  const below = () => { const s = dis.split; return s > 2 ? LI.spinous : s > .3 ? LI.basal : s > -.01 ? LI.bm : 0; };

  function update(P, e) {
    lastE = e;
    if (!dis) return;
    const sp = dis.split;
    const pulse = .35 + .3 * Math.sin(performance.now() * .004);
    Object.keys(dis.targets).forEach(k => G[k].mesh.material.emissiveIntensity = pulse * (focus ? 1.6 : 1));
    const fx = dis.fx || null;
    UL = fx && fx.ulcer && P.ulcer > .01 ? .5 * P.ulcer : 0;
    BR = fx && fx.breach && P.invade > .01 ? .75 * P.invade : 0;
    AC = fx && fx.acanth ? fx.acanth * (P.acanth || 0) : 0;
    HG = fx && fx.nogran ? .95 * (P.acanth || 0) : 0;
    KG = fx && fx.filag ? .95 * (P.barrier || 0) : 0;
    HGR = fx && fx.hgran ? P.hgran || 0 : 0;
    IFC = fx && fx.iface ? P.iface || 0 : 0;
    CAP = fx && fx.cap ? P.cap || 0 : 0;
    SPG = fx && fx.spong ? P.lift : 0;
    BUR = dis.burrow && (P.grow || 0) > .3 ? 1 : 0;
    const acan = g => {
      let dirty = false;
      const fn = (it, i, o, off) => {
        if (!it.acan) return;
        const d = dn(it.x, it.z), t = d < .85 ? P.acan : 0;
        const fy = sp + .22 + it.r2 * Math.max(0, F(it.x, it.z) * P.lift - .45) + off;
        o.y += (fy - o.y) * t; o.x += (it.r3 - .5) * .3 * t; o.z += (it.r4 - .5) * .3 * t;
        const r = .19; o.sx += (r - o.sx) * t; o.sy += (r - o.sy) * t; o.sz += (r - o.sz) * t;
        g.mesh.setColorAt(i, _c.set(it.col).lerp(ACOL, t)); dirty = true;
      };
      run(g, P, e, fn); if (dirty) g.mesh.instanceColor.needsUpdate = true;
    };
    // tilt surface scales to follow the dome so light and shadow show its curve
    let cdirty = false;
    run(G.corneum, P, e, (it, i, o) => {
      if (F(it.x, it.z) * P.lift >= .002) {
        const gx = (F(it.x + .06, it.z) - F(it.x - .06, it.z)) / .12 * P.lift, gz = (F(it.x, it.z + .06) - F(it.x, it.z - .06)) / .12 * P.lift;
        _n.set(-gx, 1, -gz).normalize(); _q2.setFromUnitVectors(UP, _n).multiply(it.q); o.q = _q2;
      }
      if (!fx) return;
      const d = dA(it.x, it.z), wd = fx.ring ? (.22 - Math.abs(d - .82)) * 2.4 : 1 - d;
      if (fx.keratin && P.keratin > .01) { const t = P.keratin * Math.max(0, Math.min(1, wd * 2.2 - it.r * .4)); o.sy *= 1 + 5 * t; o.y += t * (.2 + (it.y > 2.55 ? .32 : 0)); }
      if (fx.color) { const c = fx.color, t = (P[c.p] || 0) * Math.max(0, Math.min(1, wd * 2.5 - it.r3 * .6)); G.corneum.mesh.setColorAt(i, _c.set(it.col).lerp(_h.set(c.c[Math.floor(it.r2 * c.c.length)]), t)); cdirty = true; }
    });
    if (cdirty) G.corneum.mesh.instanceColor.needsUpdate = true;
    acan(G.granular); acan(G.spinous);
    run(G.basal, P, e, (it, i, o) => { if (dis.tomb && dn(it.x, it.z) < 1) { const k = 1 - .2 * P.loss; o.sx *= k; o.sz *= k; } });
    // atypical keratinocytes fill the epidermis from the bottom up (actinic keratosis → in situ SCC)
    if (fx && fx.atyp) [['basal', 0], ['spinous', 1], ['granular', 4]].forEach(([k, b0]) => {
      const g = G[k];
      g.items.forEach((it, i) => { const row = k === 'spinous' ? it.row + 1 : b0, t = dn(it.x, it.z) < 1 - it.r * .25 ? Math.max(0, Math.min(1, fx.atypAll ? P.atyp * 1.2 : P.atyp * 5 - row)) : 0, AC2 = fx.atypCol || ['#b4574f', '#9b4b5c']; g.mesh.setColorAt(i, _c.set(it.col).lerp(_h.set(it.r2 < .5 ? AC2[0] : AC2[1]), t * .85)); });
      g.mesh.instanceColor.needsUpdate = true;
    });
    run(G.bm, P, e);
    const mark = (it, i, o) => { if (!it.tgt) return; let s = 1.5; if (dn(it.x, it.z) < 1) s *= 1 - .9 * P.loss; o.sx = o.sy = o.sz = s; };
    ['dsgL', 'dsgU', 'hd', 'tg3'].forEach(k => run(G[k], P, e, mark));
    run(G.col7, P, e, (it, i, o) => { if (it.tgt && dn(it.x, it.z) < 1) o.sy = 1 - .88 * P.loss; });
    run(G.fibro, P, e);
    ['collagen', 'elastic', 'capillary', 'rbc'].forEach(k => run(G[k], P, e));
    for (const g of SATS) {
      const pp = g.parent.pos, its = g.items, pk = g.parent.key;
      for (let i = 0; i < its.length; i++) { const it = its[i], j = it.p * 3; _p.set(pp[j] + it.ox, pp[j + 1] + it.oy, pp[j + 2] + it.oz); if (hidden(pk, pp[j], pp[j + 2]) || hidden(g.key, pp[j], pp[j + 2])) _s.set(0, 0, 0); else _s.set(it.sx, it.sy, it.sz); _m.compose(_p, it.q || ID, _s); g.mesh.setMatrixAt(i, _m); }
      g.mesh.instanceMatrix.needsUpdate = true;
    }
    run(G.tel, P, e, (it, i, o) => { const s = Math.min(1, (fx && fx.tel ? P.tel : 0) * 1.4); o.sx *= s; o.sy *= s; o.sz *= s; });
    {
      const its = G.tumour.items, mesh = G.tumour.mesh; let dp = null;
      for (let i = 0; i < its.length; i++) {
        const it = its[i], v = it.ph ? Math.max(0, Math.min(1, ((P[it.ph] || 0) * 1.25 - it.o) * 5)) * (it.hp ? 1 - Math.min(1, (P[it.hp] || 0) * 1.5) : 1) : 0, s = (it.s || 0) * v;
        _p.set(it.x, it.y, it.z); _s.set(s * it.ex, s * (it.ey || 1), s * it.ez); _m.compose(_p, ID, _s); mesh.setMatrixAt(i, _m);
        if (v > .5 && (!dp || it.y < dp[1])) dp = [it.x, it.y, it.z];
      }
      mesh.instanceMatrix.needsUpdate = true; deep = dp;
    }
    clefts.forEach((m, i) => { const n = nests && nests[i], k = P.cleft || 0; m.visible = !!n && k > .05; if (m.visible) { m.position.set(n[0], n[1], n[2]); m.scale.set(n[3] + .1 * k, n[4] + .1 * k, n[5] + .1 * k); m.material.opacity = .42 * k; } });
    const bl = BL, offB = below() * e;
    run(G.infl, P, e, (it, i, o) => {
      const b = dis.blisters[i % dis.blisters.length], cav = it.r2 < dis.cavFrac;
      const ang = it.r3 * 6.283, rr = Math.sqrt(it.r4) * (cav ? .6 : dis.inflR);
      o.x = clampX(b.x + Math.cos(ang) * rr * b.rx); o.z = clampZ(b.z + Math.sin(ang) * rr * b.rz);
      let s = INFL_SIZE[it.type] * Math.max(0, Math.min(1, (P.infl - it.r5) * 8));
      if (cav) { o.y = sp + .16 + it.r * Math.max(0, F(o.x, o.z) * P.lift - .32) + offB; s *= Math.min(1, P.lift * 1.5); }
      else o.y = dis.inflY0 - it.r * dis.inflYr;
      o.sx = o.sy = o.sz = s;
    });
    // antibodies
    const N = ab.length;
    for (let k = 0; k < N; k++) {
      const a = ab[k], pos = G[a.set].pos, j = a.idx * 3;
      const s = Math.max(0, Math.min(1, (P.ab * (N + 12) - k) / 12));
      _p.set(pos[j], pos[j + 1], pos[j + 2]).addScaledVector(a.dir, .17);
      _q.setFromUnitVectors(UP, a.dir); _s.set(s, s, s); _b.compose(_p, _q, _s);
      abMeshes[0].setMatrixAt(k, _b);
      abMeshes[1].setMatrixAt(k, _m.multiplyMatrices(_b, ARM_L));
      abMeshes[2].setMatrixAt(k, _m.multiplyMatrices(_b, ARM_R));
    }
    abMeshes.forEach(m => m.instanceMatrix.needsUpdate = true);
    vessels.forEach(v => { const k = 1 + .45 * P.infl; v.scale.set(k, 1, k); });
    frame.position.y = sp + offB;
    const b0 = bl.reduce((a, b) => b.h > a.h ? b : a, bl[0]);
    dome = [b0.x, 2.62 + b0.h * P.lift + AC + LI.corneum * e, b0.z];
    fluids.forEach((f, i) => {
      const b = bl[i], h = b ? b.h * P.lift * .85 : 0;
      f.visible = !!b && h > .03 && f.userData.on !== false;
      if (f.visible) { f.position.set(b.x, sp + offB, b.z); f.scale.set(b.rx * .82, h, b.rz * .82); }
    });
  }
  const isAcan = (key, i) => (key === 'spinous' || key === 'granular') && G[key].items[i]?.acan && dn(G[key].items[i].x, G[key].items[i].z) < .85;
  // focus: fade ordinary tissue so the key structures stand out (or only `keep` keys, for the normal-skin tour)
  function setFocus(on, keep) {
    focus = on;
    pick.forEach(o => {
      const k = o.userData.key, m = o.material;
      if (o.userData.cs === undefined) o.userData.cs = o.castShadow;
      const kept = keep ? keep.includes(k) : (['ab', 'infl', 'fluid', 'tumour', 'tel', 'cleft'].includes(k) || (dis && dis.targets[k]));
      const fade = on && !kept;
      m.transparent = fade || m.userData.tr; m.opacity = fade ? Math.min(m.userData.op, .13) : m.userData.op;
      m.depthWrite = !m.transparent; m.needsUpdate = true; o.castShadow = fade ? false : o.userData.cs;
    });
  }
  // a real melanocyte for labels to point at: the basal melanocyte nearest the same spot as the target anchor
  let mcI = -1;
  const mcAnchor = () => {
    if (mcI < 0) { let bs = 1e9; G.basal.items.forEach((it, i) => { if (it.col !== '#6b4634') return; const s = Math.abs(it.z + .25) + Math.abs(it.x + .6); if (s < bs) { bs = s; mcI = i; } }); }
    return mcI < 0 ? null : G.basal.pos.subarray(mcI * 3, mcI * 3 + 3);
  };
  const anchors = () => ({ t: tAnchor && G[tAnchor.k].pos.subarray(tAnchor.i * 3, tAnchor.i * 3 + 3), dome, split: frame.position.y, deep, mc: mcAnchor(), explode: lastE });
  let lastE = 0;
  // hover + pinned glow: every mesh sharing the component's key lights up.
  // Each lit material's own colour/opacity is cached so it is restored exactly when the glow moves on.
  let hoverKey = null, pinKey = null;
  const HOV = new THREE.Color('#ffcf6b'), PIN = new THREE.Color('#ffa51f'), lit = new Map();
  function restoreAll() { lit.forEach((s, m) => { m.emissive.copy(s.em); m.emissiveIntensity = s.ei; m.opacity = s.op; }); lit.clear(); }
  const setHover = k => { hoverKey = k; }, setPin = k => { pinKey = k; };
  function glow() {
    const t = performance.now(), want = new Map();
    pick.forEach(o => { const k = o.userData.key, m = o.material; if (m.emissive && (k === pinKey || k === hoverKey)) want.set(m, k === pinKey); });
    lit.forEach((s, m) => { if (!want.has(m)) { m.emissive.copy(s.em); m.emissiveIntensity = s.ei; m.opacity = s.op; lit.delete(m); } });
    want.forEach((pinned, m) => {
      if (!lit.has(m)) lit.set(m, { em: m.emissive.clone(), ei: m.emissiveIntensity, op: m.opacity });
      m.emissive.copy(pinned ? PIN : HOV);
      m.emissiveIntensity = pinned ? .55 + .2 * Math.sin(t * .004) : .45 + .25 * Math.sin(t * .007);
      if (lit.get(m).op < .2) m.opacity = .85; // a faded (focus-mode) component becomes visible while lit
    });
  }
  const setFocusLit = (on, keep) => { restoreAll(); setFocus(on, keep); };
  return { aux: [frame, ground, ...fluids], pick, G, setSalt: v => { SALT = v; }, setDisease: (d, l) => { restoreAll(); setDisease(d, l); }, update: (P, e) => { update(P, e); glow(); }, setHover, setPin, isAcan, setFocus: setFocusLit, anchors, kindOf: i => G.tumour.items[i] ? G.tumour.items[i].kind || 0 : 0 };
}
