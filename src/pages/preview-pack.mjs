import { img, btn, ghost, closer, lit, light, VIOLET } from '../layout.mjs';
/* pictures of the site's own pages on a phone, made with src/og/make.mjs */
const screens = [['index', 'Home', 'nikkah-rings'], ['weddings', 'Weddings', 'nimrah-hands'], ['photo-or-content', 'Photo or content?', 'colour-light'], ['notes', 'Pyaar notes', 'nikkah-car'], ['inquire', 'Write your DM', 'riya-roses'], ['about', 'About', 'lily-reach'], ['parties', 'Parties &amp; portraits', 'garden-parasol'], ['brands', 'Brands', 'matcha'], ['work', 'The work', 'sana-makeup']];
/* the same nine in the order of the menu, small and all at once */
const nine = [['index', 'Home'], ['work', 'Work'], ['weddings', 'Weddings'], ['parties', 'Parties &amp; portraits'], ['brands', 'Brands'], ['photo-or-content', 'Photo or content?'], ['notes', 'Pyaar notes'], ['about', 'About'], ['inquire', 'Inquire']];
const page = ([f, t, g], i) => `<a class="card card--page${i ? '' : ' is-front'}" href="${f}.html" style="${light(g)}"><img src="assets/img/page-${f}.webp" width="430" height="860" alt="“${t}”, one page of the preview, on a phone"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"><span class="card__k"></span><span class="card__t"><span>${t}</span></span></a>`;
const found = [
  ['Your best answer is easy to miss.', 'Your pinned post explains content vs. photography perfectly, once people find it.'],
  ['Your best reviews sit in a highlight.', '“You captured all the beautiful moments perfectly” is gone in a few seconds.'],
  ['A bride and a bakery see the same grid.', 'Each one scrolls past work that was meant for the other.']
];
const built = [
  ['index.html', 'A home page lit by your photos', 'It takes on the colors of the photo in front. Your line, “color &amp; light are everything”, as a design.', 'nikkah-rings', '50% 31%'],
  ['weddings.html', 'A planner for every function', 'Baat pakki to walima. It adds up the dates and hours and puts them in the message.', 'mehndi-palms', '50% 66%'],
  ['inquire.html', 'A DM that writes itself', 'It covers your four details, then opens your Instagram, or your own form with the answers filled in.', 'engagement-rings', '50% 66%']
];
const next = [
  ['You look around.', 'It’s best on your phone. We wrote the headlines and the meaning of each function, and labeled every photo iPhone or camera, so please check those.'],
  ['We talk for 20 minutes.', 'Tell us what feels like you and what doesn’t. Prices are yours to add, or not.'],
  ['It goes live.', 'You send full size photos, a portrait, a few short clips and a yes from the people pictured. We put it on your own address.']
];
export default {
  name: 'For Shot with Pyaar', theme: 't-pack', hidden: true, title: 'Your preview, explained', preload: '',
  description: 'What we found on @shotwithpyaar, what we built, and what happens next.',
  body: `<section class="hero hero--pack"${lit(VIOLET)}><div class="hero__top"><h1 class="h1 hero__h" data-words>Hi! We built you <i>a website.</i></h1><p class="hero__by">From Bhavansh at Code Bunny</p></div><div class="arc arc--page" data-arc role="group" aria-label="Pages of your preview">${screens.map(page).join('')}<button type="button" class="arc__pause" aria-label="Pause the pages" aria-pressed="false"></button></div><div class="hero__f"><p class="hero__p">Made from your own posts and stories. Nothing sends by itself, and it’s hidden from Google.</p><div class="row">${btn('index.html', 'Open the site')}${ghost('index.html?notes=1', 'With our notes on')}</div></div></section>
<section class="sec pf"${lit('nikkah-rings')}><div class="wrap"><div class="head"><h2 class="h2" data-words>What <i>we found.</i></h2><div class="head__r"><p>The work is lovely and the voice is unmistakably yours. The trouble is where it lives.</p></div></div><ol class="lines">${found.map(([t, d]) => `<li class="line"><h3 class="line__t">${t}</h3><p class="line__d">${d}</p></li>`).join('')}</ol></div></section>
<section class="sec pb"${lit('garden-fan')}><div class="wrap"><div class="head"><h2 class="h2" data-words>What <i>we built.</i></h2></div><ul class="pb__l">${built.map(([l, t, d, s, at]) => `<li><a class="b b--pic" href="${l}" style="${light(s)}">${img(s, { sizes: '(min-width:1000px) 32vw, 92vw', alt: '', pos: at })}<span class="b__t"><b>${t}</b>${d}</span></a></li>`).join('')}</ul><div class="nine"><h3 class="h3 nine__h">Nine pages <i>in all.</i></h3>${nine.map(([f, t]) => `<a class="nine__p" href="${f}.html"><img src="assets/img/page-${f}.webp" width="430" height="860" alt="" loading="lazy" decoding="async"><span>${t}</span></a>`).join('')}</div></div></section>
<section class="sec pn"${lit('lily-reach')}><div class="wrap"><div class="head"><h2 class="h2" data-words>What’s <i>next.</i></h2></div><ol class="pn__l">${next.map(([t, d]) => `<li class="glass"><h3 class="h3">${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="sec pc"${lit('riya-roses')}><div class="wrap"><h2 class="h1 h1--xl" data-words>The cost so far: <i>nothing.</i></h2><div class="pc__l"><p>If you love it, we send one fixed quote for the full build, and then all of it is yours. If you don’t, you owe nothing. There’s nothing to pay and nothing to sign until you say yes.</p><div><p>Code Bunny builds websites for photographers, coaches and local businesses. We have 30 live sites in 7 countries, one of them for <a href="https://danreynoldsphotography.com/" target="_blank" rel="noopener">a wedding photo and film duo in Illinois</a>.</p><a class="tlink" href="https://codebunny.net/" target="_blank" rel="noopener">See more of our work</a></div></div></div></section>
${closer({ look: 'big', title: 'Like it? <br><i>Let’s talk.</i>', text: 'Reply to the message this link came in, and we’ll find 20 minutes.', shot: 'nimrah-heart-cake', pos: '50% 50%', go: `<div class="row">${btn('index.html', 'Open the site')}${ghost('index.html?notes=1', 'With our notes on')}</div><p class="closer__n">Someone sent you this? <a href="https://web.codebunny.net/contact/" target="_blank" rel="noopener">Write to Code Bunny</a></p>` })}`
};
