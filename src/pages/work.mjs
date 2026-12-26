import { shot, closer, ghost, lit, sign } from '../layout.mjs';
import { wall, shots } from '../content.mjs';
const cats = [['all', 'All'], ['weddings', 'Weddings'], ['parties', 'Parties'], ['portraits', 'Portraits'], ['brands', 'Brands']], kinds = [['all', 'Both'], ['photo', 'Photography'], ['content', 'iPhone content']];
const seg = `<div class="seg" role="group" aria-label="Filter by type">${kinds.map(([k, t], i) => `<button type="button" class="seg__b" data-kindf="${k}" aria-pressed="${!i}">${i ? sign(k) : ''}${t}</button>`).join('')}</div>`;
const count = c => c === 'all' ? wall.length : wall.filter(id => shots[id].cat === c).length;
export default {
  name: 'Work', theme: 't-work', title: 'Weddings, parties, portraits and brands', preload: 'sana-makeup', preloadSizes: '(min-width:900px) 24vw, 46vw',
  description: 'Weddings, parties, portraits and brands in Chicago and Texas, photographed and filmed by Shot with Pyaar. Filter by event, or by photography and iPhone content.',
  body: `<section class="top wkh"${lit('sana-makeup')}><div class="wrap"><h1 class="h1 h1--xl" data-words>Shot with love. <br><i>Shot with pyaar.</i></h1></div></section>
<section class="wk" data-gallery data-lightwall data-note="Your grid mixes everything. Here one tap shows only weddings, parties, portraits or brands. The light follows the photos.">
<div class="wk__kinds"><span class="wk__k" aria-hidden="true">Show</span>${seg}</div>
<div class="wk__bar"><div class="wk__pill"><div class="wk__sc">${sign('filter', 'wk__f')}<div class="chips" role="group" aria-label="Filter by event">${cats.map(([k, t], i) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${!i}">${t}<sup>${count(k)}</sup></button>`).join('')}</div>${seg}</div></div></div>
<div class="wrap"><div class="mas" data-mas>${wall.map((id, i) => shot(id, { cls: 'mas__i', sizes: '(min-width:1080px) 24vw, (min-width:640px) 32vw, 46vw', eager: i < 4, label: 'sign' })).join('')}</div><p class="wk__none" hidden>Nothing here yet. <button type="button" class="tlink" data-showall>Show everything</button></p>
<p class="wk__more">${ghost('https://www.instagram.com/shotwithpyaar/', 'More on Instagram', 'target="_blank" rel="noopener"')}</p></div></section>
${closer({ look: 'flip', title: 'You could be next <i>on this wall.</i>', text: 'Tell me what you’re planning. Weddings, parties, portraits, launches: I’d love to hear it.', shot: 'lily-reach', pos: '50% 27%', alt: ['photo-or-content.html', 'Photo or content?'] })}`
};
