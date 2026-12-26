import { img, btn, ghost, feed, urduSvg, bubble, lit, light, VIOLET } from '../layout.mjs';
import { dmWriter, compare } from '../parts.mjs';
import { functions, notes, shots } from '../content.mjs';
/* the photos in the turning hero, with the part of each one to keep on a 10 by 14 card */
const deck = [['nikkah-rings', '50% 22%'], ['engagement-dance', '50% 40%'], ['nimrah-hands', '50% 60%'], ['colour-light', '50% 30%'], ['walima-clouds', '50% 60%'], ['lily-reach', '50% 40%'], ['mehndi-rings', '50% 50%'], ['garden-parasol', '50% 40%'], ['nikkah-car', '50% 40%']];
const FULL = '(min-width:1000px) 32vw, (min-width:760px) 24vw, 80vw';
const card = ([id, pos], i) => `<button type="button" class="card shot${i ? '' : ' is-front'}" data-shot="${id}" data-kind="${shots[id].kind}" style="${light(id)}">${img(id, { sizes: i ? '(min-width:1000px) 22vw, (min-width:760px) 15vw, 33vw' : FULL, full: i ? FULL : '', eager: !i, pos })}<span class="card__k"></span><span class="card__t"><span>${shots[id].title}</span><span class="tag">${shots[id].kind === 'photo' ? 'Photo' : 'iPhone'}</span></span></button>`;
const chip = id => `<span class="say__pic" aria-hidden="true">${img(id, { sizes: '180px', alt: '' })}</span>`;
const pick = id => notes.find(n => n.id === id);
/* seven panels, one open at a time */
const OPEN = 3;
const pan = (f, i) => `<div class="pan${i === OPEN ? ' is-on' : ''}" style="${light(f.shot)};--pos:${f.wide}">${img(f.shot, { sizes: '(min-width:760px) 50vw, 92vw', alt: '' })}<button type="button" class="pan__o" aria-expanded="${i === OPEN}" aria-controls="pan-${f.id}"><span class="pan__v">${f.name}</span></button><div class="pan__b" id="pan-${f.id}"><h3 class="pan__n">${f.name}</h3><p class="pan__w">${f.what}</p><div class="row"><button type="button" class="btn" data-add="${f.id}" aria-pressed="false"><span>Add to my plan</span></button><a class="btn btn--line" href="weddings.html#${f.id}"><span>See the ${f.name.toLowerCase()}</span></a></div></div></div>`;
const tile = (href, id, text, pos, note = '') => `<a class="b b--pic" href="${href}"${note ? ` data-note="${note}"` : ''}>${img(id, { sizes: '(min-width:900px) 32vw, 92vw', alt: '', pos })}<span class="b__t">${text}</span></a>`;
export default {
  name: 'Home', theme: 't-home', title: 'Shot with Pyaar | Photographer & content creator, Chicago + Texas', preload: 'nikkah-rings', preloadSizes: FULL,
  description: 'Every story deserves to be told with pyaar. Photography and content creation for weddings, events and brands in Chicago and Texas.',
  body: `<section class="hero"${lit('nikkah-rings')} data-note="The photo in front lights the whole page. It’s your line, “color &amp; light are everything”, as a website. Swipe it.">
<h1 class="h1 hero__h" data-words>Every story <br class="only-s">deserves <br class="only-l">to be <br class="only-s">told with <i>pyaar.</i></h1>
<div class="arc" data-arc role="group" aria-label="Recent work">${deck.map(card).join('')}<button type="button" class="arc__pause" aria-label="Pause the photos" aria-pressed="false"></button></div>
<div class="hero__f"><p class="hero__p">That’s Urdu for love. Photos and content for weddings, events and brands in Chicago and Texas.</p><div class="row">${btn('inquire.html', 'Write your DM')}${ghost('work.html', 'See the work')}</div></div></section>

<section class="sec say"${lit('sana-makeup')} data-note="Your introduction post, word for word. It lights up as people scroll, so they read it."><div class="wrap say__in"><div class="say__urdu">${urduSvg()}<p><i>pyaar</i></p></div>
<p class="say__t" data-light>Love, care, and intention. Based in Chicago, ShotWithPyaar is here to capture the magic behind brands, ${chip('launch-room')} events, ${chip('garden-fan')} products, ${chip('candle-studio')} &amp; moments ${chip('dholki-hands')} that matter. Whether it’s creating video content or telling your unique story through photos, the goal is always the same: <strong>connection.</strong></p></div></section>

<section class="sec seven"${lit('mehndi-palms')} data-note="Seven functions, each in the light of your own photo. Guests who don’t know what a dholki is will learn." data-see=".acc"><div class="wrap"><div class="head"><h2 class="h2" data-words>Seven functions. <br><i>Seven kinds of light.</i></h2><div class="head__r"><p>From the baat pakki to the walima. Pick yours and they go straight into your plan.</p>${ghost('weddings.html#planner', 'Plan your functions')}</div></div>
<div class="acc" data-acc>${functions.map(pan).join('')}</div></div></section>

<section class="sec does"${lit('nasr-embrace')}><div class="wrap"><div class="head"><h2 class="h2" data-words>What Shot with Pyaar <i>does.</i></h2></div>
<div class="bento"><div class="b b--cmp glass">${compare('The question your pinned post answers. Both frames are yours: one hug, on iPhone and on camera.')}<div class="b__cap"><div><h3 class="h3">Same hug. Two cameras.</h3><p>One side is iPhone content, made for your feed and delivered next day. The other is a professional camera photo, polished and edited for the wall.</p></div>${ghost('photo-or-content.html#quiz', 'Which one do I need?')}</div></div>
<div class="b b--reel glass"><a class="b__t" href="photo-or-content.html">Creates behind the scenes content, TikToks, and Reels using iPhone 16 Pro Max</a>${feed(['engagement-rings', 'khigga', 'seoul'], { sizes: '(min-width:900px) 24vw, 64vw' })}</div>
${tile('parties.html', 'garden-laugh', 'Captures the memories you love: candid moments, first looks, and more — through photography or content creation', '50% 40%', 'Your ‘What ShotWithPyaar Does’ slide, in your words, with your work next to every line.')}${tile('weddings.html', 'nimrah-cake-cut', 'Covers weddings, events, and celebrations through the art of storytelling', '70% 50%')}${tile('brands.html', 'matcha', 'Creates meaningful content for restaurants, brands, and products', '50% 60%')}</div><p class="more">…and more! ${ghost('work.html', 'See the work')}</p></div></section>

<section class="sec mom"${lit('nimrah-cake-cut')} data-note="Your pyaar notes, out of the highlight and onto a page. ‘Mom approved’ is your own caption." data-see=".mom__chat"><div class="wrap mom__in"><div class="mom__copy"><h2 class="h1" data-words>Mom <i>approved.</i></h2><p class="lead">Real messages from clients, straight out of my pyaar notes. Typos and all.</p><div class="row">${ghost('notes.html', 'Read all the notes')}</div></div><div class="mom__chat" data-chat>${bubble(pick('mom-wedding'), 'msg--in')}${bubble(pick('salaam'), 'msg--in')}${bubble(pick('killed-it'), 'msg--in')}</div></div></section>

<section class="sec book" id="book"${lit(VIOLET)} data-note="Your ‘How to Book’ story, as a message that writes itself. Then it opens your DMs or your own Jotform." data-see="[data-dm]"><div class="wrap"><div class="head"><h2 class="h2" data-words>Fill in the blanks, and <i>your DM is written.</i></h2><div class="head__r"><p>Date, photo or content, type of event, estimated hours. With those four I can plan properly and arrive with the right equipment.</p></div></div>${dmWriter()}</div></section>`
};
