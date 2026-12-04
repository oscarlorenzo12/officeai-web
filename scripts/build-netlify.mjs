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
  let output = source.replaceAll(oldBase, base);
  if (name === 'aviso-legal.html') {
    const endpoint = 'https://zzzodfhbwnpnwnmgjdyw.supabase.co/functions/v1/officeai-legal-identification';
    if (!output.includes(endpoint)) throw new Error('Public legal notice endpoint missing');
    output = output.replace(endpoint, '/identificacion-legal.json');
  }
  writeFileSync(join(dest, name), output);
  if (output.includes('oscarlorenzo12.github.io')) console.warn('Review remaining old-host reference: ' + name);
}
writeFileSync(join(dest, '_redirects'), '/identificacion-legal.json https://zzzodfhbwnpnwnmgjdyw.supabase.co/functions/v1/officeai-legal-identification 200\n');
console.log('Prepared ' + entries.length + ' HTML pages for ' + base + '; docs and backend source excluded.');
