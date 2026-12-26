// The interactive tools. Markup lives here, behaviour in assets/js/tools.js. They all share one saved plan, so answers follow the visitor to the inquiry.
import { readFileSync } from 'node:fs';
import { img, heartSvg, btn } from './layout.mjs';
const site = JSON.parse(readFileSync(new URL('./site.json', import.meta.url)));
import { functions, types } from './content.mjs';

/* shown only when scripts are off */
const plain = `<noscript><div class="plain"><p>This part needs JavaScript. You can still reach me these two ways.</p><div class="row"><a class="btn" href="${site.dm}" target="_blank" rel="noopener"><span>Send a DM</span></a><a class="tlink" href="${site.form}" target="_blank" rel="noopener">Open the inquiry form</a></div></div></noscript>`;
const why = { date: 'So I can check I’m free.', cover: 'So I bring the right cameras.', type: 'A nikkah and a matcha bar need different things.', hours: 'A guess is fine.' };
const ticks = reasons => `<ul class="ticks${reasons ? ' ticks--why' : ''}" aria-label="What your message includes">${[['date', 'Date'], ['cover', 'Photo or content'], ['type', 'Type of event'], ['hours', 'Estimated hours']].map(([k, t]) => `<li data-tick="${k}">${heartSvg('ticks__h')}${reasons ? `<span>${t}<em>${why[k]}</em></span>` : t}</li>`).join('')}</ul>`;
export const dmWriter = ({ reasons } = {}) => `${plain}<div class="dm" data-dm>
<form class="dm__form glass" novalidate onsubmit="return false">
<p class="dm__line">Hi! I’m planning <label class="blank"><span class="sr">What are you planning?</span><select name="type"><option value="">what?</option>${types.map(([t]) => `<option value="${t}">${t}</option>`).join('')}</select></label> in <label class="blank"><span class="sr">Which city?</span><input name="city" type="text" placeholder="which city?" autocomplete="off" autocapitalize="words" maxlength="40"></label><span class="dm__when"> on <span class="nb"><label class="blank blank--date ask is-empty" data-ask="which date?"><span class="sr">Date</span><input name="date" type="date"></label>.</span> I’d\u00a0need you for about <span class="step" role="group" aria-label="Estimated hours"><button type="button" class="step__b" data-step="-1" aria-label="One hour less">−</button><output class="step__o" name="hours">?</output><button type="button" class="step__b" data-step="1" aria-label="One hour more">+</button></span> <span class="dm__hrs">hours</span>.</span><span class="dm__fns" hidden></span> I’d\u00a0love <span class="nb"><label class="blank"><span class="sr">Photography, content or both?</span><select name="cover"><option value="">photos or content?</option><option value="photo">photography</option><option value="content">content creation</option><option value="both">photos and content</option></select></label>.</span></p>
<p class="late" data-late role="status" hidden>That date has already passed. Pick one that’s coming up and it goes in your message.</p>
<ol class="plan__list dm__list" aria-label="Your functions" hidden></ol>
<label class="dm__extra"><span>Anything else I should know? <em>Optional</em></span><textarea name="note" rows="2" maxlength="400" placeholder="The theme, the venue, the song you’re walking in to"></textarea></label>
<p class="dm__tools"><button type="button" class="tlink" data-nodate>I don’t have a date yet</button><a class="tlink" data-more href="weddings.html#planner">More than one function? Plan them all</a><button type="button" class="tlink" data-wed hidden></button><button type="button" class="tlink" data-reset hidden>Start over</button></p>
${reasons ? ticks(true) : ''}</form>
<div class="dm__side">
${reasons ? '' : ticks()}
<div class="dm__phone"><p class="dm__to">shotwithpyaar</p><p class="dm__eg">For example</p><div class="dm__msg" aria-live="polite"></div></div>
<div class="dm__go"><button type="button" class="btn" data-send="dm"><span>Copy and open Instagram</span></button><button type="button" class="btn btn--line" data-send="form"><span>Use the inquiry form</span></button></div>
<p class="dm__fine">Nothing is sent from this page. Your message is copied, Instagram opens, and you press send.</p>
</div></div>`;

export const compare = (sizes = '(min-width:900px) 42vw, 92vw') => `<div class="cmp" data-cmp><div class="cmp__a">${img('same-camera', { sizes })}</div><div class="cmp__b">${img('same-iphone', { sizes })}</div><span class="cmp__t cmp__t--l">iPhone content</span><span class="cmp__t cmp__t--r">Photography</span><input class="cmp__r" type="range" min="4" max="96" step="any" value="50" aria-label="Slide between the iPhone frame and the camera photo"><span class="cmp__h" aria-hidden="true">${heartSvg()}</span></div>`;

const qs = [
  ['When do you want to see it?', [['The very next day', 'c2'], ['When it’s polished and edited', 'p2'], ['Some now, the rest later', 'b2']]],
  ['Where will it live?', [['Reels, TikTok and stories', 'c2'], ['Frames, prints and albums', 'p2'], ['A website', 'p1'], ['All of it', 'b2']]],
  ['Which would you replay in ten years?', [['The noise, the laughing, the behind the scenes', 'c1'], ['One perfect still of the two of us', 'p1'], ['Don’t make me choose', 'b1']]],
  ['Is someone else already shooting it?', [['Yes, I have a photographer', 'c2'], ['Yes, I have a videographer', 'p1'], ['No, nobody yet', 'b1']]],
  ['What is it for?', [['My wedding', 'n'], ['A party or shower', 'n'], ['Portraits or graduation', 'p1'], ['My business', 'c1']]]
];
export const quiz = () => `${plain}<div class="quiz glass" data-quiz id="quiz-box"><div class="quiz__top"><ol class="quiz__dots" aria-hidden="true">${qs.map(() => '<li></li>').join('')}</ol><button type="button" class="tlink quiz__back" hidden>Back</button></div>
${qs.map(([q, o], i) => `<fieldset class="quiz__q" data-q="${i}"${i ? ' hidden' : ''}><legend class="h3">${q}</legend><div class="quiz__o">${o.map(([t, s]) => `<button type="button" class="opt" data-s="${s}">${t}</button>`).join('')}</div></fieldset>`).join('')}
<div class="quiz__r" hidden tabindex="-1"><p class="quiz__k">You’re a</p><h3 class="h2 quiz__t"></h3><p class="lead quiz__w"></p><ul class="quiz__l"></ul><div class="row">${btn('inquire.html', 'Put it in my DM')}<button type="button" class="tlink" data-again>Take it again</button></div></div></div>`;

export const planner = head => `${plain}<div class="plan lamp" data-plan>${head}<div class="plan__pick" role="group" aria-label="Choose your functions">${functions.map(f => `<button type="button" class="pick" data-fn="${f.id}" aria-pressed="false" style="--c:${f.bg}">${heartSvg('pick__h')}${f.name}</button>`).join('')}<button type="button" class="pick" data-fn="other" aria-pressed="false" style="--c:#fff">${heartSvg('pick__h')}Something else</button></div>
<div class="plan__body glass"><ol class="plan__list"></ol><div class="plan__empty"><p>Tap the functions you’re having. Add a date if you know it, and guess the hours: estimates are fine.</p><div class="plan__eg" aria-hidden="true"><p>For example</p>${[['mehndi', 'Fri, Jun 18', '5 hours'], ['nikkah', 'Sat, Jun 19', '3 hours'], ['walima', 'Sun, Jun 20', '4 hours']].map(([id, d, t]) => { const f = functions.find(x => x.id === id); return `<p style="--c:${f.bg}"><b>${f.name}</b><span>${d}</span><span>${t}</span></p>`; }).join('')}</div></div>
<div class="plan__sum" hidden><p class="plan__tot"></p><div class="row">${btn('inquire.html', 'Put it in my DM')}<button type="button" class="btn btn--line" data-share><span>Send it to mom first</span></button><button type="button" class="tlink" data-clear>Clear</button></div></div></div></div>`;

const group = (name, label, opts, multi) => `<fieldset class="brief__g" data-g="${name}" data-multi="${multi ? 1 : 0}"><legend>${label}</legend><div class="chips">${opts.map(o => `<button type="button" class="chip" aria-pressed="false" data-v="${o}">${o}</button>`).join('')}</div></fieldset>`;
export const brief = head => `${plain}<div class="brief lamp" data-brief><div class="brief__form">${head}${group('who', 'You are a', ['Restaurant', 'Café', 'Shop', 'Studio', 'Beauty business', 'Product brand', 'Host of an event'])}${group('see', 'People should see', ['The space', 'Things being made', 'The product up close', 'The people behind it', 'The crowd on the day'], true)}${group('live', 'It will live on', ['Reels and TikTok', 'Our website', 'Menus and prints'], true)}</div>
<div class="brief__card glass"><div class="brief__pic" aria-hidden="true">${img('garden-fan', { sizes: '(min-width:1000px) 40vw, 1px', alt: '', pos: '50% 40%' })}</div><p class="brief__k">Your brief</p><p class="brief__t h3">Pick a few and your brief appears here.</p><ul class="brief__l"></ul><p class="brief__n" hidden>Your wedding plan is still saved. This message is about your business.</p><div class="row brief__go" hidden>${btn('inquire.html', 'Put it in my DM')}</div></div></div>`;
