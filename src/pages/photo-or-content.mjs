import { shot, feed, btn, ghost, faqSection, faqSchema, closer, lit, light, list, VIOLET } from '../layout.mjs';
import { quiz, compare } from '../parts.mjs';
import { versus, faqs } from '../content.mjs';
const qa = [faqs.both, faqs.delivery, faqs.use];
export default {
  name: 'Photo or content?', theme: 't-vs', title: 'Content creation vs. photography', preload: 'engagement-dance', preloadSizes: '(min-width:900px) 18vw, 44vw',
  description: 'iPhone content in 4K, delivered next day, or professional camera photos, polished and edited. Take the five question quiz to see which one you need.',
  schema: [faqSchema(qa)],
  body: `<section class="top vs"${lit(['#8a3f8f', '#ffb52e'])} data-note="Your pinned post, as a page people can find. The phone plays through your reels. The camera side holds still." data-over=".vs__in"><div class="wrap"><h1 class="h1 h1--c" data-words>What’s the <i>difference?</i></h1>
<div class="vs__in"><article class="vs__c" style="${light(['#2f62a8', '#8fd0ff'])}"><div class="vs__pic">${feed(['engagement-dance', 'khigga', 'dholki-hands', 'nikkah-car'], { eager: true, sizes: '(min-width:900px) 18vw, 44vw' })}</div><div class="vs__t"><h2 class="h2">${versus.content.name}</h2>${list(versus.content.list)}${ghost('work.html#content', 'See the iPhone content')}</div></article>
<article class="vs__c" style="${light('sana-makeup')}"><div class="vs__pic vs__pic--print">${shot('sana-makeup', { label: false, eager: true, sizes: '(min-width:900px) 20vw, 50vw' })}</div><div class="vs__t"><h2 class="h2">${versus.photo.name}</h2>${list(versus.photo.list)}${ghost('work.html#photo', 'See the photography')}</div></article></div></div></section>

<section class="sec blk same"${lit('nasr-embrace')}><div class="wide two"><div class="lamp lamp--dim lamp__c"><h2 class="h2 h2--two" data-words>See it <br><i>for yourself.</i></h2><div><blockquote class="quote"><p>“Not all visuals serve the same purpose 📱📸 It’s all about blending the two: 4K iPhone + g7x content for those real time moments &amp; professional camera shots for the ones you’ll frame forever.”</p></blockquote><p class="body">The same hug, a moment apart. Drag the line. On the left, an iPhone frame: bright, quick, straight from the moment. On the right, a camera photo: softer background, deeper color, ready for a frame.</p></div></div>${compare()}</div></section>

<section class="blk blk--join quizz" id="quiz"${lit(VIOLET)} data-note="Five taps, one clear answer with reasons from your own post. The result goes straight into the DM." data-see=".quiz"><div class="wide"><div class="lamp quizz__in"><div class="quizz__copy"><h2 class="h2" data-words>Not sure? <br><i>Five quick questions.</i></h2><p class="lead">You’ll get an answer and the reasons why.</p></div>${quiz()}</div></div></section>

${faqSection('Good questions.', qa, 'lily-tree')}
${closer({ look: 'mid closer--both', title: '<span>Or just</span> <i>have both.</i>', text: '“Your story deserves to be captured in every way 🩷”', shot: 'walima-clouds', pos: '50% 46%', shot2: 'nimrah-cake-cut', pos2: '100% 30%', go: `<div class="row picks picks--3">${[['both', 'Both'], ['content', 'Content'], ['photo', 'Photos']].map(([v, t], i) => btn('inquire.html', t, i ? 'btn--line' : '', `data-set="cover:${v}"`)).join('')}</div>` })}`
};
