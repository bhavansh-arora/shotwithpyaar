import { img, btn, ghost, lit } from '../layout.mjs';
export default {
  name: 'Not found', theme: 't-404', hidden: true, title: 'Page not found', description: 'This page is out of focus.', preload: '',
  body: `<section class="top split nf"${lit('lily-reach')}><div class="wrap split__in"><div class="split__copy"><h1 class="h1" data-words>This one’s <i>out of focus.</i></h1><p class="lead">The page you wanted isn’t here. Tap the photo to sharpen it, or head back.</p><div class="row">${btn('index.html', 'Back to the start')}${ghost('work.html', 'See the work')}</div></div><button type="button" class="nf__pic" data-focus aria-label="Bring the photo into focus">${img('lily-reach', { sizes: '(min-width:900px) 40vw, 80vw', eager: true })}</button></div></section>`
};
