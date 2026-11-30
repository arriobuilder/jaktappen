/**
 * LÅTSASINNEHÅLL för Slå upp. Ingenting här är granskat eller sant.
 * Titlarna är riktiga namn så att sök och listor går att prova, men alla texter,
 * faktarutor och källor är platshållare. Ersätts av innehållstjänsten.
 * Skriv aldrig in jakttider, regler, kalibrar, vikter eller kännetecken här.
 */
import type { Article, ArticleBlock, CategoryId } from '@/features/lookup/types';

const placeholderText = (topic: string) => `Exempeltext. Granskad text om ${topic} saknas.`;

function entry(
  id: string,
  title: string,
  category: CategoryId,
  extra: Partial<Article> = {},
): Article {
  const topic = title.toLocaleLowerCase('sv-SE');
  return {
    id,
    title,
    category,
    lead: placeholderText(topic),
    blocks: [{ type: 'paragraph', text: placeholderText(topic) }],
    sources: [{ title: 'Exempelkälla (saknas)' }],
    reviewedAt: null,
    expiresAt: null,
    related: [],
    tags: [],
    mock: true,
    ...extra,
  };
}

/** Ett uppslag med varje sorts block, för att se och testa hela artikelvyn. */
const showcaseBlocks: ArticleBlock[] = [
  { type: 'paragraph', text: placeholderText('rådjur') },
  {
    type: 'image',
    placeholder: true,
    alt: 'Platshållare för bild på rådjur',
    caption: 'Exempelbild. Bild saknas.',
    license: 'Exempellicens',
    author: 'Okänd fotograf',
    sourceUrl: 'https://example.com',
  },
  {
    type: 'factBox',
    title: 'Fakta (exempel)',
    rows: [
      { label: 'Vikt', value: '—' },
      { label: 'Jakttid', value: '—' },
      { label: 'Kännetecken', value: '—' },
    ],
  },
  { type: 'heading', text: 'Exempelrubrik' },
  { type: 'paragraph', text: 'Exempelstycke. Här kommer granskad text att stå.' },
  { type: 'list', items: ['Exempelpunkt ett', 'Exempelpunkt två', 'Exempelpunkt tre'] },
  {
    type: 'callout',
    tone: 'info',
    title: 'Exempelruta',
    text: 'Exempeltext i en markerad ruta. Innehåll saknas.',
  },
  {
    type: 'sourceList',
    title: 'Läs mer (exempel)',
    sources: [
      { title: 'Exempelkälla ett' },
      { title: 'Exempelkälla två', url: 'https://example.com' },
    ],
  },
];

export const mockLookupArticles: Article[] = [
  // Arter
  entry('radjur', 'Rådjur', 'arter', {
    blocks: showcaseBlocks,
    reviewedAt: '2026-11-01',
    expiresAt: '2027-11-01',
    related: ['alg', 'kronhjort', 'ordlista-bock'],
    tags: ['hjortvilt', 'klövvilt'],
  }),
  entry('alg', 'Älg', 'arter', { related: ['radjur', 'kronhjort'], tags: ['hjortvilt'] }),
  entry('kronhjort', 'Kronhjort', 'arter', { related: ['radjur', 'alg'], tags: ['hjortvilt'] }),
  entry('dovhjort', 'Dovhjort', 'arter', { tags: ['hjortvilt'] }),
  entry('vildsvin', 'Vildsvin', 'arter', { related: ['ordlista-at'], tags: ['klövvilt'] }),
  entry('gravling', 'Grävling', 'arter', { tags: ['rovvilt'] }),
  entry('rav', 'Räv', 'arter', { tags: ['rovvilt'] }),
  entry('fasan', 'Fasan', 'arter', { tags: ['fågel'] }),
  entry('orre', 'Orre', 'arter', { tags: ['fågel', 'skogsfågel'] }),
  // Vapen och ammunition
  entry('kulgevar', 'Kulgevär', 'vapen', { related: ['hagelgevar'], tags: ['vapen'] }),
  entry('hagelgevar', 'Hagelgevär', 'vapen', { related: ['kulgevar'], tags: ['vapen'] }),
  entry('kikarsikte', 'Kikarsikte', 'vapen', { tags: ['optik'] }),
  entry('ammunition', 'Ammunition', 'vapen', { tags: ['ammunition'] }),
  // Hundar
  entry('labrador', 'Labrador', 'hundar', { tags: ['apporterande hund'] }),
  entry('drever', 'Drever', 'hundar', { tags: ['drivande hund'] }),
  entry('jamthund', 'Jämthund', 'hundar', { tags: ['älghund'] }),
  // Regler
  entry('jaktlagen', 'Jaktlagen', 'regler', { related: ['jaktforordningen'], tags: ['lag'] }),
  entry('jaktforordningen', 'Jaktförordningen', 'regler', {
    related: ['jaktlagen'],
    tags: ['förordning'],
  }),
  entry('vapenlagen', 'Vapenlagen', 'regler', { tags: ['lag', 'vapen'] }),
  // Ordlista: titeln är ordet, ingressen förklaringen.
  entry('ordlista-at', 'Åtel', 'ordlista', { lead: 'Exempelförklaring. Granskad text saknas.' }),
  entry('ordlista-bock', 'Bock', 'ordlista', { lead: 'Exempelförklaring. Granskad text saknas.' }),
  entry('ordlista-drev', 'Drev', 'ordlista', { lead: 'Exempelförklaring. Granskad text saknas.' }),
  entry('ordlista-pass', 'Pass', 'ordlista', { lead: 'Exempelförklaring. Granskad text saknas.' }),
  entry('ordlista-smygjakt', 'Smygjakt', 'ordlista', {
    lead: 'Exempelförklaring. Granskad text saknas.',
  }),
  entry('ordlista-eftersok', 'Eftersök', 'ordlista', {
    lead: 'Exempelförklaring. Granskad text saknas.',
  }),
  entry('ordlista-oppen', 'Öppet landskap', 'ordlista', {
    lead: 'Exempelförklaring. Granskad text saknas.',
  }),
  entry('ordlista-apportering', 'Apportering', 'ordlista', {
    lead: 'Exempelförklaring. Granskad text saknas.',
  }),
];
