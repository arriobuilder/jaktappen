// Licenskontroll för bild- och ljudkandidater, PROTOTYP.
// Läser kandidaterna i testkortsdokumentet och hämtar licens, upphovsperson och beskrivning från
// Wikimedia Commons API. Laddar inte ner några filer. Resultatet är ett underlag: en människa
// bekräftar licensen på filsidan och att bilden visar det kortet påstår.
//
//   npm run bilder:licens
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', '..');
const FREE = [/^CC0/i, /^CC BY(-SA)? \d/i, /^CC BY(-SA)?$/i, /public domain/i, /^PD/i];

const doc = ['docs/underlag', 'docs']
  .map((d) => join(root, d, '2026-11-30-testkort-format.md'))
  .find((p) => existsSync(p));
const rows = readFileSync(doc, 'utf8')
  .split('\n')
  .map((l) => l.match(/^\|\s*([^|]+?)\s*\|\s*`(File:[^`]+)`\s*\|/))
  .filter(Boolean)
  .map((m) => ({ cards: m[1], file: m[2] }));

/** Gör om HTML från Commons till ren text. Rensar tills inget ändras och tar bort lösa < och >. */
function strip(html = '') {
  let text = html;
  let previous;
  do {
    previous = text;
    text = text.replace(/<[^<>]*>/g, '');
  } while (text !== previous);
  return text.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

const results = [];
for (const r of rows) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo' +
    '&iiprop=extmetadata%7Curl%7Cmime&titles=' +
    encodeURIComponent(r.file);
  const res = await fetch(url, { headers: { 'User-Agent': 'jaktappen-licenskontroll/0.1' } });
  const page = Object.values((await res.json()).query.pages)[0];
  const info = page.imageinfo?.[0];
  const meta = info?.extmetadata ?? {};
  const license = meta.LicenseShortName?.value ?? 'saknas';
  results.push({
    cards: r.cards,
    file: r.file,
    found: !page.missing && !!info,
    license,
    free: FREE.some((re) => re.test(license)),
    author: strip(meta.Artist?.value) || 'saknas',
    description: strip(meta.ImageDescription?.value).slice(0, 160),
    pageUrl: info?.descriptionurl ?? null,
    mime: info?.mime ?? null,
  });
}

const out = join(import.meta.dirname, 'resultat.json');
writeFileSync(
  out,
  JSON.stringify({ kontrollerad: new Date().toISOString().slice(0, 10), filer: results }, null, 2) +
    '\n',
);

for (const r of results) {
  const state = !r.found ? 'HITTAS INTE' : r.free ? 'FRI' : 'EJ FRI?';
  console.log(
    `${state.padEnd(11)} ${r.license.padEnd(14)} ${r.cards}\n            ${r.file}\n            Upphov: ${r.author}\n            ${r.pageUrl ?? ''}\n`,
  );
}
console.log(`Sparat i ${out}. Licensen bekräftas av en människa på filsidan innan filen används.`);
