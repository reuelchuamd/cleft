// Quiz mode: click-the-structure, split level, which disease, which stage
const C = window.CLEFT, A = C.app, $ = id => document.getElementById(id);
const pickR = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const idx = key => C.DISEASES.findIndex(d => d.key === key);
const STRUCT = [['bm', 'basement membrane'], ['granular', 'stratum granulosum'], ['basal', 'stratum basale'], ['corneum', 'stratum corneum'], ['spinous', 'stratum spinosum'],
  ['sebaceous', 'sebaceous gland'], ['arrector', 'arrector pili muscle'], ['sweat', 'eccrine sweat gland'], ['capillary', 'capillary loops'], ['hair', 'hair shaft'], ['nerve', 'cutaneous nerve'], ['vessel', 'a dermal blood vessel']];
let on = false, q = null, score = 0, asked = 0;

function show(d, stage) { A.selectDisease(idx(d.key)); A.stopPlay(); A.stage = stage; A.renderStage(); A.unpin(); }
const GENS = {
  target() {
    const d = pickR(C.DISEASES.filter(x => x.group === 'bullous' && Object.keys(x.targets).length));
    show(d, 1); return { click: Object.keys(d.targets), text: `Click the structure targeted in <b>${d.name}</b>.`, explain: `In ${d.name} the target is ${d.facts.Target}.` };
  },
  structure() {
    const [k, n] = pickR(STRUCT); show(C.DISEASES[idx('normal')], 0);
    return { click: [k], text: `Click the <b>${n}</b>.`, explain: (C.LAYERS[k] || {}).d || '' };
  },
  split() {
    const d = pickR(C.DISEASES.filter(x => x.group === 'bullous')); show(d, d.stages.length - 1);
    const right = C.LEVELS.find(l => l.k === d.level).n, opts = shuffle([right, ...shuffle(C.LEVELS.filter(l => l.n !== right).map(l => l.n)).slice(0, 3)]);
    return { opts, right, text: `This is <b>${d.name}</b>. Where does the skin split?`, explain: `${d.name}: ${d.facts.Split}.` };
  },
  disease() {
    const g = pickR(C.GROUPS.filter(g => !g.single && C.DISEASES.filter(d => d.group === g.key).length >= 3));
    const pool = C.DISEASES.filter(d => d.group === g.key), d = pickR(pool); show(d, d.stages.length - 1);
    const opts = shuffle([d.name, ...shuffle(pool.filter(x => x !== d).map(x => x.name)).slice(0, 3)]);
    return { opts, right: d.name, text: `Which ${g.name.toLowerCase().replace(/ &.*/, '')} condition is this? Rotate and scan through it to decide.`, explain: d.tag };
  },
  stage() {
    const d = pickR(C.DISEASES.filter(x => x.group !== 'normal' && x.stages.length > 2)), s = 1 + Math.floor(Math.random() * (d.stages.length - 1));
    show(d, s); const right = d.stages[s].t, opts = shuffle(d.stages.slice(1).map(x => x.t)).slice(0, 4);
    if (!opts.includes(right)) opts[0] = right;
    return { opts: shuffle(opts), right, text: `This is <b>${d.name}</b>. Which stage is shown?`, explain: d.stages[s].x };
  }
};

function ask() {
  q = GENS[pickR(Object.keys(GENS))](); q.done = false;
  $('qText').innerHTML = q.text; $('qFb').className = 'qfb'; $('qFb').innerHTML = q.click ? 'Click on the model. Hover to see what lights up.' : 'Pick an answer.';
  $('qOpts').innerHTML = (q.opts || []).map(o => `<button class="qo">${o}</button>`).join('');
  $('qOpts').querySelectorAll('.qo').forEach(b => b.onclick = () => answer(b.textContent === q.right, b));
  $('qNext').style.display = 'none';
}
function answer(ok, btn) {
  if (q.done) return; q.done = true; asked++; if (ok) score++;
  $('qScore').textContent = `${score} / ${asked}`;
  $('qFb').className = 'qfb ' + (ok ? 'ok' : 'no');
  $('qFb').innerHTML = (ok ? '<b>Correct.</b> ' : `<b>Not quite.</b> ${q.right ? 'Answer: ' + q.right + '. ' : 'The answer is now glowing. '}`) + q.explain;
  $('qOpts').querySelectorAll('.qo').forEach(b => { b.disabled = true; if (b.textContent === q.right) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); });
  if (q.click) A.skin.setPin(q.click[0]);
  $('qNext').style.display = '';
}
A.on('pick', hit => {
  if (!on) return undefined;
  if (q && q.click && !q.done && hit) answer(q.click.includes(hit.mesh));
  return true; // in quiz mode never open the info panel (it would give answers away)
});
function setQuiz(v) {
  on = v; document.body.classList.toggle('quiz', v); $('quizBtn').classList.toggle('on', v);
  A.HK.noAutoplay = v;
  if (v) { if (A.setStain) A.setStain('teach'); score = 0; asked = 0; $('qScore').textContent = '0 / 0'; ask(); } // quiz questions rely on teaching colours
  else { A.skin.setPin(null); A.unpin(); A.startPlay(); }
}
$('quizBtn').onclick = () => setQuiz(!on);
$('qNext').onclick = () => { A.skin.setPin(null); ask(); };
$('qExit').onclick = () => setQuiz(false);
