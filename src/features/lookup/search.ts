import type { Article } from './types';

/**
 * Gör text jämförbar för sökning: gemener, utan diakritiska tecken och med
 * enkla mellanslag. "Älg" och "alg", "Grävling" och "gravling" blir lika, så att
 * man hittar rätt även utan svenskt tangentbord.
 */
export function normalizeForSearch(text: string): string {
  return text
    .toLocaleLowerCase('sv-SE')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/æ/g, 'a')
    .replace(/ø/g, 'o')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Ord i sökningen. Tomt om sökningen bara är mellanslag. */
export function searchTerms(query: string): string[] {
  const n = normalizeForSearch(query);
  return n ? n.split(' ') : [];
}

/**
 * Söker i titel, ämnesord och ingress. Alla ord i sökningen måste finnas någonstans.
 * Träffar i titeln (särskilt i början) sorteras först, sedan i bokstavsordning.
 */
export function searchArticles(articles: readonly Article[], query: string): Article[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];

  const scored: { article: Article; score: number }[] = [];
  for (const article of articles) {
    const title = normalizeForSearch(article.title);
    const tags = normalizeForSearch(article.tags.join(' '));
    const lead = normalizeForSearch(article.lead);
    let score = 0;
    let all = true;
    for (const term of terms) {
      if (title.startsWith(term)) score += 4;
      else if (title.split(' ').some((w) => w.startsWith(term))) score += 3;
      else if (title.includes(term)) score += 2;
      else if (tags.includes(term)) score += 1;
      else if (lead.includes(term)) score += 0.5;
      else {
        all = false;
        break;
      }
    }
    if (all) scored.push({ article, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title, 'sv-SE'))
    .map((s) => s.article);
}
