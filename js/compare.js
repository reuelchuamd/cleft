// Compare mode: a second block on the right, synced rotation, zoom, cut and stage progress
const C = window.CLEFT, A = C.app, THREE = A.THREE, $ = id => document.getElementById(id);
const PAIRS = { pv: 'bp', bp: 'pv', pf: 'imp', imp: 'pf', dh: 'bp', eba: 'bp', ten: 'pv', pso: 'ecz', ecz: 'pso', lp: 'pso', urt: 'ecz', bcc: 'scc', scc: 'bcc', mel: 'nev', nev: 'mel', tin: 'pso', sca: 'ecz', hsv: 'imp' };
let on = false, B = null, d2 = null;
const P2 = {};

function build() {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#fff8f0', '#b8998a', 1.25));
  const l1 = new THREE.DirectionalLight('#ffffff', .55); l1.position.set(4, 9, 10); scene.add(l1);
  const l2 = new THREE.DirectionalLight('#ffe2cc', .55); l2.position.set(-6, -3, -5); scene.add(l2);
  const pivot = new THREE.Group(); scene.add(pivot);
  const sun = new THREE.DirectionalLight('#fff6ea', 2.3); sun.position.set(7, 6.5, 3.5); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 30 });
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; pivot.add(sun, sun.target);
  const model = new THREE.Group(); pivot.add(model);
  const skin = A.buildSkin(model, C.LAYERS);
  A.setCut(A.cut);
  B = { scene, pivot, model, skin };
}
function fillSelect() {
  $('cmpSel').innerHTML = C.GROUPS.filter(g => !g.single).map(g => {
    const ds = C.DISEASES.filter(d => d.group === g.key);
    if (!ds.length) return '';
    return `<optgroup label="${g.name}">` + ds.map(d => `<option value="${d.key}">${d.name}</option>`).join('') + '</optgroup>';
  }).join('');
}
function setPartner(key) {
  d2 = C.DISEASES.find(d => d.key === key) || C.DISEASES.find(d => d.group !== 'normal');
  $('cmpSel').value = d2.key; Object.keys(A.P).forEach(k => P2[k] = 0);
  B.skin.setDisease(d2, C.LAYERS);
  $('cmpR').textContent = d2.name; $('cmpR').style.setProperty('--c', d2.color);
  if (A.restain) A.restain(true);
}
// the stain switch needs to reach the right-hand block too
A.cmp = { get on() { return on; }, get skin() { return B && B.skin; }, get model() { return B && B.model; }, get d() { return d2; } };
function names() { const d = A.cur(); $('cmpL').textContent = d.name; $('cmpL').style.setProperty('--c', d.color); }
function setCompare(v) {
  on = v; if (v && !B) build();
  document.body.classList.toggle('comparing', v); $('cmpBtn').classList.toggle('on', v);
  A.HK.split = v;
  if (v) {
    names(); const d = A.cur();
    setPartner(PAIRS[d.key] || (C.DISEASES.find(x => x.group === d.group && x !== d && x.group !== 'normal') || {}).key || 'pv');
    if (document.body.classList.contains('dark')) B.model.traverse(o => { if (o.material && o.material.isShadowMaterial) o.material.opacity = .42; });
  }
}
$('cmpBtn').onclick = () => setCompare(!on);
$('cmpSel').onchange = e => setPartner(e.target.value);
A.on('disease', () => { if (on) names(); });
// Highlight applies to both blocks
function syncFocus() { if (on && B) B.skin.setFocus(A.focusOn, null); }
$('focus').addEventListener('click', syncFocus);
A.on('stage', syncFocus);
const _setPartner = setPartner;
setPartner = k => { _setPartner(k); syncFocus(); };

// progress the right-hand disease to the same fraction of its sequence
A.on('frame', () => {
  if (!on) return;
  const a = A.cur().stages, b = d2.stages, f = a.length > 1 ? A.stage / (a.length - 1) : 0;
  let T = b[Math.round(f * (b.length - 1))].p; if (A.stainT) T = A.stainT(T, d2);
  for (const k in A.P) P2[k] = (P2[k] || 0) + ((T[k] || 0) - (P2[k] || 0)) * .055;
  B.pivot.rotation.copy(A.pivot.rotation); B.model.position.copy(A.model.position);
  B.skin.update(P2, A.explode);
});
A.on('render', () => {
  const R = A.renderer, cam = A.camera;
  if (!on) { R.render(A.scene, cam); return; }
  const w = A.viewer.clientWidth, h = A.viewer.clientHeight, half = Math.floor(w / 2), full = cam.aspect;
  cam.aspect = half / h; cam.position.z = A.dist * Math.max(1, 1.45 / cam.aspect); cam.updateProjectionMatrix();
  R.setScissorTest(true);
  R.setViewport(0, 0, half, h); R.setScissor(0, 0, half, h); R.render(A.scene, cam);
  B.scene.updateMatrixWorld();
  R.setViewport(half, 0, w - half, h); R.setScissor(half, 0, w - half, h); R.render(B.scene, cam);
  R.setScissorTest(false); R.setViewport(0, 0, w, h);
  cam.aspect = full; cam.updateProjectionMatrix();
});
fillSelect();
