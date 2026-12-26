import { shot, btn, ghost, bubble, faqSection, faqSchema, closer, lit, VIOLET } from '../layout.mjs';
import { planner } from '../parts.mjs';
import { functions, notes, faqs } from '../content.mjs';
const pick = id => notes.find(n => n.id === id), qa = [faqs.vendor, faqs.where, faqs.need];
/* every function has its own arrangement: r photo on the right, l photos on the left, two a small photo over the big one, mosaic three photos, pair two tall ones, mid the photo in the middle with the words in the corners.
   The first photo gives the card its light, unless lamp names another one */
const LOOK = {
  'baat-pakki': { as: 'r', pics: [['baatpakki-henna', '100% 0%']] },
  dholki: { as: 'l mosaic', lamp: 'nimrah-hands', pics: [['nimrah-cake-cut', '86% 40%'], ['nimrah-hands', '50% 74%'], ['dholki-hands', '50% 62%']] },
  manjay: { as: 'mid', pics: [['manjay-garland', '50% 24%']] },
  mehndi: { as: 'r two', pics: [['mehndi-rings', '50% 42%'], ['mehndi-palms', '50% 75%']] },
  nikkah: { as: 'l pair', pics: [['nikkah-rings', '50% 27%'], ['nikkah-car', '48% 40%']] },
  rukhsati: { as: 'r', pics: [['rukhsati', '50% 34%']] },
  walima: { as: 'mid turn', pics: [['walima-clouds', '50% 50%']] }
};
const WIDE = { r: '(min-width:1000px) 48vw, 92vw', l: '(min-width:1000px) 50vw, 60vw', mid: '(min-width:1000px) 36vw, 92vw' };
const card = (f, i) => {
  const k = LOOK[f.id], as = k.as.split(' '), two = as.includes('two');
  return `<section class="fn ${as.map(x => 'fn--' + x).join(' ')}" id="${f.id}"${lit(k.lamp || k.pics[0][0])}${i ? '' : ' data-note="Your photo, its own light, and what each function means. The button on every card adds it to a plan." data-see=".fn__in"'}><div class="fn__in"><div class="fn__pics">${k.pics.map(([id, pos], n) => shot(id, { sizes: n ? '(min-width:1000px) 26vw, 44vw' : as.includes('pair') ? '(min-width:1000px) 32vw, 52vw' : WIDE[as[0]], pos, label: !n, cls: n && two ? 'fn__more' : '' })).join('')}</div>
<div class="fn__copy"><h2 class="fn__n">${f.name}</h2><p class="fn__what">${f.tell}</p><blockquote class="fn__say"><p>“${f.say}”</p></blockquote>${f.credit ? `<p class="credit">${f.credit}</p>` : ''}<button type="button" class="btn" data-add="${f.id}" aria-pressed="false"><span>Add to my plan</span></button></div></div></section>`;
};
const when = `<form class="row save" data-save novalidate onsubmit="return false"><label class="fld fld--d ask is-empty" data-ask="Your date?"><span class="sr">Your date</span><input type="date" name="when"></label>${btn('inquire.html', 'Write your DM', '', 'data-set="type?:a wedding"')}</form><p class="late" data-late role="status" hidden>That date has already passed. Pick one that’s coming up.</p>`;
export default {
  name: 'Weddings', theme: 't-wed', title: 'South Asian wedding photographer, Chicago', preload: 'engagement-dance', preloadSizes: '(min-width:900px) 34vw, 70vw',
  description: 'From the baat pakki to the walima: photography and iPhone content for dholkis, mehndis, nikkahs and receptions in Chicago and Texas. Plan your functions.',
  schema: [faqSchema(qa)],
  body: `<section class="top split whero"${lit('engagement-dance')} data-note="So much of your feed is weddings, so they get their own page. It opens on Hisham and Bana mid spin." data-see=".duo"><div class="wrap split__in"><div class="split__copy"><h1 class="h1" data-words>From the baat pakki <i>to the walima.</i></h1><p class="lead">Each one has its own colors, songs and aunties. I photograph it, film it, or both.</p><div class="row">${btn('#planner', 'Plan your functions')}${ghost('#baat-pakki', 'See all seven')}</div></div>
<div class="duo">${shot('engagement-dance', { cls: 'duo__a', sizes: '(min-width:900px) 34vw, 70vw', eager: true, pos: '50% 60%' })}${shot('sana-makeup', { cls: 'duo__b', sizes: '(min-width:900px) 18vw, 40vw', eager: true, pos: '50% 50%' })}</div></div></section>

<div class="fnstack">${functions.map(card).join('')}</div>

<section class="sec planner" id="planner"${lit(VIOLET)} data-note="A planner only a South Asian wedding photographer would need. It adds up the hours and puts every date in the message."><div class="wrap"><div class="head"><h2 class="h2" data-words>Plan your functions.</h2><div class="head__r"><p>Pick the ones you’re having, and I’ll know exactly what you need before we even talk.</p></div></div>${planner()}</div></section>

<section class="sec pair"${lit('sana-mirror')} data-note="One note about feeling comfortable with you, and one from a mom who got to see everything she’d missed." data-see=".pair__msgs"><div class="wrap pair__in"><div class="pair__pic">${shot('sana-mirror', { sizes: '(min-width:900px) 42vw, 92vw' })}</div><div class="pair__msgs" data-chat>${bubble(pick('special-day'), 'msg--in')}${bubble(pick('mom-videos'), 'msg--in')}</div></div></section>

<section class="sec khigga"${lit('khigga')}><div class="wrap khigga__in"><div class="khigga__copy"><h2 class="h2" data-words>Every culture has <i>its dance floor.</i></h2><blockquote class="quote"><p>“Did you know the popular Assyrian dance, Khigga, is one of the oldest traditional dances, symbolizing unity &amp; strength? At weddings, it’s a way to celebrate new beginnings &amp; I honestly think that’s so beautiful.”</p><footer>My caption, July 2025</footer></blockquote></div><div class="khigga__pic">${shot('khigga', { as: 'phone', sizes: '(min-width:900px) 24vw, 64vw' })}</div></div></section>

${faqSection('Good questions.', qa, 'sana-makeup')}
${closer({ note: 'Every page ends with one next step. It always leads to your DMs or your own form.', title: 'Save me <i>the date.</i>', text: 'Tell me when it is and I’ll tell you if I’m free.', shot: 'engagement-rings', pos: '50% 66%', go: when })}`
};
