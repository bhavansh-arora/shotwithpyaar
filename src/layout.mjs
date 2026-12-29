import { word, heart, tagline, urdu } from './brand.mjs';
import { shots, notes } from './content.mjs';
import site from './site.json' with { type: 'json' };

/* ---------- small helpers used by every page ---------- */
export const esc = s => String(s).replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const L = id => Math.min(860, shots[id].w), H = id => Math.round(L(id) * shots[id].h / shots[id].w);
/* the light: a section names a photo (or two colours) and the whole room takes on its colours while that section is in front */
const pair = g => (Array.isArray(g) ? g : (shots[g]?.g || g).split(' '));
export const light = g => { const [a, b] = pair(g); return `--g1:${a};--g2:${b}`; };
export const lit = (g, more = '') => ` data-glow style="${light(g)}${more ? ';' + more : ''}"`;
export const VIOLET = ['#7a35b0', '#ff9ac8'];

export const img = (id, { sizes = '(min-width:900px) 40vw, 92vw', cls = '', eager = false, alt, pos, full = '' } = {}) => `<img${cls ? ` class="${cls}"` : ''}${full ? ` data-full="${full}"` : ''} src="assets/img/${id}-l.webp" srcset="assets/img/${id}-s.webp 440w, assets/img/${id}-l.webp ${L(id)}w" sizes="${sizes}" width="${L(id)}" height="${H(id)}" alt="${esc(alt ?? shots[id].alt)}"${pos ? ` style="object-position:${pos}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
export const kindName = k => k === 'photo' ? 'Photography' : 'iPhone content';
export const tag = id => `<span class="tag tag--${shots[id].kind}">${kindName(shots[id].kind)}</span>`;
/* a camera or a phone, for where many photos stand together. With a mouse the word comes out on hover */
const SIGN = { photo: '<path d="M4 8h3l1.600-2.500h6.800L17 8h3a1.600 1.600 0 0 1 1.600 1.600v7.800A1.600 1.600 0 0 1 20 19H4a1.600 1.600 0 0 1-1.600-1.600V9.600A1.600 1.600 0 0 1 4 8Z"/><circle cx="12" cy="13.200" r="3.300"/>', content: '<rect x="6.800" y="2.600" width="10.400" height="18.800" rx="2.800"/><path d="M10.800 18.300h2.400"/>', filter: '<path d="M4 7.500h8.500M18.500 7.500H20M4 16.500h1.500M11.500 16.500H20"/><circle cx="15.500" cy="7.500" r="2.600"/><circle cx="8.500" cy="16.500" r="2.600"/>' };
export const sign = (k, cls = '') => `<svg class="sign ${cls}" viewBox="0 0 24 24" aria-hidden="true">${SIGN[k]}</svg>`;
/* A photo that opens in the viewer. as: 'plain' or 'phone' (in a phone frame, for iPhone content) */
export const shot = (id, { cls = '', sizes, as = 'plain', label = true, eager, pos } = {}) => `<button type="button" class="shot shot--${as} ${cls}" data-shot="${id}" data-kind="${shots[id].kind}" style="--ar:${shots[id].w}/${shots[id].h};${light(id)}"><span class="shot__in">${img(id, { sizes, eager, pos })}</span>${label === 'sign' ? `<span class="tag tag--sign">${sign(shots[id].kind)}<span class="tag__t">${kindName(shots[id].kind)}</span></span>` : label ? tag(id) : ''}<span class="sr">Open photo</span></button>`;
export const heartSvg = (cls = '') => `<svg class="${cls}" viewBox="244 177 436 402" aria-hidden="true"><path d="${heart}"/></svg>`;
export const urduSvg = (cls = '') => `<svg class="${cls}" viewBox="${urdu.box.join(' ')}" role="img" aria-label="پیار, pyaar, the Urdu word for love"><path d="${urdu.d}"/></svg>`;
export const taglineSvg = (cls = '') => `<svg class="${cls}" viewBox="14 10 592 78" role="img" aria-label="capturing stories with pyaar"><path fill-rule="evenodd" d="${tagline}"/></svg>`;
/* the client's own lettering, on one line, and their camera with the heart lens, simplified so it stays sharp at 30 pixels */
export const wordmark = (cls = '') => `<svg class="${cls}" viewBox="198 254 942 146" aria-hidden="true"><g class="wm-a"><path fill-rule="evenodd" d="${word.S}"/><path fill-rule="evenodd" d="${word.hot}"/><path fill-rule="evenodd" d="${word.with}"/><path d="${word.dot}"/></g><g class="wm-b" transform="translate(487 -120)"><path fill-rule="evenodd" d="${word.P}"/><path fill-rule="evenodd" d="${word.yaar}"/></g></svg>`;
export const mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 64 52" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" d="M20 12c2-6 6-9 13-9s10 3 12 9h9c4 0 7 3 7 7v22c0 5-3 8-7 8H10c-4 0-7-3-7-8V19c0-4 3-7 7-7z"/><path fill="currentColor" d="M32 41 21 30c-4-4-2-11 4-11 4 0 6 3 7 5 1-2 3-5 7-5 6 0 8 7 4 11z"/></svg>`;
/* a phone that swipes through reels by itself. Every slide opens the real reel; a clip in content.mjs plays in place of the still */
export const feed = (ids, { cls = '', sizes = '(min-width:900px) 22vw, 60vw', eager } = {}) => `<div class="feed ${cls}" data-feed role="group" aria-label="Reels"><div class="feed__in">${ids.map((id, i) => `<a class="feed__s${i ? '' : ' is-on'}" href="${shots[id].link}" target="_blank" rel="noopener"${i ? ' tabindex="-1" aria-hidden="true"' : ''}>${shots[id].clip ? `<video src="assets/film/${shots[id].clip}" poster="assets/img/${id}-l.webp" muted playsinline loop preload="none"></video>` : img(id, { sizes, eager: eager && !i })}<span class="feed__c"><b>${shots[id].title}</b><span>Watch the reel</span></span></a>`).join('')}</div><span class="feed__bar" aria-hidden="true">${ids.map((_, i) => `<i${i ? '' : ' class="is-on"'}></i>`).join('')}</span><button type="button" class="feed__pause" aria-label="Pause the reels" aria-pressed="false"></button></div>`;
export const btn = (href, text, cls = '', attrs = '') => `<a class="btn ${cls}" href="${href}" ${attrs}><span>${text}</span></a>`;
export const ghost = (href, text, attrs = '') => btn(href, text, 'btn--line', attrs);
export const list = l => `<ul class="hearts">${l.map(t => `<li>${t}</li>`).join('')}</ul>`;
export const faqBlock = (l, first) => `<div class="faq">${l.map(([q, a], i) => `<details class="faq__item"${first && !i ? ' open' : ''}><summary>${q}<span class="faq__x" aria-hidden="true"></span></summary><div class="faq__a"><p>${a}</p></div></details>`).join('')}</div>`;
export const faqSection = (title, l, g) => `<section class="sec asks"${lit(g)}><div class="wrap asks__in"><div class="asks__l"><h2 class="h2" data-words>${title}</h2><p class="asks__p">Something else? <a class="tlink" href="${site.dm}" target="_blank" rel="noopener">Ask me on Instagram</a></p></div>${faqBlock(l)}</div></section>`;
export const faqSchema = l => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
export const bubble = (n, cls = '') => `<figure class="msg ${cls}"><blockquote>${n.text.map(t => `<p class="msg__b">${t}</p>`).join('')}</blockquote><figcaption>${n.who}${n.said ? `<span>My caption: “${n.said}”</span>` : ''}</figcaption></figure>`;
/* closing call to action, one per page, always with a concrete next step. The photo fades into its own light.
   look: '' photo on the right, 'flip' photo on the left, 'mid' the words on both sides of the photo, 'closer--both' with shot2: two photos that run into each other. go: what to press, when it is not the usual two buttons */
export const closer = ({ title, text, href = 'inquire.html', cta = 'Write your DM', alt = ['work.html', 'See the work'], shot: id, pos = '50% 40%', shot2, pos2, look = '', go = '' }) => `<section class="closer${look ? ' closer--' + look : ''}"${lit(id)}><div class="closer__in"><div class="closer__pic" aria-hidden="true">${img(id, { sizes: '(min-width:900px) 56vw, 92vw', alt: '', pos })}</div>${shot2 ? `<div class="closer__pic closer__pic--2" aria-hidden="true">${img(shot2, { sizes: '(min-width:900px) 56vw, 92vw', alt: '', pos: pos2 })}</div>${tag(id)}${tag(shot2)}` : ''}<div class="closer__copy"><h2 class="h2" data-words>${title}</h2><p class="lead">${text}</p>${go || `<div class="row">${btn(href, cta)}${ghost(alt[0], alt[1])}</div>`}</div></div></section>`;

/* ---------- the page shell ---------- */
export const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 12h15M13 5.500 19.500 12 13 18.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* one picture for each page, the same one everywhere: in the menu, on Home's doors and on the link to the next page. It is always something that page shows: a photo, the two halves of the same hug, a message, the word */
const PIC = { 'index.html': ['nikkah-rings', '50% 20%'], 'work.html': ['sana-makeup', '50% 42%'], 'weddings.html': ['nimrah-cake-cut', '100% 24%'], 'parties.html': ['garden-laugh', '50% 62%'], 'brands.html': ['matcha', '50% 58%'], 'photo-or-content.html': 'duo', 'notes.html': 'says', 'about.html': 'word', 'inquire.html': ['nimrah-heart-cake', '50% 50%'] };
const TINT = { duo: 'same-camera', says: ['#c01526', '#41b783'], word: ['#7d3aa0', '#f0a6d2'] };
export const tint = h => light(TINT[PIC[h]] || PIC[h][0]);
export const picture = (h, sizes, pos) => { const p = PIC[h], own = (k, html) => `<span class="pp pp--${k}" aria-hidden="true">${html}</span>`;
  if (p === 'duo') return own(p, img('same-iphone', { sizes, alt: '' }) + img('same-camera', { sizes, alt: '' }) + heartSvg('pp__h'));
  if (p === 'says') return own(p, notes.find(n => n.id === 'killed-it').text.slice(0, 3).map(t => `<span>${t}</span>`).join(''));
  if (p === 'word') return own(p, urduSvg());
  return img(p[0], { sizes, alt: '', pos: pos || p[1] }); };
/* what each page is for, in a few words. Used where one page leads to the next */
const ABOUT = { 'work.html': 'Every photo, sorted by event', 'weddings.html': 'Seven functions and a planner', 'parties.html': 'Showers, birthdays, graduations', 'brands.html': 'Launches, cafés and studios', 'photo-or-content.html': 'Compare both, then take the quiz', 'notes.html': 'What clients say, word for word', 'about.html': 'What pyaar means', 'inquire.html': 'Fill in the blanks, send your DM' };
export function layout(p, site, v) {
  const url = site.url + '/' + (p.file === 'index.html' ? '' : p.file), title = p.title.includes('Shot with Pyaar') ? p.title : `${p.title} | Shot with Pyaar`, hide = p.hidden || !site.indexable, [, g1, g2] = site.pages[p.file];
  const here = h => h === p.file ? ' aria-current="page"' : '', nav = cls => site.nav.map(([h, t]) => `<a class="${cls}" href="${h}"${here(h)}>${t}</a>`).join(''), own = h => ` style="--lit:${site.pages[h][2]}"`;
  /* the names in the header, from 940 pixels up. Below that they are in the menu. A page can have a shorter name for when the window is narrow (third in the list in site.json) */
  const names = [['index.html', 'Home'], ...site.nav].map(([h, t, s], i) => `<a class="bar__link" href="${h}"${here(h)}${own(h)}>${s ? `<span class="bar__l">${t}</span><span class="bar__s">${s}</span>` : t}</a>`).join('');
  const row = ([h, t]) => `<a class="menu__link" href="${h}"${here(h)} style="${tint(h)}"><span class="menu__t">${t}</span><span class="menu__pic" aria-hidden="true">${picture(h, '90px')}</span></a>`;
  /* the pages in the order of the menu: each one ends with the way to the next */
  const order = [...site.nav, ['inquire.html', 'Inquire']], at = order.findIndex(([h]) => h === p.file), [nh, nt] = (at >= 0 && order[at + 1]) || [];
  const next = nh ? `\n<a class="next" href="${nh}" style="${tint(nh)}"><span class="next__pic" aria-hidden="true">${picture(nh, '(min-width:900px) 17vw, 28vw')}</span><span class="next__c"><span class="next__k">Next page</span><span class="next__n">${nt}</span></span><span class="next__p">${ABOUT[nh]}</span><span class="go" aria-hidden="true">${arrow}</span></a>` : '';
  const schema = [{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Shot with Pyaar', url: site.url + '/', image: site.url + '/assets/og.jpg', description: 'Photography and content creation for weddings, events and brands in Chicago and Texas.', areaServed: ['Chicago, IL', 'Texas'], sameAs: [site.instagram, site.threads], knowsLanguage: ['en', 'ur'] }, ...(p.schema || [])];
  const base = p.file === '404.html' ? '<base href="/">' : '';
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">${base}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${hide ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0a070c"><meta name="color-scheme" content="dark">
<meta property="og:type" content="website"><meta property="og:site_name" content="Shot with Pyaar"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${site.url}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="assets/fonts/fraunces-italic.woff2" as="font" type="font/woff2" crossorigin>
${p.preload ? `<link rel="preload" as="image" href="assets/img/${p.preload}-l.webp" imagesrcset="assets/img/${p.preload}-s.webp 440w, assets/img/${p.preload}-l.webp ${L(p.preload)}w" imagesizes="${p.preloadSizes || '60vw'}" fetchpriority="high">\n` : ''}<link rel="stylesheet" href="${v['assets/css/main.css']}">
<script>(function(d){d.classList.replace('no-js','js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('calm');else try{if(!location.hash&&!sessionStorage.swpIn){sessionStorage.swpIn=1;d.classList.add('intro-on');setTimeout(function(){d.classList.remove('intro-on','intro-out')},6000)}}catch(e){}})(document.documentElement)</script>
<script type="application/ld+json">${JSON.stringify(schema.length > 1 ? schema : schema[0])}</script>
</head>
<body class="${p.theme || ''}" data-page="${p.file.replace('.html', '')}" data-name="${esc(p.name || p.title)}">
<a class="skip" href="#main">Skip to the content</a>
<div class="intro" id="intro" aria-hidden="true" style="--g1:${g1};--g2:${g2}"><i class="intro__a"></i><i class="intro__b"></i><div class="intro__c"><svg class="intro__h" viewBox="244 177 436 402"><path pathLength="1" d="${heart}"/></svg>${wordmark('intro__w')}<span class="intro__l"></span></div></div>
<div class="amb" id="amb" aria-hidden="true" style="--g1:${g1};--g2:${g2}"><i class="is-on"></i><i></i><i></i></div>
<header class="bar" id="bar"><div class="bar__in"><a class="bar__logo" href="index.html" aria-label="Shot with Pyaar, home">${mark('bar__mark')}<span class="bar__word">Shot with Pyaar</span></a><nav class="bar__nav" aria-label="Main"><div class="bar__row">${names}</div></nav><a class="bar__cta" href="inquire.html"${here('inquire.html')}${own('inquire.html')}>Inquire</a><button class="bar__menu" type="button" aria-expanded="false" aria-controls="menu"><span class="bar__menu-t">Menu</span></button></div></header>
<div class="menu" id="menu" hidden><nav class="menu__nav" aria-label="Menu">${[['index.html', 'Home'], ...site.nav, ['inquire.html', 'Inquire']].map(row).join('')}</nav><p class="menu__foot"><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${site.threads}" target="_blank" rel="noopener">Threads</a><span>Chicago + Texas</span></p></div>
<main id="main" tabindex="-1">
${p.body}${next}
</main>
<footer class="foot" id="foot"><div class="wrap foot__top"><p class="foot__line">Photography and content creation for weddings, events and brands. <b>Chicago + Texas.</b></p><nav class="foot__nav" aria-label="Footer">${nav('foot__link')}<a class="foot__link" href="inquire.html">Inquire</a></nav><div class="foot__out"><a class="foot__link" href="${site.dm}" target="_blank" rel="noopener">Send a DM</a><a class="foot__link" href="${site.instagram}" target="_blank" rel="noopener">Instagram</a><a class="foot__link" href="${site.threads}" target="_blank" rel="noopener">Threads</a><a class="foot__link" href="${site.form}" target="_blank" rel="noopener">Inquiry form</a></div></div><div class="foot__mark" data-foot>${wordmark('foot__word')}</div><p class="wrap foot__end"><span>© ${new Date().getFullYear()} Shot with Pyaar</span><span>${taglineSvg('foot__tag')}</span></p></footer>
<div class="dock" id="dock" hidden><a class="dock__a" href="inquire.html"><span class="dock__t">Write your DM</span><span class="dock__n" hidden></span></a></div>
<p class="turn" id="turn" aria-hidden="true"></p>
<div class="af" id="af" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<dialog class="lb" id="lb" aria-label="Photo viewer"><button class="lb__x" type="button" aria-label="Close"></button><button class="lb__f" type="button" aria-label="Fill the screen with the photo" aria-pressed="false"></button><button class="lb__p" type="button" aria-label="Previous photo"></button><figure class="lb__fig"><div class="lb__pic"></div><figcaption class="lb__cap"></figcaption></figure><button class="lb__n" type="button" aria-label="Next photo"></button></dialog>
<div class="live sr" aria-live="polite" id="live"></div>
<script src="assets/vendor/gsap.min.js" defer></script><script src="assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="${v['assets/js/data.js']}" defer></script><script src="${v['assets/js/core.js']}" defer></script><script src="${v['assets/js/tools.js']}" defer></script><script src="${v['assets/js/motion.js']}" defer></script>
</body>
</html>
`;
}
