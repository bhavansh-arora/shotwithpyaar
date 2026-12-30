/* Tools: DM writer, function planner, quiz, brand brief, gallery, photo viewer, before/after slider, moving phone, message threads.
   Answers are kept in this browser only (localStorage) so they follow the visitor to the inquiry. Nothing is sent anywhere. */
(function () {
  const App = window.App, { $, $$, calm } = App, S = window.SWP, D = document, KEY = 'swp-plan', TYPES = Object.fromEntries(S.types);
  const blank = () => ({ type: '', at: '', city: '', date: '', nodate: false, hours: 0, cover: '', quiz: '', note: '', fns: [], brief: null });
  let plan = blank(); try { plan = { ...plan, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {} if (!(plan.type in TYPES)) plan.type = '';
  const subs = new Set(), save = patch => { Object.assign(plan, patch); try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch (e) {} subs.forEach(f => f()); count(); };
  const FN = Object.fromEntries(S.functions.map(f => [f.id, f])); FN.other = { id: 'other', name: 'Another function', bg: '#ffffff' };
  const COVER = { photo: 'photography', content: 'content creation', both: 'both' };
  const day = d => { if (!d) return ''; const [y, m, n] = d.split('-').map(Number); return new Date(y, m - 1, n).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }); };
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), today = () => iso(new Date()), late = d => !!d && d < today(), good = d => d && !late(d) ? d : '';
  const hrs = n => n === 1 ? '1 hour' : n + ' hours', cap = s => s.charAt(0).toUpperCase() + s.slice(1), many = n => `${n} function${n > 1 ? 's' : ''}`;

  /* the type of event decides what the message is about. A function plan and a brand brief can both be saved, only the one that fits is used, so nothing is ever deleted behind the visitor's back */
  const wed = t => !t || TYPES[t] === 'Weddings', biz = t => /^(Rest|Brand)/.test(TYPES[t] || ''), live = () => wed(plan.type) ? plan.fns : [];
  /* photo or content: what was picked for this message counts first, then what the quiz said. A shop brief keeps its own answer, so it never ends up in a wedding message */
  const shop = () => biz(plan.type) && !!plan.brief, chosen = () => (shop() ? plan.brief.cover : plan.cover) || plan.quiz, choose = v => ({ ...(shop() ? { brief: { ...plan.brief, cover: v } } : { cover: v }), ...(v ? {} : { quiz: '' }) });

  /* a brief says who they are, and that goes with one type of shoot */
  const TYPE = { Restaurant: 'a restaurant shoot', 'Café': 'a café shoot', 'Product brand': 'a product shoot', 'Host of an event': 'a business event' }, typeOf = who => TYPE[who] || 'a brand shoot';

  /* everything the message and the form need, worked out in one place. Dates that have passed never travel */
  function sum() {
    const f = live().map(x => ({ ...x, date: good(x.date) })), uniq = [...new Set(f.map(x => x.date).filter(Boolean))].sort(), kinds = f.map(x => x.cover || chosen()), covers = [...new Set(kinds.filter(Boolean))];
    /* a date and hours typed for the wedding still count after its functions are added, until the functions have their own */
    const own = !f.length || wed(plan.at), typed = own ? good(plan.date) : '', h = f.reduce((a, x) => a + (x.hours || 0), 0);
    const o = { fns: f, type: plan.type || (f.length ? 'a wedding' : ''), city: plan.city.trim(), note: plan.note.trim(), brief: biz(plan.type) ? plan.brief : null, around: f.length > 0 && !uniq.length && !!typed, mixed: covers.length > 1 || (covers.length > 0 && kinds.includes('')) };
    o.hours = h || (own ? plan.hours : 0); o.dates = uniq.length > 2 ? `${day(uniq[0])} to ${day(uniq.at(-1))}` : uniq.length ? uniq.map(day).join(' and ') : typed ? (f.length > 1 ? 'around ' : '') + day(typed) : '';
    if (!o.dates && plan.nodate) o.dates = 'not set yet'; o.cover = covers.length > 1 ? 'both' : f.length ? covers[0] || '' : chosen(); return o;
  }
  const line = (x, c) => `• ${FN[x.id].name}${[day(good(x.date)), x.hours ? 'about ' + hrs(x.hours) : '', c ? { ...COVER, both: 'photo and content', open: 'photo or content not decided yet' }[c] : ''].filter(Boolean).map((t, i) => (i ? ', ' : ': ') + t).join('')}`;
  function details(o) {
    const L = []; if (o.fns.length) L.push('Our functions:\n' + o.fns.map(x => line(x, o.mixed && (x.cover || chosen() || 'open'))).join('\n'));
    if (o.brief) L.push([o.brief.see?.length ? 'People should see: ' + o.brief.see.map(s => s.toLowerCase()).join(', ') : '', o.brief.live?.length ? 'It will live on: ' + o.brief.live.join(', ') : ''].filter(Boolean).join('\n'));
    if (o.note) L.push(o.note); return L.filter(Boolean);
  }
  function compose() {
    const o = sum(), place = o.city ? ' in ' + o.city : ''; let hi = `Hi! I’d love to book you${place} 💜`;
    if (o.brief?.who && typeOf(o.brief.who) === o.type) hi = (o.brief.who.startsWith('Host') ? `Hi! I’m hosting an event${place}` : `Hi! I run a ${o.brief.who.toLowerCase()}${place}`) + ' and I’d love to work with you 💜'; else if (o.type) hi = `Hi! I’m planning ${o.type}${place} and I’d love to ${biz(o.type) ? 'work with you' : 'have you there'} 💜`;
    const got = [o.dates, o.cover && COVER[o.cover], o.type && cap(o.type.replace(/^(an?|one) /, '')), o.hours], some = got.some(Boolean) || !!o.note || !!o.city;
    /* the four details are always there, because the client asks for all four. Open ones say so, and an empty form gives the four questions to fill in the chat */
    const must = ['Date(s)', some ? 'Photo or content' : 'Photography, content creation, or both', 'Type of event', 'Estimated hours'].map((q, i) => q + ':' + (got[i] ? ' ' + got[i] : !some ? '' : i ? ' not sure yet' : ' not set yet')).join('\n');
    return { o, empty: !some, text: [hi, must, ...details(o)].filter(Boolean).join('\n\n') };
  }
  function formUrl() {
    const { o } = compose(), q = { whatAre: { photo: 'Photography', content: 'Content Creation', both: 'Content Creation,Photography' }[o.cover], shootType: TYPES[o.type], datesOf: o.dates, hoursOf: o.hours ? String(o.hours) : '', location: o.city, pleaseShare: details(o).join('\n\n'), howDid: 'Website' };
    return S.links.form + '?' + Object.entries(q).filter(([, v]) => v).map(([k, v]) => k + '=' + encodeURIComponent(v).replace(/%2C/g, ',').replace(/%2F/g, '/')).join('&');
  }
  const copy = t => { const old = () => { const a = D.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; D.body.append(a); a.select(); let ok = false; try { ok = D.execCommand('copy'); } catch (e) {} a.remove(); return ok; }; return navigator.clipboard?.writeText ? navigator.clipboard.writeText(t).then(() => true, old) : Promise.resolve(old()); };
  const swapText = (b, t) => { const s = $('span', b); s.dataset.was ??= s.textContent; s.textContent = t; clearTimeout(b._t); b._t = setTimeout(() => { s.textContent = s.dataset.was; }, 6000); };
  App.plan = { get: () => plan, compose, formUrl, save };

  /* hearts burst out of whatever was just added */
  function burst(el) { if (calm || !window.gsap) return; const r = el.getBoundingClientRect(), css = getComputedStyle(el), c1 = css.getPropertyValue('--c').trim() || css.getPropertyValue('--g1').trim(), c2 = css.getPropertyValue('--g2').trim(); for (let i = 0; i < 9; i++) { const h = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); h.setAttribute('viewBox', '244 177 436 402'); h.innerHTML = `<path d="${S.heart}"/>`; const s = 12 + Math.random() * 18; h.style.cssText = `position:fixed;z-index:95;pointer-events:none;width:${s}px;left:${r.right - 36}px;top:${r.top + r.height / 2 - s / 2}px;fill:${['#fff', c2, c1][i % 3]};overflow:visible`; D.body.append(h); const a = -Math.PI * (.12 + .76 * i / 8); gsap.to(h, { x: Math.cos(a) * (60 + Math.random() * 70), y: Math.sin(a) * (70 + Math.random() * 70), rotate: Math.random() * 90 - 45, duration: .55, ease: 'power3.out' }); gsap.to(h, { opacity: 0, y: '+=40', duration: .35, delay: .42, onComplete: () => h.remove() }); } }

  function count() { const n = $('.dock__n'), k = live().length; if (!n) return; n.hidden = !k; n.textContent = k ? many(k) : ''; }
  D.addEventListener('app:ready', count);

  /* Instagram, Threads, Facebook and TikTok open links in their own browser, where a new window can be ignored: use the same one there */
  const inApp = /Instagram|Barcelona|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Snapchat|Pinterest/i.test(navigator.userAgent), out = u => { if (inApp) location.href = u; else window.open(u, '_blank', 'noopener'); };

  /* both send buttons, wherever they are. With nothing filled in, the four questions are copied, and the page shows them in place of the example */
  let asked = false;
  D.addEventListener('click', e => {
    const b = e.target.closest('[data-send]'); if (!b) return;
    if (b.dataset.send === 'form') { out(formUrl()); return; }
    const { text, empty } = compose(); if (empty) { asked = true; subs.forEach(f => f()); }
    copy(text).then(ok => { swapText(b, ok ? empty ? 'Copied. Fill in the blanks' : 'Copied. Paste it in the chat' : 'Opening Instagram'); App.say(ok ? empty ? 'Four questions are copied. Paste them into the Instagram chat and fill them in.' : 'Your message is copied. Paste it into the Instagram chat.' : 'Instagram is opening.'); if (inApp) setTimeout(out, 1100, S.links.dm); }); if (!inApp) out(S.links.dm);
  });

  /* a button that already says what someone is after (the type of party, photo or content) puts it in the message on the way to the inquiry. "type?" only fills an empty answer */
  D.addEventListener('click', e => {
    const a = e.target.closest('[data-set]'); if (!a) return; const [k, v] = a.dataset.set.split(':');
    if (k === 'cover') save({ ...choose(v), ...(live().length ? { fns: plan.fns.map(x => ({ ...x, cover: v })) } : {}) }); else if (k === 'type' || !plan.type) save({ type: v, at: v });
  }, true);
  /* the date on the last card of the weddings page goes into the message. Once the functions have dates of their own, those are used and the box goes away */
  App.page(main => {
    const f = $('[data-save]', main); if (!f) return; const d = $('input', f), box = d.closest('.fld'), warn = $('[data-late]', f.parentNode); let w; d.min = today();
    const draw = () => { const v = !plan.at || wed(plan.at) ? plan.date : ''; if (d.value !== v) d.value = v; ask(d); box.hidden = plan.fns.some(x => good(x.date)); clearTimeout(w); if (box.hidden || !late(v)) warn.hidden = true; else w = setTimeout(() => { warn.hidden = false; }, 700); };
    d.addEventListener('input', () => save({ date: d.value, nodate: false, ...(wed(plan.type) ? { at: plan.type } : { type: 'a wedding', at: 'a wedding' }) })); subs.add(draw); draw(); return () => { subs.delete(draw); clearTimeout(w); };
  });

  /* ---------- wedding functions: one list, edited in the planner and in the DM writer ---------- */
  const ORDER = [...S.functions.map(f => f.id), 'other'], has = id => plan.fns.some(x => x.id === id);
  function toggle(id) {
    const on = !has(id), fns = (on ? [...plan.fns, { id, date: '', hours: 0, cover: plan.fns.at(-1)?.cover || '' }] : plan.fns.filter(x => x.id !== id)).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
    /* adding a function means the message is about a wedding again, whatever was picked before */
    save({ fns, ...(on && plan.type && plan.type !== 'a wedding' && (!wed(plan.type) || fns.length > 1) ? { type: 'a wedding' } : {}) }); return on;
  }
  /* an empty date box shows its question instead of the browser's own placeholder */
  const ask = d => d.closest('.ask')?.classList.toggle('is-empty', !d.value && !d.validity.badInput);
  ['input', 'change', 'focusout'].forEach(n => document.addEventListener(n, e => { if (e.target.type === 'date') ask(e.target); }));
  function rows(list, full) {
    let shown = ''; const upd = (id, p) => save({ fns: plan.fns.map(x => x.id === id ? { ...x, ...p } : x) });
    list.addEventListener('click', e => { const r = e.target.closest('.plan__row'), h = e.target.closest('[data-h]'); if (!r) return; if (e.target.closest('.plan__rm')) { /* the row goes away, so the keyboard moves to the next row, or back to the function it came from */ const id = r.dataset.id, nx = (r.nextElementSibling || r.previousElementSibling)?.dataset.id; toggle(id); (nx ? $(`[data-id="${nx}"] .plan__rm`, list) : $(`.pick[data-fn="${id}"]`))?.focus({ preventScroll: true }); } else if (h) upd(r.dataset.id, { hours: App.clamp((plan.fns.find(x => x.id === r.dataset.id).hours || 0) + +h.dataset.h, 0, 16) }); });
    list.addEventListener('change', e => { const r = e.target.closest('.plan__row'); if (r) upd(r.dataset.id, e.target.matches('select') ? { cover: e.target.value } : { date: e.target.value }); });
    return fns => {
      const key = fns.map(x => x.id).join();
      if (key !== shown) { const prev = new Set(shown.split(',')), tg = full ? 'h3' : 'p'; shown = key; list.innerHTML = fns.map(x => { const n = FN[x.id].name; return `<li class="plan__row" data-id="${x.id}" style="--c:${FN[x.id].bg}"><${tg} class="h plan__name">${n}</${tg}>${full ? `<button type="button" class="plan__rm" aria-label="Remove ${n}"></button>` : ''}<div class="plan__f"><label class="fld fld--d ask is-empty" data-ask="Date?"><span class="sr">${n} date</span><input type="date" min="${today()}" value="${x.date}"></label><span class="step" role="group" aria-label="${n} hours"><button type="button" class="step__b" data-h="-1" aria-label="One hour less">−</button><output class="step__o"></output><button type="button" class="step__b" data-h="1" aria-label="One hour more">+</button></span>${full ? `<label class="fld fld--c"><span class="sr">${n}: photo or content</span><select><option value="">Photo or content?</option><option value="photo">Photography</option><option value="content">Content creation</option><option value="both">Both</option></select></label>` : ''}</div><p class="late" hidden>That date has already passed.</p></li>`; }).join(''); if (window.gsap && !calm) $$('.plan__row', list).filter(r => !prev.has(r.dataset.id)).forEach(r => gsap.from(r, { opacity: 0, x: -24, duration: .4, ease: 'power3.out', clearProps: 'transform,opacity' })); if (window.ScrollTrigger) { clearTimeout(list._r); list._r = setTimeout(() => ScrollTrigger.refresh(), 200); } }
      fns.forEach(x => { const r = $(`[data-id="${x.id}"]`, list), d = $('input', r); $('output', r).textContent = x.hours ? hrs(x.hours) : 'Hours?'; if (full) $('select', r).value = x.cover; if (d.value !== x.date) d.value = x.date; ask(d); $('.late', r).hidden = !late(x.date); });
    };
  }

  /* ---------- DM writer ---------- */
  /* the city field is as wide as the city. Browsers that can't do that by themselves get the width measured */
  const GROWS = window.CSS?.supports?.('field-sizing', 'content'), pen = D.createElement('canvas').getContext('2d'), wide = el => { const c = getComputedStyle(el); pen.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; return pen.measureText(el.value).width + el.value.length * (parseFloat(c.letterSpacing) || 0); };
  App.page(main => {
    const box = $('[data-dm]', main); if (!box) return; const f = $('form', box), msg = $('.dm__msg', box), eg = $('.dm__eg', box), { type, city, date, cover, note } = f.elements, hours = $('.dm__line output', f), when = $('.dm__when', f), fnsEl = $('.dm__fns', f), list = $('.dm__list', f), drawRows = rows(list), warn = $('[data-late]', f), nodate = $('[data-nodate]', f), more = $('[data-more]', f), back = $('[data-wed]', f), reset = $('[data-reset]', f);
    date.min = today(); const d = new Date(); d.setDate(d.getDate() + 170); d.setDate(d.getDate() + 6 - d.getDay());
    const sample = `Hi! I’m planning a wedding in Chicago and I’d love to have you there 💜\n\nDate(s): ${day(iso(d))}\nPhoto or content: both\nType of event: Wedding\nEstimated hours: 6`;
    function draw() {
      const { o, empty, text } = compose(), n = o.fns.length, kept = plan.fns.length && !n; [[type, o.type], [city, plan.city], [date, plan.date], [cover, o.cover], [note, plan.note]].forEach(([el, v]) => { if (el.value !== v) el.value = v; });
      [type, city, date, cover].forEach(el => el.closest('.blank').classList.toggle('is-set', !!el.value && !(el === date && late(el.value)))); ask(date); hours.textContent = plan.hours || '?'; $('.dm__hrs', f).textContent = plan.hours === 1 ? 'hour' : 'hours'; if (!GROWS) city.style.width = city.value ? `calc(${Math.ceil(wide(city))}px + 1em)` : ''; hours.closest('.step').classList.toggle('is-set', !!plan.hours);
      when.hidden = n > 0; fnsEl.hidden = list.hidden = !n; drawRows(o.fns.map(x => plan.fns.find(y => y.id === x.id))); if (n) fnsEl.textContent = `. We’re having ${n === 1 ? 'a ' + FN[o.fns[0].id].name.toLowerCase() : n + ' functions'}${o.around ? (n === 1 ? ' on ' : ' ') + o.dates : ''}${o.hours ? ', about ' + hrs(o.hours) + ' in total' : ''}.`;
      /* a year being typed passes through 0002 and 0020, so the warning waits a moment */
      clearTimeout(f._w); const bad = !n && late(plan.date); if (!bad) warn.hidden = true; else f._w = setTimeout(() => { warn.hidden = false; }, 700);
      nodate.hidden = n > 0 || !!plan.date; nodate.textContent = plan.nodate ? 'I do have a date' : 'I don’t have a date yet'; $('.blank--date', f).style.opacity = plan.nodate ? .4 : '';
      more.hidden = !wed(o.type); more.textContent = n ? 'Change your functions' : 'More than one function? Plan them all'; back.hidden = !kept; back.textContent = kept ? `Go back to your wedding (${many(plan.fns.length)})` : ''; reset.hidden = empty;
      const demo = empty && !asked; msg.textContent = demo ? sample : text; msg.classList.toggle('is-eg', demo); eg.hidden = !demo; [['date', o.dates], ['cover', o.cover], ['type', o.type], ['hours', o.hours]].forEach(([k, v]) => $(`[data-tick=${k}]`, box).classList.toggle('is-on', !!v));
    }
    f.addEventListener('input', e => { const { name, value } = e.target; if (!name) return; if (name === 'date') save({ date: value, nodate: false, at: plan.type }); else if (name === 'type') save({ type: value, at: value }); else if (name === 'cover') save({ ...choose(value), ...(live().length ? { fns: plan.fns.map(x => ({ ...x, cover: value })) } : {}) }); else save({ [name]: value }); });
    f.addEventListener('click', e => { const s = e.target.closest('[data-step]'); if (s) save({ hours: App.clamp(plan.hours + +s.dataset.step, 0, 16), at: plan.type }); if (e.target.closest('[data-nodate]')) save({ nodate: !plan.nodate }); if (e.target.closest('[data-wed]')) save({ type: 'a wedding' }); if (e.target.closest('[data-reset]')) { asked = false; save(blank()); type.focus(); } });
    subs.add(draw); draw(); return () => { subs.delete(draw); clearTimeout(f._w); };
  });

  /* ---------- planner ---------- */
  App.page(main => {
    const adds = $$('[data-add]', main), box = $('[data-plan]', main); if (!adds.length && !box) return; const drawRows = box && rows($('.plan__list', box), true);
    adds.forEach(b => b.addEventListener('click', () => { const on = toggle(b.dataset.add); if (on) burst(b); App.say(`${FN[b.dataset.add].name} ${on ? 'added to' : 'removed from'} your plan`); }));
    function draw() {
      adds.forEach(b => { const on = has(b.dataset.add); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'In my plan' : 'Add to my plan'; }); if (!box) return;
      $$('[data-fn]', box).forEach(b => b.setAttribute('aria-pressed', has(b.dataset.fn))); drawRows(plan.fns);
      const n = plan.fns.length, days = new Set(plan.fns.map(x => good(x.date)).filter(Boolean)).size, h = plan.fns.reduce((a, x) => a + (x.hours || 0), 0); $('.plan__empty', box).hidden = n > 0; $('.plan__sum', box).hidden = !n; $('.plan__tot', box).textContent = [many(n), days ? `${days} day${days > 1 ? 's' : ''}` : '', h ? `about ${hrs(h)}` : ''].filter(Boolean).join(', ') + '.';
    }
    if (box) box.addEventListener('click', e => { const t = e.target, p = t.closest('[data-fn]'); if (p) { if (toggle(p.dataset.fn)) burst(p); } else if (t.closest('[data-clear]')) { save({ fns: [] }); $('.pick', box)?.focus({ preventScroll: true }); } else if (t.closest('[data-share]')) share(t.closest('[data-share]')); else if (t.closest('a[href="inquire.html"]') && !wed(plan.type)) save({ type: 'a wedding' }); });
    function share(b) { const h = plan.fns.reduce((a, x) => a + (x.hours || 0), 0), t = `Here’s the plan so far 💜\n\n${plan.fns.map(x => line(x, x.cover)).join('\n')}${h ? `\n\nAbout ${hrs(h)} in total.` : ''}\n\nPhotos and content by @shotwithpyaar. What do you think?`; if (navigator.share && App.touch) navigator.share({ text: t }).catch(() => {}); else copy(t).then(ok => { swapText(b, ok ? 'Copied. Paste it to mom' : 'Couldn’t copy, sorry'); App.say(ok ? 'Plan copied' : 'Could not copy'); }); }
    subs.add(draw); draw(); return () => subs.delete(draw);
  });

  /* ---------- photo or content quiz: the reasons come from the client's own pinned post ---------- */
  const WHY = [
    ['You want it the very next day, and content is delivered next day.', 'You want it polished. Photos are high res, polished, and edited.', 'You want some now and the rest later: content next day, edited photos after.'],
    ['It’s for reels, TikTok and stories, which is what content is made for.', 'Frames, prints and albums need a professional camera.', 'Websites look their best with high res photos.', 'It’s going everywhere, so you’ll want both kinds.'],
    ['You’d replay the noise and the laughing. That’s behind the scenes.', 'You want the one still that feels timeless.', 'You couldn’t choose. Fair enough.'],
    ['You already have a photographer, so I’ll film everything in between.', '', 'Nobody else is shooting it, so let’s cover everything.'],
    ['', '', 'Portraits and graduations are made for framing.', 'Brands need clips that are fast and relatable.']
  ];
  const FILM = { c: 'Your videographer makes the film. I make the reels, delivered next day.', p: 'Your videographer has the film, so I’ll take the stills.', b: 'Your videographer has the film, so I’ll take the stills and the reels.' };
  const RES = { c: ['Content person.', 'Reels, TikToks and behind the scenes, shot on iPhone in 4K and delivered next day.', 'content'], p: ['Photo person.', 'A professional camera, polished edits, and moments that feel timeless.', 'photo'], b: ['Both person.', '“Your story deserves to be captured in every way 🩷”', 'both'] };
  /* the last answer says what the message is about. Something more exact that was picked earlier, like a baby shower or a café shoot, stays */
  const GOAL = [['a wedding', wed], ['a party', t => TYPES[t] === 'Events/Parties'], ['a portrait shoot', t => /shoot$/.test(TYPES[t] || '')], ['a brand shoot', biz]];
  App.page(main => {
    const q = $('[data-quiz]', main); if (!q) return; const sets = $$('.quiz__q', q), dots = $$('.quiz__dots li', q), res = $('.quiz__r', q), back = $('.quiz__back', q); let i = 0, ans = [];
    const goal = () => { const [t, fits] = GOAL[ans[4].o]; return plan.type && fits(plan.type) ? plan.type : t; };
    const pop = el => { if (window.gsap && !calm) gsap.from([...el.children].flatMap(c => c.matches('.quiz__o') ? [...c.children] : c), { opacity: 0, y: 22, duration: .4, ease: 'back.out(1.6)', stagger: .05, clearProps: 'all' }); };
    function show(n, focus) { i = n; sets.forEach((s, k) => { s.hidden = k !== n; }); res.hidden = n < sets.length; back.hidden = !n; dots.forEach((d, k) => d.classList.toggle('is-on', k < n)); if (n < sets.length) { pop(sets[n]); if (focus) $('button', sets[n]).focus({ preventScroll: true }); } else end(); }
    function end() {
      const s = { c: 0, p: 0, b: 0 }; ans.forEach(a => { const [k, v] = a.code; if (k in s) s[k] += +v; }); let r = s.b >= 3 || Math.abs(s.c - s.p) <= 1 ? 'b' : s.c > s.p ? 'c' : 'p';
      /* someone who already has a photographer needs content, whatever else they picked. A videographer only tips the scale: a wedding film and next day reels are different things */
      const who = ans[3].o; if (who === 0) r = 'c'; const [t, w, cover] = RES[r], reason = a => a.q === 3 && a.o === 1 ? FILM[r] : WHY[a.q][a.o];
      let why = ans.filter(a => reason(a) && (r === 'b' || a.code[0] === r || (a.q === 3 && who < 2))); if (who < 2) why = [...why.filter(a => a.q === 3), ...why.filter(a => a.q !== 3)];
      $('.quiz__t', q).textContent = t; $('.quiz__w', q).textContent = w; $('.quiz__l', q).innerHTML = why.slice(0, 3).map(a => `<li>${reason(a)}</li>`).join(''); $('.quiz__l', q).className = 'quiz__l hearts'; save({ quiz: cover, ...(!plan.type && !plan.fns.length ? { type: goal() } : {}) }); pop(res); burst($('.quiz__t', q)); res.focus({ preventScroll: true }); App.say(`You’re a ${t} ${w}`);
    }
    q.addEventListener('click', e => { if (e.target.closest('.quiz__r a[href="inquire.html"]')) { const quiz = plan.quiz, type = goal(), mine = biz(type) && plan.brief, own = !wed(type) || new Set(plan.fns.map(x => x.cover)).size > 1; /* an earlier pick gives way to the quiz, unless functions were given different answers one by one */ return save({ type, quiz, ...(mine ? { brief: { ...plan.brief, cover: '' } } : { cover: '' }), ...(own ? {} : { fns: plan.fns.map(x => ({ ...x, cover: '' })) }) }); } const o = e.target.closest('.opt'); if (o) { ans[i] = { q: i, o: [...o.parentNode.children].indexOf(o), code: o.dataset.s }; show(i + 1, e.detail === 0); } else if (e.target.closest('.quiz__back')) show(i - 1); else if (e.target.closest('[data-again]')) { ans = []; show(0); } });
  });

  /* ---------- brand brief ---------- */
  App.page(main => {
    const b = $('[data-brief]', main); if (!b) return; const pick = { who: [], see: [], live: [] }, opts = $$('.chip', b).map(c => c.dataset.v), old = plan.brief || {}, keep = l => (l || []).filter(v => opts.includes(v));
    pick.who = keep([old.who]); pick.see = keep(old.see); pick.live = keep(old.live);
    const NOUN = { 'Product brand': 'your brand', 'Host of an event': 'your event' };
    function draw(first) {
      $$('.chip', b).forEach(c => c.setAttribute('aria-pressed', pick[c.closest('[data-g]').dataset.g].includes(c.dataset.v))); const any = pick.who.length + pick.see.length + pick.live.length, reel = pick.live.includes('Reels and TikTok'), still = pick.live.some(x => x !== 'Reels and TikTok'), cover = reel && still ? 'both' : reel ? 'content' : still ? 'photo' : '';
      const who = pick.who[0], noun = who ? NOUN[who] || 'your ' + who.toLowerCase() : 'your business'; $('.brief__t', b).textContent = any ? { both: `Photos and content for ${noun}.`, content: `A content day for ${noun}.`, photo: `A photo shoot for ${noun}.`, '': `A shoot for ${noun}.` }[cover] : 'Pick a few and your brief appears here.';
      $('.brief__l', b).innerHTML = [pick.see.length && `<b>We’ll show:</b> ${pick.see.map(s => s.toLowerCase()).join(', ')}.`, reel && '<b>For reels and TikTok:</b> iPhone, in 4K, delivered next day.', still && `<b>For ${pick.live.filter(x => x !== 'Reels and TikTok').length > 1 ? 'your website, menus and prints' : pick.live.find(x => x !== 'Reels and TikTok').replace('Our', 'your').toLowerCase()}:</b> professional camera, high res and edited.`].filter(Boolean).map(t => `<li>${t}</li>`).join(''); $('.brief__go', b).hidden = !any; $('.brief__n', b).hidden = !any || !plan.fns.length;
      /* with everything un-tapped the message goes back to whatever it was about before */
      if (!first) save({ brief: any ? { who: who || '', see: pick.see, live: pick.live, cover } : null, type: any ? typeOf(who) : biz(plan.type) ? '' : plan.type });
    }
    b.addEventListener('click', e => { if (e.target.closest('a[href="inquire.html"]')) { const t = pick.who[0] || !biz(plan.type) ? typeOf(pick.who[0]) : plan.type; return t === plan.type ? null : save({ type: t }); } const c = e.target.closest('.chip'); if (!c) return; const g = c.closest('[data-g]'), l = pick[g.dataset.g], v = c.dataset.v, had = l.includes(v); if (g.dataset.multi === '1') had ? l.splice(l.indexOf(v), 1) : l.push(v); else l.splice(0, l.length, ...(had ? [] : [v])); draw(); }); draw(true);
  });

  /* ---------- the moving phone: one reel after another, the way people swipe them ---------- */
  App.page(main => {
    const all = $$('[data-feed]', main); if (!all.length || calm) return;
    const ends = all.map(f => {
      const s = $$('.feed__s', f), bars = $$('.feed__bar i', f), btn = $('.feed__pause', f); let i = 0, t = 0, seen = false, off = false;
      const wait = () => { clearTimeout(t); const go = seen && !off; f.classList.toggle('is-live', go); const v = $('video', s[i]); if (v) go ? v.play().catch(() => {}) : v.pause(); if (go) t = setTimeout(next, v && v.duration ? Math.min(v.duration, 9) * 1000 : 2800); };
      function next() {
        if (D.hidden || App.moving) return wait(); const was = i, v = $('video', s[was]); i = (i + 1) % s.length; const n = s[i]; if (v) { v.pause(); v.currentTime = 0; }
        s.forEach((x, k) => { if (k !== was && k !== i) x.classList.remove('is-past'); }); n.classList.remove('is-past'); n.getBoundingClientRect();
        s[was].classList.add('is-past'); s[was].classList.remove('is-on'); n.classList.add('is-on'); s.forEach((x, k) => { if (k === i) { x.removeAttribute('tabindex'); x.removeAttribute('aria-hidden'); } else { x.tabIndex = -1; x.setAttribute('aria-hidden', 'true'); } });
        bars.forEach((x, k) => { x.classList.toggle('is-done', k < i); x.classList.toggle('is-on', k === i); }); wait();
      }
      btn.addEventListener('click', () => { off = !off; btn.setAttribute('aria-pressed', off); btn.setAttribute('aria-label', off ? 'Play the reels' : 'Pause the reels'); f.classList.toggle('is-off', off); wait(); });
      const io = new IntersectionObserver(l => { seen = l.at(-1).isIntersecting; if (seen) $$('img', f).forEach(x => { x.loading = 'eager'; }); wait(); }, { threshold: .25 }); io.observe(f); return () => { clearTimeout(t); io.disconnect(); };
    }); return () => ends.forEach(e => e());
  });

  /* ---------- two cameras slider: drag anywhere, or use the arrow keys ---------- */
  App.page(main => $$('[data-cmp]', main).forEach(c => {
    const r = $('.cmp__r', c), tags = $$('.cmp__t', c); let cw = 0, need = [0, 0]; const size = () => { cw = c.clientWidth; need = tags.map(t => t.offsetWidth + 30); };
    const set = v => { v = App.clamp(v, 4, 96); r.value = v; c.style.setProperty('--p', v + '%'); [v, 100 - v].forEach((side, i) => tags[i].classList.toggle('is-cut', side / 100 * cw < need[i])); }; c._set = set; new ResizeObserver(() => { size(); set(+r.value); }).observe(c); let down = false; const at = e => { const b = c.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 100); };
    c.addEventListener('pointerdown', e => { if (e.button) return; c._touched = true; down = true; c.setPointerCapture(e.pointerId); size(); at(e); }); c.addEventListener('pointermove', e => { if (down) at(e); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => c.addEventListener(n, () => { down = false; })); r.addEventListener('input', () => { c._touched = true; set(+r.value); }); size(); set(50);
  }));

  /* ---------- gallery ---------- */
  /* each photo or message goes to the shortest column; the last few try every column, so the wall ends level */
  function place(h, n, gap) {
    const y = Array(n).fill(0), col = [], keep = Math.max(n, h.length - 6), rest = Math.max(0, h.length - keep);
    h.slice(0, keep).forEach(x => { const c = y.indexOf(Math.min(...y)); col.push(c); y[c] += x + gap; });
    let best = null;
    for (let m = 0; rest && m < n ** rest; m++) { const t = y.slice(), a = []; for (let i = 0, v = m; i < rest; i++, v = Math.floor(v / n)) { a.push(v % n); t[v % n] += h[keep + i] + gap; } const s = Math.max(...t) - Math.min(...t); if (!best || s < best.s - 1) best = { s, a }; }
    return best ? [...col, ...best.a] : col;
  }
  App.page(main => {
    const g = $('[data-gallery]', main); if (!g) return; const mas = $('[data-mas]', g), items = $$('.mas__i', mas), none = $('.wk__none', g); /* work.html#photo and work.html#content open with only those */ const want = () => ({ '#photo': 'photo', '#content': 'content' })[location.hash]; let cat = 'all', kind = want() || 'all'; const ok = (el, c = cat) => (c === 'all' || S.shots[el.dataset.shot].cat === c) && (kind === 'all' || el.dataset.kind === kind);
    mas.classList.add('is-js', 'is-still');
    function lay() {
      const w = mas.clientWidth, on = items.filter(i => ok(i)), n = Math.max(1, Math.min(w >= 1080 ? 4 : w >= 640 ? 3 : 2, on.length)), gap = parseFloat(getComputedStyle(mas).columnGap) || 12, cw = Math.min((w - gap * (n - 1)) / n, w >= 640 ? 440 : w), x0 = Math.round((w - cw * n - gap * (n - 1)) / 2);
      const h = on.map(el => { const s = S.shots[el.dataset.shot]; return Math.round(cw * s.h / s.w); }), col = place(h, n, gap), y = Array(n).fill(0), last = [];
      col.forEach((c, i) => { last[c] = i; y[c] += h[i] + gap; });
      if (on.length > n) { const mid = (Math.max(...y) + Math.min(...y)) / 2; last.forEach((i, c) => { const most = h[i] * .14; h[i] += Math.round(Math.max(-most, Math.min(most, mid - y[c]))); }); }
      y.fill(0); items.forEach(el => { el.classList.toggle('is-out', !on.includes(el)); el.style.width = cw + 'px'; });
      on.forEach((el, i) => { const c = col[i]; el.style.height = h[i] + 'px'; el.style.transform = `translate(${x0 + c * (cw + gap)}px,${y[c]}px)`; y[c] += h[i] + gap; });
      const H = Math.max(0, ...y); mas.style.height = H + 'px';
      /* the photos that are filtered out go back to the top. Left where they were, they would keep the page long and leave empty room under the footer */
      items.forEach(el => { if (on.includes(el)) return; el.style.transform = 'none'; el.style.height = Math.min(H, cw) + 'px'; }); none.hidden = on.length > 0;
    }
    const many = (c, k) => items.filter(el => (c === 'all' || S.shots[el.dataset.shot].cat === c) && (k === 'all' || el.dataset.kind === k)).length;
    function marks() { $$('[data-cat]', g).forEach(b => { b.setAttribute('aria-pressed', b.dataset.cat === cat); $('sup', b).textContent = many(b.dataset.cat, kind) || many(b.dataset.cat, 'all'); }); $$('[data-kindf]', g).forEach(b => { b.setAttribute('aria-pressed', b.dataset.kindf === kind); b.disabled = !many(cat, b.dataset.kindf); }); }
    function set() { if (!many(cat, kind)) kind = 'all'; marks(); mas.classList.remove('is-still'); lay(); App.say(`${items.filter(i => ok(i)).length} photos`); /* picked while the photos already run under the filter: the filter stays where it is and the photos start right below it */ const wb = $('.wk__bar', g), room = App.pin() - 2 + wb.offsetHeight + (parseFloat(getComputedStyle(wb).marginBottom) || 0), top = wb.nextElementSibling.getBoundingClientRect().top; if (top < room - 20) { App.tuck(); App.to(Math.max(0, scrollY + top - room), true); } clearTimeout(g._r); g._r = setTimeout(() => window.ScrollTrigger?.refresh(), 750); }
    g.addEventListener('click', e => { const c = e.target.closest('[data-cat]'), k = e.target.closest('[data-kindf]'); if (c) { cat = c.dataset.cat; c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); set(); } if (k) { kind = k.dataset.kindf; set(); } if (e.target.closest('[data-showall]')) { cat = kind = 'all'; set(); } });
    const sc = $('.wk__sc', g), edge = () => { sc.style.setProperty('--a', Math.min(34, sc.scrollLeft) + 'px'); sc.style.setProperty('--z', Math.min(34, sc.scrollWidth - sc.clientWidth - sc.scrollLeft) + 'px'); }; sc.addEventListener('scroll', edge, { passive: true }); edge();
    if (kind !== 'all') marks(); lay(); let lw = mas.clientWidth; const ro = new ResizeObserver(() => { edge(); if (mas.clientWidth === lw) return; lw = mas.clientWidth; mas.classList.add('is-still'); lay(); }); ro.observe(mas); const turn = () => { if (want()) { kind = want(); cat = 'all'; set(); } }; addEventListener('hashchange', turn); return () => { ro.disconnect(); removeEventListener('hashchange', turn); };
  });

  /* ---------- photo viewer ---------- */
  const lb = $('#lb'), pic = $('.lb__pic', lb), cp = $('.lb__cap', lb); let list = [], at = 0, from = null;
  const src = id => `assets/img/${id}-l.webp`;
  function paint(dir) {
    const id = list[at], s = S.shots[id], im = new Image(), [g1, g2] = s.g.split(' '); lb.style.setProperty('--g1', g1); lb.style.setProperty('--g2', g2); im.src = src(id); im.alt = s.alt; im.width = Math.min(860, s.w); im.height = Math.round(im.width * s.h / s.w); const old = $('img', pic); pic.append(im);
    cp.innerHTML = `<p class="lb__m lb__k">${s.kind === 'photo' ? 'Photography' : 'iPhone content'}</p><h2 class="h">${s.title}</h2>${s.cap || s.credit ? `<p class="lb__c">${[s.cap && `“${s.cap}”`, s.credit && `<span class="lb__m">${s.credit}</span>`].filter(Boolean).join(' ')}</p>` : ''}<a href="${s.link}" target="_blank" rel="noopener">See the post</a>`;
    if (window.gsap && !calm) { if (dir) { if (old) gsap.to(old, { x: -80 * dir, opacity: 0, duration: .22, ease: 'power2.in', onComplete: () => old.remove() }); gsap.from(im, { x: 80 * dir, opacity: 0, duration: .35, delay: .1, ease: 'power3.out' }); gsap.from(cp.children, { opacity: 0, y: 10, duration: .3, stagger: .04, delay: .1 }); } else old?.remove(); } else old?.remove();
    [1, -1].forEach(d => { new Image().src = src(list[(at + d + list.length) % list.length]); });
  }
  const step = d => { at = (at + d + list.length) % list.length; paint(d); };
  /* phones only: the photo grows from where it is to the whole screen, and the words go away until it is tapped again */
  const big = $('.lb__f', lb), fill = on => { const im = $('img', pic), a = im?.getBoundingClientRect(); lb.classList.toggle('is-full', on); big.setAttribute('aria-pressed', on); if (!a || calm || !window.gsap) return; const z = im.getBoundingClientRect(); gsap.fromTo(im, { x: a.left + a.width / 2 - z.left - z.width / 2, y: a.top + a.height / 2 - z.top - z.height / 2, scale: a.width / z.width }, { x: 0, y: 0, scale: 1, duration: .4, ease: 'power3.out', overwrite: true, clearProps: 'transform' }); };
  big.addEventListener('click', () => fill(!lb.classList.contains('is-full')));
  let pushed = false, popped = false, skip = false;
  /* asked by core.js on every Back or Forward: true means it was only about the viewer */
  App.viewer = e => { if (skip) { skip = false; return true; } if (lb.open) { popped = true; lb.close(); return true; } return !!e.state?.lb; };
  function open(b) {
    App.keep(); history.pushState({ ...history.state, lb: 1 }, ''); pushed = true;
    list = [...new Set($$('#main .shot').filter(x => !x.classList.contains('is-out')).map(x => x.dataset.shot))]; at = list.indexOf(b.dataset.shot); from = b; pic.innerHTML = ''; paint(0); lb.showModal(); D.documentElement.style.overflow = 'hidden'; const one = list.length < 2; $('.lb__p', lb).hidden = $('.lb__n', lb).hidden = one;
    if (window.gsap && !calm) { const a = $('img', b).getBoundingClientRect(), im = $('img', pic), z = im.getBoundingClientRect(); if (z.width) gsap.from(im, { x: a.left + a.width / 2 - z.left - z.width / 2, y: a.top + a.height / 2 - z.top - z.height / 2, scale: a.width / z.width, duration: .5, ease: 'power3.inOut', clearProps: 'transform' }); gsap.from(cp.children, { opacity: 0, y: 14, duration: .35, stagger: .05, delay: .3 }); gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: .25, clearProps: 'opacity' }); }
  }
  lb.addEventListener('close', () => { if (pushed && !popped) { skip = true; history.back(); } pushed = popped = false; D.documentElement.style.overflow = ''; pic.innerHTML = ''; lb.classList.remove('is-full'); big.setAttribute('aria-pressed', false); from?.focus({ preventScroll: true }); });
  $('.lb__x', lb).addEventListener('click', () => lb.close()); $('.lb__p', lb).addEventListener('click', () => step(-1)); $('.lb__n', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target.matches('.lb__pic,.lb__fig,.lb')) lb.close(); else if (e.target.matches('.lb__pic img') && big.offsetWidth) fill(!lb.classList.contains('is-full')); }); lb.addEventListener('keydown', e => { if (list.length < 2) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let tx = null, ty = 0; lb.addEventListener('touchstart', e => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; ty = e.touches[0].clientY; }, { passive: true }); lb.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) && list.length > 1) step(dx < 0 ? 1 : -1); else if (dy > 90) lb.close(); tx = null; });
  D.addEventListener('click', e => { const s = e.target.closest('.shot'); if (s) open(s); const n = e.target.closest('[data-focus]'); if (n) n.classList.toggle('is-sharp'); });

  /* ---------- the message wall: columns that start and end on the same line ---------- */
  App.page(main => {
    const b = $('[data-level]', main); if (!b) return; const cells = [...b.children]; let lw = 0;
    const lay = () => { const w = b.clientWidth, n = w >= 1080 ? 3 : w >= 520 ? 2 : 1; if (w === lw) return; lw = w; b.classList.add('is-js'); b.style.setProperty('--n', n); const cols = Array.from({ length: n }, () => { const d = D.createElement('div'); d.className = 'nw__col'; return d; }); b.replaceChildren(...cols); cells.forEach(x => cols[0].append(x)); const at = place(cells.map(x => x.offsetHeight), n, parseFloat(getComputedStyle(cols[0]).rowGap) || 40); cells.forEach((x, i) => cols[at[i]].append(x)); };
    lay(); D.fonts?.ready.then(() => { if (b.isConnected) { lw = 0; lay(); } }); const ro = new ResizeObserver(lay); ro.observe(b); return () => ro.disconnect();
  });

  /* ---------- messages arrive like messages ---------- */
  App.page(main => {
    if (calm || !('IntersectionObserver' in window)) return; const boxes = $$('[data-chat]', main); if (!boxes.length) return; const timers = [];
    const arrive = (m, now) => { const bs = $$('.msg__b', m); if (now) { bs.forEach(b => b.classList.add('in')); m.classList.add('said'); return; } const q = $('blockquote', m), dots = D.createElement('span'); dots.className = 'dots'; dots.innerHTML = '<i></i><i></i><i></i>'; q.style.position = 'relative'; q.append(dots); timers.push(setTimeout(() => { dots.remove(); bs.forEach((b, i) => timers.push(setTimeout(() => b.classList.add('in'), i * 90))); timers.push(setTimeout(() => m.classList.add('said'), bs.length * 90)); }, 260)); };
    const io = new IntersectionObserver(l => { let k = 0; l.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); /* flicked past the entry point: show it straight away */ if (e.boundingClientRect.top < innerHeight * .72 && armed) return arrive(e.target, true); timers.push(setTimeout(() => arrive(e.target), k++ * 90)); }); armed = true; }, { rootMargin: '0px 0px 6% 0px' }); let armed = false;
    boxes.forEach(b => { b.classList.add('chat-on'); $$('.msg', b).forEach(m => io.observe(m)); }); return () => { io.disconnect(); timers.forEach(clearTimeout); };
  });
})();
