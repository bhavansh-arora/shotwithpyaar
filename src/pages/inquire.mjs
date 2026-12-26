import { faqBlock, faqSchema, img, lit, ghost, VIOLET } from '../layout.mjs';
import { dmWriter } from '../parts.mjs';
import { faqs } from '../content.mjs';
import site from '../site.json' with { type: 'json' };
const qa = [faqs.open, faqs.form, faqs.booked];
export default {
  name: 'Inquire', theme: 't-inq', title: 'Inquire and book', preload: '',
  description: 'Fill in the blanks and your message to Shot with Pyaar is written: date, photo or content, type of event and estimated hours. Send it by DM or use the inquiry form.',
  schema: [faqSchema(qa)],
  body: `<section class="top iq"${lit(VIOLET)} data-note="Whatever people picked on other pages is already filled in here. Then it opens your DMs or your own Jotform." data-see="[data-dm]" data-over="[data-dm]"><div class="wrap"><div class="head"><h1 class="h1" data-words>Every project begins with <i>a little bit of pyaar.</i></h1><div class="head__r"><p>And four details. “Providing these details helps me plan properly &amp; arrive with the right equipment and setup.”</p></div></div><div>${dmWriter({ reasons: true })}</div></div></section>

<section class="sec blk"${lit('mehndi-palms')}><div class="wide two two--ask"><div class="lamp hi">${img('mehndi-palms', { sizes: '(min-width:1000px) 42vw, 94vw', pos: '50% 72%', alt: '' })}<div class="hi__c"><h2 class="h2" data-words>Or just <i>say hi.</i></h2><p class="lead">No date, no plan, only an idea? That’s a fine place to start.</p><div class="row">${ghost(site.dm, 'Say hi on Instagram', 'target="_blank" rel="noopener"')}</div></div></div><div class="lamp lamp__c asks"><h2 class="h2 h2--two" data-words>Before you <br><i>send it.</i></h2>${faqBlock(qa, true)}</div></div></section>`
};
