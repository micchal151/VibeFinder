// Quick skippable tour of the main page. Shows once per visit; add ?tour=1 to replay.
(function () {
  const STEPS = [
    ['#month-rail', 'Pick your month', 'The ranking changes with the month.'],
    ['.filters', 'Narrow it down', 'Choose a continent, a vibe or a trip length.'],
    ['.filters + *', 'Pick a country', 'Best ones are at the top. Click to see it.'],
    ['#explore-btn', 'Open the map', 'See the spots and build your trip.'],
    ['#stat-rail', 'Check the scores', 'Out of 100. Higher is better.'],
    ['#plan-btn', 'Not sure where?', 'Click here, or try Surprise me.'],
  ];
  const force = new URLSearchParams(location.search).get('tour') === '1';
  try { if (!force && sessionStorage.getItem('wn_tour')) return; } catch (e) {}

  const css = document.createElement('style');
  css.textContent = `
  #tour{position:fixed;inset:0;z-index:5000}
  #tour .hole{position:fixed;border-radius:14px;border:2px solid var(--gold,#e4b577);box-shadow:0 0 0 9999px rgba(0,0,0,.68);pointer-events:none}
  #tour .card{position:fixed;width:min(290px,calc(100vw - 24px));background:#241f16;color:#f3ece0;border:1px solid rgba(228,181,119,.35);border-radius:14px;padding:16px;box-shadow:0 18px 48px rgba(0,0,0,.6);font:14px/1.45 Inter,system-ui,sans-serif}
  #tour h4{font-size:16px;margin:0 0 4px}
  #tour p{margin:0 0 12px;color:#d5cbb5}
  #tour .row{display:flex;align-items:center;gap:8px}
  #tour .n{margin-right:auto;font-size:12px;color:#8d8268}
  #tour button{font:600 13px Inter,system-ui,sans-serif;border-radius:9px;padding:8px 14px;cursor:pointer;border:1px solid rgba(238,224,198,.2);background:none;color:#d5cbb5}
  #tour button.next{background:var(--gold,#e4b577);border-color:transparent;color:#1a140c}`;

  let i = 0, steps = [], el, follow;
  const shown = s => { const t = document.querySelector(s[0]); return t && t.getClientRects().length; };

  function close() {
    try { sessionStorage.setItem('wn_tour', '1'); } catch (e) {}
    clearInterval(follow); el.remove(); css.remove();
    removeEventListener('resize', draw); removeEventListener('keydown', key);
  }
  function next() { if (++i >= steps.length) close(); else draw(); }
  function key(e) {
    if (e.key === 'Escape') close();
  }
  function draw() {
    const [sel, title, text] = steps[i], t = document.querySelector(sel);
    if (!t) return close();
    t.scrollIntoView({ block: 'nearest' });
    const last = i === steps.length - 1, card = el.querySelector('.card');
    card.innerHTML = `<h4>${title}</h4><p>${text}</p><div class="row"><span class="n">${i + 1} of ${steps.length}</span>${last ? '' : '<button class="skip">Skip</button>'}<button class="next">${last ? 'Got it' : 'Next'}</button></div>`;
    if (!last) card.querySelector('.skip').onclick = close;
    card.querySelector('.next').onclick = next;
    place();
    card.querySelector('.next').focus({ preventScroll: true });
  }
  function place() {
    const t = document.querySelector(steps[i][0]), card = el.querySelector('.card');
    if (!t) return;
    let r = t.getBoundingClientRect();
    const pad = 6, W = innerWidth, H = innerHeight;
    // the page can scroll on its own while loading: bring the target back
    if (H && r.height < H && (r.top < 0 || r.bottom > H)) { t.scrollIntoView({ block: 'nearest' }); r = t.getBoundingClientRect(); }
    const top = Math.max(4, r.top - pad), left = Math.max(4, r.left - pad);
    const bottom = Math.min(H - 4, r.bottom + pad), right = Math.min(W - 4, r.right + pad);
    Object.assign(el.querySelector('.hole').style, { top: top + 'px', left: left + 'px', width: right - left + 'px', height: bottom - top + 'px' });
    // below the target, else above, else beside it
    const cw = card.offsetWidth, ch = card.offsetHeight;
    let x = left, y = bottom + 10;
    if (y + ch > H) y = top - ch - 10;
    if (y < 0) { y = top + 10; x = right + 10; if (x + cw > W) x = left - cw - 10; }
    card.style.left = Math.max(12, Math.min(x, W - cw - 12)) + 'px';
    card.style.top = Math.max(12, Math.min(y, H - ch - 12)) + 'px';
  }
  function start() {
    steps = STEPS.filter(shown);
    if (!steps.length) return;
    document.head.appendChild(css);
    el = document.createElement('div'); el.id = 'tour';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Quick tour');
    el.innerHTML = '<div class="hole"></div><div class="card"></div>';
    document.body.appendChild(el);
    addEventListener('resize', draw); addEventListener('keydown', key);
    draw();
    follow = setInterval(place, 200);
  }
  // wait for the country data to be on screen
  let tries = 0;
  const wait = setInterval(() => {
    const rail = document.querySelector('#stat-rail');
    if ((rail && rail.children.length) || ++tries > 60) { clearInterval(wait); start(); }
  }, 150);
})();
