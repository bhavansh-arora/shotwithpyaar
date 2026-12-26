import { img, shot, feed, btn, ghost, bubble, closer, lit, list, VIOLET } from '../layout.mjs';
import { brief } from '../parts.mjs';
import { notes } from '../content.mjs';
const ig = 'https://www.instagram.com/shotwithpyaar/', pick = id => notes.find(n => n.id === id);
const covered = [
  ['The Chicago Girlies', 'A Bridgerton garden party in Naperville, hosted with Pretty Charming World.', 'p/DeAr4C3FCQD/', 'See the photos'],
  ['Seoul Aesthetics &amp; Wellness', 'A Korean beauty studio in Downers Grove. “…\u2060built the studio she always dreamed of!\u00a0🥳”', 'reel/DMJX8wsyUqn/'],
  ['2025 Sisterhood Conference', 'Behind the scenes with the speakers. “Conferences don’t always have to be all serious.”', 'reel/DNyY0zuYm2b/'],
  ['Gathers Tea Bar', '“Easily one of the best matcha spots in Chicago and my personal favorite\u00a0💚”', 'reel/DKnx0iuowWf/']
];
export default {
  name: 'Brands', theme: 't-brand', title: 'Content creator for Chicago shops and brands', preload: 'seoul', preloadSizes: '(min-width:900px) 24vw, 56vw',
  description: 'Reels, TikToks and photography for restaurants, shops, studios and launches in Chicago and Texas. Build your brief and send it over.',
  body: `<section class="top split bhero"${lit('matcha')}><div class="wrap split__in"><div class="split__copy"><h1 class="h1" data-words>Your shop has <i>a story too.</i></h1><p class="lead">Reels, TikToks and photos for restaurants, shops, studios and launches. Fast, relatable, and made for engagement.</p><div class="row">${btn('#brief', 'Build your brief')}${ghost('#covered', 'Who I’ve covered')}</div></div><div class="duo duo--phone">${shot('matcha', { cls: 'duo__b', sizes: '(min-width:900px) 24vw, 46vw', eager: true, label: false, pos: '50% 70%' })}${feed(['seoul', 'launch-full'], { cls: 'duo__a', sizes: '(min-width:900px) 24vw, 56vw', eager: true })}</div></div></section>

<section class="sec wood ember" id="covered"${lit('candle-studio')}><div class="wrap wood__in"><div class="wood__pic">${shot('candle-studio', { sizes: '(min-width:900px) 42vw, 92vw', pos: '50% 30%' })}</div><div class="wood__copy"><h2 class="h2" data-words>Meet <i>Temoria.</i></h2><p class="lead">“…⁠whose passion for candles, books, and entrepreneurship led her to create this beautiful space called @inkandembercandle 🕯️📚”</p><p class="body">First I covered the launch party, then the studio itself.</p>${bubble(pick('launch'), 'msg--in')}<div class="row"><a class="tlink" href="${ig}reel/DMWkpiKIMFU/" target="_blank" rel="noopener">Watch the launch party</a><a class="tlink" href="${ig}reel/DMYyRcUSUXx/" target="_blank" rel="noopener">Watch the studio tour</a></div></div></div></section>

<section class="sec cov"${lit('garden-laugh')}><div class="wrap"><div class="head"><h2 class="h2" data-words>Who else <i>I’ve covered.</i></h2></div><div class="cov__in"><div class="cov__pic">${shot('garden-laugh', { sizes: '(min-width:900px) 34vw, 92vw', pos: '50% 42%' })}</div><ul class="lines">${covered.map(([n, d, l, go = 'Watch the reel']) => `<li><a class="line" href="${ig + l}" target="_blank" rel="noopener"><span class="line__t">${n}</span><span class="line__d">${d}</span><span class="line__go">${go}</span></a></li>`).join('')}</ul></div></div></section>

<section class="sec briefs" id="brief"${lit(VIOLET)} data-note="Business owners get their own page, not a wedding feed. Three taps and you have a proper brief before you reply." data-over=".brief"><div class="wrap"><div class="head"><h2 class="h2" data-words>Build your brief.</h2><div class="head__r"><p>Three quick picks. I’ll know what to bring, and you won’t have to write an essay.</p></div></div>${brief()}</div></section>

<section class="sec fast"${lit('launch-room')}><div class="wrap fast__in"><div class="fast__c"><h2 class="h2" data-words>Launch today. <br><i>Reels tomorrow.</i></h2>${list(['Reels and TikToks, shot on iPhone in 4K', 'Photos from the same visit, if you want both', 'Yours the next day, ready to post'])}<p class="body">Need photos for a website, a menu or print as well? I shoot those too, on a professional camera.</p><div class="row">${ghost('photo-or-content.html', 'Compare photo and content')}</div></div>
<div class="days"><div class="days__c"><div class="day">${img('launch-empty', { sizes: '(min-width:900px) 28vw, 50vw', pos: '50% 50%' })}<p><b>Saturday</b>Your doors open.</p></div><p class="days__q">“But what if no one shows up?”</p></div><div class="days__c"><p class="days__q">“But what if they do”</p><div class="day">${img('launch-smile', { sizes: '(min-width:900px) 28vw, 50vw', pos: '50% 50%' })}<p><b>Sunday</b>Your reels are ready.</p></div></div><p class="days__n">Words and frames from Ink &amp; Ember’s <a href="${ig}reel/DMWkpiKIMFU/" target="_blank" rel="noopener">launch reel</a>.</p></div></div></section>
${closer({ title: 'Let’s fill <i>the place.</i>', text: 'Tell me what you sell and when it looks its best.', shot: 'garden-table', pos: '50% 50%' })}`
};
