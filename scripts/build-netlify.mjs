import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dest = join(root, 'dist');
const oldBase = 'https://oscarlorenzo12.github.io/officeai-web/';
const site = process.env.URL;
if (!site) throw new Error('URL must be the configured Netlify production site URL');
const parsed = new URL(site);
if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) {
  throw new Error('Expected HTTPS site origin without path');
}
const base = parsed.origin + '/';
const entries = readdirSync(root, { withFileTypes: true })
  .filter(e => e.isFile() && e.name.endsWith('.html')).map(e => e.name);
for (const name of ['index.html', 'ventas.html', 'admin.html', 'clientes.html', 'aviso-legal.html', 'privacidad.html']) {
  if (!entries.includes(name)) throw new Error('Required page missing: ' + name);
}
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
for (const name of entries) {
  const source = readFileSync(join(root, name), 'utf8');
  const output = source.replaceAll(oldBase, base);
  writeFileSync(join(dest, name), output);
  if (output.includes('oscarlorenzo12.github.io')) console.warn('Review remaining old-host reference: ' + name);
}
console.log('Prepared ' + entries.length + ' HTML pages for ' + base + '; docs and backend source excluded.');
