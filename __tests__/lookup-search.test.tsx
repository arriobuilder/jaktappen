import { normalizeForSearch, searchArticles, searchTerms } from '@/features/lookup/search';
import type { Article } from '@/features/lookup/types';

function a(id: string, title: string, tags: string[] = []): Article {
  return {
    id,
    title,
    category: 'arter',
    lead: 'Exempeltext.',
    blocks: [],
    sources: [],
    reviewedAt: null,
    expiresAt: null,
    related: [],
    tags,
    mock: true,
  };
}

const articles = [
  a('alg', 'Älg'),
  a('gravling', 'Grävling'),
  a('orre', 'Orre', ['skogsfågel']),
  a('ovrigt', 'Övrigt vilt'),
  a('kulgevar', 'Kulgevär'),
];

describe('Sök i Slå upp', () => {
  it('normaliserar å, ä, ö och versaler', () => {
    expect(normalizeForSearch('  ÄLG  Grävling Åtel ')).toBe('alg gravling atel');
  });

  it('tom sökning ger inga träffar', () => {
    expect(searchTerms('   ')).toEqual([]);
    expect(searchArticles(articles, '   ')).toEqual([]);
  });

  it('hittar med och utan prickar', () => {
    expect(searchArticles(articles, 'alg').map((x) => x.id)).toEqual(['alg']);
    expect(searchArticles(articles, 'Älg').map((x) => x.id)).toEqual(['alg']);
    expect(searchArticles(articles, 'gravl').map((x) => x.id)).toEqual(['gravling']);
    expect(searchArticles(articles, 'GRÄV').map((x) => x.id)).toEqual(['gravling']);
  });

  it('söker i ämnesord', () => {
    expect(searchArticles(articles, 'skogsfagel').map((x) => x.id)).toEqual(['orre']);
  });

  it('kräver alla ord och sorterar titelträffar först', () => {
    expect(searchArticles(articles, 'ovrigt vilt').map((x) => x.id)).toEqual(['ovrigt']);
    expect(searchArticles(articles, 'ovrigt hund')).toEqual([]);
    expect(searchArticles(articles, 'o').map((x) => x.id)).toEqual(['orre', 'ovrigt']);
  });

  it('ger inga träffar för okända ord', () => {
    expect(searchArticles(articles, 'qwxz')).toEqual([]);
  });
});
