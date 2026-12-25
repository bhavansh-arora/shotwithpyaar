/* Shot with Pyaar: page swaps, reveals and the three tools (mixer, light finder, message builder). */
(() => {
  const C = window.SWP, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let mem = {}, query = location.search;
  try { mem = JSON.parse(localStorage.getItem('swp') || '{}'); } catch {}
  const save = o => { Object.assign(mem, o); try { localStorage.setItem('swp', JSON.stringify(mem)); } catch {} };
  mem.mix = Array.isArray(mem.mix) ? mem.mix : [];

  /* local date, never UTC, so evening visitors don't get tomorrow */
  const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const nice = s => new Date(s + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);

  /* ---------- mixer ---------- */
  function mixer() {
    const root = $('[data-mixer]'); if (!root) return;
    const out = $('.recipe', root), chips = $$('.chip', root);
    const draw = fresh => {
      out.textContent = 'Shot with ';
      mem.mix.forEach(m => { const s = document.createElement('span'); s.textContent = m; if (m === fresh) s.className = 'new'; out.append(s, ', '); });
      if (mem.mix.length) out.append('and ');
      const k = document.createElement('mark'); k.textContent = 'pyaar.'; out.append(k);
      chips.forEach(c => c.setAttribute('aria-pressed', mem.mix.includes(c.dataset.v)));
    };
    chips.forEach(c => c.onclick = () => {
      const v = c.dataset.v, has = mem.mix.includes(v);
      save({ mix: has ? mem.mix.filter(x => x !== v) : [...mem.mix, v].slice(-3) });
      draw(has ? null : v);
    });
    draw();
  }

  /* ---------- light finder (standard sunrise equation, about a minute or two of error) ---------- */
  const rad = Math.PI / 180;
  function sun(date, lat, lon, alt) {
    const [y, m, d] = date.split('-').map(Number);
    const n = Math.round(Date.UTC(y, m - 1, d, 12) / 864e5 + 2440587.5 - 2451545);
    const J = n - lon / 360, M = (357.5291 + .98560028 * J) % 360;
    const L = (M + 1.9148 * Math.sin(M * rad) + .02 * Math.sin(2 * M * rad) + .0003 * Math.sin(3 * M * rad) + 282.9372) % 360;
    const noon = 2451545 + J + .0053 * Math.sin(M * rad) - .0069 * Math.sin(2 * L * rad);
    const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
    const c = (Math.sin(alt * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
    if (c < -1 || c > 1) return null;
    const w = Math.acos(c) / rad / 360, t = j => new Date((j - 2440587.5) * 864e5);
    return { up: t(noon - w), down: t(noon + w) };
  }
  const clock = (d, tz) => new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz }).format(d).replace(' ', '\u00a0');
  const mins = (d, tz) => { const p = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }).formatToParts(d); return +p.find(x => x.type === 'hour').value * 60 + +p.find(x => x.type === 'minute').value; };
  function light() {
    const root = $('[data-light]'); if (!root) return;
    const date = $('[name=date]', root), city = $('[name=city]', root);
    C.cities.forEach(([n]) => city.add(new Option(n, n)));
    const today = iso(); date.min = today;
    date.value = mem.date >= today ? mem.date : today;
    const guess = C.cities.find(c => c[3] === Intl.DateTimeFormat().resolvedOptions().timeZone);
    city.value = C.cities.some(c => c[0] === mem.city) ? mem.city : (guess || C.cities[0])[0];
    const draw = () => {
      if (!date.value) return;
      const [name, lat, lon, tz] = C.cities.find(c => c[0] === city.value);
      const s = sun(date.value, lat, lon, -.833), g = sun(date.value, lat, lon, 6);
      const set = (k, v) => $(`[data-t=${k}]`, root).textContent = v, v = $('.verdict', root), use = $('[data-use]', root);
      if (!s) { ['up', 'am', 'pm', 'down'].forEach(k => set(k, 'None')); v.textContent = `The sun doesn't rise and set as usual in ${name} that day.`; return; }
      const start = new Date((g ? g.down : s.down) - (g ? 45 : 90) * 6e4);
      set('up', clock(s.up, tz)); set('am', g ? clock(g.up, tz) : 'All day'); set('pm', g ? clock(g.down, tz) : 'All day'); set('down', clock(s.down, tz));
      v.textContent = `In ${name}, start around ${clock(start, tz)}. You settle in first, then the light turns gold.`;
      const X = m => m / 1440 * 1200, a = X(mins(s.up, tz)), b = X(mins(s.down, tz)), ga = g ? X(mins(g.up, tz)) : a, gb = g ? X(mins(g.down, tz)) : a;
      $('.sky', root).innerHTML = `<svg viewBox="0 0 1200 300" preserveAspectRatio="none" role="img" aria-label="Golden light runs from sunrise to ${g ? clock(g.up, tz) : 'sunset'} and again from ${g ? clock(g.down, tz) : 'sunrise'} to sunset."><rect width="1200" height="300" fill="#45091f"/><rect x="${a}" width="${b - a}" height="300" fill="#fad3da"/><rect x="${a}" width="${(g ? ga : b) - a}" height="300" fill="#ffb422"/>${g ? `<rect x="${gb}" width="${b - gb}" height="300" fill="#ffb422"/>` : ''}<path d="M${a} 300 Q${(a + b) / 2} -240 ${b} 300" fill="none" stroke="#cb0d53" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>`;
      use.onclick = () => save({ date: date.value, city: name, start: clock(start, tz).replace('\u00a0', ' ') });
    };
    date.onchange = city.onchange = draw; draw();
  }

  /* ---------- message builder ---------- */
  function enquire() {
    const f = $('[data-ask]'); if (!f) return;
    const box = $('.bubble'), tell = $('.tell');
    const q = new URLSearchParams(query).get('for');
    if (q) save({ type: q });
    ['date', 'city', 'name', 'note'].forEach(k => { f[k].value = mem[k] || ''; f[k].oninput = () => { save({ [k]: f[k].value }); if (k === 'date' || k === 'city') save({ start: '' }); draw(); }; });
    f.date.min = iso(); if (f.date.value && f.date.value < iso()) { f.date.value = ''; save({ date: '', start: '' }); }
    const text = () => [
      `Hi${mem.name ? `, I'm ${mem.name.trim()}` : ''}! I found you through your website.`,
      mem.type && `I'd love to talk about: ${mem.type.toLowerCase()}.`,
      (mem.date || mem.city) && `When and where: ${[mem.date ? nice(mem.date) : 'date still open', mem.city].filter(Boolean).join(', ')}${mem.start ? `, starting around ${mem.start} for the light` : ''}.`,
      mem.mix.length && `Shot with ${mem.mix.join(', ')} and pyaar.`,
      mem.note && mem.note.trim()
    ].filter(Boolean).join('\n\n');
    const draw = () => {
      box.textContent = text();
      $$('[data-type]', f).forEach(c => c.setAttribute('aria-pressed', c.dataset.type === mem.type));
      $$('[data-v]', f).forEach(c => c.setAttribute('aria-pressed', mem.mix.includes(c.dataset.v)));
    };
    $$('[data-type]', f).forEach(c => c.onclick = () => { save({ type: mem.type === c.dataset.type ? '' : c.dataset.type }); draw(); });
    $$('[data-v]', f).forEach(c => c.onclick = () => { const v = c.dataset.v; save({ mix: mem.mix.includes(v) ? mem.mix.filter(x => x !== v) : [...mem.mix, v].slice(-3) }); draw(); });
    f.onsubmit = e => e.preventDefault();
    const copy = async () => {
      try { await navigator.clipboard.writeText(text()); return true; } catch {}
      const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      try { return document.execCommand('copy'); } catch { return false; }
    };
    $('[data-copy]').onclick = async () => { tell.textContent = await copy() ? 'Copied. Paste it wherever you like.' : 'Your browser blocked copying. The message is selected, so copy it by hand.'; };
    $('[data-ig]').onclick = () => { copy().then(ok => tell.textContent = ok ? 'Copied. Paste it into the Instagram chat and press send.' : 'Instagram is opening. Copy the message above into the chat.'); };
    const wa = $('[data-wa]'), em = $('[data-em]');
    if (C.whatsapp) { wa.hidden = false; wa.onclick = () => wa.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text())}`; }
    if (C.email) { em.hidden = false; em.onclick = () => em.href = `mailto:${C.email}?subject=${encodeURIComponent('A shoot with pyaar')}&body=${encodeURIComponent(text())}`; }
    draw();
  }

  /* ---------- gallery ---------- */
  function gallery() {
    const g = $('.grid'); if (!g) return;
    const shots = $$('.shot', g), box = $('.box'), stage = $('.stage', box); let i = 0;
    const seen = () => shots.filter(s => !s.hidden);
    $$('.filters .chip').forEach(c => c.onclick = () => {
      $$('.filters .chip').forEach(x => x.setAttribute('aria-pressed', x === c));
      shots.forEach(s => { s.hidden = c.dataset.cat !== 'all' && s.dataset.cat !== c.dataset.cat; $('.ph', s).classList.add('in'); });
    });
    const show = n => { const l = seen(); i = (n + l.length) % l.length; const c = $('.ph', l[i]).cloneNode(true); c.classList.add('in'); const im = $('img', c); if (im) { im.sizes = '100vw'; im.loading = 'eager'; } stage.replaceChildren(c); };
    shots.forEach(s => s.onclick = () => { show(seen().indexOf(s)); box.showModal(); });
    $('.x', box).onclick = () => box.close(); $('.p', box).onclick = () => show(i - 1); $('.n', box).onclick = () => show(i + 1);
    box.onkeydown = e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); };
    let x0; box.ontouchstart = e => x0 = e.touches[0].clientX;
    box.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1)); };
  }

  /* ---------- scroll ---------- */
  let io, last = 0, words = [], sayEl;
  const mark = $('.mark'), top = $('.top'), dock = $('.dock');
  function onScroll() {
    const y = Math.max(0, scrollY), h = innerHeight;
    if (Math.abs(y - last) > 6) { top.classList.toggle('hide', y > last && y > 200 && !document.documentElement.classList.contains('menu-on')); last = y; }
    dock.classList.toggle('up', y > h * .7 && !/enquire/.test(document.body.dataset.page) && !$('.shut').classList.contains('closed'));
    if (words.length) { const r = sayEl.getBoundingClientRect(), p = (h * .85 - r.top) / (r.height + h * .3); words.forEach((w, i) => w.classList.toggle('on', i / words.length < p)); }
    const m = mark.getBoundingClientRect();
    if (m.top < h * .96) mark.classList.add('in'); else if (m.top > h * 1.3) mark.classList.remove('in');
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

  function start() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px 12% 0px' });
    $$('.rv').forEach(e => io.observe(e));
    words = [];
    const say = sayEl = $('.say');
    if (say) { const split = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.data.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const s = document.createElement('span'); s.textContent = t; f.append(s); }); c.replaceWith(f); } else split(c); }); split(say); words = $$('span', say); }
    mixer(); light(); enquire(); gallery(); onScroll();
  }

  /* ---------- menu ---------- */
  const burger = $('.burger'), menu = $('.menu'), root = document.documentElement;
  const toggle = on => { root.classList.toggle('menu-on', on); burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu'; };
  burger.onclick = () => toggle(!root.classList.contains('menu-on'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-on')) { toggle(false); burger.focus(); } });
  matchMedia('(min-width:1024px)').addEventListener('change', e => e.matches && toggle(false));

  /* ---------- in-place page swaps ---------- */
  const file = p => p.split('/').pop() || 'index.html';
  const shut = $('.shut'); let busy = false, here = file(location.pathname);
  const flat = window.__PAGES; if (flat) here = 'index.html';
  async function go(url, push = true) {
    const name = file(url.pathname); if (busy) return; busy = true;
    try {
      const get = flat ? Promise.resolve(flat[name]) : fetch(url.pathname + url.search).then(r => { if (!r.ok) throw 0; return r.text(); });
      $('p', shut).textContent = ($(`.menu a[href="${name}"]`) || {}).textContent || 'pyaar';
      if (!still) { shut.classList.add('live'); shut.offsetWidth; shut.classList.add('closed'); dock.classList.remove('up'); }
      const [html] = await Promise.all([get, wait(still ? 0 : 620)]);
      if (!html) throw 0;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      if (push && !flat) history.pushState({}, '', url);
      query = url.search;
      $('main').replaceWith(document.adoptNode($('main', doc)));
      document.title = doc.title; document.body.dataset.page = doc.body.dataset.page; here = name;
      $$('.nav a,.menu a').forEach(a => a.getAttribute('href') === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
      toggle(false); mark.classList.remove('in'); last = 0;
      const t = url.hash && document.getElementById(url.hash.slice(1));
      t ? t.scrollIntoView() : scrollTo(0, 0);
      top.classList.remove('hide'); start(); $('main').focus({ preventScroll: true });
      shut.classList.remove('closed'); await wait(still ? 0 : 430); shut.classList.remove('live'); onScroll();
    } catch { location.href = url; }
    busy = false;
  }
  addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const raw = a.getAttribute('href'); if (!/^[\w-]+\.html/.test(raw)) return;
    const u = flat ? { pathname: '/' + raw.split(/[?#]/)[0], search: (raw.match(/\?[^#]*/) || [''])[0], hash: (raw.match(/#.*/) || [''])[0] } : new URL(a.href);
    if (location.protocol === 'file:' && !flat) return;
    e.preventDefault();
    if (file(u.pathname) === here && !u.search) { toggle(false); return scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); }
    go(u);
  });
  if (!flat) addEventListener('popstate', () => { if (file(location.pathname) !== here) go(new URL(location.href), false); });

  /* ---------- focus cursor, mouse only ---------- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !still) {
    const c = $('.focus'); let x = 0, y = 0, cx = 0, cy = 0, run = 0;
    const tick = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate(${cx}px,${cy}px)`; run = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(tick) : 0; };
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; c.classList.toggle('on', !!(e.target.closest && e.target.closest('.ph'))); if (!run) run = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('scroll', () => c.classList.remove('on'), { passive: true });
  }

  try { if (/[?&]notes=1/.test(location.search)) sessionStorage.notes = 1; if (sessionStorage.notes) root.classList.add('notes'); } catch {}
  start();
})();
