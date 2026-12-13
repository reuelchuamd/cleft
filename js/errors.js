// Shows a visible banner if anything on the page throws, so problems can be reported precisely.
(function () {
  const seen = new Set();
  function show(msg, where) {
    const key = msg + where; if (seen.has(key)) return; seen.add(key);
    let box = document.getElementById('errbox');
    if (!box) {
      box = document.createElement('div'); box.id = 'errbox';
      box.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;max-width:min(680px,92vw);background:#fff4f2;color:#6d1d14;border:1px solid #e3a59a;border-radius:12px;padding:10px 38px 10px 14px;font:13px/1.45 "Avenir Next",Avenir,"Segoe UI",sans-serif;box-shadow:0 10px 30px rgba(80,20,10,.18)';
      box.innerHTML = '<b>Something went wrong on this page.</b> Copy this message when you report it:<ul id="errlist" style="margin:6px 0 0 18px;font:12px/1.4 Menlo,Consolas,monospace"></ul><span id="errx" style="position:absolute;right:12px;top:8px;cursor:pointer;font-size:16px">✕</span>';
      (document.body || document.documentElement).appendChild(box);
      box.querySelector('#errx').onclick = () => box.remove();
    }
    const li = document.createElement('li'); li.textContent = msg + (where ? '  (' + where + ')' : '');
    box.querySelector('#errlist').appendChild(li);
  }
  window.addEventListener('error', e => {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) show('Could not load ' + (e.target.src || e.target.href), '');
    else show(e.message || 'Unknown error', (e.filename || '').split('/').pop() + (e.lineno ? ':' + e.lineno : ''));
  }, true);
  window.addEventListener('unhandledrejection', e => show(String(e.reason && e.reason.message || e.reason), 'promise'));
  window.CLEFT_ERR = show;
})();
