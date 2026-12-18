// Pre-renders every route to static HTML so search engines see full content and per-page SEO tags.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { render, headHtml } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) throw new Error('Placeholders missing in dist/index.html');

const routes = ['/', '/cars/', '/destinations/', '/pricing/', '/about/', '/book/'];
for (const url of routes) {
  const html = template.replace('<!--app-head-->', headHtml(url)).replace('<!--app-html-->', render(url));
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('prerendered', url);
}
// 404 page (noindex); most static hosts serve /404.html for unknown URLs
const nf = '/page-not-found/';
fs.writeFileSync(path.join(dist, '404.html'), template.replace('<!--app-head-->', headHtml(nf)).replace('<!--app-html-->', render(nf)));
console.log('prerendered 404.html');
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
