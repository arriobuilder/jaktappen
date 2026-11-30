import source from '../docs/underlag/2026-11-23-jaktapp-25-fragor.json';
import { allCardsFromFiles } from '@/content/service';
import type { Card } from '@/content/types';

type Q = (typeof source.fragor)[number];

/** Flytten från de 25 frågorna: text, facit och källa ska vara ordagrant samma. */
describe('Flytten av de 25 frågorna', () => {
  const cards = new Map(allCardsFromFiles().map((c) => [c.id, c] as const));

  it.each(source.fragor.map((q) => [q.id, q] as const))('%s är oförändrad', (id, q: Q) => {
    const card = cards.get(id) as Card;
    expect(card).toBeDefined();
    expect(card.prompt).toBe(q.fraga);
    expect(card.explanation).toBe(q.forklaring);
    expect(card.source.title).toBe(q.kalla);
    expect(card.source.url).toBe(q.kallaUrl);
    expect(card.reviewedAt).toBe(q.granskadDatum);
    expect(card.expiresAt).toBe(q.utgarSenast);

    const right = q.alternativ.filter((a) => a.korrekt).map((a) => a.text);
    const text = (opts: { id: string; text: string }[], ids: string[]) =>
      ids.map((i) => opts.find((o) => o.id === i)?.text);
    switch (card.kind) {
      case 'truefalse':
        expect(right).toEqual([card.answer ? 'Sant' : 'Falskt']);
        break;
      case 'single':
        expect(text(card.options, [card.answer])).toEqual(right);
        expect(card.options.map((o) => o.text)).toEqual(q.alternativ.map((a) => a.text));
        break;
      case 'multi':
        expect(text(card.options, card.answers)).toEqual(right);
        break;
      case 'order': {
        const sorted = [...q.alternativ].sort(
          (a, b) =>
            ((a as { ordning?: number }).ordning ?? 0) - ((b as { ordning?: number }).ordning ?? 0),
        );
        expect(text(card.items, card.answer)).toEqual(sorted.map((a) => a.text));
        break;
      }
      case 'sort':
        for (const a of q.alternativ as { text: string; hink?: string }[]) {
          const item = card.items.find((i) => i.text === a.text);
          expect(card.buckets.find((b) => b.id === item?.bucket)?.label).toBe(a.hink);
        }
        break;
      default:
        throw new Error(`oväntad sort ${card.kind}`);
    }
  });
});
