import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { ArticleScreen } from '@/features/lookup/ArticleScreen';
import { CategoryScreen, groupByLetter } from '@/features/lookup/CategoryScreen';
import { LookupScreen } from '@/features/lookup/LookupScreen';
import { getEntries } from '@/features/lookup/service';
import { mockLookupArticles } from '@/mock/lookup';
import { t } from '@/text';

describe('Slå upp, startsidan', () => {
  beforeEach(async () => {
    await renderRouter({ index: () => <LookupScreen /> });
  });

  it('har rubrik, märkt sökfält och kategorier med antal', async () => {
    expect(screen.getByRole('header', { name: t.lookup.title })).toBeTruthy();
    expect(screen.getByLabelText(t.lookup.search.label)).toBeTruthy();
    expect(
      await screen.findByRole('link', { name: new RegExp(t.lookup.categories.names.ordlista) }),
    ).toBeTruthy();
    const arter = mockLookupArticles.filter((a) => a.category === 'arter').length;
    expect(screen.getByText(t.lookup.categories.count(arter))).toBeTruthy();
  });

  it('visar träffar och läser upp antalet', async () => {
    await fireEvent.changeText(screen.getByLabelText(t.lookup.search.label), 'radjur');
    expect(await screen.findByRole('link', { name: /Rådjur/ })).toBeTruthy();
    const count = screen.getByTestId('lookup-results-count');
    expect(count.props.accessibilityLiveRegion).toBe('polite');
    expect(count).toHaveTextContent(t.lookup.search.results(1));
  });

  it('visar tomt läge när inget matchar', async () => {
    await fireEvent.changeText(screen.getByLabelText(t.lookup.search.label), 'qwxz');
    expect(await screen.findByText(t.lookup.search.emptyTitle)).toBeTruthy();
    expect(screen.getByTestId('lookup-results-count')).toHaveTextContent(
      t.lookup.search.results(0),
    );
    await fireEvent.press(screen.getByRole('button', { name: t.lookup.search.clear }));
    expect(screen.queryByText(t.lookup.search.emptyTitle)).toBeNull();
  });
});

describe('Slå upp, kategori', () => {
  it('listar uppslagen i en kategori som länkar', async () => {
    await renderRouter({ index: () => <CategoryScreen categoryId="hundar" /> });
    expect(
      await screen.findByRole('header', { name: t.lookup.categories.names.hundar }),
    ).toBeTruthy();
    const hundar = await getEntries('hundar');
    for (const h of hundar) {
      expect(screen.getByRole('link', { name: new RegExp(h.title) })).toBeTruthy();
    }
  });

  it('visar ordlistan med bokstavsrubriker', async () => {
    await renderRouter({ index: () => <CategoryScreen categoryId="ordlista" /> });
    expect(
      await screen.findByRole('header', { name: t.lookup.glossary.letterLabel('Å') }),
    ).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Bock' })).toBeTruthy();
  });

  it('säger till när kategorin inte finns', async () => {
    await renderRouter({ index: () => <CategoryScreen categoryId="finns-inte" /> });
    expect(await screen.findByRole('header', { name: t.lookup.category.notFound })).toBeTruthy();
  });

  it('grupperar i svensk bokstavsordning', () => {
    const e = (title: string) => ({ id: title, title, category: 'ordlista' as const, lead: '' });
    const groups = groupByLetter([e('Öga'), e('Åtel'), e('Bock'), e('Ärm'), e('Axel')]);
    expect(groups.map((g) => g.letter)).toEqual(['A', 'B', 'Å', 'Ä', 'Ö']);
  });
});

describe('Slå upp, artikel', () => {
  beforeEach(async () => {
    await renderRouter({ index: () => <ArticleScreen id="radjur" /> });
    await screen.findByRole('header', { name: 'Rådjur' });
  });

  it('visar alla sorters block', () => {
    const article = mockLookupArticles.find((a) => a.id === 'radjur')!;
    const types = new Set(article.blocks.map((b) => b.type));
    expect(types).toEqual(
      new Set(['heading', 'paragraph', 'list', 'image', 'factBox', 'callout', 'sourceList']),
    );
    // heading
    expect(screen.getByRole('header', { name: 'Exempelrubrik' })).toBeTruthy();
    // list
    expect(screen.getByText('Exempelpunkt två')).toBeTruthy();
    // image: ram med namn, bildtext och licensrad
    expect(screen.getByRole('image', { name: 'Platshållare för bild på rådjur' })).toBeTruthy();
    expect(
      screen.getByText(t.lookup.article.imageCredit('Okänd fotograf', 'Exempellicens')),
    ).toBeTruthy();
    // factBox: etiketter med streck
    expect(screen.getByText('Jakttid')).toBeTruthy();
    expect(screen.getAllByText('—').length).toBe(3);
    // callout
    expect(screen.getByText('Exempelruta')).toBeTruthy();
    // sourceList
    expect(screen.getByRole('header', { name: 'Läs mer (exempel)' })).toBeTruthy();
    expect(
      screen.getByRole('link', { name: t.lookup.article.openSource('Exempelkälla två') }),
    ).toBeTruthy();
  });

  it('visar källor, granskning och relaterade uppslag', () => {
    expect(screen.getByRole('header', { name: t.lookup.article.sources })).toBeTruthy();
    expect(screen.getByText(/^Granskad /)).toBeTruthy();
    expect(screen.getByRole('header', { name: t.lookup.article.related })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Älg/ })).toBeTruthy();
  });
});

describe('Slå upp, okänt uppslag', () => {
  it('visar tomt läge', async () => {
    await renderRouter({ index: () => <ArticleScreen id="finns-inte" /> });
    expect(await screen.findByRole('header', { name: t.lookup.article.notFound })).toBeTruthy();
  });
});
