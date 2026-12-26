import { bubble, closer, shot, feed, lit } from '../layout.mjs';
import { notes } from '../content.mjs';
/* one message leads its own section, two sit with the photo they are about, the rest fill the wall */
const by = id => notes.find(n => n.id === id), lead = by('mom-videos'), pics = { riya: 'riya-roses', launch: 'candle-studio' };
const order = ['special-day', 'killed-it', 'riya', 'mom-wedding', 'on-and-off', 'insane', 'launch', 'videos', 'salaam', 'gift', 'recommend'];
const cell = id => pics[id] ? `<div class="nw__cell nw__cell--pic">${shot(pics[id], { sizes: '(min-width:1080px) 30vw, (min-width:620px) 46vw, 92vw', label: false, cls: id === 'riya' ? 'shot--full' : '' })}${bubble(by(id), 'msg--in')}</div>` : `<div class="nw__cell">${bubble(by(id), 'msg--in')}</div>`;
export default {
  name: 'Pyaar notes', theme: 't-notes', title: 'Pyaar notes: what clients say', preload: 'nikkah-car', preloadSizes: '(min-width:900px) 40vw, 92vw',
  description: 'Real messages from Shot with Pyaar clients, word for word. Weddings, showers, graduations and launches in Chicago and Texas.',
  body: `<section class="top split nh"${lit('nikkah-car')}><div class="wrap split__in"><div class="split__copy"><h1 class="h1 h1--xl" data-words>Feeling <br><i>the pyaar.</i></h1><p class="lead">Messages from the people I’ve photographed and filmed, word for word. Typos, caps lock and all.</p></div><div class="nh__pic">${shot('nikkah-car', { sizes: '(min-width:900px) 46vw, 92vw', eager: true, label: false, pos: '50% 34%' })}</div></div></section>
<section class="sec nw"${lit('sana-makeup')} data-note="Most of these are from your pyaar notes highlight, without names, the way you posted them. Every word is theirs." data-see=".nw__cell"><div class="wrap"><div class="nw__in" data-chat data-level>${order.map(cell).join('')}</div></div></section>
<section class="sec nq"${lit('mehndi-rings')} data-note="This one message sells your reels better than we could, so it gets a section to itself."><div class="wrap nq__in"><blockquote class="nq__q"><p class="nq__a">“${lead.text[0]}”</p><p class="nq__b">“${lead.text[1]}”</p><footer>${lead.who}<span>My caption: “${lead.said}”</span></footer></blockquote><div class="nq__pic">${feed(['khigga', 'walima-clouds', 'manjay-garland', 'rukhsati'], { sizes: '(min-width:900px) 24vw, 64vw' })}</div></div></section>
${closer({ title: 'Your mom will want <i>to see these.</i>', text: 'Tell me what you’re planning and let’s give her something to show the aunties.', shot: 'nimrah-cake-cut', pos: '78% 50%' })}`
};
