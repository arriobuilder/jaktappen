import fragor from '../../content/cards/fragor-25.json';
import testkort from '../../content/cards/testkort.json';

import type { Card, CardFile, CardFilter, CategoryId } from './types';

/**
 * Innehållstjänsten. Skärmar frågar här, aldrig filerna direkt.
 * Allt är asynkront så att källan kan bytas mot en databas utan att skärmarna ändras.
 */
export interface ContentService {
  getCards(filter?: CardFilter): Promise<Card[]>;
  getCard(id: string): Promise<Card | undefined>;
  getCategories(): Promise<CategoryId[]>;
  getDailyQuestion(date: Date): Promise<Card | undefined>;
  getCardsForPackage(packageId: string): Promise<Card[]>;
}

const files = [fragor, testkort] as unknown as CardFile[];

/** Alla kort i filerna, utan filter. För tester och kontroller. */
export function allCardsFromFiles(): Card[] {
  return files.flatMap((f) => f.cards);
}

export function isoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isExpired(card: Card, today: string): boolean {
  return !!card.expiresAt && card.expiresAt < today;
}

export function matches(card: Card, filter: CardFilter = {}): boolean {
  const today = filter.today ?? isoDay(new Date());
  if (!filter.includeExpired && isExpired(card, today)) return false;
  if (filter.categories?.length && !filter.categories.includes(card.category)) return false;
  if (filter.kinds && !filter.kinds.includes(card.kind)) return false;
  if (filter.status && !filter.status.includes(card.status)) return false;
  if (filter.packageId && !card.packages.includes(filter.packageId)) return false;
  if (filter.tag && !card.tags.includes(filter.tag)) return false;
  return true;
}

export function createFileContentService(cards: Card[] = allCardsFromFiles()): ContentService {
  return {
    async getCards(filter) {
      return cards.filter((c) => matches(c, filter));
    },
    async getCard(id) {
      return cards.find((c) => c.id === id);
    },
    async getCategories() {
      const seen: CategoryId[] = [];
      for (const c of cards) if (!seen.includes(c.category)) seen.push(c.category);
      return seen;
    },
    async getDailyQuestion(date) {
      const today = isoDay(date);
      const pool = cards.filter((c) => c.status === 'verified' && matches(c, { today }));
      if (pool.length === 0) return undefined;
      const dayNumber = Math.floor(
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
      );
      return pool[dayNumber % pool.length];
    },
    async getCardsForPackage(packageId) {
      return cards.filter((c) => matches(c, { packageId }));
    },
  };
}

export const content: ContentService = createFileContentService();
