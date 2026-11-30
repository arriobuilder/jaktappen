/**
 * Innehållstjänst för Slå upp. Skärmarna frågar bara den här, aldrig datafilerna.
 * Just nu ligger låtsasinnehåll bakom. När ett CMS eller en databas finns byts
 * källan här, och skärmarna behöver inte ändras eftersom allt redan är asynkront.
 */
import { mockLookupArticles } from '@/mock/lookup';
import { t } from '@/text';

import { searchArticles } from './search';
import type { Article, ArticleSummary, Category, CategoryId, CategoryKind } from './types';

const categoryOrder: { id: CategoryId; kind: CategoryKind }[] = [
  { id: 'arter', kind: 'articles' },
  { id: 'vapen', kind: 'articles' },
  { id: 'hundar', kind: 'articles' },
  { id: 'regler', kind: 'articles' },
  { id: 'ordlista', kind: 'glossary' },
];

function source(): readonly Article[] {
  return mockLookupArticles;
}

function summarize(a: Article): ArticleSummary {
  return { id: a.id, title: a.title, category: a.category, lead: a.lead, mock: a.mock };
}

function byTitle(a: { title: string }, b: { title: string }) {
  return a.title.localeCompare(b.title, 'sv-SE');
}

export function isCategoryId(value: string): value is CategoryId {
  return categoryOrder.some((c) => c.id === value);
}

export async function getCategories(): Promise<Category[]> {
  const all = source();
  return categoryOrder.map(({ id, kind }) => ({
    id,
    kind,
    title: t.lookup.categories.names[id],
    count: all.filter((a) => a.category === id).length,
  }));
}

export async function getCategory(id: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((c) => c.id === id) ?? null;
}

/** Uppslag i en kategori, i bokstavsordning. */
export async function getEntries(category: CategoryId): Promise<ArticleSummary[]> {
  return source()
    .filter((a) => a.category === category)
    .sort(byTitle)
    .map(summarize);
}

export async function getEntry(id: string): Promise<Article | null> {
  return source().find((a) => a.id === id) ?? null;
}

/** Kort form av flera uppslag, i den ordning id:na ges. Okända id hoppas över. */
export async function getSummaries(ids: readonly string[]): Promise<ArticleSummary[]> {
  const all = source();
  return ids.flatMap((id) => {
    const a = all.find((x) => x.id === id);
    return a ? [summarize(a)] : [];
  });
}

export async function search(query: string): Promise<ArticleSummary[]> {
  return searchArticles(source(), query).map(summarize);
}

export const lookupService = {
  getCategories,
  getCategory,
  getEntries,
  getEntry,
  getSummaries,
  search,
};
