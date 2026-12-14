// Turns every page listed in public/sitemap.xml into its own ready-made HTML file.
// Run after `vite build` and `vite build --ssr`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.env.NODE_ENV = 'production';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')));

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is not a clean build. Run "vite build" first.');
}
// The untouched shell answers every address that is not pre-rendered (portal, 404 and so on).
fs.writeFileSync(path.join(dist, 'spa.html'), template);

const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, loc]) => new URL(loc.trim()).pathname.replace(/\/$/, '') || '/');

const escape = (value) => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Replace a tag in <head>, or add it when the template has none. */
const setTag = (html, pattern, tag) => (
  pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => `  ${tag}\n</head>`)
);

const setMeta = (html, attr, name, content) => {
  if (content === undefined || content === null) return html;
  return setTag(html, new RegExp(`<meta ${attr}="${name}"[^>]*?/?>`), `<meta ${attr}="${name}" content="${escape(content)}" />`);
};

function applySeo(page, seo) {
  if (!seo) return page;
  let html = page;
  const keywords = Array.isArray(seo.keywords) ? seo.keywords.join(', ') : seo.keywords;

  if (seo.title) html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escape(seo.title)}</title>`);
  html = setTag(html, /<link rel="canonical"[^>]*?\/?>/, `<link rel="canonical" href="${escape(seo.canonical)}" />`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.robots || 'index, follow');
  html = setMeta(html, 'name', 'keywords', keywords || undefined);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:type', seo.ogType || 'website');
  html = setMeta(html, 'property', 'og:url', seo.canonical);
  html = setMeta(html, 'property', 'og:image', seo.ogImage);
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', seo.ogImage);

  if (seo.schemas.length > 0) {
    const data = seo.schemas.length === 1 ? seo.schemas[0] : seo.schemas;
    const json = JSON.stringify(data).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => `  <script id="page-jsonld-schema" type="application/ld+json">${json}</script>\n</head>`);
  }
  return html;
}

for (const route of routes) {
  const { html, seo } = await render(route);
  if (!seo) throw new Error(`No page title or description for ${route}. Is it a real route?`);

  const page = applySeo(template, seo).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  const file = path.join(dist, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
}

console.log(`Pre-rendered ${routes.length} pages into dist/`);
