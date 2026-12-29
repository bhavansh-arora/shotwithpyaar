/* Motion: the light that follows the photos, the turning hero, headlines that come into focus, reveals, the function cards and the autofocus box. */
(function () {
  const App = window.App, { $, $$, calm, clamp } = App, g = window.gsap, ST = window.ScrollTrigger, S = window.SWP, D = document, R = D.documentElement;
  if (g && ST) { g.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }
  const svh = () => { const p = D.createElement('div'); p.style.cssText = 'position:fixed;top:0;height:100svh;width:0;visibility:hidden'; D.body.append(p); const h = p.offsetHeight; p.remove(); return h || innerHeight; };
  const wear = (el, [a, b]) => { el.style.setProperty('--g1', a); el.style.setProperty('--g2', b); };
  const see = 'IntersectionObserver' in window;

  /* ---------- the room takes the colours of the section in the middle of the screen, and on the work wall those of the photo in the middle, or under the mouse ---------- */
  App.page(main => {
    const els = $$('[data-glow]', main), on = new Set(), wall = $('[data-lightwall]', main); if (!els.length || !see) return; let mid = false, held = null, t = 0;
    const pick = App.relight = () => { if (mid) return; let top = null; els.forEach(e => { if (on.has(e)) top = e; }); if (top) App.glow(...App.lamp(top)); };
    const io = new IntersectionObserver(l => { l.forEach(e => { if (e.target === wall) mid = e.isIntersecting; else e.isIntersecting ? on.add(e.target) : on.delete(e.target); }); pick(); if (mid) look(); }, { rootMargin: '-50% 0px -50% 0px' });
    els.forEach(e => io.observe(e)); if (!wall) return () => io.disconnect(); io.observe(wall);
    function look() { if (!mid || held) return; const s = D.elementFromPoint(innerWidth * (innerWidth < 640 ? .3 : .38), innerHeight * .52)?.closest?.('.mas__i'); if (s) App.glow(...App.lamp(s)); }
    const scroll = () => { held = null; if (t) return; t = setTimeout(() => { t = 0; look(); }, 180); }, over = e => { const s = !App.touch && e.target.closest('.mas__i'); if (s && s !== held) { held = s; App.glow(...App.lamp(s)); } };
    addEventListener('scroll', scroll, { passive: true }); wall.addEventListener('pointerover', over); return () => { io.disconnect(); removeEventListener('scroll', scroll); clearTimeout(t); };
  });

  /* ---------- photos on their way: the frame glows in the photo's own light, then the photo fades in ---------- */
  App.page(main => {
    if (calm) return; $$('.shot__in > img,.card > img,.door > img,.next__pic > img,.closer__pic > img', main).forEach(i => {
      if (i.complete) return; const box = i.parentElement; i.classList.add('is-coming'); box.classList.add('is-loading');
      const end = () => { i.classList.remove('is-coming'); box.classList.remove('is-loading'); i.classList.add('is-here'); setTimeout(() => i.classList.remove('is-here'), 700); };
      i.addEventListener('load', end, { once: true }); i.addEventListener('error', end, { once: true });
    });
  });

  /* ---------- the turning hero: drag, swipe, arrow keys, or let it drift by itself. The front photo lights the page ---------- */
  App.page(main => {
    const arc = $('[data-arc]', main); if (!arc) return; const cards = $$('.card', arc), n = cards.length, hero = arc.closest('.hero'), pause = $('.arc__pause', arc), lamps = cards.map(App.lamp), dark = cards.map(c => $('.card__k', c));
    let pos = 0, fan = calm || !g ? 1 : 0, front = -1, W = 1, m = false, off = false, seen = true, down = null, dragged = false, tw, tf; arc.classList.add('is-js');
    function draw() {
      cards.forEach((c, i) => {
        let d = ((i - pos) % n + n) % n; if (d > n / 2) d -= n; const a = Math.abs(d), s = Math.sign(d), e = d * fan, b = a * fan, x = m ? e * 74 : s * (b < 1 ? b * 92 : 92 + (b - 1) * 78);
        c.style.transform = `translateX(-50%) translateX(${x.toFixed(2)}%) translateZ(${(-b * (m ? 90 : 70)).toFixed(1)}px) translateY(${(b * b * (m ? 2.2 : 1.05)).toFixed(2)}%) rotateY(${(-e * (m ? 16 : 13)).toFixed(2)}deg) rotateZ(${(e * (m ? 2.4 : 1.1)).toFixed(2)}deg)`;
        c.style.zIndex = 100 - Math.round(a * 10); const o = clamp((m ? 2.4 : 3.9) - a, 0, 1); c.style.opacity = o; c.style.visibility = o ? '' : 'hidden'; dark[i].style.opacity = Math.min(.66, a * .2);
      });
    }
    function lead(t) {
      const i = ((Math.round(t) % n) + n) % n; if (i === front) return; front = i; cards.forEach((c, k) => { const on = k === i; c.classList.toggle('is-front', on); c.tabIndex = on ? 0 : -1; const d = Math.min((k - i + n) % n, (i - k + n) % n), im = $('img', c); if (d < 3) im.loading = 'eager'; /* the cards at the back start with a small file. The full one is fetched just before a card reaches the front */ if (d < (m ? 2 : 3) && im.dataset.full) { im.sizes = im.dataset.full; delete im.dataset.full; } }); wear(hero, lamps[i]); App.relight?.();
    }
    const size = () => { const w = innerWidth; W = cards[0].offsetWidth || 1; m = w < 760 && innerHeight > 480; arc.style.setProperty('--cw', W + 'px'); draw(); };
    function turn(t, dur = 1) { tw?.kill(); lead(t); if (calm || !g) { pos = t; draw(); return; } const o = { v: pos }; tw = g.to(o, { v: t, duration: dur, ease: 'power3.out', onUpdate: () => { pos = o.v; draw(); } }); }
    /* the drift: the fan never stops, a little over three seconds from one photo to the next, also under the mouse. It only rests while someone drags, uses the keyboard, looks at a photo or has scrolled past */
    let speed = 0, rest = 0; const beat = () => { rest = performance.now() + 250; }, lb = $('#lb');
    const drift = (_t, ms) => {
      if (!seen || D.hidden || App.moving) return; const halt = off || down || tw?.isActive() || lb.open || performance.now() < rest || cards.some(c => c.matches(':focus-visible')), want = halt ? 0 : .3;
      if (down || tw?.isActive()) { speed = 0; return; } speed += (want - speed) * Math.min(1, ms / 450); if (speed < .001) return; pos += speed * Math.min(ms, 50) / 1000; lead(pos); draw();
    };
    arc.classList.toggle('is-touch', App.touch); arc.addEventListener('dragstart', e => e.preventDefault());
    arc.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.arc__pause')) return; tw?.kill(); down = { x: e.clientX, p: pos, id: e.pointerId, lx: e.clientX, lt: e.timeStamp, v: 0 }; dragged = false; });
    arc.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x; if (!dragged && Math.abs(dx) < 7) return; if (!dragged) { dragged = true; try { arc.setPointerCapture(down.id); } catch (x) {} arc.classList.add('is-drag'); } const dt = Math.max(8, e.timeStamp - down.lt); down.v = .7 * (e.clientX - down.lx) / dt + .3 * down.v; down.lx = e.clientX; down.lt = e.timeStamp; pos = down.p - dx / (W * (m ? .74 : .92)); lead(pos); draw(); });
    const up = () => { if (!down) return; const v = down.v; down = null; arc.classList.remove('is-drag'); if (!dragged) { if (Math.abs(pos - Math.round(pos)) > .01) turn(Math.round(pos), .6); return; } turn(Math.round(pos - clamp(v * .55, -1.4, 1.4)), .8); beat(); setTimeout(() => { dragged = false; }, 60); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => arc.addEventListener(k, up));
    arc.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; const i = cards.indexOf(c); if (dragged || i !== front) { e.preventDefault(); e.stopPropagation(); if (!dragged) { let d = ((i - front) % n + n) % n; if (d > n / 2) d -= n; turn(Math.round(pos) + d); } } beat(); }, true);
    arc.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); turn(Math.round(pos) + d, .7); const had = cards.includes(D.activeElement); if (had) cards[front].focus({ preventScroll: true }); beat(); });
    const what = pause.getAttribute('aria-label').slice(6); pause.addEventListener('click', () => { off = !off; pause.setAttribute('aria-pressed', off); pause.setAttribute('aria-label', (off ? 'Play ' : 'Pause ') + what); beat(); }); if (calm) pause.hidden = true;
    const io = see && new IntersectionObserver(l => { seen = l.at(-1).isIntersecting; }, { threshold: .2 }); io && io.observe(arc); const ro = new ResizeObserver(size); ro.observe(arc); size(); lead(0);
    if (!fan) { const o = { v: 0 }; tf = g.to(o, { v: 1, paused: true, duration: App.moving ? 1 : 1.3, delay: App.moving ? .06 : .15, ease: 'expo.out', onUpdate: () => { fan = o.v; draw(); }, onComplete: () => { fan = 1; draw(); } }); } let gone = false; App.opened.then(() => { if (gone) return; tf?.play(); if (!calm && g) g.ticker.add(drift); });
    return () => { gone = true; g?.ticker.remove(drift); tw?.kill(); tf?.kill(); io && io.disconnect(); ro.disconnect(); };
  });

  /* ---------- seven functions, one open at a time, each with its own light ---------- */
  App.page(main => {
    const acc = $('[data-acc]', main); if (!acc) return; const ps = $$('.pan', acc), sec = acc.closest('[data-glow]'); let t;
    const open = p => { if (p.classList.contains('is-on')) return; ps.forEach(x => { const on = x === p; x.classList.toggle('is-on', on); $('.pan__o', x).setAttribute('aria-expanded', on); $('.pan__b', x).inert = !on; }); wear(sec, App.lamp(p)); App.relight?.(); };
    ps.forEach(p => { $('.pan__b', p).inert = !p.classList.contains('is-on'); $('.pan__o', p).addEventListener('click', e => { open(p); if (e.detail === 0) $('.pan__b .btn', p).focus({ preventScroll: true }); }); if (!App.touch) { p.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(open, 70, p); }); p.addEventListener('pointerleave', () => clearTimeout(t)); } });
    return () => clearTimeout(t);
  });

  /* ---------- the two sliding rows rest while they are off screen, or when someone presses pause ---------- */
  App.page(main => {
    const s = $('[data-strip]', main), b = $('.strip__p', main); if (!s || calm) return; let off = false;
    b.addEventListener('click', () => { off = !off; s.classList.toggle('is-off', off); b.setAttribute('aria-pressed', off); b.setAttribute('aria-label', off ? 'Play the photos' : 'Pause the photos'); });
    if (!see) return; const io = new IntersectionObserver(l => s.classList.toggle('is-away', !l.at(-1).isIntersecting), { rootMargin: '100px' }); io.observe(s); return () => io.disconnect();
  });

  /* ---------- headlines come into focus word by word; everything else rises just before it enters, and photos go from dark to lit ---------- */
  function split(h) {
    let i = 0; const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = D.createDocumentFragment(); c.textContent.split(/([ \n\t]+)/).forEach(w => { if (!w) return; if (!w.trim()) { f.append(' '); return; } const s = D.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = w; f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'BR') { if (c.querySelector(':scope > :not(br)')) { c.classList.add('w'); c.style.setProperty('--i', i++); } else walk(c); }
    }); walk(h); h.classList.add('split');
  }
  App.page(main => {
    if (calm || !see) return; const hs = $$('[data-words]', main), late = App.moving ? 60 : 0; hs.forEach(split); if (App.moving) hs.forEach(h => { if (h.closest('.top,.hero')) h.classList.add('quick'); });
    const sel = (innerWidth < 760 ? '.cov__l,' : '.cov__i,') + '.pb__l li,' + '.lead,.row,.quote,.credit,.body,.head__r,.faq__item,.hearts li,.b,.door,.dm,.plan__pick,.plan__body,.quiz,.brief__g,.brief__card,.lines > li,.pf__l li,.pc__l > *,.shot:not(.mas__i):not(.card):not(.shot--phone),.same .cmp,.nw__cell,.nine__h,.nine__p,.nq__a,.nq__b,.nq footer,.nq .feed,.day,.city__copy,.acc,.steps > li,.strip,.why__copy,.letter__card,.lamp:not(.abh__room):not(.tall__l),.mom__chat,.asks__p,.roll__q,.closer__in,.wk__more,.foot__top > *';
    const all = [...new Set([...$$(sel, main), ...$$('.foot__top > *')])].filter(x => !x.closest('.top,.hero,.fnstack') && !x.parentElement.closest('.rv')), fold = innerHeight * 1.02;
    all.forEach(x => { if (!x.classList.contains('in') && (x.getBoundingClientRect().top + scrollY > fold || x.closest('.foot'))) x.classList.add('rv'); }); const wall = $$('.mas__i', main).filter(x => x.getBoundingClientRect().top + scrollY > fold); wall.forEach(x => x.classList.add('unlit'));
    const io = new IntersectionObserver(l => { let k = 0; l.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach(e => { if (!e.isIntersecting) return; const x = e.target; io.unobserve(x); if (x.classList.contains('unlit')) { x.classList.remove('unlit'); return; } if (x.classList.contains('rv')) { x.style.setProperty('--d', Math.min(k++, 5) * 55 + 'ms'); x.classList.add('in'); setTimeout(() => { x.classList.remove('rv', 'in'); x.style.removeProperty('--d'); }, 1300); } else x.classList.add('in'); }); }, { rootMargin: '0px 0px 4% 0px' });
    let t, gone = false; App.opened.then(() => { if (!gone) t = setTimeout(() => [...hs, ...$$('.rv'), ...wall].forEach(x => io.observe(x)), late); });
    /* the first screen: words, then the text and the pictures under them */
    const first = $$('.top .lead,.top .row,.top .head__r,.top .tall > *,.top .trio > *,.top .vs__c,.top .nh__pic,.top .nf__pic,.top .dm,.wk__pill,.hero__by,.hero__f > *', main); let tw; if (g && first.length) tw = g.from(first, { paused: true, immediateRender: true, opacity: 0, y: 34, duration: App.moving ? .6 : .85, stagger: App.moving ? .035 : .06, delay: App.moving ? .06 : .18, ease: 'power3.out', clearProps: 'transform,opacity' }); App.opened.then(() => { if (!gone) tw?.play(); });
    return () => { gone = true; clearTimeout(t); io.disconnect(); tw?.kill(); };
  });

  /* ---------- the statement lights up as you read ---------- */
  App.page(main => {
    const t = $('[data-light]', main); if (!t || calm || !ST) return; const wrap = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = D.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) f.append(w ? ' ' : ''); else { const s = D.createElement('span'); s.className = 'lt'; s.textContent = w; f.append(s); } }); c.replaceWith(f); } else if (c.classList?.contains('say__pic')) c.classList.add('lt'); else wrap(c); }); }; wrap(t); t.classList.add('lit'); const l = $$('.lt', t);
    const set = s => { const n = Math.ceil(s.progress * l.length); l.forEach((x, i) => x.classList.toggle('is-lit', i < n)); }, tr = ST.create({ trigger: t, start: 'top 82%', end: 'bottom 52%', onUpdate: set, onRefresh: set }); return () => tr.kill();
  });

  /* ---------- function cards: each one stops near the top of the screen, and dims while the next one slides over it. Tall cards on short screens show their end first ---------- */
  App.page(main => {
    const f = $$('.fn', main); if (!f.length) return; const ins = f.map(x => $('.fn__in', x)), veil = ins.map(x => { const k = D.createElement('span'); k.className = 'fn__k'; x.append(k); return k; }); let vh = svh(), under = 80, raf = 0;
    const fit = () => { vh = svh(); under = App.pin(); f.forEach(x => { x.style.setProperty('--st', Math.min(under, vh - x.offsetHeight) + 'px'); x.style.setProperty('--sd', App.clamp(vh - x.offsetHeight - under, 0, App.under() - under) + 'px'); }); move(); };
    const move = () => { raf = 0; if (calm) return; f.forEach((x, i) => { const nx = f[i + 1]; if (!nx) return; const t = nx.getBoundingClientRect().top, p = clamp((vh - t) / (vh - under)); if (x._p === p) return; x._p = p; veil[i].style.opacity = (p * .7).toFixed(3); }); }, scroll = () => { raf ||= requestAnimationFrame(move); };
    fit(); const ro = new ResizeObserver(fit); f.forEach(x => ro.observe(x)); addEventListener('scroll', scroll, { passive: true }); return () => { ro.disconnect(); removeEventListener('scroll', scroll); cancelAnimationFrame(raf); };
  });

  /* the slider shows how it works once */
  App.page(main => { const c = $('[data-cmp]', main); if (!c || calm || !g || !see) return; const io = new IntersectionObserver(l => { if (!l[0].isIntersecting) return; io.disconnect(); if (c._touched) return; const o = { v: 50 }, tl = g.timeline({ delay: .35, onUpdate: () => { if (c._touched) tl.kill(); else c._set(o.v); } }); tl.to(o, { v: 74, duration: .7, ease: 'power2.inOut' }).to(o, { v: 28, duration: 1, ease: 'power2.inOut' }).to(o, { v: 50, duration: .7, ease: 'power2.inOut' }); }, { threshold: .45 }); io.observe(c); return () => io.disconnect(); });

  /* photos inside the Urdu word change like shutter clicks, and the room changes with them */
  App.page(main => { const u = $('[data-urdu]', main); if (!u || calm) return; const l = $$('img', u), bk = $$('.abh__back img', main), ids = u.dataset.urdu.split(','), sec = u.closest('[data-glow]'); let i = 0; const t = setInterval(() => { if (D.hidden || App.moving) return; const on = (n, v) => { l[n].classList.toggle('is-on', v); bk[n].classList.toggle('is-on', v); }; on(i, false); i = (i + 1) % l.length; on(i, true); wear(sec, S.shots[ids[i]].g.split(' ')); App.relight?.(); }, 1900); return () => clearInterval(t); });

  /* gentle depth between overlapping photos */
  App.page(main => { if (calm || !ST || App.touch || innerWidth < 900) return; const l = $$('.trio__a,.trio__c,.city__pic img', main).map((x, i) => g.fromTo(x, { yPercent: i % 2 ? 5 : -4 }, { yPercent: i % 2 ? -5 : 7, ease: 'none', scrollTrigger: { trigger: x.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })); return () => l.forEach(t => { t.scrollTrigger?.kill(); t.kill(); }); });

  /* ---------- footer lettering: comes up every time you reach it ---------- */
  D.addEventListener('app:ready', () => { const f = $('[data-foot]'); $$('.foot__word path', f).forEach((p, i) => p.style.setProperty('--i', [0, 1, 2, 2, 3, 4][i])); if (calm || !see) return; new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .25) f.classList.add('in'); else if (!e.isIntersecting) f.classList.remove('in'); }), { threshold: [0, .3] }).observe(f); });

  if (App.touch || calm || !g) return;
  /* ---------- with a mouse: glass catches the light, and photos get the camera's autofocus box: brackets for camera photos, a yellow square for iPhone content ---------- */
  D.addEventListener('pointermove', e => { const c = e.target.closest?.('.glass'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }, { passive: true });
  const af = $('#af'), now = { x: 0, y: 0, w: 0, h: 0 }; let cur = null, mx = 0, my = 0, on = false;
  D.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; const s = e.target.closest?.('.shot:not(.card)'); if (s !== cur) cur = s; }, { passive: true });
  g.ticker.add(() => {
    if (cur && !cur.isConnected) cur = null; if (!cur) { if (on) { on = false; af.classList.remove('is-on'); } return; } const r = cur.getBoundingClientRect(); if (mx < r.left || mx > r.right || my < r.top || my > r.bottom) { cur = null; return; }
    const ph = cur.dataset.kind === 'content', w = ph ? Math.min(110, r.width * .5) : r.width * .56, h = ph ? w : r.height * .52, x = ph ? clamp(mx - w / 2, r.left + 10, r.right - w - 10) : r.left + (r.width - w) / 2, y = ph ? clamp(my - h / 2, r.top + 10, r.bottom - h - 10) : r.top + (r.height - h) / 2;
    if (!on) { on = true; Object.assign(now, { x: x - w * .2, y: y - h * .2, w: w * 1.4, h: h * 1.4 }); af.classList.add('is-on'); } af.classList.toggle('is-phone', ph); const k = ph ? .3 : .2; now.x += (x - now.x) * k; now.y += (y - now.y) * k; now.w += (w - now.w) * k; now.h += (h - now.h) * k; af.style.cssText = `width:${now.w}px;height:${now.h}px;transform:translate(${now.x}px,${now.y}px)`;
  });
})();
