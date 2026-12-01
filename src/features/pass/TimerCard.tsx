import { View } from 'react-native';

import { AppText, Button, Card, Row } from '@/components';
import { formatDuration, track } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { announce } from './announce';
import { useWaitTimer } from './timer';

export function TimerCard({ clock }: { clock?: () => number }) {
  const theme = useTheme();
  const tx = t.pass.timer;
  const { elapsedMs, running, start, stop, reset } = useWaitTimer(clock);
  const minutes = Math.floor(elapsedMs / 60000);
  const spoken = `${tx.label}: ${tx.spoken(minutes)}`;

  return (
    <Card gap={theme.space.md}>
      <AppText variant="heading" accessibilityRole="header">
        {tx.heading}
      </AppText>
      {/* Läses upp en gång i minuten, inte varje sekund. */}
      <View
        accessible
        accessibilityRole="timer"
        accessibilityLabel={spoken}
        accessibilityLiveRegion="polite"
        aria-live="polite"
      >
        <AppText variant="display">{formatDuration(elapsedMs)}</AppText>
      </View>
      <Row gap={theme.space.md}>
        <Button
          label={running ? tx.stop : elapsedMs > 0 ? tx.resume : tx.start}
          onPress={() => {
            if (running) {
              stop();
              announce(tx.stopped);
              track('pass_timer_stopped', { minutes });
            } else {
              start();
              announce(tx.started);
              track('pass_timer_started');
            }
          }}
        />
        <Button
          label={tx.reset}
          variant="secondary"
          onPress={() => {
            reset();
            track('pass_timer_reset');
          }}
        />
      </Row>
    </Card>
  );
}
