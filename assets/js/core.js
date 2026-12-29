/* Core: shared helpers, the light, page swaps, header, menu, sticky button, notes mode.
   Pages are swapped in place, so every script registers with App.page(fn) and is started again on each page. */
(function () {
  const D = document, W = window, R = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, S = W.SWP, g = W.gsap;
  /* the space the menu needs is a sum in the stylesheet (it grows with a phone's notch), so it is measured, not read */
  const ruler = v => { const i = D.createElement('i'); i.setAttribute('aria-hidden', 'true'); i.style.cssText = `position:fixed;top:0;left:0;width:0;height:var(${v});visibility:hidden;pointer-events:none`; D.body.append(i); return () => i.offsetHeight; };
  const starts = [], cleans = [], under = ruler('--under'), edge = ruler('--edge');
  /* the header stays on screen, so the page names are never out of reach. Only in very low windows, like a phone on its side, it makes room on the way down */
  const tall = matchMedia('(min-height:481px)');
  const App = W.App = {
    /* pin: where things that stand still while the page moves stop. Under the header where it stays, else as far from the top as the header itself */
    $, $$, calm, under, pin: () => tall.matches ? under() : edge(), touch: matchMedia('(hover: none)').matches,
    clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp: (a, b, t) => a + (b - a) * t,
    page(fn) { starts.push(fn); },
    start() { const main = $('#main'); starts.forEach(fn => { try { const c = fn(main); if (typeof c === 'function') cleans.push(c); } catch (e) { console.error(e); } }); },
    stop() { cleans.splice(0).forEach(c => { try { c(); } catch (e) { console.error(e); } }); },
    say(t) { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = t; }, 60); },
    to(y, now) { if (App.lenis) { App.lenis.resize(); App.lenis.scrollTo(y, { immediate: !!now, force: true, duration: 1.1 }); return; } W.scrollTo({ top: y, behavior: now || calm ? 'instant' : 'smooth' }); },
    /* function cards stick while the next one slides over, so their real place is added up from the stack, less the gap they keep under the menu */
    cardTop(el) { const px = (e, k) => parseFloat(getComputedStyle(e)[k]) || 0, up = el.parentElement; let y = up.getBoundingClientRect().top + W.scrollY + px(up, 'paddingTop'); for (const c of up.children) { y += px(c, 'marginTop'); if (c === el) break; y += c.offsetHeight + px(c, 'marginBottom'); } return y; },
    /* a heading has to clear the header. In low windows it is only there when a page opens at a section, and on the way up */
    toEl(el, now) { if (el.matches('.fn')) return App.to(Math.max(0, App.cardTop(el) - under()), now); const px = k => parseFloat(getComputedStyle(el)[k]) || 0, y = el.getBoundingClientRect().top + W.scrollY; App.to(Math.max(0, y - Math.max(px('scrollMarginTop'), now || tall.matches || y < W.scrollY ? under() + 18 - px('paddingTop') : 0)), now); }
  };

  /* ---------- the opening: the curtains stay shut until the first photo and the lettering are ready, 1 second at least and 2.4 at most. A tap, a key or the wheel opens them right away. Whatever moves on the first screen waits for App.opened ---------- */
  App.opened = new Promise(open => {
    if (!R.classList.contains('intro-on')) { open(); return; }
    const wait = t => new Promise(r => setTimeout(r, t)), skips = ['click' /* not pointerdown: the tap must end on the curtain, or it would open the photo behind it */, 'keydown', 'wheel', 'touchmove']; let done = false;
    const go = () => { if (done) return; done = true; skips.forEach(k => removeEventListener(k, go)); R.classList.add('intro-out'); setTimeout(open, 260); setTimeout(() => { R.classList.remove('intro-on', 'intro-out'); $('#intro').remove(); }, 1050); };
    skips.forEach(k => addEventListener(k, go, { passive: true }));
    const first = $('.card.is-front img,.top img'); Promise.race([wait(2400), Promise.all([wait(1000), D.fonts?.ready, first?.decode?.().catch(() => {})])]).then(go);
  });

  /* ---------- with a mouse the wheel glides instead of jumping. Phones keep their own scrolling and never load this file ---------- */
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const s = D.createElement('script'); s.src = 'assets/vendor/lenis.min.js';
    s.onload = () => { const l = App.lenis = new W.Lenis({ lerp: .12, wheelMultiplier: 1, /* the menu and the photo viewer hold the page still */ virtualScroll: () => R.style.overflow !== 'hidden' && D.body.style.overflow !== 'hidden' }); const tick = t => { l.raf(t); requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    D.head.append(s);
  }

  /* ---------- keyboard: a control can be focused while the next function card covers it, so its own card comes back ---------- */
  D.addEventListener('focusin', e => {
    const el = e.target, c = el.closest('.fn'); if (!c || !el.matches(':focus-visible')) return;
    requestAnimationFrame(() => { const r = el.getBoundingClientRect(), top = D.elementFromPoint(App.clamp(r.left + r.width / 2, 1, innerWidth - 2), App.clamp(r.top + r.height / 2, 1, innerHeight - 2)); if (!top || c.contains(top)) return; const end = r.bottom - c.getBoundingClientRect().top + 110; App.to(App.cardTop(c) - under() + Math.max(0, end + under() - innerHeight), true); });
  });

  /* ---------- the light: three layers behind everything. A new colour always fades in on top, so nothing jumps when photos change quickly ---------- */
  const amb = $('#amb'), layers = $$('i', amb); let lamp = amb.getAttribute('style'), z = 1, wait, lastLamp = 0;
  App.glow = (a, b, now) => {
    const css = `--g1:${a};--g2:${b}`; clearTimeout(wait); if (!a || css === lamp) return; const left = 420 - (Date.now() - lastLamp); if (left > 0 && !now) { wait = setTimeout(App.glow, left, a, b); return; }
    lastLamp = Date.now(); lamp = css; const el = layers.shift(); layers.push(el); el.classList.remove('is-on'); el.style.cssText = `${css};z-index:${++z};transition:none`; el.getBoundingClientRect(); el.style.transition = ''; el.classList.add('is-on');
  };
  App.lamp = el => { const c = getComputedStyle(el); return [c.getPropertyValue('--g1').trim(), c.getPropertyValue('--g2').trim()]; };

  /* ---------- between pages the lights change: this page dims, the room takes the next page's colours and its name shows, then the new page comes up ---------- */
  const turn = $('#turn');
  const Lights = {
    down([name, a, b]) { turn.textContent = name; turn.style.setProperty('--g2', b); R.classList.remove('is-up-now'); R.classList.add('is-dim'); App.glow(a, b, true); return new Promise(r => setTimeout(r, 230)); },
    up() { R.classList.remove('is-dim'); R.classList.add('is-up-now'); return new Promise(r => setTimeout(() => { R.classList.remove('is-up-now'); r(); }, 450)); }
  };


  /* recalculating the scroll effects must never move the page. The library can still remember how far down the last page was, so the place is noted first and put back after */
  if (W.ScrollTrigger) { let at = null; ScrollTrigger.addEventListener('refreshInit', () => { at = W.scrollY; }); ScrollTrigger.addEventListener('refresh', () => { const y = at; at = null; if (y != null && Math.abs(W.scrollY - y) > 2) App.to(y, true); }); }

  /* ---------- page swaps ---------- */
  const same = u => u.origin === location.origin, norm = p => p.replace(/index\.html$/, '').replace(/\.html$/, ''), ver = d => ($('script[src*="core.js"]', d) || {}).src?.split('?')[1];
  const mine = ver(D), cache = new Map(); let busy = false, late = false;
  const get = href => { const k = href.split('#')[0], hit = cache.get(k); if (hit && Date.now() - hit.t < 6e4) return hit.p; const p = fetch(k).then(r => { if (!(r.headers.get('content-type') || '').includes('html') || (!r.ok && r.status !== 404)) throw new Error('bad page'); return r.text(); }); p.catch(() => cache.delete(k)); cache.set(k, { t: Date.now(), p }); return p; };
  const file = u => u.pathname.split('/').pop() || 'index.html';
  const info = u => S.pages[file(u)] || S.pages[file(u) + '.html'] || ['Shot with Pyaar', '#a0163f', '#e0a24a'];
  function put(html) {
    const d = new DOMParser().parseFromString(html, 'text/html'); if (!$('#main', d) || ver(d) !== mine) return false;
    App.stop(); const main = $('#main'); main.innerHTML = $('#main', d).innerHTML; D.title = d.title;
    ['meta[name=description]', 'meta[name=robots]', 'link[rel=canonical]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]', 'script[type="application/ld+json"]'].forEach(s => { const a = $(s, D.head), b = $(s, d.head); if (a && b) a.replaceWith(D.importNode(b, true)); else if (a) a.remove(); else if (b) D.head.append(D.importNode(b, true)); });
    D.body.className = d.body.className; D.body.dataset.page = d.body.dataset.page; D.body.dataset.name = d.body.dataset.name; const f = d.body.dataset.page + '.html';
    $$('.bar a,.menu a').forEach(a => a.getAttribute('href') === f && !a.matches('.bar__logo') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); return true;
  }
  const keep = App.keep = () => history.replaceState({ ...history.state, y: Math.round(W.scrollY) }, '');
  function land(u, y) { const t = u.hash && D.getElementById(decodeURIComponent(u.hash.slice(1))); if (y != null) App.to(y, true); else if (t) App.toEl(t, true); else App.to(0, true); }
  async function go(href, { back = false, y = null } = {}) {
    const u = new URL(href, location.href); if (busy) { if (back) late = true; return; } busy = true; App.moving = true; R.classList.add('is-moving'); dock(); const next = info(u), page = get(u.href);
    try {
      if (!back) { keep(); await Promise.all([Lights.down(next), page]); } else App.glow(next[1], next[2], true);
      const html = await page; if (!put(html)) { location.href = u.href; return; }
      if (!back) history.pushState({ y: 0 }, '', u.href); Menu.shut(true); heading(false);
      land(u, null); App.start(); if (W.ScrollTrigger) ScrollTrigger.refresh(); land(u, y); App.entered = Date.now();
      D.dispatchEvent(new CustomEvent('page:in')); if (!back) await Lights.up();
      App.say(D.body.dataset.name); if (!back) $('#main').focus({ preventScroll: true });
    } catch (e) { location.href = u.href; return; } finally { R.classList.remove('is-dim'); busy = false; App.moving = false; R.classList.remove('is-moving'); dock(); /* Back was pressed while the lights were changing: catch up with the address bar */ if (late) { late = false; if (norm(location.pathname) !== cur) go(location.href, { back: true, y: history.state?.y ?? 0 }); } }
  }
  App.go = go;
  history.scrollRestoration = 'manual'; let st; addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { if (!busy) keep(); }, 120); }, { passive: true });
  D.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href); if (!same(u) || /\.(jpg|png|webp|svg|pdf|xml|txt)$/.test(u.pathname)) return;
    if (norm(u.pathname) === norm(location.pathname) && u.search === location.search) {
      e.preventDefault(); const t = u.hash && D.getElementById(decodeURIComponent(u.hash.slice(1))); Menu.shut(); if (u.hash && t) { if (u.hash !== location.hash) { keep(); history.pushState({ y: 0 }, '', u.hash); } App.toEl(t); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } else App.to(0); return;
    }
    if (calm || !g || !S.pages) return; e.preventDefault(); go(u.href);
  });
  addEventListener('popstate', e => { const u = new URL(location.href), here = norm(u.pathname) === cur; if (App.viewer?.(e) && here) return; if (calm) { location.reload(); return; } if (here) { land(u, e.state?.y); return; } go(u.href, { back: true, y: e.state?.y ?? 0 }); });
  let cur = norm(location.pathname); D.addEventListener('page:in', () => { cur = norm(location.pathname); });
  const warm = e => { const a = e.target.closest?.('a[href]'); if (!a || a.target || calm) return; const u = new URL(a.href, location.href); if (same(u) && norm(u.pathname) !== norm(location.pathname) && /(\.html|\/)$/.test(u.pathname)) get(u.href); };
  D.addEventListener('pointerover', warm, { passive: true }); D.addEventListener('touchstart', warm, { passive: true });

  /* ---------- header: one line, always there. In low windows it hides on the way down ---------- */
  const bar = $('#bar'); let last = 0, held = 0, down = false; R.classList.add('bar-down');
  const heading = v => { down = v; const hide = v && !tall.matches; bar.classList.toggle('is-up', hide); R.classList.toggle('bar-down', !hide); }; tall.addEventListener('change', () => heading(down));
  /* a script moves the page and the header should stay out of it: the filter on Work keeps its place while the photos change */
  App.tuck = () => { held = performance.now() + 400; heading(true); };
  addEventListener('scroll', () => { const y = W.scrollY, d = y - last; if (performance.now() < held) { last = y; dock(); return; } if (Math.abs(d) < 6) return; const go = d > 0 && y > 120 && !Menu.open && !busy && !bar.contains(D.activeElement?.matches(':focus-visible') ? D.activeElement : null); heading(go); last = y; dock(); }, { passive: true });

  /* ---------- menu ---------- */
  const menu = $('#menu'), mb = $('.bar__menu'); let mt;
  const Menu = {
    open: false,
    show(key) { clearTimeout(mt); Menu.open = true; menu.hidden = false; menu.getBoundingClientRect(); R.classList.add('menu-on'); mb.setAttribute('aria-expanded', 'true'); $('.bar__menu-t').textContent = 'Close'; D.body.style.overflow = 'hidden'; $('#main').inert = true; $('#foot').inert = true; dock(); if (key) $('.menu__link').focus(); },
    shut(now) { if (!Menu.open) return; Menu.open = false; R.classList.remove('menu-on'); menu.classList.remove('is-going'); $('.is-tap', menu)?.classList.remove('is-tap'); mb.setAttribute('aria-expanded', 'false'); $('.bar__menu-t').textContent = 'Menu'; D.body.style.overflow = ''; $('#main').inert = false; $('#foot').inert = false; const end = () => { menu.hidden = true; dock(); }; clearTimeout(mt); if (now || calm) end(); else mt = setTimeout(end, 320); }
  };
  mb.addEventListener('click', e => Menu.open ? Menu.shut() : Menu.show(e.detail === 0));
  menu.addEventListener('click', e => { const a = e.target.closest('.menu__link'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; $('.is-tap', menu)?.classList.remove('is-tap'); a.classList.add('is-tap'); menu.classList.add('is-going'); });
  D.addEventListener('keydown', e => { if (!Menu.open) return; if (e.key === 'Escape') { Menu.shut(); mb.focus(); } if (e.key === 'Tab') { const l = [mb, ...$$('a', menu)], i = l.indexOf(D.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus(); } });
  matchMedia('(min-width:940px)').addEventListener('change', () => Menu.shut(true));

  /* ---------- sticky phone button: comes on the way up. Hidden near the footer, on forms, during transitions ---------- */
  const dk = $('#dock'); let blocked = new Set(), dio; dk.hidden = false;
  function dock() { dk.classList.toggle('is-on', W.scrollY > innerHeight * .7 && !down && !blocked.size && !Menu.open && !App.moving); }
  App.dock = dock;
  App.page(main => { blocked = new Set(); dio?.disconnect(); const pack = D.body.dataset.page === 'preview-pack', a = $('.dock__a', dk); a.href = pack ? 'index.html' : 'inquire.html'; $('.dock__t', dk).textContent = pack ? 'Open the site' : 'Write your DM'; if (D.body.dataset.page === 'inquire') blocked.add('page'); dio = new IntersectionObserver(l => { l.forEach(e => e.isIntersecting ? blocked.add(e.target) : blocked.delete(e.target)); dock(); }, { rootMargin: '0px 0px -8% 0px' }); [$('#foot'), ...$$('.hero,.doors,.acc,.cmp,.fnstack,[data-dm],[data-plan],[data-brief],[data-quiz],.closer,.city', main)].forEach(el => dio.observe(el)); dock(); });

  /* ---------- ?notes=1: a caption that follows the page and explains it ---------- */
  const TOUR = W.SWP?.tour || [], ALL = TOUR.reduce((a, t) => a + t[1], 0); let back = false;
  let on; try { if (/[?&]notes=1/.test(location.search)) sessionStorage.swpNotes = 1; on = sessionStorage.swpNotes; } catch (e) { on = /[?&]notes=1/.test(location.search); }
  App.page(main => {
    if (/[?&]notes=1/.test(location.search)) { on = 1; try { sessionStorage.swpNotes = 1; } catch (e) {} } if (!on) return; const els = $$('[data-note]', main); if (!els.length) return; R.classList.add('noting');
    const box = D.createElement('aside'); box.className = 'notes'; box.setAttribute('aria-label', 'Notes from Code Bunny'); box.innerHTML = '<p class="notes__k"><span></span></p><p class="notes__t" aria-live="polite"></p><p class="notes__b"><button type="button" data-n="-1">Back</button><button type="button" data-n="1">Next</button><span class="notes__c" aria-hidden="true"></span><button type="button" class="notes__off">' + (innerWidth < 900 ? 'Hide notes' : 'Turn notes off') + '</button></p>'; D.body.append(box);
    /* one running count over the whole tour. The pages and how many notes each one has come from the build */
    const [prev, next] = $$('[data-n]', box), at = TOUR.findIndex(t => t[0] === D.body.dataset.page + '.html'), base = TOUR.slice(0, Math.max(at, 0)).reduce((a, t) => a + t[1], 0), before = TOUR[at - 1]?.[0], after = TOUR[at + 1]?.[0] || 'preview-pack.html', first = back ? els.length - 1 : 0; back = false;
    const leave = to => { if (calm || !g) location.href = to; else go(to); };
    let i = -1; const set = n => { if (n === i) return; i = n; const c = `${base + i + 1} of ${ALL}`; $('.notes__k span', box).textContent = `${D.body.dataset.name}, note ${c}`; $('.notes__c', box).textContent = c; $('.notes__t', box).textContent = els[i].dataset.note; prev.disabled = !i && !before; next.textContent = base + i + 1 === ALL ? 'Finish' : 'Next'; corner(els[i]); };
    /* where to stop so the thing being explained is in view: above the note on a phone, beside it on a laptop */
    const wide = () => innerWidth >= 900, aim = el => (!wide() && ((el.dataset.see && $(el.dataset.see, el)) || $('.wrap', el))) || el;
    const low = () => els[0].getBoundingClientRect().top + W.scrollY > innerHeight * .55, gap = () => wide() ? 40 : 30, above = el => { const q = el.dataset.over || (!wide() && el.dataset.overS), o = q && $(q, el); return o && o.offsetHeight + box.offsetHeight + gap() + 20 <= innerHeight ? o : null; }, stays = () => !low() && !above(els[0]) && (wide() || !els[0].dataset.see);
    const spot = el => {
      if (el === els[0] && stays()) return 0; const over = above(el); if (over) return Math.max(0, over.getBoundingClientRect().bottom + W.scrollY - innerHeight + box.offsetHeight + gap());
      const r = aim(el).getBoundingClientRect(), y = r.top + W.scrollY, room = innerHeight - (wide() ? 0 : box.offsetHeight + 24), pad = y - 20 < W.scrollY || y < innerHeight ? under() : 20; return Math.max(0, y - (r.height < room - pad ? Math.max(pad, (room - r.height) / 2) : pad));
    };
    /* on a laptop the note takes the bottom corner where it hides the fewest words and buttons. If it would hide some in both, and the top right has none, it goes there */
    const corner = el => {
      if (!wide()) { box.classList.remove('is-right', 'is-top'); return; } const dy = W.scrollY - spot(el), w = box.offsetWidth + 34, top = innerHeight - box.offsetHeight - 34, hit = [0, 0, 0], over = (q, a, b) => Math.max(0, Math.min(q.bottom + dy, b) - Math.max(q.top + dy, a)), add = (b, k, its, e) => { const s = e.closest('.rv:not(.in)') ? 30 : 0 /* still waiting to rise into place */, q = { left: b.left, right: b.right, top: b.top - s, bottom: b.bottom - s }, h = its ? over(q, top, innerHeight) : 0, x = Math.max(0, q.right - Math.max(q.left, innerWidth - w)); hit[0] += Math.max(0, Math.min(q.right, w) - q.left) * h * k; hit[1] += x * h * k; hit[2] += x * over(q, 78, 98 + box.offsetHeight) * k; };
      const t = D.createTreeWalker(main, NodeFilter.SHOW_TEXT), r = D.createRange(); for (let n; (n = t.nextNode());) { if (!n.data.trim() || !n.parentElement.checkVisibility?.()) continue; r.selectNodeContents(n); const its = el.contains(n); [...r.getClientRects()].forEach(q => add(q, 1, its, n.parentElement)); } $$('button,input,select,.btn', main).forEach(b => add(b.getBoundingClientRect(), $('img', b) ? .03 : 1.3, el.contains(b), b)); /* things to press come first, then words. Most photos are buttons too, those hardly count */ const up = Math.min(hit[0], hit[1]) > 2400 && hit[2] < 900; box.classList.toggle('is-top', up); box.classList.toggle('is-right', up || hit[1] < hit[0]);
    };
    let hold = first ? Date.now() + 2400 : 0; set(first); /* coming back: keep the last note while the new page settles */ if (first) setTimeout(() => { hold = Date.now() + 1300; App.to(spot(els[first])); }, 700);
    /* the first note of a page can be about something below the first screen: the page glides there, unless the visitor is already moving */
    const come = () => { if (!box.classList.contains('is-wait')) return; corner(els[i]); box.classList.remove('is-wait'); }; if (!first && !stays() && spot(els[0]) > 24 && W.scrollY < 7) box.classList.add('is-wait'); /* the note shows up once the page has moved, so it never sits on top of what it explains */
    const glide = setTimeout(() => { come(); if (first || stays() || W.scrollY > 6 || i) return; const y = spot(els[0]); if (y > 24) { hold = Date.now() + 1300; App.to(y); } }, 900), stay = () => { clearTimeout(glide); come(); }; ['touchstart', 'wheel', 'keydown'].forEach(k => addEventListener(k, stay, { once: true, passive: true }));
    const look = () => { if (Date.now() < hold) return; let n = 0; els.forEach((el, k) => { if (el.getBoundingClientRect().top < innerHeight * .55) n = k; }); set(n); }; addEventListener('scroll', look, { passive: true });
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b === next && i === els.length - 1) leave(after); else if (b === prev && !i) { back = true; leave(before); } else if (b.dataset.n) { stay(); const n = App.clamp(i + +b.dataset.n, 0, els.length - 1); hold = Date.now() + 1300; set(n); App.to(spot(els[n])); } else { try { delete sessionStorage.swpNotes; } catch (x) {} on = false; end(); } });
    const end = () => { stay(); removeEventListener('scroll', look); box.remove(); R.classList.remove('noting'); }; return end;
  });

  /* ---------- go ---------- */
  D.addEventListener('DOMContentLoaded', () => { App.start(); D.dispatchEvent(new CustomEvent('app:ready')); const y = history.state?.y; const nav = performance.getEntriesByType?.('navigation')[0]; if (location.hash || (y && nav && nav.type !== 'navigate')) requestAnimationFrame(() => { land(new URL(location.href), location.hash && !(y && nav?.type !== 'navigate') ? null : y); }); });
  addEventListener('load', () => { if (W.ScrollTrigger) ScrollTrigger.refresh(); dock(); });
  addEventListener('pageshow', e => { if (e.persisted) { R.classList.remove('is-dim', 'is-moving'); busy = false; App.moving = false; } });
})();
