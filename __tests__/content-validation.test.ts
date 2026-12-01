import { allCardsFromFiles, content, isExpired, isoDay } from '@/content/service';
import type { Card } from '@/content/types';

/** Källor utan länk som testkortsdokumentet anger uttryckligen. */
const SOURCES_WITHOUT_URL = ['Bilden', 'Bilden, granskas', 'Ljudet', 'Granskas av instruktör'];

const cards = allCardsFromFiles();
const ISO = /^\d{4}-\d{2}-\d{2}$/;

function optionIds(card: Card): string[] {
  switch (card.kind) {
    case 'single':
    case 'multi':
    case 'image-choice':
    case 'sound':
      return card.options.map((o) => o.id);
    case 'order':
      return card.items.map((o) => o.id);
    default:
      return [];
  }
}

/** Har kortet ett facit? Tryck på bilden utan träffzon får sakna det, men måste då vara under granskning. */
function hasFacit(card: Card): boolean {
  switch (card.kind) {
    case 'truefalse':
      return typeof card.answer === 'boolean';
    case 'single':
    case 'image-choice':
    case 'sound':
      return !!card.answer;
    case 'multi':
      return card.answers.length > 0;
    case 'order':
      return card.answer.length === card.items.length;
    case 'sort':
      return card.items.length > 0 && card.items.every((i) => !!i.bucket);
    case 'shoot-or-not':
      return card.answer === 'shoot' || card.answer === 'hold';
    case 'tap-image':
      return !!card.hotspot || card.status === 'needs-review';
  }
}

describe('Innehåll', () => {
  it('har de 25 frågorna och testkorten', () => {
    expect(cards).toHaveLength(35);
  });

  it('har unika id:n', () => {
    const ids = cards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(cards.map((c) => [c.id, c] as const))(
    '%s har facit, källa och granskningsdatum',
    (_, card) => {
      expect(card.prompt.trim()).not.toBe('');
      expect(hasFacit(card)).toBe(true);
      expect(card.source.title.trim()).not.toBe('');
      if (!card.source.url) expect(SOURCES_WITHOUT_URL).toContain(card.source.title);
      else expect(card.source.url).toMatch(/^https:\/\//);
      expect(card.reviewedAt).toMatch(ISO);
      if (card.expiresAt) expect(card.expiresAt).toMatch(ISO);
      expect(['verified', 'needs-media', 'needs-review']).toContain(card.status);
    },
  );

  it.each(cards.map((c) => [c.id, c] as const))('%s: alternativen innehåller svaret', (_, card) => {
    const ids = optionIds(card);
    switch (card.kind) {
      case 'single':
      case 'image-choice':
      case 'sound':
        expect(ids).toContain(card.answer);
        break;
      case 'multi':
        for (const a of card.answers) expect(ids).toContain(a);
        break;
      case 'order':
        expect([...card.answer].sort()).toEqual([...ids].sort());
        break;
      case 'sort': {
        const buckets = card.buckets.map((b) => b.id);
        for (const i of card.items) expect(buckets).toContain(i.bucket);
        break;
      }
      default:
        break;
    }
  });

  it('media utan kontrollerad licens markeras som needs-media eller needs-review', () => {
    for (const c of cards) {
      if (c.media && !c.media.licenseVerified) {
        expect(['needs-media', 'needs-review']).toContain(c.status);
      }
    }
  });

  it('rapporterar utgångna kort', () => {
    const today = isoDay(new Date());
    const expired = cards.filter((c) => isExpired(c, today)).map((c) => c.id);
    if (expired.length > 0) {
      console.warn(`Utgångna kort som behöver granskas: ${expired.join(', ')}`);
    }
    // Rapporten ska finnas, men utgångna kort får inte visas.
    expect(Array.isArray(expired)).toBe(true);
  });

  it('tjänsten gömmer utgångna kort', async () => {
    const all = await content.getCards({ today: '2027-07-01' });
    expect(all.every((c) => !c.expiresAt || c.expiresAt >= '2027-07-01')).toBe(true);
    expect(all.length).toBeLessThan(cards.length);
  });

  it('tjänsten filtrerar på kategori och paket och ger dagens fråga', async () => {
    const vapen = await content.getCards({ categories: ['vapen'], today: '2026-11-30' });
    expect(vapen.length).toBeGreaterThan(0);
    expect(vapen.every((c) => c.category === 'vapen')).toBe(true);
    const pkg = await content.getCardsForPackage('testkort');
    expect(pkg.length).toBeGreaterThan(0);
    const daily = await content.getDailyQuestion(new Date(2026, 10, 30));
    expect(daily?.status).toBe('verified');
    expect(await content.getCard('VAP-DAMPARE')).toBeDefined();
    expect(await content.getCategories()).toEqual(
      expect.arrayContaining(['vapen', 'jaktmedel', 'eftersok', 'jakt', 'vilt']),
    );
  });
});
