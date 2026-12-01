// Listar allt låtsasinnehåll som ska bytas ut innan appen visas för testare.
// Kör: npm run mock:report
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(import.meta.dirname, '..', 'src');
const pattern = /LÅTSASINNEHÅLL|MockNotice|MockBadge/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(name) ? [p] : [];
  });
}

const hits = walk(root)
  .filter((f) => !f.includes(`${join('src', 'components')}`))
  .filter((f) => pattern.test(readFileSync(f, 'utf8')))
  .map((f) => relative(join(root, '..'), f))
  .sort();

console.log(`Låtsasinnehåll i ${hits.length} filer:\n`);
for (const h of hits) console.log(`  ${h}`);
