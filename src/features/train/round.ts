import { enabledKinds } from '@/cards';
import { content } from '@/content';
import { CARD_KINDS, type Card, type CategoryId } from '@/content/types';

export const ROUND_SIZE = 5;
export const ALL_FORMATS_PACKAGE = 'testkort';

export type RoundMode = 'mixed' | 'all-formats' | 'saved' | 'package';

export interface RoundRequest {
  mode: RoundMode;
  categories?: CategoryId[];
  packageId?: string;
  savedIds?: readonly string[];
  /** Ersätter slumpen, t.ex. i tester. */
  shuffle?: <T>(items: T[]) => T[];
}

export function shuffleRandom<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Plockar korten till en runda. Allt innehåll hämtas via innehållstjänsten. */
export async function buildRound(req: RoundRequest): Promise<Card[]> {
  const kinds = enabledKinds();
  const shuffle = req.shuffle ?? shuffleRandom;
  switch (req.mode) {
    case 'all-formats': {
      const cards = await content.getCards({ packageId: ALL_FORMATS_PACKAGE, kinds });
      return CARD_KINDS.map((k) => cards.find((c) => c.kind === k)).filter((c): c is Card => !!c);
    }
    case 'saved': {
      const found = await Promise.all((req.savedIds ?? []).map((id) => content.getCard(id)));
      return found.filter((c): c is Card => !!c && kinds.includes(c.kind));
    }
    case 'package': {
      if (!req.packageId) return [];
      const cards = await content.getCardsForPackage(req.packageId);
      return cards.filter((c) => kinds.includes(c.kind));
    }
    case 'mixed': {
      const cards = await content.getCards({ categories: req.categories, kinds });
      return shuffle(cards).slice(0, ROUND_SIZE);
    }
  }
}
