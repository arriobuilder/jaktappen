import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  Dot,
  MascotSlot,
  Meter,
  Row,
  Screen,
  TextLink,
} from '@/components';
import { formatDayHeading, greetingFor } from '@/lib/date';
import { mockHome } from '@/mock/home';
import { t } from '@/text';
import { useTheme } from '@/theme';

export function HomeScreen({ now = new Date() }: { now?: Date }) {
  const theme = useTheme();
  const data = mockHome;

  return (
    <Screen>
      <Row justify="space-between" align="flex-end">
        <View>
          <AppText variant="eyebrow" tone="muted">
            {formatDayHeading(now)}
          </AppText>
          <AppText variant="display" accessibilityRole="header">
            {greetingFor(now)}
          </AppText>
        </View>
        <View style={{ paddingBottom: theme.space.xxs }}>
          <Row gap={theme.space.xs + 1}>
            <Dot />
            <AppText variant="label">{t.home.streak(data.streakWeeks)}</AppText>
          </Row>
        </View>
      </Row>

      <MascotSlot place="home" />

      <Card variant="feature" padding="large" gap={theme.space.lg}>
        <Row justify="space-between">
          <AppText variant="eyebrow" tone="onPrimaryMuted">
            {t.home.dailyQuestion}
          </AppText>
          <AppText variant="eyebrow" tone="onPrimaryMuted">
            {data.dailyQuestion.category}
          </AppText>
        </Row>
        <AppText variant="feature" tone="onPrimary">
          {data.dailyQuestion.text}
        </AppText>
        <Button
          label={t.home.answer}
          href="/trana"
          variant="inverse"
          style={{ alignSelf: 'flex-start' }}
        />
      </Card>

      <View style={{ gap: theme.space.md }}>
        <Row justify="space-between" align="baseline">
          <AppText variant="heading" accessibilityRole="header">
            {t.home.prepare}
          </AppText>
          <TextLink href="/infor" label={t.home.allPackages} />
        </Row>
        <Card padding="none">
          <CardRows>
            {data.packages.map((p) => {
              const status =
                p.ready === null ? t.home.notStarted : t.home.ready(Math.round(p.ready * 100));
              return (
                <View key={p.id} style={{ gap: theme.space.md }}>
                  <Row justify="space-between" align="baseline">
                    <AppText variant="itemTitle">{p.title}</AppText>
                    <AppText variant="meta" tone="muted">
                      {status}
                    </AppText>
                  </Row>
                  <Meter value={p.ready ?? 0} accessibilityLabel={`${p.title}, ${status}`} />
                </View>
              );
            })}
          </CardRows>
        </Card>
      </View>

      <Row gap={theme.space.md} align="flex-start">
        <Card gap={theme.space.xs} style={{ flex: 1, alignSelf: 'stretch' }}>
          <Row gap={theme.space.xs + 1}>
            <Dot />
            <AppText variant="eyebrow" tone="muted">
              {t.home.newThisYear}
            </AppText>
          </Row>
          <AppText variant="bodyStrong">{data.newThisYear}</AppText>
        </Card>
        <Card gap={theme.space.xs} style={{ flex: 1, alignSelf: 'stretch' }}>
          <AppText variant="eyebrow" tone="muted">
            {t.home.yearRound}
          </AppText>
          <AppText variant="bodyStrong">{data.yearRound}</AppText>
        </Card>
      </Row>
    </Screen>
  );
}
