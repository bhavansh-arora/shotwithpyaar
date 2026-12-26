import { img, shot, feed, btn, ghost, taglineSvg, lit, VIOLET } from '../layout.mjs';
import { urdu } from '../brand.mjs';
const [x, y, w, h] = urdu.box, fill = ['nimrah-hands', 'garden-fan', 'colour-light', 'dholki-hands', 'lily-reach', 'mehndi-palms'], at = ['50% 60%', '50% 36%', '50% 100%', '50% 60%', '50% 34%', '50% 62%'];
/* the word is a window: the same photo lies behind it in the dark and inside it in full light */
const pics = fill.map((id, i) => `<img class="abh__pic${i ? '' : ' is-on'}" src="assets/img/${id}-l.webp" alt=""${i ? '' : ' fetchpriority="high"'} decoding="async" style="object-position:${at[i]}">`).join('');
const mask = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - 4} ${y - 4} ${w + 8} ${h + 8}"><path d="${urdu.d}"/></svg>`).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
const gear = [
  ['A professional camera', 'High res, polished, and edited. For websites, prints, and anything you’d hang on a wall.'],
  ['An iPhone 16 Pro Max', '4K for behind the scenes, TikToks, and Reels, delivered next day.'],
  ['A G7X', 'For those real time moments.']
];
export default {
  name: 'About', theme: 't-about', title: 'About Shot with Pyaar', preload: '',
  description: 'Pyaar is Urdu for love. Shot with Pyaar captures the magic behind brands, events, products and moments that matter, in Chicago and Texas.',
  body: `<section class="top abh"${lit(['#7d3aa0', '#f0a6d2'])} data-note="Pyaar, written in Urdu and filled with your photos. A portrait of you goes on this page as soon as you send one." data-over-s=".h1"><div class="wide"><div class="lamp abh__room"><div class="abh__back" aria-hidden="true">${pics}</div><div class="abh__glow"><div class="abh__word" role="img" aria-label="پیار, pyaar, the Urdu word for love" data-urdu="${fill.join(',')}" style="--m:url(&quot;data:image/svg+xml,${mask}&quot;)">${pics}</div></div>
<div class="abh__copy"><h1 class="h1 h1--xl" data-words>Pyaar means <i>love.</i></h1><p class="lead">“Every story deserves to be told with pyaar… that’s Urdu for ‘love’. Love, care, and intention.”</p></div></div></div></section>

<section class="sec blk why"${lit('engagement-rings')}><div class="wide why__in"><div class="lamp lamp__c why__copy"><h2 class="h2" data-words>Told beautifully <i>and thoughtfully.</i></h2><div><p class="lead">“This is for those who believe in the power of storytelling…”</p><p class="body">Weddings and every function around them, parties, portraits, restaurants and brands. On a camera, on an iPhone, or both.</p></div></div>
<div class="why__pics">${shot('engagement-rings', { cls: 'tile', sizes: '(min-width:1000px) 26vw, 60vw', pos: '50% 62%' })}${shot('nasr-heart-hands', { cls: 'tile', sizes: '(min-width:1000px) 26vw, 46vw', label: false, pos: '40% 50%' })}</div>
<article class="letter__card glass"><p class="letter__d">August 2026</p><p class="letter__hi"><i>hello friends,</i></p><p>thank you so much for your patience as I’ve taken some time away these past few months. between wedding planning, getting married, moving, &amp; traveling, life has been beautifully busy.</p><p>taking a step away only reminded me how much I truly love the art of storytelling &amp; preserving memories.</p><p>as I step back into creating, I’m excited to share that ShotWithPyaar is now accepting bookings in Texas, alongside Chicago!</p><p>inquiries are officially open again!</p><p>thank you for continuing to trust me with your stories &amp; allowing me to create with pyaar ♡</p><div class="letter__sign">${taglineSvg()}</div></article></div></section>

<section class="sec blk bag"${lit('garden-parasol')}><div class="wide two two--even"><div class="tall tall--phone">${feed(['engagement-dance', 'walima-clouds', 'rukhsati'], { cls: 'tall__a', sizes: '(min-width:1000px) 24vw, 50vw' })}${shot('garden-parasol', { cls: 'tall__b tile', sizes: '(min-width:1000px) 24vw, 46vw', pos: '52% 40%' })}</div><div class="lamp lamp__c"><h2 class="h2" data-words>What’s in my bag.</h2><ul class="lines">${gear.map(([t, d]) => `<li class="line"><span class="line__t">${t}</span><span class="line__d">${d}</span></li>`).join('')}</ul></div></div></section>

<section class="sec city"${lit('nikkah-car')}><div class="wrap city__in"><h2 class="city__n" data-words>Chicago <span class="city__pic" aria-hidden="true">${img('nikkah-car', { sizes: '(min-width:900px) 24vw, 40vw', alt: '', pos: '50% 38%' })}</span> <i>+ Texas.</i></h2><div class="city__copy"><p class="lead">Two places, one inbox. Tell me your city when you inquire.</p><div class="row">${btn('inquire.html', 'Write your DM')}${ghost('work.html', 'See the work')}</div></div></div></section>`
};
