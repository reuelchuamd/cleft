// Stain switch: Teaching colours / H&E / DIF (with reagent choice and salt-split)
const C = window.CLEFT, A = C.app, THREE = A.THREE, HK = A.HK, $ = id => document.getElementById(id);
let mode = 'teach', reagent = 'IgG', salt = false;
const GREEN = '#6dff4a', DIM = '#3d9a2c', DARK = '#16201b';

// ---------- H&E: per-structure colours (approximate); structures invisible on H&E are hidden ----------
const HE_FIX = { nucleus: '#3a1d5a', kgran: '#2b1340', fibro: '#5b3a7a', collagen: '#ec9cc0', elastic: '#d9a3c8', papillary: '#f6cfe0', reticular: '#eeb8d1',
  vessel: '#d98fae', capillary: '#d98fae', nerve: '#f1c9db', arrector: '#e27fa8', sebaceous: '#f7e8f1', sweat: '#c49ad6', bm: '#f2c9dc', follicle: '#e9a9c7', hair: '#8a5a3a', rbc: '#c8202e' };
const HE_HIDE = new Set(['dsgL', 'dsgU', 'hd', 'col7', 'tg3', 'ab', 'dendrite']);
const HE = `
vec3 heMap(vec3 lin) {
  vec3 c = pow(max(lin, vec3(0.)), vec3(1. / 2.2));
  float l = dot(c, vec3(.3, .59, .11));
  vec3 he = mix(vec3(.32, .14, .48), vec3(.97, .76, .87), smoothstep(.12, .82, l));   // haematoxylin -> eosin by lightness
  he = mix(he, vec3(.36, .2, .58), clamp((c.b - c.r) * 3., 0., 1.));                    // blue/violet cells (lymphocytes, BCC) -> basophilic
  float eo = step(.4, c.r - c.b) * step(c.g, .58); he = mix(he, vec3(.91, .36, .5), eo); // eosinophils -> bright eosin
  float rbc = step(.5, c.r) * step(c.g, .22) * step(c.b, .26); he = mix(he, vec3(.8, .12, .2), rbc);
  float mel = step(c.b, c.g) * step(c.g, c.r) * step(l, .36) * step(.09, c.r - c.b); he = mix(he, vec3(.44, .28, .16), mel * (1. - rbc)); // melanin stays brown
  return pow(he, vec3(2.2));
}`;

// ---------- DIF: which structures fluoresce, per disease and reagent ----------
const DIF = {
  pv: { IgG: { keys: ['dsgL', 'dsgU', 'ab'] }, C3: { keys: ['dsgL', 'dsgU'] } },
  pf: { IgG: { keys: ['dsgU', 'ab'], dim: ['dsgL'] }, C3: { keys: ['dsgU'], dim: ['dsgL'] } },
  bp: { IgG: { keys: ['hd', 'ab'], line: 'roof' }, C3: { keys: ['hd'], line: 'roof' } },
  eba: { IgG: { keys: ['col7', 'ab'], line: 'floor' }, C3: { keys: ['col7'], dim: [], line: 'floor' } },
  dh: { IgA: { keys: ['tg3', 'ab'] } },
  lp: { IgM: { kinds: [1] } }
};
const POS = {
  pv: { IgG: 'Intercellular IgG through the epidermis: the "fishnet" or chicken-wire pattern.', C3: 'Intercellular C3 in the same fishnet pattern.' },
  pf: { IgG: 'Intercellular IgG, strongest in the upper epidermis.', C3: 'Intercellular C3, strongest in the upper epidermis.' },
  bp: { IgG: 'Linear IgG along the basement membrane zone (n-serrated on close inspection).', C3: 'Linear C3 along the basement membrane zone, often the strongest stain in BP.' },
  eba: { IgG: 'Linear IgG along the basement membrane zone (u-serrated on close inspection).', C3: 'Linear C3 along the basement membrane zone.' },
  dh: { IgA: 'Granular IgA in the tips of the dermal papillae.' },
  lp: { IgM: 'IgM-stained colloid (Civatte) bodies at the junction. Shaggy fibrinogen along the junction is also typical (not shown).' }
};
const SALT = { bp: 'Salt-split: the stain stays on the <b>roof</b>, because BP180 sits above the split.', eba: 'Salt-split: the stain stays on the <b>floor</b>, because collagen VII sits below the split.' };
const NEG = { ten: 'A negative DIF helps exclude autoimmune blistering.', imp: 'The split is caused by a bacterial toxin, not an antibody.', normal: 'Normal skin has no deposits.' };

// ---------- replacement materials (cached) ----------
const cache = new Map(), lineMats = [];
const vec = hex => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`; };
function make(orig, spec) {
  const id = orig.uuid + JSON.stringify(spec);
  if (cache.has(id)) return cache.get(id);
  const baseOp = orig.userData.op ?? orig.opacity, tr = spec.op !== undefined || !!orig.userData.tr;
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .62, metalness: 0, transparent: tr, opacity: spec.op ?? baseOp, depthWrite: !tr, side: orig.side, flatShading: !!orig.flatShading });
  m.visible = !spec.hide; m.userData.op = m.opacity; m.userData.tr = tr;
  const v = spec.col ? vec(spec.col) : '';
  m.onBeforeCompile = s => {
    let f = s.fragmentShader;
    if (spec.mode === 'he') f = f.replace('void main() {', HE + '\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n\tdiffuseColor.rgb = heMap(diffuseColor.rgb);');
    if (spec.mode === 'fix') f = f.replace('#include <color_fragment>', `#include <color_fragment>\n\tdiffuseColor.rgb = ${v};`);
    if (spec.glow) f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * ${spec.glow.toFixed(2)};`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => JSON.stringify(spec);
  cache.set(id, m); clipOne(m); return m;
}
function specFor(k, pos) {
  if (mode === 'he') {
    if (HE_HIDE.has(k)) return { hide: 1 };
    if (k === 'fluid') return { mode: 'fix', col: '#f7dfe9', op: .18 };
    return HE_FIX[k] ? { mode: 'fix', col: HE_FIX[k] } : { mode: 'he' };
  }
  if (k === 'fluid') return { hide: 1 };
  if (pos && pos.keys && pos.keys.includes(k)) return { mode: 'fix', col: GREEN, glow: 1.5 };
  if (pos && pos.dim && pos.dim.includes(k)) return { mode: 'fix', col: DIM, glow: .9 };
  if (k === 'tumour' && pos && pos.kinds) return { mode: 'inst', glow: 1.5 };
  if (HE_HIDE.has(k) || k === 'kgran') return { hide: 1 };
  return { mode: 'fix', col: DARK };
}

// ---------- lichen planus colloid bodies: tint just those cells ----------
const saved = new WeakMap(), _c = new THREE.Color();
function tumourTint(sk, pos) {
  const g = sk.G && sk.G.tumour, ic = g && g.mesh.instanceColor; if (!ic) return;
  if (pos && pos.kinds) {
    if (!saved.has(sk)) saved.set(sk, ic.array.slice());
    g.items.forEach((it, i) => g.mesh.setColorAt(i, _c.set(pos.kinds.includes(it.kind || 0) ? GREEN : DARK)));
    ic.needsUpdate = true;
  } else if (saved.has(sk)) { ic.array.set(saved.get(sk)); ic.needsUpdate = true; saved.delete(sk); }
}

// ---------- linear basement-membrane fluorescence (roof = lamina lucida, floor = below lamina densa) ----------
const LINES = new Map();
function linesFor(model) {
  if (LINES.has(model)) return LINES.get(model);
  const mat = new THREE.MeshBasicMaterial({ color: GREEN }); lineMats.push(mat); clipOne(mat);
  const mk = y => { const m = new THREE.Mesh(new THREE.BoxGeometry(10.05, .035, 6.05), mat); m.position.y = y; m.visible = false; model.add(m); return m; };
  const L = { roof: mk(.06), floor: mk(-.05) }; LINES.set(model, L); return L;
}

// ---------- apply to a skin block ----------
function apply(sk, model, d, fresh) {
  if (!sk || !d) return;
  if (fresh) saved.delete(sk);
  const pos = mode === 'dif' ? (DIF[d.key] || {})[reagent] : null;
  sk.pick.forEach(o => {
    if (!o.userData.orig) o.userData.orig = o.material;
    o.material = mode === 'teach' ? o.userData.orig : make(o.userData.orig, specFor(o.userData.key, pos));
    if (o.material !== o.userData.orig && o.material.emissive) o.material.emissive.set('#000000'); // undo disease-colour target tint
  });
  tumourTint(sk, pos);
  const L = linesFor(model); L.roof.visible = !!(pos && pos.line === 'roof'); L.floor.visible = !!(pos && pos.line === 'floor');
}
const blocks = () => { const out = [{ sk: A.skin, model: A.model, d: A.cur() }], c = A.cmp; if (c && c.on && c.skin) out.push({ sk: c.skin, model: c.model, d: c.d }); return out; };
function restain(fresh) { blocks().forEach(b => apply(b.sk, b.model, b.d, fresh)); note(); A.renderStage(); }
A.restain = restain;

// DIF biopsies come from intact skin beside a lesion: show antibodies bound, but no blister
A.stainT = (T, d) => {
  if (mode !== 'dif') return T;
  const o = Object.assign({}, T, { lift: 0, loss: 0, acan: 0, ulcer: 0, crust: 0 });
  if (DIF[d.key]) o.ab = 1;
  if (DIF[d.key] && DIF[d.key].IgM) { o.grow = 1; o.pag = 1; }
  return o;
};
const prevT = HK.target;
HK.target = () => A.stainT(prevT ? prevT() : A.cur().stages[A.stage].p, A.cur());

// ---------- clipping follows the cutaway ----------
let lastCut = null;
function clipOne(m) { m.clippingPlanes = A.cut ? [A.clipPlane] : []; m.clipShadows = !!A.cut; m.needsUpdate = true; }
function clipAll() { lastCut = A.cut; cache.forEach(clipOne); lineMats.forEach(clipOne); }

// ---------- salt-split animation + per-frame upkeep ----------
const saltNow = new WeakMap();
A.on('frame', () => {
  if (A.cut !== lastCut) clipAll();
  blocks().forEach(b => {
    const t = mode === 'dif' && salt ? .5 : 0, s0 = saltNow.get(b.sk) || 0, s = Math.abs(t - s0) < .002 ? t : s0 + (t - s0) * .12;
    saltNow.set(b.sk, s); b.sk.setSalt(s);
    const L = LINES.get(b.model); if (L) L.roof.position.y = .06 + s;
  });
});

// ---------- controls & explanation ----------
function note() {
  const el = $('stainNote'), d = A.cur();
  if (mode === 'teach') { el.style.display = 'none'; return; }
  el.style.display = '';
  if (mode === 'he') { el.innerHTML = '<b>H&amp;E-style colours (approximate).</b> Antibodies, target proteins and blister fluid don\'t show on H&amp;E.'; return; }
  const pos = (DIF[d.key] || {})[reagent], others = Object.keys(DIF[d.key] || {}).filter(r => r !== reagent);
  el.innerHTML = pos
    ? `<b>${reagent}: positive.</b> ${POS[d.key][reagent]}${salt && SALT[d.key] ? ' ' + SALT[d.key] : ''} Shown on intact skin beside a lesion, where DIF biopsies are taken.`
    : `<b>${reagent}: negative.</b> ` + (others.length ? `Try ${others.join(' or ')}.` : (NEG[d.key] || 'No antibody or complement deposits in this condition.'));
}
function setMode(m) {
  mode = m;
  document.body.classList.toggle('stain-he', m === 'he'); document.body.classList.toggle('stain-dif', m === 'dif');
  document.querySelectorAll('[data-stain]').forEach(b => b.classList.toggle('on', b.dataset.stain === m));
  restain(false);
}
A.setStain = setMode;
document.querySelectorAll('[data-stain]').forEach(b => b.onclick = () => setMode(b.dataset.stain));
document.querySelectorAll('[data-rg]').forEach(b => b.onclick = () => {
  reagent = b.dataset.rg; document.querySelectorAll('[data-rg]').forEach(x => x.classList.toggle('on', x === b)); restain(false);
});
$('saltBtn').onclick = () => { salt = !salt; $('saltBtn').classList.toggle('on', salt); note(); };
A.on('disease', () => restain(true));
