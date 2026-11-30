import { View } from 'react-native';

import { AppText, Card, MockBadge } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

/** Plats för en film. Ingen spelare än. */
export function VideoPlaceholder({ title }: { title: string }) {
  const theme = useTheme();
  return (
    <Card gap={theme.space.sm}>
      <View
        aria-hidden
        importantForAccessibility="no-hide-descendants"
        style={{
          aspectRatio: 16 / 9,
          borderRadius: theme.radius.md,
          backgroundColor: theme.color.lineLight,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <AppText variant="label" tone="muted">
          ▶
        </AppText>
      </View>
      <AppText variant="itemTitle">{title}</AppText>
      <AppText tone="muted">{`${t.team.news.videoSoon}. ${t.team.news.videoText}`}</AppText>
      <MockBadge />
    </Card>
  );
}
