import { View } from 'react-native';

import {
  AppText,
  Card,
  CardRows,
  ListItem,
  MockBadge,
  MockNotice,
  Screen,
  ScreenHeader,
} from '@/components';
import { Loading } from '@/features/team/components/Loading';
import { useAsync } from '@/lib/async';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { NewsletterSignup } from './components/NewsletterSignup';
import { VideoPlaceholder } from './components/VideoPlaceholder';
import { formatNewsDate } from './format';
import { newsService } from './service';

export function NewsListScreen() {
  const theme = useTheme();
  const news = useAsync(() => newsService.getNews(), []);
  const videos = useAsync(() => newsService.getVideos(), []);

  return (
    <Screen>
      <ScreenHeader title={t.team.news.title} eyebrow={t.team.news.eyebrow} />
      <MockNotice />

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.news.list}
        </AppText>
        {!news ? (
          <Loading />
        ) : (
          <Card padding="none">
            <CardRows>
              {news.map((n) => (
                <View key={n.id} style={{ gap: theme.space.xs }}>
                  <AppText variant="meta" tone="muted">
                    {formatNewsDate(n.date)}
                  </AppText>
                  <ListItem
                    title={n.title}
                    subtitle={n.lead}
                    href={{ pathname: '/laget/nytt/[id]', params: { id: n.id } }}
                    accessibilityHint={t.team.news.readMore}
                    trailing={<MockBadge />}
                  />
                </View>
              ))}
            </CardRows>
          </Card>
        )}
      </View>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.news.videos}
        </AppText>
        {videos?.map((v) => (
          <VideoPlaceholder key={v.id} title={v.title} />
        ))}
      </View>

      <NewsletterSignup />
    </Screen>
  );
}
