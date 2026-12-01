import { View } from 'react-native';

import {
  AppText,
  Card,
  CardRows,
  EmptyState,
  MockNotice,
  Screen,
  ScreenHeader,
} from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { headingProps } from './components/ArticleView';
import { EntryList } from './components/EntryList';
import { initialLetter } from './format';
import { getCategory, getEntries } from './service';
import type { ArticleSummary } from './types';
import { useAsyncState as useAsync } from '@/lib/async';

/** En kategori i Slå upp. Ordlistan visas med bokstavsrubriker. */
export function CategoryScreen({ categoryId }: { categoryId: string }) {
  const theme = useTheme();
  const state = useAsync(async () => {
    const category = await getCategory(categoryId);
    const entries = category ? await getEntries(category.id) : [];
    return { category, entries };
  }, [categoryId]);

  if (state.status === 'loading') {
    return (
      <Screen>
        <ScreenHeader title={t.lookup.article.loading} eyebrow={t.lookup.category.eyebrow} />
      </Screen>
    );
  }

  const category = state.status === 'done' ? state.data.category : null;
  if (!category) {
    return (
      <Screen>
        <ScreenHeader title={t.lookup.category.notFound} eyebrow={t.lookup.category.eyebrow} />
      </Screen>
    );
  }
  const entries = state.status === 'done' ? state.data.entries : [];

  return (
    <Screen>
      <ScreenHeader title={category.title} eyebrow={t.lookup.category.eyebrow} />
      <MockNotice />
      <AppText variant="meta" tone="muted">
        {t.lookup.categories.count(entries.length)}
      </AppText>
      {entries.length === 0 ? (
        <EmptyState title={t.lookup.category.empty} />
      ) : category.kind === 'glossary' ? (
        <Glossary entries={entries} />
      ) : (
        <View style={{ gap: theme.space.md }}>
          <EntryList entries={entries} />
        </View>
      )}
    </Screen>
  );
}

/** Grupperar ord efter första bokstaven, i svensk bokstavsordning. */
export function groupByLetter(
  entries: ArticleSummary[],
): { letter: string; entries: ArticleSummary[] }[] {
  const sorted = [...entries].sort((a, b) => a.title.localeCompare(b.title, t.locale));
  const groups: { letter: string; entries: ArticleSummary[] }[] = [];
  for (const e of sorted) {
    const letter = initialLetter(e.title);
    const last = groups[groups.length - 1];
    if (last && last.letter === letter) last.entries.push(e);
    else groups.push({ letter, entries: [e] });
  }
  return groups;
}

function Glossary({ entries }: { entries: ArticleSummary[] }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.xl }}>
      {groupByLetter(entries).map((group) => (
        <View key={group.letter} style={{ gap: theme.space.sm }}>
          <AppText
            variant="title"
            accessibilityLabel={t.lookup.glossary.letterLabel(group.letter)}
            {...headingProps(2)}
          >
            {group.letter}
          </AppText>
          <Card padding="none">
            <CardRows>
              {group.entries.map((e) => (
                <View key={e.id} style={{ gap: theme.space.xxs }}>
                  <AppText variant="itemTitle" {...headingProps(3)}>
                    {e.title}
                  </AppText>
                  <AppText tone="muted">{e.lead}</AppText>
                </View>
              ))}
            </CardRows>
          </Card>
        </View>
      ))}
    </View>
  );
}
