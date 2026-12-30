// Превращает каждую страницу в готовый HTML с собственными метаданными.
// SITE_URL (полный адрес сайта) нужен для canonical, картинки в соцсетях и sitemap.xml.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { base, notFound, pages, render } from '../.ssr/entry-server.js';

const site = (process.env.SITE_URL ?? '').replace(/\/$/, '');
const template = await readFile('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const fonts = (await readdir('dist/assets')).filter((f) => /^(exo-2|golos-text)-cyrillic-wght.*\.woff2$/.test(f));
const preload = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${base}assets/${f}" crossorigin />`);

for (const p of [...pages, notFound]) {
  const known = p !== notFound;
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="VOIDWORKS" />`,
    `<meta property="og:locale" content="ru_RU" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(known ? [] : ['<meta name="robots" content="noindex" />']),
    ...(site && known
      ? [
          `<link rel="canonical" href="${site}${p.path}" />`,
          `<meta property="og:url" content="${site}${p.path}" />`,
          `<meta property="og:image" content="${site}/og.png" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
        ]
      : []),
    ...preload,
  ].join('\n    ');

  const file = join('dist', known ? `${p.path}index.html` : '404.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(p.path)));
}

await writeFile('dist/.nojekyll', '');
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  const urls = pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
await rm('.ssr', { recursive: true, force: true });
console.log(`Готово: ${pages.length} страниц и 404.html${site ? `, адрес ${site}` : ' (SITE_URL не задан: без canonical и sitemap)'}`);
