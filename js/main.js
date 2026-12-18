import * as THREE from './vendor/three.module.js';
import { buildSkin, setCut, clipPlane } from './skin.js';

const C = window.CLEFT, $ = id => document.getElementById(id);
const canvas = $('gl'), viewer = $('stage'); // the 3D area (toolbars sit outside it)
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
catch (e) { $('err').style.display = 'grid'; throw e; }
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, .1, 200);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
scene.add(new THREE.HemisphereLight('#fff8f0', '#b8998a', 1.25));
const l1 = new THREE.DirectionalLight('#ffffff', .55); l1.position.set(4, 9, 10); scene.add(l1);
const l2 = new THREE.DirectionalLight('#ffe2cc', .55); l2.position.set(-6, -3, -5); scene.add(l2);
const pivot = new THREE.Group(); scene.add(pivot);
// key light rides with the block (raking from above) so blisters always cast a readable shadow
const sun = new THREE.DirectionalLight('#fff6ea', 2.3); sun.position.set(7, 6.5, 3.5); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 30 });
sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; pivot.add(sun, sun.target);
const model = new THREE.Group(); model.position.y = -.1; pivot.add(model);
const skin = buildSkin(model, C.LAYERS);
const localClip = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);

// ---------- scan plane ----------
const AX = { z: { n: [0, 0, -1], lo: -3.1, hi: 3.1, def: 50 }, x: { n: [-1, 0, 0], lo: -5.1, hi: 5.1, def: 50 }, y: { n: [0, -1, 0], lo: -3.4, hi: 5, def: 100 } };
let axis = 'z', scanC = 0;
const slice = new THREE.Group(); model.add(slice);
const sliceFillMat = new THREE.MeshBasicMaterial({ color: '#1f2226', transparent: true, opacity: .05, depthWrite: false, side: THREE.DoubleSide });
const sliceLineMat = new THREE.LineBasicMaterial({ color: '#1f2226', transparent: true, opacity: .55 });
slice.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sliceFillMat));
slice.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), sliceLineMat));
function setScan(v) {
  const a = AX[axis]; scanC = a.lo + (a.hi - a.lo) * v / 100;
  localClip.normal.set(...a.n); localClip.constant = scanC;
  slice.rotation.set(0, 0, 0);
  if (axis === 'z') { slice.scale.set(10.6, 7, 1); slice.position.set(0, .1, scanC); }
  if (axis === 'x') { slice.rotation.y = Math.PI / 2; slice.scale.set(6.6, 7, 1); slice.position.set(scanC, .1, 0); }
  if (axis === 'y') { slice.rotation.x = -Math.PI / 2; slice.scale.set(10.6, 6.6, 1); slice.position.set(0, scanC, 0); }
  slice.visible = cut; readout();
}
const LAYER_Y = [[2.45, 'Stratum corneum'], [2.12, 'Stratum granulosum'], [.55, 'Stratum spinosum'], [.06, 'Stratum basale'], [-.06, 'Basement membrane zone'], [-.97, 'Papillary dermis'], [-99, 'Reticular dermis']];
function readout() {
  const d = cur(); let t;
  if (!cut) t = 'Turn on the cut to scan through the block.';
  else if (axis === 'y') {
    const top = Math.max(...d.blisters.map(b => 2.62 + b.h * P.lift));
    const inB = d.blisters.some(b => scanC > d.split && scanC < d.split + b.h * P.lift * .85);
    t = scanC > top ? 'Above the skin. Drag the scan down to slice into it.'
      : scanC > 2.62 ? 'Slicing the top off the <b>blister roof</b>. Look down into it.'
      : inB ? `Cutting through the <b>${d.cavityWord || 'blister cavity'}</b>`
      : 'Cutting through: <b>' + LAYER_Y.find(l => scanC > l[0])[1] + '</b>';
  } else {
    const hit = d.blisters.filter(b => axis === 'z' ? Math.abs(scanC - b.z) < b.rz : Math.abs(scanC - b.x) < b.rx).length;
    if (d.group === 'normal') t = 'Healthy skin. Click anything on the cut face to identify it.';
    else if (d.group !== 'bullous') { const w = d.lesionWord || 'the tumour'; t = hit ? `Slice crosses <b>${w}</b>. Compare it with the normal skin beside it.` : 'Slice is <b>outside the lesion</b>: normal skin for comparison.'; }
    else
    t = hit ? (d.blisters.length > 1 ? `Slice crosses <b>${hit} vesicle${hit > 1 ? 's' : ''}</b>. Cavities show on the cut face.` : 'Slice crosses <b>the blister</b>. The cavity and split level show on the cut face.')
      : 'Slice is <b>outside the lesion</b>: normal skin for comparison.';
  }
  $('readout').innerHTML = t;
}
document.querySelectorAll('[data-ax]').forEach(b => b.onclick = () => {
  axis = b.dataset.ax; document.querySelectorAll('[data-ax]').forEach(x => x.classList.toggle('on', x === b));
  $('scan').value = AX[axis].def; if (!cut) toggleCut(); setScan(+$('scan').value);
});
$('scan').oninput = e => { if (!cut) toggleCut(); setScan(+e.target.value); };

// ---------- views & rotation ----------
// turntable rotation: spin freely around the vertical axis, tilt clamped so the block never flips upside down
const VIEWS = { iso: [.5, -.62], front: [.06, 0], top: [Math.PI / 2, 0], under: [-Math.PI / 2, 0] };
const PMAX = Math.PI / 2, TAU = Math.PI * 2;
let pitch = VIEWS.iso[0], yaw = VIEWS.iso[1];
let viewTarget = null, dist = 18, distT = 18, auto = false, drag = null, moved = 0, vel = null;
// reset: glide back to the 3/4 view (shortest way round) and the default zoom
$('resetView').onclick = () => {
  const v = VIEWS.iso, dy = (((v[1] - yaw + Math.PI) % TAU) + TAU) % TAU - Math.PI;
  viewTarget = [v[0], yaw + dy]; distT = 18; vel = null;
  auto = false; $('spin').classList.remove('on');
};
$('spin').onclick = () => { auto = !auto; $('spin').classList.toggle('on', auto); };
// pointer input: one finger/mouse rotates, two fingers pinch-zoom and rotate
const PTR = new Map(); let pinch = null;
const pinchState = () => { const [a, b] = [...PTR.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
canvas.addEventListener('pointerdown', e => {
  PTR.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.setPointerCapture(e.pointerId); viewTarget = null; vel = null;
  if (PTR.size === 2) { pinch = pinchState(); drag = null; moved = 99; return; }
  drag = { x: e.clientX, y: e.clientY }; moved = 0; canvas.classList.add('drag');
});
canvas.addEventListener('pointermove', e => {
  if (PTR.has(e.pointerId)) PTR.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && PTR.size === 2) {
    const s = pinchState();
    distT = Math.min(40, Math.max(7, distT * pinch.d / Math.max(1, s.d)));
    yaw += (s.x - pinch.x) * .008; pitch = Math.max(-PMAX, Math.min(PMAX, pitch + (s.y - pinch.y) * .008));
    pinch = s; clearHover(); return;
  }
  if (!drag) { hoverEv = e; return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  yaw += dx * .008; pitch = Math.max(-PMAX, Math.min(PMAX, pitch + dy * .008));
  // remember the latest drag speed so the block can glide on briefly after release
  const cap = v => Math.max(-.08, Math.min(.08, v));
  vel = { y: cap(dx * .008), p: cap(dy * .008), t: performance.now() };
  clearHover();
});
canvas.addEventListener('pointerleave', () => { hoverEv = null; clearHover(); });
const endPtr = e => {
  PTR.delete(e.pointerId); canvas.classList.remove('drag');
  if (vel && performance.now() - vel.t > 90) vel = null; // pointer was held still before release: no glide
  if (pinch) { if (PTR.size < 2) pinch = null; drag = null; return; }
  if (drag && moved < 5 && e.type === 'pointerup') pickAt(e); drag = null;
};
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => { e.preventDefault(); distT = Math.min(40, Math.max(7, distT * (1 + e.deltaY * .0012))); }, { passive: false });

// ---------- picking & hover ----------
const HK = {}; // hooks used by features.js (compare, quiz, histology, links)
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), inv = new THREE.Matrix4(), lp = new THREE.Vector3();
let cut = true, hoverEv = null;
// both blocks in compare mode share hover and pin glows, so the same structure lights up side by side
const skins = () => { const c = C.app && C.app.cmp; return c && c.skin ? [skin, c.skin] : [skin]; };
function hitAt(e) {
  const r = canvas.getBoundingClientRect();
  let sk = skin, mdl = model, d = cur(), fx = (e.clientX - r.left) / r.width;
  const full = camera.aspect;
  if (HK.split) {
    const c = C.app.cmp;
    if (fx > .5) { if (!c || !c.skin || !c.d) return null; sk = c.skin; mdl = c.model; d = c.d; fx = fx * 2 - 1; } else fx *= 2;
    camera.aspect = (r.width / 2) / r.height; camera.updateProjectionMatrix(); // each half is drawn with its own aspect
  }
  ndc.set(fx * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  if (HK.split) { camera.aspect = full; camera.updateProjectionMatrix(); }
  mdl.updateMatrixWorld(); inv.copy(mdl.matrixWorld).invert();
  const cand = sk.pick.filter(o => o.visible && o.material.visible !== false);
  // instanced cells move every frame (stages, explode, growing tumours), but three.js caches each group's
  // bounding sphere from the first raycast and skips the whole group if the ray misses that stale sphere
  cand.forEach(o => { if (o.isInstancedMesh) o.computeBoundingSphere(); });
  const hits = ray.intersectObjects(cand, false)
    .filter(h => !cut || localClip.distanceToPoint(lp.copy(h.point).applyMatrix4(inv)) >= -.03);
  if (!hits.length) return null;
  const soft = ['papillary', 'reticular', 'fluid'];
  const h = hits.find(x => !soft.includes(x.object.userData.key)) || hits[0];
  const mesh = h.object.userData.key;
  let key = mesh;
  if (h.instanceId != null && sk.isAcan(key, h.instanceId)) key = 'acan';
  const kd = key === 'tumour' && d.kinds ? d.kinds[sk.kindOf(h.instanceId)] : null;
  const L = kd ? { n: kd[0], d: kd[1] } : key === 'tel' && d.telInfo ? { n: d.telInfo[0], d: d.telInfo[1] } : key === 'tumour' && d.cellInfo ? { n: d.cellInfo[0], d: d.cellInfo[1] } : C.LAYERS[key];
  return L ? { key, mesh, L, d, right: sk !== skin } : null;
}
let pinned = null, pinLab = null;
const markLab = () => document.querySelectorAll("#labels3d .lab").forEach(el => el.classList.toggle("on", pinLab != null && el.id === "lb" + pinLab));
function unpin() { pinned = null; pinLab = null; markLab(); skins().forEach(s => s.setPin(null)); $('ident').style.display = 'none'; }
// surface-finding labels (on inspection / dermoscopy) open the info box and light up the stratum corneum
function pickSurface(j) {
  if (pinLab === j) { unpin(); return; }
  const l = LABS[j], d = cur(), derm = l[4] === 'derm', fk = derm ? 'Dermoscopy' : 'Clinical', fact = d.facts[fk];
  pinned = 'corneum'; pinLab = j; markLab(); skins().forEach(s => s.setPin('corneum'));
  $('identT').textContent = derm ? 'Dermoscopy' : 'On inspection';
  $('identD').innerHTML = `<div>${l[1]}.</div>`
    + (fact ? `<div style="margin-top:8px"><b>${derm ? 'Typical dermoscopy' : 'Clinical picture'}:</b> ${fact}${C.sup ? C.sup(d, (d.cite || {})[fk]) : ''}</div>` : '')
    + `<div style="margin-top:8px;color:var(--mute)">${derm ? 'Dermoscopy uses a lit magnifier, usually with polarised light, to show colours, vessels and structures in and just under the stratum corneum.' : 'What you see with the naked eye on the skin surface.'}</div>`
    + `<div class="pinnote">Pinned · click the label again or ✕ to release</div>`;
  $('ident').style.display = 'block';
}
function pickAt(e) {
  const hit = hitAt(e);
  if (HK.pick && HK.pick(hit)) return;
  // click a component to pin its glow; click it again (or empty space) to release
  if (!hit || hit.mesh === pinned) { unpin(); return; }
  const d = hit.d;
  pinned = hit.mesh; pinLab = null; markLab(); skins().forEach(s => s.setPin(pinned));
  $('identT').textContent = hit.L.n;
  $('identD').innerHTML = (HK.split ? `<div class="side" style="--c:${d.color}">${d.name}</div>` : '') + hit.L.d
    + (d.targets[hit.key] ? `<div style="margin-top:6px;color:${d.color};font-weight:600">This is the target in ${d.name}.</div>` : '')
    + `<div class="pinnote">Pinned · click it again or ✕ to release</div>`;
  $('ident').style.display = 'block';
}
function clearHover() { skins().forEach(s => s.setHover(null)); $('hov').style.opacity = 0; canvas.style.cursor = ''; }
// hover label: a callout (name + one-line summary) pinned to the spot under the pointer, kept inside the 3D area
const firstLine = s => { const t = String(s || '').replace(/<[^>]+>/g, ''), m = t.match(/^(.*?[.!?])(\s|$)/); return (m ? m[1] : t).slice(0, 140); };
let hovFor = null;
function doHover() {
  const e = hoverEv; if (!e || drag) return;
  const hit = hitAt(e), tip = $('hov');
  if (!hit) { clearHover(); hovFor = null; return; }
  skins().forEach(s => s.setHover(hit.mesh));
  const r = viewer.getBoundingClientRect(), d = hit.d, id = d.key + '|' + hit.L.n + '|' + hit.key + '|' + (hit.mesh === pinned);
  if (id !== hovFor) {
    hovFor = id;
    const tags = (d.targets[hit.key] ? `<em>Target${HK.split ? ' in ' + d.short : ''}</em>` : '') + (hit.mesh === pinned ? '<em>Pinned</em>' : '');
    tip.style.setProperty('--c', d.targets[hit.key] ? d.color : '#e0a21b');
    tip.innerHTML = `<b>${hit.L.n}${tags}</b><span>${firstLine(hit.L.d)}</span><i>Click to pin for more</i>`;
  }
  const W = r.width, H = r.height, w = tip.offsetWidth, h = tip.offsetHeight, px = e.clientX - r.left, py = e.clientY - r.top;
  const below = py - h - 18 < 6; // flip under the pointer near the top edge
  tip.classList.toggle('below', below);
  tip.style.left = Math.max(6, Math.min(W - w - 6, px - w / 2)) + 'px';
  tip.style.top = (below ? Math.min(H - h - 6, py + 18) : py - h - 18) + 'px';
  tip.style.setProperty('--ax', Math.max(10, Math.min(w - 10, px - parseFloat(tip.style.left))) + 'px');
  tip.style.opacity = 1; canvas.style.cursor = 'pointer';
}
$('identX').onclick = unpin;

// ---------- layers & tools ----------
const GROUPS = [
  ['Stratum corneum', 'corneum', ['corneum']], ['Granular layer', 'granular', ['granular']], ['Spinous layer', 'spinous', ['spinous']],
  ['Basal layer', 'basal', ['basal']], ['Basement membrane', 'bm', ['bm']], ['Junctions & targets', 'hd', ['dsgL', 'dsgU', 'hd', 'col7', 'tg3']],
  ['Antibodies', 'ab', ['ab']], ['Inflammatory cells', 'infl', ['infl']], ['Blister fluid', 'fluid', ['fluid']],
  ['Dermis', 'papillary', ['papillary', 'reticular', 'fibro']], ['Vessels', 'vessel', ['vessel']],
  ['Nuclei & granules', 'nucleus', ['nucleus', 'kgran', 'dendrite']], ['Collagen & elastin', 'collagen', ['collagen', 'elastic']],
  ['Capillaries, RBCs, nerves', 'capillary', ['capillary', 'rbc', 'nerve']], ['Follicle & glands', 'sebaceous', ['follicle', 'hair', 'sebaceous', 'arrector', 'sweat']],
  ['Lesion cells', 'tumour', ['tumour', 'tel']]
];
$('layers').innerHTML = GROUPS.map(([n, c, ks], i) => `<label><input type="checkbox" checked data-g="${i}"><span style="background:${C.LAYERS[c].c}"></span>${n}</label>`).join('');
$('layers').querySelectorAll('input').forEach(inp => inp.onchange = () => {
  const ks = GROUPS[+inp.dataset.g][2];
  skin.pick.forEach(o => { if (ks.includes(o.userData.key)) { if (o.userData.key === 'fluid') o.userData.on = inp.checked; else o.visible = inp.checked; } });
});
$('layBtn').onclick = () => { $('layers').classList.toggle('show'); $('layBtn').classList.toggle('on'); };
function toggleCut() { cut = !cut; setCut(cut); $('cut').classList.toggle('on', cut); slice.visible = cut; readout(); }
$('cut').onclick = toggleCut;
setCut(true);
let focusOn = false, labelsOn = true;
$('focus').onclick = () => { focusOn = !focusOn; skin.setFocus(focusOn); $('focus').classList.toggle('on', focusOn); };
$('labBtn').onclick = () => { labelsOn = !labelsOn; $('labBtn').classList.toggle('on', labelsOn); $('labels3d').style.display = labelsOn ? '' : 'none'; };
// Callout layout: labels sit in the empty space around the skin block (left/right columns first, then a band
// above or below it), stacked so they don't overlap each other or the Layers / info panels, with a leader line
// back to the point. Only when there is no free space at all (zoomed right in) do they go to the window edge.
const V = new THREE.Vector3();
const toScreen = (x, y, z) => { V.set(x, y, z).applyMatrix4(model.matrixWorld).project(camera); return V.z > 1 ? null : [(V.x + 1) / 2 * viewer.clientWidth, (1 - V.y) / 2 * viewer.clientHeight]; };
function modelRect(a) {
  const W = viewer.clientWidth, H = viewer.clientHeight, top = Math.max(3.2 + 5 * (a.explode || 0), a.dome ? a.dome[1] + .3 : 0);
  let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
  for (const x of [-5, 5]) for (const y of [-3.5, top]) for (const z of [-3, 3]) {
    const s = toScreen(x, y, z); if (!s) continue;
    l = Math.min(l, s[0]); r = Math.max(r, s[0]); t = Math.min(t, s[1]); b = Math.max(b, s[1]);
  }
  return { l: Math.max(0, l), r: Math.min(W, r), t: Math.max(0, t), b: Math.min(H, b) };
}
function stack1D(items, key, size, lo, hi, G) {
  items.sort((p, q) => p.want - q.want);
  let end = lo;
  items.forEach(it => { it[key] = Math.max(it.want, end); it.blocked.forEach(([s, e]) => { if (it[key] < e && it[key] + it[size] > s) it[key] = e; }); end = it[key] + it[size] + G; });
  let start = hi;
  for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; if (it[key] + it[size] > start) it[key] = start - it[size]; start = it[key] - G; }
  items.forEach(it => { it[key] = Math.max(lo, it[key]); });
}
function declutter(a) {
  const H = viewer.clientHeight, W = viewer.clientWidth, G = 6, PAD = 16, E = 4;
  const svg = $('leaders');
  const items = LABS.map((l, j) => $('lb' + j)).filter(el => el && el.style.display !== 'none' && el.style.opacity !== '0')
    .map(el => ({ el, x: el._ax, y: el._ay, w: el.offsetWidth, h: el.offsetHeight, blocked: [] }));
  if (!svg) return;
  if (!items.length) { svg.innerHTML = ''; return; }
  const R = modelRect(a), cx = (R.l + R.r) / 2, vr = viewer.getBoundingClientRect();
  const obs = ['layers', 'ident'].map(id => $(id)).filter(o => o && o.offsetParent && o.offsetWidth)
    .map(o => { const r = o.getBoundingClientRect(); return { l: r.left - vr.left - G, r: r.right - vr.left + G, t: r.top - vr.top - G, b: r.bottom - vr.top + G }; });
  const roomL = R.l - PAD - E, roomR = W - R.r - PAD - E, roomT = R.t - PAD - E, roomB = H - R.b - PAD - E;
  items.forEach(it => {
    const fitL = roomL >= it.w, fitR = roomR >= it.w;
    // stick with the previous side unless it no longer fits or the point has clearly crossed over, so labels don't flip while rotating
    let pref = it.x < cx ? 'L' : 'R';
    if ((it.el._side === 'L' || it.el._side === 'R') && Math.abs(it.x - cx) < (R.r - R.l) * .12) pref = it.el._side;
    if (pref === 'L' ? fitL : fitR) it.side = pref;
    else if (pref === 'L' ? fitR : fitL) it.side = pref === 'L' ? 'R' : 'L';
    else if (roomT >= it.h) it.side = 'T';
    else if (roomB >= it.h) it.side = 'B';
    else it.side = pref; // no free space: hug the window edge on its own side
    it.el._side = it.side;
  });
  const cols = { L: [], R: [], T: [], B: [] };
  items.forEach(it => cols[it.side].push(it));
  ['L', 'R'].forEach(s => {
    const col = cols[s]; if (!col.length) return;
    col.forEach(it => {
      it.left = s === 'L' ? Math.max(E, R.l - PAD - it.w) : Math.min(W - it.w - E, R.r + PAD);
      it.want = it.y - it.h / 2;
      it.blocked = obs.filter(o => it.left < o.r && it.left + it.w > o.l).map(o => [o.t, o.b]).sort((p, q) => p[0] - q[0]);
    });
    stack1D(col, 'top', 'h', E, H - E, G);
  });
  ['T', 'B'].forEach(s => {
    const row = cols[s]; if (!row.length) return;
    row.forEach(it => { it.top = s === 'T' ? R.t - PAD - it.h : R.b + PAD; it.want = it.x - it.w / 2; it.blocked = []; });
    stack1D(row, 'left', 'w', E, W - E, G);
  });
  let lines = '';
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  items.forEach(it => {
    it.el.style.left = Math.round(it.left) + 'px'; it.el.style.top = Math.round(it.top) + 'px';
    const ex = it.side === 'L' ? it.left + it.w : it.side === 'R' ? it.left : clamp(it.x, it.left + 8, it.left + it.w - 8);
    const ey = it.side === 'T' ? it.top + it.h : it.side === 'B' ? it.top : clamp(it.y, it.top + 8, it.top + it.h - 8);
    lines += `<line x1="${it.x.toFixed(1)}" y1="${it.y.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"/><circle cx="${it.x.toFixed(1)}" cy="${it.y.toFixed(1)}" r="3"/>`;
  });
  svg.innerHTML = lines;
}
function place(id, x, y, z) {
  const el = $(id); if (!el) return;
  const s = toScreen(x, y, z);
  if (!s || s[0] < -20 || s[0] > viewer.clientWidth + 20 || s[1] < -20 || s[1] > viewer.clientHeight + 20) { el.style.opacity = 0; return; }
  el.style.opacity = 1; el._ax = s[0]; el._ay = s[1];
}
let explode = 0; $('explode').oninput = e => explode = e.target.value / 100 * .6;

// ---------- disease state ----------
let di = 0, stage = 0, timer = null, LABS = [];
const P = { ab: 0, loss: 0, infl: 0, lift: 0, acan: 0, grow: 0, pag: 0, invade: 0, cleft: 0, ulcer: 0, tel: 0, keratin: 0, pigment: 0, atyp: 0, acanth: 0, munro: 0, cap: 0, crust: 0, barrier: 0, iface: 0, hgran: 0, tint: 0, mature: 0 };
const cur = () => C.DISEASES[di];
const grp = () => C.GROUPS.find(g => g.key === cur().group);

// grouped dropdown navigation
const closeMenus = () => document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open'));
document.addEventListener('click', closeMenus);
function renderNav() {
  const d = cur();
  // group diseases by section, then render each section with a header
  const secs = C.SECTIONS || [{ key: '_', name: '' }];
  $('groups').innerHTML = secs.map(sec => {
    const gs = C.GROUPS.filter(g => (g.section || '_') === sec.key);
    if (!gs.length) return '';
    const hdr = sec.name ? `<div class="sec">${sec.name}</div>` : '';
    const body = gs.map(g => {
      const ds = C.DISEASES.map((x, i) => [x, i]).filter(([x]) => x.group === g.key), on = ds.some(([, i]) => i === di);
      if (!ds.length && !g.soon) return '';
      if (g.single) return `<button class="grp ${on ? 'on' : ''}" data-i="${ds[0] ? ds[0][1] : ''}">${g.name}</button>`;
      const items = ds.map(([x, i]) => `<button class="mi ${i === di ? 'on' : ''}" data-i="${i}" style="--c:${x.color}"><i></i><div><b>${x.name}</b><span>${x.kicker}</span></div></button>`).join('')
        + (g.soon || []).map(n => `<button class="mi" disabled style="--c:#b9b2a8"><i></i><div><b>${n}<em class="soon">Soon</em></b></div></button>`).join('');
      return `<div class="dd"><button class="grp ${on ? 'on' : ''}">${g.name}${on ? ` <small>· ${d.short}</small>` : ''}<span class="car">▾</span></button><div class="menu">${items}</div></div>`;
    }).join('');
    return hdr + body;
  }).join('');
  $('groups').querySelectorAll('[data-i]').forEach(b => b.onclick = e => { e.stopPropagation(); closeMenus(); selectDisease(+b.dataset.i); });
  $('groups').querySelectorAll('.dd > .grp').forEach(b => b.onclick = e => {
    e.stopPropagation(); const dd = b.parentNode, open = !dd.classList.contains('open'); closeMenus(); dd.classList.toggle('open', open);
    const m = dd.querySelector('.menu'); if (!open || !m) return;
    m.classList.remove('flip'); if (m.getBoundingClientRect().left < 8) m.classList.add('flip');
    const r = m.getBoundingClientRect(); m.style.transform = r.right > innerWidth - 8 ? `translateX(${innerWidth - 8 - r.right}px)` : '';
  });
}

function renderStage() {
  const d = cur(), s = d.stages[stage];
  $('steps').innerHTML = d.stages.map((x, i) => `<button class="st ${i === stage ? 'on' : i < stage ? 'done' : ''}" data-s="${i}">${i + 1}</button>`).join('');
  $('steps').querySelectorAll('.st').forEach(b => b.onclick = () => { stopPlay(); stage = +b.dataset.s; renderStage(); });
  $('sh').textContent = s.t; $('stxt').textContent = s.x;
  if (C.sup && s.cite) $('stxt').insertAdjacentHTML('beforeend', C.sup(d, s.cite));
  skin.setFocus(s.keep ? true : focusOn, s.keep || null);
  if (HK.stage) HK.stage();
}
function selectDisease(i) {
  unpin(); clearHover(); // a pinned explanation belongs to the previous disease
  di = i; const d = cur(), g = grp();
  document.documentElement.style.setProperty('--acc', d.color);
  renderNav();
  $('dk').textContent = d.kicker; $('dn').textContent = d.name; $('dt').textContent = d.tag;
  $('facts').innerHTML = Object.entries(d.facts).map(([k, v]) => `<dt>${k}</dt><dd>${v}${C.sup ? C.sup(d, (d.cite || {})[k]) : ''}</dd>`).join('');
  $('pearl').textContent = d.pearl;
  if (C.sup && d.cite && d.cite.pearl) $('pearl').insertAdjacentHTML('beforeend', C.sup(d, d.cite.pearl));
  const X = C.EXTRA[d.key] || {};
  LABS = X.labels || [['Target', X.target, 't', 1], ['Split', X.split, 'split', d.stages.length - 1], ['Roof', X.roof, 'dome', d.stages.length - 1]];
  // l[4] marks surface findings: "insp" (what you see by eye) or "derm" (what you see with a dermatoscope)
  $('labels3d').innerHTML = `<svg id="leaders" style="color:${d.color}"></svg>` + LABS.map((l, j) => `<div class="lab ${l[4] || ''}" id="lb${j}" style="--c:${d.color}"><b>${l[4] === 'insp' ? 'On inspection' : l[4] === 'derm' ? 'Dermoscopy' : l[0]}</b>${l[1]}</div>`).join('');
  $('labels3d').querySelectorAll('.lab.insp,.lab.derm').forEach(el => {
    el.title = 'Click for more';
    el.onpointerdown = e => e.stopPropagation(); // don't start a spin
    el.onclick = e => { e.stopPropagation(); pickSurface(+el.id.slice(2)); };
  });
  $('diff').innerHTML = (X.diff || []).map(s => `<li>${s}</li>`).join('');
  $('diffCard').style.display = X.diff ? '' : 'none';
  $('ladderCard').style.display = g.levels ? '' : 'none'; $('ladderT').textContent = g.ladderTitle || '';
  $('cmpCard').style.display = g.cols ? '' : 'none';
  $('conceptCard').style.gridColumn = g.cols ? '' : '1 / -1';
  $('conceptT').textContent = g.conceptTitle; $('concept').innerHTML = g.concept;
  $('focus').textContent = g.key === 'bullous' ? 'Highlight targets' : g.key === 'cancer' ? 'Highlight tumour' : (g.key === 'inflam' || g.key === 'infect') ? 'Highlight lesion' : 'Highlight';
  Object.keys(P).forEach(k => P[k] = 0);
  skin.setDisease(d, C.LAYERS);
  stage = 0; renderStage(); if (g.levels) renderLadder(g); if (g.cols) renderTable(g);
  if (HK.disease) HK.disease();
  if (!HK.noAutoplay) startPlay();
}
function startPlay() {
  stopPlay(); if (stage >= cur().stages.length - 1) { stage = 0; renderStage(); }
  $('play').textContent = '❚❚ Pause';
  timer = setInterval(() => { if (stage < cur().stages.length - 1) { stage++; renderStage(); } else stopPlay(); }, 3400);
}
function stopPlay() { clearInterval(timer); timer = null; $('play').textContent = '▶ Play sequence'; }
$('play').onclick = () => timer ? stopPlay() : startPlay();
$('next').onclick = () => { stopPlay(); stage = Math.min(cur().stages.length - 1, stage + 1); renderStage(); };
$('prev').onclick = () => { stopPlay(); stage = Math.max(0, stage - 1); renderStage(); };

function renderLadder(g) {
  $('ladder').innerHTML = g.levels.map(l => {
    const ds = C.DISEASES.map((d, i) => d.group === g.key && d.level === l.k ? `<span class="dp ${i === di ? 'on' : ''}" style="--c:${d.color}" data-i="${i}">${d.short}</span>` : '').join('');
    return `<div class="rung"><span class="lv">${l.n}</span><span class="ds">${ds}</span></div>`;
  }).join('');
  $('ladder').querySelectorAll('.dp').forEach(b => b.onclick = () => selectDisease(+b.dataset.i));
}
function renderTable(g) {
  const cols = g.cols;
  $('cmp').innerHTML = `<tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>` +
    C.DISEASES.map((d, i) => d.group !== g.key ? '' : `<tr class="${i === di ? 'cur' : ''}"><td style="color:${d.color}">${d.short}</td>${cols.map(c => `<td>${d.facts[c] || ''}</td>`).join('')}</tr>`).join('');
}

// ---------- theme ----------
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('theme').textContent = dark ? '☀ Light' : '☾ Dark';
  const c = dark ? '#ece6dd' : '#1f2226'; sliceLineMat.color.set(c); sliceFillMat.color.set(c);
  model.traverse(o => { if (o.material && o.material.isShadowMaterial) o.material.opacity = dark ? .42 : .16; });
  try { localStorage.setItem('cleft-dark', dark ? '1' : '0'); } catch (e) {}
}
$('theme').onclick = () => applyTheme(!document.body.classList.contains('dark'));
let savedDark = false; try { savedDark = localStorage.getItem('cleft-dark') === '1'; } catch (e) {}
applyTheme(savedDark);

// ---------- loop ----------
// tell the CSS how tall the header is, so the 3D view can take the rest of the window height
const hdr = document.querySelector('header');
const setHH = () => document.documentElement.style.setProperty('--hh', hdr.offsetHeight + 'px');
new ResizeObserver(setHH).observe(hdr); setHH();
function resize() {
  const w = viewer.clientWidth, h = viewer.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(viewer); resize();
const WUP = new THREE.Vector3(0, 1, 0);
function loop() {
  requestAnimationFrame(loop);
  const T = HK.target ? HK.target() : cur().stages[stage].p;
  for (const k in P) P[k] += ((T[k] || 0) - P[k]) * .055;
  if (viewTarget) {
    pitch += (viewTarget[0] - pitch) * .1; yaw += (viewTarget[1] - yaw) * .1;
    if (Math.abs(viewTarget[0] - pitch) + Math.abs(viewTarget[1] - yaw) < .001) viewTarget = null;
  } else if (vel && !drag && !pinch) {
    // ease out: keep turning at the release speed, slowing ~10% per frame until it stops
    yaw += vel.y; pitch = Math.max(-PMAX, Math.min(PMAX, pitch + vel.p));
    vel.y *= .9; vel.p *= .9;
    if (Math.abs(vel.y) + Math.abs(vel.p) < .0004) vel = null;
  } else if (auto && !drag) yaw += .004;
  pivot.rotation.set(pitch, yaw, 0, 'XYZ');
  dist += (distT - dist) * .15;
  camera.position.set(0, 0, dist * Math.max(1, 1.45 / camera.aspect));
  skin.update(P, explode);
  scene.updateMatrixWorld();
  clipPlane.copy(localClip).applyMatrix4(model.matrixWorld);
  if (labelsOn) {
    const a = skin.anchors(), d = cur(), e = a.explode || 0;
    // layer offsets for the explode slider (must match LI in skin.js)
    const layerOff = y => {
      if (e === 0) return 0;
      if (y > 2.4) return 5 * e;   // corneum
      if (y > 2.1) return 4 * e;   // granular
      if (y > 0.6) return 3 * e;   // spinous
      if (y > 0.1) return 2 * e;   // basal
      if (y > -0.05) return 1 * e; // basement membrane
      return 0;                     // dermis
    };
    LABS.forEach((l, j) => {
      const el = $('lb' + j); if (!el) return;
      const an = l[2]; let p = null, show = true;
      if (Array.isArray(an)) p = e > 0 ? [an[0], an[1] + layerOff(an[1]), an[2]] : an;
      else if (an === 't') p = a.t;
      // skin surface beside the lesion's centre (left 'surfL', right 'surf'), riding on the stratum corneum
      else if (an === 'surf' || an === 'surfL') p = [a.dome[0] + (an === 'surf' ? 1.5 : -1.5), Math.max(2.66, a.dome[1] - .3), a.dome[2]];
      else if (an === 'split') p = [axis === 'x' && cut ? Math.min(5, scanC) : 5, a.split, axis === 'z' && cut ? Math.max(-2.9, Math.min(2.9, scanC)) : 2.9];
      else if (an === 'dome') { p = a.dome; show = d.group !== 'bullous' || P.lift > .5; }
      else if (an === 'deep') p = a.deep;
      else if (an === 'mc') p = a.mc;
      if (!p || !l[1]) show = false;
      // only label a feature at the stages where it exists: l[3] = first stage (stays on after), or [first, last]
      const r = l[3]; if (r != null && (Array.isArray(r) ? stage < r[0] || stage > r[1] : stage < r)) show = false;
      // hide the label if the scan plane has sliced away the thing it points at
      if (show && cut && localClip.distanceToPoint(lp.set(p[0], p[1], p[2])) < -.05) show = false;
      el.style.display = show ? '' : 'none';
      if (show) place('lb' + j, p[0], p[1], p[2]);
    });
    declutter(a);
  }
  if ((frameN & 3) === 0) doHover();
  if ((frameN++ & 15) === 0) readout();
  if (HK.frame) HK.frame();
  if (HK.render) HK.render(); else renderer.render(scene, camera);
  if (HK.after) HK.after();
}
let frameN = 0;
// API for features.js
C.app = {
  THREE, HK, renderer, scene, camera, pivot, model, skin, P, localClip, clipPlane, viewer, canvas, buildSkin, slice, setCut,
  cur, grp, selectDisease, renderStage, startPlay, stopPlay, setScan, toggleCut, unpin, readout, resize,
  get stage() { return stage; }, set stage(v) { stage = v; },
  get di() { return di; },
  get axis() { return axis; }, set axis(v) { axis = v; document.querySelectorAll('[data-ax]').forEach(x => x.classList.toggle('on', x.dataset.ax === v)); },
  get cut() { return cut; },
  get pitch() { return pitch; }, set pitch(v) { pitch = v; },
  get yaw() { return yaw; }, set yaw(v) { yaw = v; },
  get dist() { return distT; }, set dist(v) { distT = dist = v; },
  get explode() { return explode; },
  get labelsOn() { return labelsOn; }, get focusOn() { return focusOn; },
  get playing() { return !!timer; },
  resetView: () => $('resetView').click()
};
selectDisease(0);
setScan(50);
loop();
