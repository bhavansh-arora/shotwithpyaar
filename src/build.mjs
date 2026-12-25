// Run: node src/build.mjs   Writes every page to the repo root, plus preview.html (whole site in one file).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const SITE = 'https://shotwithpyaar.codebunny.net', IG = 'https://www.instagram.com/shotwithpyaar/';
const photos = fs.existsSync(path.join(root, 'assets/photos/photos.json')) ? JSON.parse(read('assets/photos/photos.json')) : {};

/* Draft session types: confirm against the Instagram bio. */
const types = [
  ['Couples', 'Just the two of you, somewhere that means something. Walk, talk, forget the camera.'],
  ['Weddings', 'The vows and the big entrances, and the small things happening at the edge of the room.'],
  ['Portraits', 'You, on a good day, in your own clothes, looking like yourself.'],
  ['Families', 'Everyone together, including whoever refuses to stand still.']
];
const mix = ['a lot of laughing', 'a little chaos', 'no posing', 'golden light', 'loud colour', 'quiet moments', 'happy tears', 'the whole family', 'one good outfit', 'dancing'];

/* ---- photo slots ---- */
const looks = [['#cb0d53', '#9d0740', '#fff'], ['#ffb422', '#cb0d53', '#26060f'], ['#45091f', '#cb0d53', '#ffb422'], ['#fad3da', '#cb0d53', '#26060f'], ['#9d0740', '#ffb422', '#fff'], ['#26060f', '#9d0740', '#fad3da']];
const spots = [['50%', '52%', '-8deg'], ['20%', '60%', '0deg'], ['78%', '44%', '10deg'], ['40%', '30%', '-90deg'], ['62%', '70%', '14deg']];
const gone = new Set();
function ph(id, { r = '', cls = 'rv', sizes = '(max-width:767px) 100vw, 50vw', eager = false, label } = {}) {
  const p = photos[id], n = +id.replace(/\D/g, '') || 0, st = r ? ` style="--r:${r};--n:${r.split('/').reduce((a, b) => a / b)}"` : '';
  if (p) return `<div class="ph ${cls}"${st}><img src="assets/photos/${id}-960.webp" srcset="${p.sizes.map(w => `assets/photos/${id}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${p.alt || 'Photograph by Shot with Pyaar'}" style="object-position:${p.pos || '50% 35%'}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`;
  gone.add(id);
  const [a, b, k] = looks[n === 1 ? 5 : n % looks.length], [x, y, t] = spots[n % spots.length];
  return `<div class="ph ${cls}"${st}><div class="slot" style="--a:${a};--b:${b};--k:${k};--x:${x};--y:${y};--t:${t}" role="img" aria-label="Space for a photo"><b class="deva" aria-hidden="true" lang="hi">${['प्यार', 'प्या', 'र', 'प्यार', 'या'][n % 5]}</b><i aria-hidden="true"></i><span aria-hidden="true">${label || `Photo ${n}`}</span></div></div>`;
}
const note = t => `<p class="note">${t}</p>`;
const chips = `<div class="chips" role="group" aria-label="Pick up to three">${mix.map(m => `<button class="chip" type="button" aria-pressed="false" data-v="${m}">${m[0].toUpperCase() + m.slice(1)}</button>`).join('')}</div>`;

/* ---- pages ---- */
const nav = [['work.html', 'Work'], ['sessions.html', 'Sessions'], ['light.html', 'Light finder'], ['about.html', 'About']];
const cta = `<section class="rani sec"><div class="wrap"><h2 class="rv">Tell me what it should feel like.</h2><p class="lead rv" style="margin-top:var(--s3)">Answer a few quick questions and your message writes itself.</p><div class="acts rv"><a class="btn" href="enquire.html">Start your message</a><a class="btn line" href="${IG}" target="_blank" rel="noopener">See the Instagram</a></div></div></section>`;

const cats = ['Couples', 'Weddings', 'Portraits', 'Families'], ratios = ['4/5', '1/1', '3/4', '4/5', '3/2', '2/3'];
const pages = {
  'index.html': { title: 'Shot with Pyaar | Photography', nav: 'Home', desc: 'Photographs shot with pyaar. See the work, find the best light for your date and start your message in a minute.', main: `
<section class="hero rani"><h1><span class="one rack">Shot with</span><span class="two rack" style="--d:.4s">pyaar</span></h1>${ph('p1', { cls: '', eager: true, sizes: '(max-width:767px) 80vw, 30vw', label: 'Photo 1, the opener' })}
<div class="hero-foot"><p class="lead">Pyaar means love. It goes into every frame.</p><div class="acts"><a class="btn" href="enquire.html">Book a shoot</a><a class="btn line" href="work.html">See the work</a></div></div></section>
<section class="sec wrap"><p class="say">Focus, light, timing: a camera can do all of that. The photos you keep for good have something else in them. <em>Pyaar. It has no button.</em></p>${note('The statement comes from the name itself, and its words light up as you scroll.')}</section>
<section class="wrap" style="padding-bottom:var(--section)"><div class="bar"><h2 class="rv">Recent frames</h2><a class="tl rv" href="work.html">See all the work</a></div><div class="collage">${['p2', 'p3', 'p4', 'p5', 'p6'].map(i => ph(i)).join('')}</div></section>
<section class="dark sec" data-mixer><div class="wrap mix"><div><h2 class="rv">What’s yours shot with?</h2><p class="lead rv" style="margin:var(--s3) 0 var(--s4)">Pick up to three. They go into your message, so the first chat starts with how you want it to feel.</p>${chips}</div><div><p class="recipe" aria-live="polite">Shot with <mark>pyaar.</mark></p><div class="acts"><a class="btn" href="enquire.html">Use this in my message</a></div>${note('The brand name becomes a small tool. Whatever a visitor picks arrives with their enquiry.')}</div></div></section>
<section class="sec wrap"><div class="bar"><h2 class="rv">Sessions</h2><a class="tl rv" href="sessions.html">How it works</a></div><div class="rows">${types.map(([t, d], i) => `<a class="row rv" href="sessions.html#${t.toLowerCase()}"><h3>${t}</h3><p>${d}</p>${ph('p' + (7 + i), { cls: '', sizes: '170px', label: `${7 + i}` })}</a>`).join('')}</div></section>
<section class="petal sec"><div class="wrap teaser"><div><h2 class="rv">When will the light be good?</h2><p class="lead rv" style="margin-top:var(--s3)">Choose your date and city to get the golden hour and a time to start.</p><div class="acts rv"><a class="btn ink" href="light.html">Find my light</a></div></div>${ph('p11', { r: '5/4' })}</div></section>${cta}` },

  'work.html': { title: 'Work | Shot with Pyaar', nav: 'Work', desc: 'Couples, weddings, portraits and families, photographed by Shot with Pyaar.', main: `
<section class="head rani"><h1 class="rack">The work</h1><p class="lead">Open any frame to see it large. Swipe or use the arrow keys to keep going.</p></section>
<section class="wrap" style="padding-block:var(--s5) var(--section)"><div class="filters" role="group" aria-label="Filter photos"><button class="chip" aria-pressed="true" data-cat="all">Everything</button>${cats.map(c => `<button class="chip" aria-pressed="false" data-cat="${c}">${c}</button>`).join('')}</div>
<div class="grid">${Array.from({ length: 24 }, (_, i) => { const id = 'p' + (i + 1), p = photos[id]; return `<button class="shot" data-cat="${p?.cat || cats[i % 4]}" aria-label="Open photo ${i + 1}">${ph(id, { r: p ? `${p.w}/${p.h}` : ratios[i % 6], sizes: '(max-width:767px) 50vw, 33vw' })}</button>`; }).join('')}</div>
<dialog class="box" aria-label="Photo viewer"><div class="stage"></div><button class="x">Close</button><button class="p">Previous</button><button class="n">Next</button></dialog></section>${cta}` },

  'sessions.html': { title: 'Sessions | Shot with Pyaar', nav: 'Sessions', desc: 'What a session with Shot with Pyaar looks like, for couples, weddings, portraits and families.', main: `
<section class="head petal"><h1 class="rack">Come as you are</h1><p class="lead">You don’t need to know how to pose. You need a bit of time and the people you love.</p></section>
<section class="sec wrap">${[
  ['couples', 'Couples', 'Pick a place you already like being: the café, the rooftop, the long way home. It works better than a pretty backdrop you’ve never visited.', 'Bring one outfit you can walk and sit in.', 'p12'],
  ['weddings', 'Weddings', 'There’s a running order, and then there’s what actually happens. Share the first one early, so there’s room for the second.', 'Useful to mention: every function, its date and its venue.', 'p13'],
  ['portraits', 'Portraits', 'For a new job, a birthday, or because you haven’t had a photo you like in years. All good reasons.', 'Send two or three photos of yourself you do like, and say why.', 'p14'],
  ['families', 'Families', 'Children, grandparents and everyone between. Plan it around naps and meals and the photos take care of themselves.', 'Say who’s coming, and how old the little ones are.', 'p15']
].map(([id, t, a, b, p]) => `<div class="pair" id="${id}">${ph(p, { r: '5/6' })}<div class="rv"><h2>${t}</h2><p class="lead">${a}</p><p>${b}</p><div class="acts"><a class="btn ink" href="enquire.html?for=${t}">Ask about ${t.toLowerCase()}</a></div></div></div>`).join('')}</section>
<section class="dark sec"><div class="wrap"><h2 class="rv">From message to photos</h2><ol class="steps"><li class="rv"><h3>Say hello</h3><p>Build your message on this site and send it on Instagram.</p></li><li class="rv"><h3>Make a plan</h3><p>Agree the date, the place and the price before anything is booked.</p></li><li class="rv"><h3>Turn up</h3><p>Come as you are, with whoever you love. The camera follows.</p></li></ol>${note('Prices, delivery times and what is included go here once confirmed. We have not guessed them.')}</div></section>${cta}` },

  'light.html': { title: 'Light finder | Shot with Pyaar', nav: 'Light finder', desc: 'Find the golden hour for your date and city, and the best time to start a photo shoot.', main: `
<section class="head" style="background:var(--marigold)"><h1 class="rack">Find your light</h1><p class="lead">The hour before sunset is kind to everyone. Here’s when it falls on your day.</p></section>
<section class="sec wrap" data-light><div class="light"><div class="f"><label for="ld">Date</label><input id="ld" type="date" name="date"></div><div class="f"><label for="lc">City</label><select id="lc" name="city"></select></div><a class="btn ink" href="enquire.html" data-use>Use this in my message</a></div>
<p class="verdict" aria-live="polite">Choose a date and city.</p>
<div class="sky"></div><div class="hours" aria-hidden="true"><span>Midnight</span><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span></div>
<dl class="times"><div><dt>Sunrise</dt><dd data-t="up">–</dd></div><div><dt>Morning gold ends</dt><dd data-t="am">–</dd></div><div><dt>Evening gold starts</dt><dd data-t="pm">–</dd></div><div><dt>Sunset</dt><dd data-t="down">–</dd></div></dl>
<p class="hint">Worked out from the sun’s position, accurate to a few minutes. Hills, tall buildings and clouds have their own ideas.</p>${note('A useful tool people can share. It passes the date, city and start time into the enquiry.')}</section>${cta}` },

  'about.html': { title: 'About | Shot with Pyaar', nav: 'About', desc: 'What pyaar means, and the person behind the camera.', main: `
<section class="petal" style="padding-top:calc(var(--bar) + 40px)"><h1 class="word rack deva" lang="hi" aria-label="Pyaar">प्यार</h1><div class="wrap" style="padding-bottom:var(--section)"><p class="lead" style="margin:0 auto var(--s4);text-align:center">Pyaar. In Hindi and Urdu, it means love.</p><div class="parts" aria-hidden="true"><div><b lang="hi">प्</b>p</div><div><b lang="hi">या</b>yaa</div><div><b lang="hi">र</b>r</div></div></div></section>
<section class="sec wrap"><div class="pair">${ph('p16', { r: '4/5', label: 'Photo 16, your portrait' })}<div class="rv"><h2>Behind the camera</h2><div class="need"><strong>Your story goes here</strong><p>How you started, where you’re based and why you chose the name. Two short paragraphs, in your own words.</p></div></div></div></section>${cta}` },

  'enquire.html': { title: 'Start your message | Shot with Pyaar', nav: 'Enquire', desc: 'Answer a few quick questions and send a ready-made message to Shot with Pyaar on Instagram.', main: `
<section class="head rani"><h1 class="rack">Say hello</h1><p class="lead">Fill in what you know and skip what you don’t. Your message writes itself as you go.</p></section>
<section class="sec wrap ask"><form data-ask novalidate><fieldset><legend>What’s it for?</legend><div class="chips">${types.map(([t]) => `<button type="button" class="chip" aria-pressed="false" data-type="${t}">${t}</button>`).join('')}<button type="button" class="chip" aria-pressed="false" data-type="Something else">Something else</button></div></fieldset>
<fieldset><legend>When and where?</legend><div class="two"><div class="f"><label for="ed">Date, if you have one</label><input id="ed" type="date" name="date"></div><div class="f"><label for="ec">City or venue</label><input id="ec" name="city" autocomplete="off"></div></div><p class="hint">Not sure what time? <a class="tl" href="light.html">Find the best light</a></p></fieldset>
<fieldset><legend>What’s it shot with?</legend>${chips}</fieldset>
<fieldset><legend>And you?</legend><div style="display:grid;gap:var(--s3)"><div class="f"><label for="en">Your name</label><input id="en" name="name" autocomplete="name"></div><div class="f"><label for="eo">Anything else</label><textarea id="eo" name="note"></textarea></div></div></fieldset></form>
<aside class="dm" aria-label="Your message"><h2>Your message</h2><p class="bubble" aria-live="off">Hi! I found you through your website.</p><a class="btn" data-ig href="https://ig.me/m/shotwithpyaar" target="_blank" rel="noopener">Copy and open Instagram</a><a class="btn line" data-wa hidden target="_blank" rel="noopener" href="#">Send on WhatsApp</a><a class="btn line" data-em hidden href="#">Send by email</a><button class="btn line" type="button" data-copy>Just copy it</button><p class="tell" role="status">Nothing is sent until you press send in Instagram.</p>${note('Enquiries land in the DMs you already use, but with the date, place and mood filled in. WhatsApp and email buttons switch on in config.js.')}</aside></section>` },

  'preview-pack.html': { title: 'Preview notes | Shot with Pyaar', nav: 'Preview', noindex: true, desc: 'What we built and what comes next.', main: `
<section class="head rani"><h1 class="rack">A home for the work</h1><p class="lead">A working preview by Code Bunny. We couldn’t find a website for Shot with Pyaar, so we designed one around the name.</p></section>
<section class="sec wrap"><h2 class="rv" style="margin-bottom:var(--s5)">What’s in it</h2><ul class="list">
<li><h3>The mixer</h3><p>Visitors finish the line “Shot with…” and their answer travels with the enquiry. You know the mood before the first reply.</p></li>
<li><h3>The light finder</h3><p>Golden hour for any date in ${'${cities}'} cities, with a suggested start time. It’s useful enough to share.</p></li>
<li><h3>The message builder</h3><p>Turns “hi, price?” into a message with the occasion, date, place and mood, sent to your Instagram DMs.</p></li>
<li><h3>The gallery</h3><p>Room for 24 frames at full size, sorted by type, with swipe on phones.</p></li></ul>
<div class="acts"><a class="btn ink" href="index.html">Walk through the site</a></div></section>
<section class="dark sec"><div class="wrap"><h2 class="rv" style="margin-bottom:var(--s5)">What we need from you</h2><ul class="list">
<li><h3>Photos</h3><p>Your pick of 24, as large as you have them.</p></li>
<li><h3>Your story</h3><p>Two short paragraphs, your city, and a portrait if you’re happy to be seen.</p></li>
<li><h3>The details</h3><p>Which sessions you offer, your prices if you want them public, and how you like to be contacted.</p></li>
<li><h3>Kind words</h3><p>Any client reviews, exactly as they were written.</p></li></ul></div></section>` },

  '404.html': { title: 'Out of frame | Shot with Pyaar', nav: 'Lost', noindex: true, desc: 'Page not found.', main: `
<section class="rani head" style="min-height:80svh"><h1 class="rack">Out of frame</h1><div><p class="lead">That page isn’t here. The photos are.</p><div class="acts"><a class="btn" href="work.html">See the work</a></div></div></section>` }
};

const link = ([h, t], cur) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`;
const cities = (read('assets/js/config.js').match(/\['/g) || []).length;
const layout = (f, p) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${p.title}</title><meta name="description" content="${p.desc}">${f === '404.html' ? '<base href="/">' : ''}
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}/${f === 'index.html' ? '' : f}">`}
<meta name="theme-color" content="#cb0d53"><meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/assets/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/rozha-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css"><script>document.documentElement.classList.add('js')</script>
${f === 'index.html' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Shot with Pyaar', url: SITE, sameAs: [IG] })}</script>` : ''}</head>
<body data-page="${f}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="index.html">Shot with Pyaar</a><nav class="nav" aria-label="Main">${nav.map(n => link(n, f)).join('')}<a class="btn" href="enquire.html">Book a shoot</a></nav><button class="burger" aria-expanded="false" aria-controls="menu">Menu</button></header>
<div class="menu" id="menu"><nav aria-label="Menu">${[['index.html', 'Home'], ...nav, ['enquire.html', 'Say hello']].map(n => link(n, f)).join('')}</nav><p><span class="small"><a style="font:inherit" href="${IG}" target="_blank" rel="noopener">@shotwithpyaar on Instagram</a></span></p></div>
<main id="main" tabindex="-1" style="outline:0">${p.main.replaceAll('${cities}', cities)}</main>
<footer class="foot"><div class="bar"><nav aria-label="Footer">${[...nav, ['enquire.html', 'Say hello']].map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="${IG}" target="_blank" rel="noopener">Instagram</a></nav><small>Preview by Code Bunny</small></div><div class="mark" aria-hidden="true">${[...'pyaar'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div></footer>
<div class="dock"><a class="btn" href="enquire.html">Book a shoot</a></div><div class="focus" aria-hidden="true"></div><div class="shut" aria-hidden="true"><p></p></div>
<script src="assets/js/config.js"></script><script src="assets/js/site.js"></script></body></html>`;

const out = {};
for (const [f, p] of Object.entries(pages)) fs.writeFileSync(path.join(root, f), out[f] = layout(f, p));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.entries(pages).filter(([, p]) => !p.noindex).map(([f]) => `<url><loc>${SITE}/${f === 'index.html' ? '' : f}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(root, '.nojekyll'), '');

/* one-file version for looking at without a server; kept out of the public site */
const b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const inline = s => s.replace(/assets\/photos\/([\w-]+\.webp)/g, (m) => `data:image/webp;base64,${b64(m)}`);
const css = read('assets/css/site.css').replace(/\.\.\/fonts\/([\w-]+\.woff2)/g, (_, f) => `data:font/woff2;base64,${b64('assets/fonts/' + f)}`);
const slim = h => inline(h.replace(/ srcset="[^"]*"/g, ''));
const map = JSON.stringify(Object.fromEntries(Object.entries(out).map(([f, h]) => [f, slim(h)]))).replace(/</g, '\\u003c');
const one = slim(out['index.html']).replace(/<link rel="(icon|preload|canonical)"[^>]*>/g, '')
  .replace('<link rel="stylesheet" href="assets/css/site.css">', () => `<style>${css}</style>`)
  .replace('<script src="assets/js/config.js"></script><script src="assets/js/site.js"></script>', () => `<script>window.__PAGES=${map};${read('assets/js/config.js')}</script><script>${read('assets/js/site.js')}</script>`);
fs.mkdirSync(path.join(root, '../shotwithpyaar-preview'), { recursive: true });
fs.writeFileSync(path.join(root, '../shotwithpyaar-preview/preview.html'), one);
console.log(`${Object.keys(pages).length} pages, ${gone.size} photo slots still empty`);
