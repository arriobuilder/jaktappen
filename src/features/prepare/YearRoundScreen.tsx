import { View } from 'react-native';

import { AppText, Badge, Card, MockNotice, Row, Screen, ScreenHeader } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { getYearRound } from './data';

export function YearRoundScreen({ now = new Date() }: { now?: Date }) {
  const theme = useTheme();
  const y = t.prepare.yearRound;
  const months = getYearRound();
  const current = now.getMonth();
  return (
    <Screen gap={theme.space.md}>
      <ScreenHeader title={y.title} eyebrow={y.eyebrow} />
      <MockNotice />
      {y.months.map((name, i) => {
        const isCurrent = i === current;
        return (
          <Card
            key={name}
            gap={theme.space.xs}
            style={
              isCurrent
                ? { borderColor: theme.color.primary, borderWidth: theme.line.accent }
                : undefined
            }
          >
            <Row justify="space-between">
              <AppText
                variant="heading"
                accessibilityRole="header"
                accessibilityLabel={isCurrent ? y.currentLabel(name) : name}
              >
                {name}
              </AppText>
              {isCurrent ? <Badge label={y.current} tone="primary" /> : null}
            </Row>
            <View style={{ gap: theme.space.xxs }}>
              {(months[i] ?? []).map((a) => (
                <AppText key={a} tone="muted">
                  {a}
                </AppText>
              ))}
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
