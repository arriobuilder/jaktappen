import { useCallback, useMemo, useState } from 'react';
import { Animated, PanResponder, View } from 'react-native';

import { AppText, Row } from '@/components';
import type { TrueFalseCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import type { CardRendererProps } from '../types';
import { BigChoice, type OptionState } from './parts';

const SWIPE_DISTANCE = 90;

/**
 * Svep åt höger för sant, vänster för falskt. Knapparna gör samma sak
 * så att ingen behöver svepa (WCAG 2.5.1).
 */
export function TrueFalseRenderer({ card, answered, onAnswer }: CardRendererProps<TrueFalseCard>) {
  const theme = useTheme();
  const [dx] = useState(() => new Animated.Value(0));
  const answer = useCallback(
    (value: boolean) => {
      if (answered) return;
      onAnswer({ cardId: card.id, kind: card.kind, response: value, correct: score(card, value) });
    },
    [answered, card, onAnswer],
  );

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) => dx.setValue(g.dx),
        onPanResponderRelease: (_, g) => {
          if (g.dx > SWIPE_DISTANCE) answer(true);
          else if (g.dx < -SWIPE_DISTANCE) answer(false);
          Animated.spring(dx, { toValue: 0, useNativeDriver: false }).start();
        },
        onPanResponderTerminate: () => dx.setValue(0),
      }),
    [dx, answer],
  );

  const state = (value: boolean): OptionState => {
    if (!answered) return 'idle';
    if (value === card.answer) return 'correct';
    return answered.response === value ? 'wrong' : 'dimmed';
  };

  return (
    <View style={{ gap: theme.space.lg }}>
      <Animated.View
        testID="truefalse-swipe"
        {...(answered ? {} : pan.panHandlers)}
        style={{
          transform: [{ translateX: dx }],
          borderRadius: theme.radius.lg,
          borderWidth: theme.line.thick,
          borderColor: theme.color.line,
          backgroundColor: theme.color.surface,
          padding: theme.space.xl,
        }}
      >
        <Row justify="space-between">
          <AppText variant="label" tone="muted">
            {`← ${t.train.falseLabel}`}
          </AppText>
          <AppText variant="label" tone="muted">
            {`${t.train.trueLabel} →`}
          </AppText>
        </Row>
        <AppText variant="meta" tone="muted" style={{ marginTop: theme.space.sm }}>
          {t.train.swipeHint}
        </AppText>
      </Animated.View>
      <Row gap={theme.space.md}>
        <BigChoice
          label={t.train.falseLabel}
          state={state(false)}
          disabled={!!answered}
          onPress={() => answer(false)}
        />
        <BigChoice
          label={t.train.trueLabel}
          state={state(true)}
          disabled={!!answered}
          onPress={() => answer(true)}
        />
      </Row>
    </View>
  );
}
