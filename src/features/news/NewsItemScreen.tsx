import { AppText, EmptyState, MockBadge, MockNotice, Screen, ScreenHeader } from '@/components';
import { Loading } from '@/features/team/components/Loading';
import { useAsync } from '@/lib/async';
import { t } from '@/text';

import { Blocks } from './components/Blocks';
import { formatNewsDate } from './format';
import { newsService } from './service';
import type { NewsItem } from './types';

export function NewsItemScreen({ id }: { id: string }) {
  // `null` betyder att nyheten inte finns; `undefined` att den hämtas.
  const item = useAsync<NewsItem | null>(() => newsService.getNewsItem(id), [id]);

  if (item === undefined) {
    return (
      <Screen>
        <ScreenHeader title={t.team.news.title} />
        <Loading />
      </Screen>
    );
  }
  if (item === null) {
    return (
      <Screen>
        <ScreenHeader title={t.team.news.title} />
        <EmptyState title={t.team.news.notFound} />
      </Screen>
    );
  }
  return (
    <Screen>
      <ScreenHeader title={item.title} eyebrow={formatNewsDate(item.date)} />
      <MockNotice />
      <MockBadge />
      <AppText variant="bodyStrong">{item.lead}</AppText>
      <Blocks blocks={item.blocks} />
    </Screen>
  );
}
