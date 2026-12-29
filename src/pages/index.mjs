import { img, shot, btn, ghost, urduSvg, bubble, lit, light, closer, arrow, picture, tint, faqSection, faqSchema } from '../layout.mjs';
import { compare } from '../parts.mjs';
import { functions, notes, shots, faqs } from '../content.mjs';
/* the photos in the turning hero, with the part of each one to keep on a 10 by 14 card */
const deck = [['nikkah-rings', '50% 22%'], ['engagement-dance', '50% 40%'], ['nimrah-hands', '50% 60%'], ['colour-light', '50% 30%'], ['walima-clouds', '50% 60%'], ['lily-reach', '50% 40%'], ['mehndi-rings', '50% 50%'], ['garden-parasol', '50% 40%'], ['nikkah-car', '50% 40%']];
const FULL = '(min-width:1000px) 32vw, (min-width:760px) 24vw, 80vw';
const card = ([id, pos], i) => `<button type="button" class="card shot${i ? '' : ' is-front'}" data-shot="${id}" data-kind="${shots[id].kind}" style="${light(id)}">${img(id, { sizes: i ? '(min-width:1000px) 22vw, (min-width:760px) 15vw, 33vw' : FULL, full: i ? FULL : '', eager: !i, pos })}<span class="card__k"></span><span class="card__t"><span>${shots[id].title}</span><span class="tag">${shots[id].kind === 'photo' ? 'Photo' : 'iPhone'}</span></span></button>`;
const chip = id => `<span class="say__pic" aria-hidden="true">${img(id, { sizes: '180px', alt: '' })}</span>`;
const pick = id => notes.find(n => n.id === id);
/* seven panels, one open at a time */
const OPEN = 3;
const pan = (f, i) => `<div class="pan${i === OPEN ? ' is-on' : ''}" style="${light(f.shot)};--pos:${f.wide}">${img(f.shot, { sizes: '(min-width:760px) 50vw, 92vw', alt: '' })}<button type="button" class="pan__o" aria-expanded="${i === OPEN}" aria-controls="pan-${f.id}"><span class="pan__v">${f.name}</span></button><div class="pan__b" id="pan-${f.id}"><h3 class="pan__n">${f.name}</h3><p class="pan__w">${f.what}</p><div class="row"><button type="button" class="btn" data-add="${f.id}" aria-pressed="false"><span>Add to my plan</span></button><a class="btn btn--line" href="weddings.html#${f.id}"><span>See the ${f.name.toLowerCase()}</span></a></div></div></div>`;
/* two rows that slide past each other. The second copy of each row only fills the loop: it is hidden from screen readers and skipped by the keyboard */
const rows = [['garden-fan', 'mehndi-rings', 'sana-mirror', 'launch-full', 'colour-light', 'dholki-hands', 'nasr-embrace', 'manjay-garland', 'lily-tree'], ['baatpakki-henna', 'engagement-rings', 'garden-table', 'walima-clouds', 'riya-roses', 'matcha', 'nimrah-hands', 'rukhsati', 'nasr-heart-hands']];
const run = l => l.map(id => shot(id, { cls: 'strip__i', sizes: '(min-width:900px) 24vw, 45vw', label: false })).join('');
const row = (l, i) => `<div class="strip__r${i ? ' strip__r--b' : ''}"><div class="strip__s">${run(l)}</div><div class="strip__s" aria-hidden="true">${run(l).replaceAll('<button ', '<button tabindex="-1" ')}</div></div>`;
/* from the first message to the photos. Everything here is said elsewhere on the site too */
const steps = [['Send four details', 'Date, photo or content, type of event and estimated hours. The message writes itself.'], ['We talk', 'I check that I’m free and ask about anything you left open. Nothing is booked until we’ve talked.'], ['I show up ready', 'Your details tell me what to bring: the professional camera, the iPhone and G7X, or all of it.'], ['You get your story', 'Content comes the next day, made for socials. Photos are edited first, so ask me for the timeline.']];
const qa = [faqs.both, faqs.vendor, faqs.where, faqs.delivery];
/* a door to every page: three big ones for what gets photographed, four small ones for the rest. The lines under the big names are the client's own list of what Shot with Pyaar does, said as "I" like the rest of the site */
const go = `<span class="go" aria-hidden="true">${arrow}</span>`;
const door = (href, name, text, pos, s = '') => `<a class="door${s && ' door--s'}" href="${href}" style="${tint(href)}">${picture(href, s ? '(min-width:1000px) 24vw, 47vw' : '(min-width:1000px) 41vw, 94vw', pos)}<span class="door__c"><span class="door__n">${name}</span><span class="door__t">${text}</span></span>${go}</a>`, small = (href, name, text, pos) => door(href, name, text, pos, 's');
export default {
  name: 'Home', theme: 't-home', title: 'Shot with Pyaar | Photographer & content creator, Chicago + Texas', preload: 'nikkah-rings', preloadSizes: FULL,
  description: 'Every story deserves to be told with pyaar. Photography and content creation for weddings, events and brands in Chicago and Texas.',
  schema: [faqSchema(qa)],
  body: `<section class="hero"${lit('nikkah-rings')} data-note="The photo in front lights the whole page. It’s your line, “color &amp; light are everything”, as a website. Swipe it.">
<h1 class="h1 hero__h" data-words>Every story <br class="only-s">deserves <br class="only-l">to be <br class="only-s">told with <i>pyaar.</i></h1>
<div class="arc" data-arc role="group" aria-label="Recent work">${deck.map(card).join('')}<button type="button" class="arc__pause" aria-label="Pause the photos" aria-pressed="false"></button></div>
<div class="hero__f"><p class="hero__p">That’s Urdu for love. Photos and content for weddings, events and brands in Chicago and Texas.</p><div class="row">${btn('inquire.html', 'Write your DM')}${ghost('work.html', 'See the work')}</div></div></section>

<section class="sec does" id="pages"${lit('nimrah-cake-cut')} data-note="Weddings, parties and brands each get a page of their own. A bride never has to scroll past matcha, and a café owner never has to scroll past mehndi." data-over=".doors"><div class="wrap"><div class="head head--one"><h2 class="h2" data-words>Where to <i>first?</i></h2><div class="head__r"><p>Each one has its own page.</p></div></div>
<div class="doors">${door('weddings.html', 'Weddings', 'I cover weddings, events and celebrations through the art of storytelling.', '100% 18%')}${door('parties.html', 'Parties &amp; portraits', 'I capture the memories you love: candid moments, first looks and more.', '50% 64%')}${door('brands.html', 'Brands', 'I create meaningful content for restaurants, brands and products.', '50% 60%')}
${small('work.html', 'Work', 'Every photo')}${small('photo-or-content.html', 'Photo or content?', 'See the difference')}${small('notes.html', 'Pyaar notes', 'What clients say')}${small('about.html', 'About', 'What pyaar means')}</div></div></section>

<section class="sec say"${lit('sana-makeup')} data-note="Your introduction post, word for word. It lights up as people scroll, so they read it." data-over=".say__t"><div class="wrap"><p class="say__t" data-light><span class="say__urdu">${urduSvg()}</span>Love, care, and intention. Based in Chicago, ShotWithPyaar is here to capture the magic behind <span class="nb">brands, ${chip('launch-room')}</span> <span class="nb">events, ${chip('garden-fan')}</span> <span class="nb">products, ${chip('candle-studio')}</span> <span class="nb">&amp; moments ${chip('dholki-hands')}</span> that matter. Whether it’s creating video content or telling your unique story through photos, the goal is always the same: <strong>connection.</strong></p></div></section>

<section class="sec seven"${lit('mehndi-palms')}><div class="wrap"><div class="head"><h2 class="h2" data-words>Seven functions. <br><i>Seven kinds of light.</i></h2><div class="head__r"><p>From the baat pakki to the walima. Pick yours and they go straight into your plan.</p>${ghost('weddings.html#planner', 'Plan your functions')}</div></div>
<div class="acc" data-acc>${functions.map(pan).join('')}</div></div></section>

<section class="sec"${lit('garden-table')}><div class="wrap"><div class="head head--one strip__h"><h2 class="h2" data-words>Every kind of <i>pyaar.</i></h2><div class="head__r"><button type="button" class="strip__p" aria-label="Pause the photos" aria-pressed="false"></button></div></div></div>
<div class="strip" data-strip role="group" aria-label="More photos">${rows.map(row).join('')}</div><div class="wrap"><div class="row strip__more">${ghost('work.html', 'See every photo')}</div></div></section>

<section class="sec blk same"${lit('nasr-embrace')}><div class="wide two"><div class="lamp lamp--dim lamp__c"><h2 class="h2 h2--two" data-words>Photo, content, <br><i>or both?</i></h2><div><p class="lead">The same hug, a moment apart. Drag the line: iPhone content on the left, a camera photo on the right.</p><div class="row">${btn('photo-or-content.html', 'See the difference')}${ghost('photo-or-content.html#quiz', 'Take the quiz')}</div></div></div>${compare()}</div></section>

<section class="sec mom"${lit('nimrah-cake-cut')}><div class="wide mom__in"><div class="lamp lamp__c mom__copy"><div><h2 class="h1" data-words>Mom <i>approved.</i></h2><p class="lead">Real messages from clients, straight out of my pyaar notes. Typos and all.</p></div><div data-chat>${bubble(pick('mom-wedding'), 'msg--in')}</div><div class="row">${ghost('notes.html', 'Read all the notes')}</div></div>
<div class="mom__pic" data-chat>${shot('riya-roses', { cls: 'tile', sizes: '(min-width:1000px) 30vw, (min-width:560px) 48vw, 94vw', pos: '76% 0%' })}${bubble(pick('riya'), 'msg--in')}</div>
<div class="mom__chat" data-chat>${bubble(pick('insane'), 'msg--in')}${bubble(pick('videos'), 'msg--in')}${bubble(pick('gift'), 'msg--in')}</div></div></section>

<section class="sec"${lit('engagement-rings')}><div class="wrap"><div class="head"><h2 class="h2" data-words>How it <i>works.</i></h2><div class="head__r"><p>From the first message to the last photo.</p></div></div><ol class="steps">${steps.map(([t, d]) => `<li class="glass"><b aria-hidden="true"></b><h3 class="h3">${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>

${faqSection('Good questions.', qa, 'lily-tree')}
${closer({ look: 'big', title: 'Your DM, <br><i class="nbl">already written.</i>', text: 'Date, photo or content, type of event, estimated hours. Fill in the blanks and send it on Instagram.', shot: 'nimrah-heart-cake', pos: '50% 50%' })}`
};
