import { View } from 'react-native';

import { AppText, EmptyState, MockNotice, Screen, ScreenHeader } from '@/components';
import { isEnabled } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { ArticleMeta, ArticleView, headingProps } from './components/ArticleView';
import { EntryList } from './components/EntryList';
import { getEntry, getSummaries } from './service';
import { useAsyncState as useAsync } from '@/lib/async';

/** Ett uppslag: rubrik, innehåll, källor, granskning och relaterade uppslag. */
export function ArticleScreen({ id }: { id: string }) {
  const theme = useTheme();
  const state = useAsync(async () => {
    const article = await getEntry(id);
    const related = article ? await getSummaries(article.related) : [];
    return { article, related };
  }, [id]);

  if (state.status === 'loading') {
    return (
      <Screen>
        <ScreenHeader title={t.lookup.article.loading} />
      </Screen>
    );
  }

  const article = state.status === 'done' ? state.data.article : null;
  if (!article || !isEnabled('lookup.articles')) {
    return (
      <Screen>
        <ScreenHeader title={t.lookup.article.notFound} />
        <EmptyState title={t.lookup.article.notFound} text={t.lookup.article.notFoundText} />
      </Screen>
    );
  }
  const related = state.status === 'done' ? state.data.related : [];

  return (
    <Screen>
      <ScreenHeader title={article.title} eyebrow={t.lookup.categories.names[article.category]} />
      {article.mock ? <MockNotice /> : null}
      <ArticleView article={article} />
      <ArticleMeta article={article} />
      {related.length > 0 ? (
        <View style={{ gap: theme.space.md }}>
          <AppText variant="heading" {...headingProps(2)}>
            {t.lookup.article.related}
          </AppText>
          <EntryList entries={related} showCategory />
        </View>
      ) : null}
    </Screen>
  );
}
