// Builds every page from src/ into this folder. Run: node build.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { layout } from './src/layout.mjs'; import * as content from './src/content.mjs'; import { heart } from './src/brand.mjs';
const root = path.dirname(fileURLToPath(import.meta.url)), site = JSON.parse(fs.readFileSync(path.join(root, 'src/site.json'), 'utf8'));
const { shots, wall, functions, types } = content;
const tour = []; for (const p of content.tour) tour.push([p + '.html', (await import(pathToFileURL(path.join(root, 'src/pages', p + '.mjs')).href)).default.body.split(' data-note="').length - 1]);
fs.writeFileSync(path.join(root, 'assets/js/data.js'), '// Built from src/content.mjs and src/brand.mjs. Do not edit here.\nwindow.SWP=' + JSON.stringify({ shots, wall, functions, types, heart, tour, pages: site.pages, links: { ig: site.instagram, dm: site.dm, form: site.form } }) + ';\n');
const hash = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
const v = Object.fromEntries(['assets/css/main.css', 'assets/js/data.js', 'assets/js/core.js', 'assets/js/motion.js', 'assets/js/tools.js'].map(f => [f, f + '?v=' + hash(f)]));
/* keeps “I” with the word after it, so it never sits alone at the end of a line. Only text is touched, never tags, scripts or styles */
const tidy = html => html.replace(/<(script|style|textarea|title)\b[\s\S]*?<\/\1>|<[^>]*>|([^<]+)/g, (m, _t, text) => text ? text.replace(/(^|[\s(“])I (?=[a-z])/g, '$1I\u00a0') : m);
const files = fs.readdirSync(path.join(root, 'src/pages')).filter(f => f.endsWith('.mjs')).sort(), listed = [];
for (const f of files) {
  const { default: page } = await import(pathToFileURL(path.join(root, 'src/pages', f)).href), out = f.replace('.mjs', '.html');
  fs.writeFileSync(path.join(root, out), tidy(layout({ ...page, file: out }, site, v))); if (!page.hidden) listed.push(out);
}
const loc = f => site.url + '/' + (f === 'index.html' ? '' : f);
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.sort((a, b) => (b === 'index.html') - (a === 'index.html')).map(f => `  <url><loc>${loc(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built ${files.length} pages${site.indexable ? '' : ' (hidden from search until "indexable" is true in src/site.json)'}`);
