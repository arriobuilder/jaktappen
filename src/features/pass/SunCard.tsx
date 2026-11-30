import { View } from 'react-native';

import { AppText, Card, MockNotice, Row } from '@/components';
import { formatClock, getSunTimes, type Coordinates } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

/** Dagens soltider. Visar alltid att det är beräknad soltid och inte jakttid. */
export function SunCard({
  date,
  coords,
  placeholderName,
}: {
  date: Date;
  coords: Coordinates;
  /** Satt när ingen egen position finns och en exempelplats används. */
  placeholderName?: string;
}) {
  const theme = useTheme();
  const tx = t.pass.sun;
  const sun = getSunTimes(date, coords);
  const rows = [
    { label: tx.civilDawn, time: sun.civilDawn },
    { label: tx.sunrise, time: sun.sunrise },
    { label: tx.sunset, time: sun.sunset },
    { label: tx.civilDusk, time: sun.civilDusk },
  ];

  return (
    <Card gap={theme.space.md}>
      <AppText variant="heading" accessibilityRole="header">
        {tx.heading}
      </AppText>
      <AppText variant="label" tone="signal">
        {tx.disclaimer}
      </AppText>
      {placeholderName ? (
        <MockNotice text={tx.placeholder(placeholderName)} />
      ) : (
        <AppText variant="meta" tone="muted">
          {tx.forPosition}
        </AppText>
      )}
      {sun.polar && (
        <AppText variant="bodyStrong">{sun.polar === 'day' ? tx.polarDay : tx.polarNight}</AppText>
      )}
      <View style={{ gap: theme.space.xs }}>
        {rows.map((r) => {
          const time = formatClock(r.time);
          return (
            <View key={r.label} accessible accessibilityLabel={tx.row(r.label, time)}>
              <Row justify="space-between">
                <AppText>{r.label}</AppText>
                <AppText variant="bodyStrong">{time}</AppText>
              </Row>
            </View>
          );
        })}
      </View>
      <AppText variant="meta" tone="muted">
        {tx.civilNote}
      </AppText>
    </Card>
  );
}
