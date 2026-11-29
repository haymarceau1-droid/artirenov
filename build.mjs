// Générateur statique sans dépendance : `node build.mjs` écrit les pages HTML à la racine du dépôt.
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { SITE } from './src/site.mjs';
import { layout } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import services from './src/pages/services.mjs';
import realisations from './src/pages/realisations.mjs';
import methode from './src/pages/methode.mjs';
import entreprise from './src/pages/entreprise.mjs';
import contact from './src/pages/contact.mjs';
import legal from './src/pages/legal.mjs';

const pages = [...home, ...services, ...realisations, ...methode, ...entreprise, ...contact, ...legal];
const root = new URL('.', import.meta.url).pathname;

// Nettoie les anciennes sorties (dossiers générés uniquement)
const generatedDirs = new Set(pages.map((p) => p.url.split('/')[1]).filter((d) => d && !d.includes('.')));
for (const d of generatedDirs) if (existsSync(join(root, d))) rmSync(join(root, d), { recursive: true });

for (const p of pages) {
  const file = p.file || (p.url.endsWith('/') ? `${p.url}index.html` : p.url);
  const out = join(root, file);
  mkdirSync(dirname(out), { recursive: true });
  const trail = p.trail?.length ? [{ title: 'Accueil', url: '/' }, ...p.trail] : [];
  writeFileSync(out, frenchSpaces(layout(p, p.render(), trail)));
}

const urls = pages.filter((p) => p.sitemap !== false && !p.noindex);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${SITE.url}${p.url}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`${pages.length} pages générées`);

// Espaces insécables avant ? ! : ; » et après « (uniquement dans le texte, hors balises, scripts et styles)
function frenchSpaces(html) {
  return html.replace(/(<(script|style)[\s\S]*?<\/\2>)|(<[^>]+>)|([^<]+)/g, (m, block, _t, tag, text) => {
    if (block || tag) return m;
    return text.replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  });
}
