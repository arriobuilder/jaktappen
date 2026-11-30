import { useEffect, useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Card,
  CardRows,
  ComingSoon,
  EmptyState,
  ListItem,
  MockNotice,
  Screen,
  SearchField,
} from '@/components';
import { isEnabled } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { headingProps } from './components/ArticleView';
import { EntryList } from './components/EntryList';
import { lookupRoutes } from './routes';
import { searchTerms } from './search';
import { getCategories, search } from './service';
import type { ArticleSummary } from './types';
import { useAsyncState as useAsync } from '@/lib/async';

/** Startsidan i Slå upp: sökfält, sökträffar och kategorier. */
export function LookupScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<{ query: string; items: ArticleSummary[] } | null>(null);
  const categories = useAsync(getCategories, []);
  const searchOn = isEnabled('lookup.search');
  const hasQuery = searchTerms(query).length > 0;

  useEffect(() => {
    if (!hasQuery) return;
    let active = true;
    search(query).then((items) => active && setFound({ query, items }));
    return () => {
      active = false;
    };
  }, [query, hasQuery]);
  // Bara svar på den sökning som står i fältet visas, så att gamla svar inte blinkar förbi.
  const results = hasQuery && found?.query === query ? found.items : null;

  if (!isEnabled('lookup.articles') && !searchOn) return <ComingSoon title={t.lookup.title} />;

  return (
    <Screen>
      <View style={{ gap: theme.space.sm }}>
        <AppText variant="display" accessibilityRole="header" aria-level={1}>
          {t.lookup.title}
        </AppText>
        <AppText tone="muted">{t.lookup.intro}</AppText>
      </View>

      <MockNotice />

      {searchOn ? (
        <View style={{ gap: theme.space.md }}>
          <SearchField
            label={t.lookup.search.label}
            placeholder={t.lookup.search.placeholder}
            value={query}
            onChangeText={setQuery}
          />
          {/* Antalet träffar läses upp när det ändras (WCAG 4.1.3). */}
          <AppText
            variant="meta"
            tone="muted"
            accessibilityLiveRegion="polite"
            aria-live="polite"
            testID="lookup-results-count"
          >
            {hasQuery && results ? t.lookup.search.results(results.length) : ''}
          </AppText>
          {hasQuery && results ? (
            results.length > 0 ? (
              <View style={{ gap: theme.space.md }}>
                <AppText variant="heading" {...headingProps(2)}>
                  {t.lookup.search.resultsHeading}
                </AppText>
                <EntryList entries={results} showCategory />
              </View>
            ) : (
              <EmptyState
                title={t.lookup.search.emptyTitle}
                text={t.lookup.search.emptyText(query.trim())}
                action={{ label: t.lookup.search.clear, onPress: () => setQuery('') }}
              />
            )
          ) : null}
        </View>
      ) : null}

      {!hasQuery && isEnabled('lookup.articles') ? (
        <View style={{ gap: theme.space.md }}>
          <AppText variant="heading" {...headingProps(2)}>
            {t.lookup.categories.heading}
          </AppText>
          {categories.status === 'done' ? (
            <Card padding="none">
              <CardRows>
                {categories.data.map((c) => (
                  <ListItem
                    key={c.id}
                    title={c.title}
                    meta={t.lookup.categories.count(c.count)}
                    href={lookupRoutes.category(c.id)}
                  />
                ))}
              </CardRows>
            </Card>
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}
