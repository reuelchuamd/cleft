// Batch 1: stage slider, shareable links, keyboard shortcuts, sources & review panel. Also a hook helper for the other feature modules.
const C = window.CLEFT, A = C.app, HK = A.HK, $ = id => document.getElementById(id);
// chain hooks so several modules can share one slot
A.on = (name, fn) => { const prev = HK[name]; HK[name] = prev ? (...a) => { const r = prev(...a); const r2 = fn(...a); return r2 !== undefined ? r2 : r; } : fn; };

// ---------- stage slider: drag smoothly between stages ----------
let scrubV = null, settingSlider = false;
const scrub = $('scrub');
function syncSlider() {
  const n = A.cur().stages.length;
  scrub.max = (n - 1) * 100; scrub.disabled = n < 2;
  if (scrubV === null) { settingSlider = true; scrub.value = A.stage * 100; settingSlider = false; }
}
scrub.addEventListener('input', () => {
  if (settingSlider) return;
  A.stopPlay(); scrubV = scrub.value / 100;
  const s = Math.round(scrubV); if (s !== A.stage) { A.stage = s; settingSlider = true; A.renderStage(); settingSlider = false; }
});
scrub.addEventListener('change', () => { if (scrubV !== null && Math.abs(scrubV - Math.round(scrubV)) < .04) scrubV = null; });
A.on('stage', () => { if (!settingSlider) { scrubV = null; syncSlider(); } });
A.on('disease', () => { scrubV = null; syncSlider(); renderSources(); });
HK.target = () => {
  const st = A.cur().stages;
  if (scrubV === null) return st[A.stage].p;
  const i = Math.min(st.length - 2, Math.floor(scrubV)), f = scrubV - i, a = st[i].p, b = st[i + 1].p, out = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => out[k] = (a[k] || 0) * (1 - f) + (b[k] || 0) * f);
  return out;
};

// ---------- shareable links: the address remembers disease, stage, scan and angle ----------
const r2 = v => Math.round(v * 100) / 100;
function stateHash() {
  return '#' + new URLSearchParams({ d: A.cur().key, s: A.stage, ax: A.axis, c: $('scan').value, cut: A.cut ? 1 : 0, p: r2(A.pitch), y: r2(A.yaw), z: r2(A.dist) }).toString();
}
function applyHash() {
  const q = new URLSearchParams(location.hash.slice(1)); if (!q.get('d')) return;
  const i = C.DISEASES.findIndex(d => d.key === q.get('d')); if (i < 0) return;
  A.selectDisease(i); A.stopPlay();
  const s = Math.max(0, Math.min(A.cur().stages.length - 1, +q.get('s') || 0)); A.stage = s; A.renderStage();
  if (['x', 'y', 'z'].includes(q.get('ax'))) A.axis = q.get('ax');
  if (q.get('cut') === '0' && A.cut) A.toggleCut();
  if (q.has('c')) { $('scan').value = +q.get('c'); A.setScan(+q.get('c')); }
  if (q.has('p')) A.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, +q.get('p')));
  if (q.has('y')) A.yaw = +q.get('y');
  if (q.has('z')) A.dist = Math.max(7, Math.min(40, +q.get('z')));
}
let lastHash = '', hashT = 0;
A.on('frame', () => {
  if (++hashT % 45) return;
  const h = stateHash(); if (h !== lastHash) { lastHash = h; try { history.replaceState(null, '', h); } catch (e) {} }
});
function toast(msg) { const t = $('toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600); }
$('copyLink').onclick = async () => {
  const url = location.href.split('#')[0] + stateHash();
  try { await navigator.clipboard.writeText(url); toast('Link copied: it opens this exact disease, stage, cut and angle.'); }
  catch (e) { toast('Copy this link: <input style="width:100%;margin-top:6px;font:12px monospace" value="' + url.replace(/"/g, '&quot;') + '" onclick="this.select()">'); }
};

// ---------- keyboard shortcuts ----------
const KEYS = [['← →', 'Previous / next stage'], ['Space', 'Play / pause'], ['R', 'Reset view'], ['C', 'Cut on / off'], ['L', 'Labels'], ['H', 'Highlight'], ['Q', 'Quiz'], ['Esc', 'Release pin, close menus'], ['?', 'Show shortcuts']];
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input, select, textarea') && e.key !== 'Escape') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key, click = id => { const b = $(id); if (b) b.click(); };
  if (k === 'ArrowRight') click('next'); else if (k === 'ArrowLeft') click('prev');
  else if (k === ' ') click('play'); else if (k === 'r' || k === 'R') A.resetView();
  else if (k === 'c' || k === 'C') click('cut'); else if (k === 'l' || k === 'L') click('labBtn');
  else if (k === 'h' || k === 'H') click('focus'); else if (k === 'q' || k === 'Q') click('quizBtn');
  else if (k === 'Escape') { A.unpin(); document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); }
  else if (k === '?') toast('<b>Shortcuts</b><br>' + KEYS.map(([a, b]) => `<span class="kb">${a}</span> ${b}`).join('<br>'));
  else return;
  e.preventDefault();
});
$('keysBtn').onclick = () => toast('<b>Shortcuts</b><br>' + KEYS.map(([a, b]) => `<span class="kb">${a}</span> ${b}`).join('<br>'));

// ---------- sources & review status ----------
function renderSources() {
  const d = A.cur(), r = d.review || {}, refs = d.refs || [];
  $('review').innerHTML = r.by ? `<span class="rv ok">Reviewed by ${r.by}${r.date ? ' · ' + r.date : ''}</span>` : '<span class="rv no">Not yet clinically reviewed</span>';
  const fmt = (x, i) => `<li id="ref-${i + 1}">${x.text}${x.doi ? ` <a href="https://doi.org/${x.doi}" target="_blank" rel="noopener">doi:${x.doi}</a>` : ''}</li>`;
  $('srcList').innerHTML = (refs.length ? `<li class="srch">References</li>` + refs.map(fmt).join('') + `<li class="srch">Further reading</li>` : '')
    + [...C.SOURCES.general, ...(d.group === 'normal' ? [] : C.SOURCES.path)].map(s => `<li class="fr">${s}</li>`).join('');
}

syncSlider(); renderSources();
applyHash();
