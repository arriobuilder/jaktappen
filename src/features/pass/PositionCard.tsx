import { View } from 'react-native';

import { AppText, Button, Card } from '@/components';
import type { Position } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

export type PositionState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ok'; position: Position }
  | { status: 'denied' }
  | { status: 'unavailable' };

export function formatCoord(n: number) {
  return n.toFixed(5).replace('.', ',');
}

export function accuracyText(p: Position) {
  return p.accuracy == null
    ? t.pass.position.accuracyUnknown
    : t.pass.position.accuracy(Math.round(p.accuracy));
}

export function PositionCard({
  state,
  onRequest,
}: {
  state: PositionState;
  onRequest: () => void;
}) {
  const theme = useTheme();
  const tx = t.pass.position;
  const s = state.status;

  return (
    <Card gap={theme.space.md}>
      <AppText variant="heading" accessibilityRole="header">
        {tx.heading}
      </AppText>

      <View accessibilityLiveRegion="polite" aria-live="polite" style={{ gap: theme.space.xs }}>
        {s === 'loading' && <AppText tone="muted">{tx.loading}</AppText>}
        {state.status === 'ok' && (
          <View
            accessible
            accessibilityLabel={tx.summary(
              formatCoord(state.position.lat),
              formatCoord(state.position.lng),
              accuracyText(state.position),
            )}
            style={{ gap: theme.space.xxs }}
          >
            <AppText variant="bodyStrong">{`${tx.latitude} ${formatCoord(state.position.lat)}`}</AppText>
            <AppText variant="bodyStrong">{`${tx.longitude} ${formatCoord(state.position.lng)}`}</AppText>
            <AppText variant="meta" tone="muted">
              {accuracyText(state.position)}
            </AppText>
          </View>
        )}
        {s === 'denied' && (
          <>
            <AppText variant="bodyStrong">{tx.deniedTitle}</AppText>
            <AppText tone="muted">{tx.deniedHelp}</AppText>
          </>
        )}
        {s === 'unavailable' && (
          <>
            <AppText variant="bodyStrong">{tx.unavailableTitle}</AppText>
            <AppText tone="muted">{tx.unavailableHelp}</AppText>
          </>
        )}
      </View>

      <Button
        label={s === 'idle' ? tx.show : tx.update}
        onPress={s === 'loading' ? undefined : onRequest}
        variant={s === 'idle' ? 'primary' : 'secondary'}
        style={{ alignSelf: 'flex-start' }}
      />
      <AppText variant="meta" tone="muted">
        {tx.stored}
      </AppText>
    </Card>
  );
}
