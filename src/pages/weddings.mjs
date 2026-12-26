import { shot, btn, ghost, bubble, faqSection, faqSchema, closer, lit, VIOLET } from '../layout.mjs';
import { planner } from '../parts.mjs';
import { functions, notes, faqs } from '../content.mjs';
const pick = id => notes.find(n => n.id === id), qa = [faqs.vendor, faqs.where, faqs.need];
/* every function has its own arrangement: r photo on the right, l photos on the left, two a small photo over the big one, mosaic three photos, pair two tall ones, big one wide photo with the words beside it.
   The first photo gives the card its light, unless lamp names another one */
const LOOK = {
  'baat-pakki': { as: 'l', pics: [['baatpakki-henna', '100% 0%']] },
  dholki: { as: 'r mosaic', lamp: 'nimrah-hands', pics: [['nimrah-cake-cut', '86% 40%'], ['nimrah-hands', '50% 74%'], ['dholki-hands', '50% 62%']] },
  manjay: { as: 'l big', pics: [['manjay-garland', '50% 24%']] },
  mehndi: { as: 'r two', pics: [['mehndi-rings', '50% 42%'], ['mehndi-palms', '50% 75%']] },
  nikkah: { as: 'l pair', pics: [['nikkah-rings', '50% 27%'], ['nikkah-car', '48% 40%']] },
  rukhsati: { as: 'r', pics: [['rukhsati', '50% 34%']] },
  walima: { as: 'l big', pics: [['walima-clouds', '50% 45%']] }
};
const WIDE = { r: '(min-width:1000px) 48vw, 92vw', l: '(min-width:1000px) 50vw, 60vw', big: '(min-width:1000px) 60vw, 92vw' };
const card = (f, i) => {
  const k = LOOK[f.id], as = k.as.split(' '), two = as.includes('two');
  return `<section class="fn ${as.map(x => 'fn--' + x).join(' ')}" id="${f.id}"${lit(k.lamp || k.pics[0][0])}${i ? '' : ' data-note="Your photo, its own light, and what each function means. The button on every card adds it to a plan." data-see=".fn__in"'}><div class="fn__in"><div class="fn__pics">${k.pics.map(([id, pos], n) => shot(id, { sizes: n ? '(min-width:1000px) 26vw, 44vw' : as.includes('pair') ? '(min-width:1000px) 32vw, 52vw' : WIDE[as.includes('big') ? 'big' : as[0]], pos, label: !n, cls: n && two ? 'fn__more' : '' })).join('')}</div>
<div class="fn__copy"><h2 class="fn__n">${f.name}</h2><p class="fn__what">${f.tell}</p><blockquote class="fn__say"><p>“${f.say}”</p></blockquote>${f.credit ? `<p class="credit">${f.credit}</p>` : ''}<button type="button" class="btn" data-add="${f.id}" aria-pressed="false"><span>Add to my plan</span></button></div></div></section>`;
};
const when = `<form class="row save" data-save novalidate onsubmit="return false"><label class="fld fld--d ask is-empty" data-ask="Your date?"><span class="sr">Your date</span><input type="date" name="when"></label>${btn('inquire.html', 'Write your DM', '', 'data-set="type?:a wedding"')}</form><p class="late" data-late role="status" hidden>That date has already passed. Pick one that’s coming up.</p>`;
export default {
  name: 'Weddings', theme: 't-wed', title: 'South Asian wedding photographer, Chicago', preload: 'engagement-dance', preloadSizes: '(min-width:900px) 34vw, 70vw',
  description: 'From the baat pakki to the walima: photography and iPhone content for dholkis, mehndis, nikkahs and receptions in Chicago and Texas. Plan your functions.',
  schema: [faqSchema(qa)],
  body: `<section class="top split tallh whero"${lit('engagement-dance')}><div class="wide split__in"><div class="split__copy"><h1 class="h1" data-words>From <br class="l4">the <br class="l3">baat <br class="l4">pakki <br class="l3"><i>to</i> <br class="l4"><i>the walima.</i></h1><div class="split__b"><p class="lead">Each one has its own colors, songs and aunties. I photograph it, film it, or both.</p><div class="row">${btn('#planner', 'Plan your functions')}${ghost('#baat-pakki', 'See all seven')}</div></div></div>
<div class="tall tall--list">${shot('engagement-dance', { cls: 'tall__a tile', sizes: '(min-width:1000px) 32vw, 54vw', eager: true, pos: '50% 60%' })}<nav class="lamp tall__l" aria-label="The seven functions">${functions.map(f => `<a href="#${f.id}">${f.name}</a>`).join('')}</nav>${shot('sana-makeup', { cls: 'tall__b tile', sizes: '(min-width:1000px) 30vw, 44vw', eager: true, pos: '42% 50%' })}</div></div></section>

<div class="fnstack">${functions.map(card).join('')}</div>

<section class="sec blk planner" id="planner"${lit(VIOLET)} data-note="A planner only a South Asian wedding photographer would need. It adds up the hours and puts every date in the message."><div class="wide">${planner(`<div class="plan__head"><h2 class="h2" data-words>Plan your functions.</h2><p class="lead">Pick the ones you’re having, and I’ll know exactly what you need before we even talk.</p></div>`)}</div></section>

<section class="sec blk"${lit('sana-mirror')}><div class="wide two">${shot('sana-mirror', { cls: 'tile', sizes: '(min-width:1000px) 42vw, 94vw' })}<div class="lamp lamp__c" data-chat><blockquote class="big"><p>“It felt like we’d known you for ages, which made the whole experience so comfortable and natural.”</p><footer>A wedding client</footer></blockquote>${bubble(pick('mom-videos'), 'msg--in')}</div></div></section>

<section class="blk blk--join"${lit('khigga')}><div class="wide two two--flip">${shot('khigga', { cls: 'tile', sizes: '(min-width:1000px) 42vw, 94vw', pos: '50% 38%' })}<div class="lamp lamp__c lamp--xl"><h2 class="h2" data-words>Every culture has <i>its dance floor.</i></h2><blockquote class="quote"><p>“Did you know the popular Assyrian dance, Khigga, is one of the oldest traditional dances, symbolizing unity &amp; strength? At weddings, it’s a way to celebrate new beginnings &amp; I honestly think that’s so beautiful.”</p><footer>My caption, July 2025</footer></blockquote></div></div></section>

${faqSection('Good questions.', qa, 'sana-makeup')}
${closer({ look: 'big', title: 'Save me <br><i>the date.</i>', text: 'Tell me when it is and I’ll tell you if I’m free.', shot: 'engagement-rings', pos: '50% 66%', go: when })}`
};
