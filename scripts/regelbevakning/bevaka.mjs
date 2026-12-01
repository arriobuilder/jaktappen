// Regelbevakning, PROTOTYP.
// Hämtar lagarna som korten hänvisar till från riksdagens öppna data och jämför med ett sparat
// utgångsläge. Ändras "t.o.m. SFS" eller texten listas korten som bygger på lagen, så att de kan
// granskas på nytt. Ändrar aldrig något kort.
//
//   npm run regler:bevaka              jämför med utgångsläget, avslutar med kod 1 vid ändring
//   npm run regler:bevaka -- --spara   sparar dagens läge som nytt utgångsläge (efter granskning)
//
// Täcker SFS (lagar och förordningar). Naturvårdsverkets föreskrifter (NFS) och myndighetssidor
// bevakas inte än.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const here = import.meta.dirname;
const root = join(here, '..', '..');
const baselinePath = join(here, 'utgangslage.json');
const save = process.argv.includes('--spara');

/** Kort och deras källtexter. Läser innehållstjänstens filer om de finns, annars underlaget. */
function loadCards() {
  const contentDir = join(root, 'content', 'cards');
  const cards = [];
  if (existsSync(contentDir)) {
    for (const f of readdirSync(contentDir).filter((n) => n.endsWith('.json'))) {
      const data = JSON.parse(readFileSync(join(contentDir, f), 'utf8'));
      for (const c of Array.isArray(data) ? data : (data.cards ?? [data])) {
        cards.push({ id: c.id, text: JSON.stringify(c.source ?? c.sources ?? '') });
      }
    }
  }
  if (cards.length === 0) {
    const underlag = ['docs/underlag', 'docs']
      .map((d) => join(root, d, '2026-11-23-jaktapp-25-fragor.json'))
      .find((p) => existsSync(p));
    const data = JSON.parse(readFileSync(underlag, 'utf8'));
    for (const q of data.fragor) cards.push({ id: q.id, text: `${q.kalla} ${q.kallaUrl ?? ''}` });
  }
  return cards;
}

/** "Jaktförordning (1987:905)" och "sfs-1987-905" → "1987:905". */
function sfsRefs(text) {
  const refs = new Set();
  for (const m of text.matchAll(/\((\d{4}):(\d+)\)/g)) refs.add(`${m[1]}:${m[2]}`);
  for (const m of text.matchAll(/sfs-(\d{4})-(\d+)/g)) refs.add(`${m[1]}:${m[2]}`);
  return [...refs];
}

async function fetchLaw(ref) {
  const [year, nr] = ref.split(':');
  const url = `https://data.riksdagen.se/dokument/sfs-${year}-${nr}.text`;
  const res = await fetch(url, { headers: { 'User-Agent': 'jaktappen-regelbevakning' } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const text = await res.text();
  const title = text.split('\n')[0].trim();
  const amended = text.match(/Ändrad:\s*(t\.o\.m\.\s*SFS\s*[\d:]+)/)?.[1] ?? 'okänd';
  const body = text.split('\n').slice(10).join('\n');
  const hash = createHash('sha256').update(body).digest('hex').slice(0, 16);
  return { ref, title, amended, hash, url: url.replace('.text', '.html') };
}

const cards = loadCards();
const byLaw = new Map();
for (const c of cards)
  for (const r of sfsRefs(c.text)) byLaw.set(r, [...(byLaw.get(r) ?? []), c.id]);

const current = {};
for (const ref of [...byLaw.keys()].sort()) current[ref] = await fetchLaw(ref);

if (save || !existsSync(baselinePath)) {
  writeFileSync(
    baselinePath,
    JSON.stringify({ sparad: new Date().toISOString().slice(0, 10), lagar: current }, null, 2) +
      '\n',
  );
  console.log(`Utgångsläge sparat för ${Object.keys(current).length} lagar.`);
  process.exit(0);
}

const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
let changed = 0;
const lines = [`Regelbevakning mot utgångsläget ${baseline.sparad}`, ''];
for (const [ref, now] of Object.entries(current)) {
  const before = baseline.lagar[ref];
  const ids = byLaw.get(ref).join(', ');
  if (!before) {
    lines.push(`NY      ${now.title}: finns inte i utgångsläget. Kort: ${ids}`);
    changed++;
  } else if (before.amended !== now.amended || before.hash !== now.hash) {
    lines.push(`ÄNDRAD  ${now.title}: ${before.amended} → ${now.amended}. Granska kort: ${ids}`);
    lines.push(`        ${now.url}`);
    changed++;
  } else {
    lines.push(`OK      ${now.title} (${now.amended}). Kort: ${ids}`);
  }
}
lines.push('', 'Bevakas inte än: Naturvårdsverkets föreskrifter (NFS) och myndighetssidor.');
console.log(lines.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) {
  writeFileSync(process.env.GITHUB_STEP_SUMMARY, '```\n' + lines.join('\n') + '\n```\n', {
    flag: 'a',
  });
}
process.exit(changed ? 1 : 0);
