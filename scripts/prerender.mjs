import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { build } from 'vite';

await build({ build: {
  ssr: 'src/render.jsx', outDir: 'node_modules/.portfolio-ssr', copyPublicDir: false,
  rollupOptions: { output: { entryFileNames: 'render.mjs' } },
}});
const { pages } = await import('../node_modules/.portfolio-ssr/render.mjs');
const template = await readFile('dist/index.html', 'utf8');
const entries = [];
for (const { path, url, head, html } of pages()) {
  const file = path === '/404' ? 'dist/404.html' : 'dist' + (path === '/' ? '' : path) + '/index.html';
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, template.replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>'));
  if (path !== '/404') entries.push('<url><loc>' + url + '</loc></url>');
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n');
