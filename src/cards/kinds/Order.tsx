import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText, Button } from '@/components';
import type { OrderCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import { shuffleAvoiding } from '../shuffle';
import type { CardRendererProps } from '../types';

/** Ordna med knappar för upp och ned, så att det fungerar med skärmläsare och tangentbord. */
export function OrderRenderer({ card, answered, onAnswer }: CardRendererProps<OrderCard>) {
  const theme = useTheme();
  const [order, setOrder] = useState<string[]>(() =>
    shuffleAvoiding(
      card.items.map((i) => i.id),
      card.id,
      card.answer,
    ),
  );
  const shown = answered ? (answered.response as string[]) : order;
  const text = (id: string) => card.items.find((i) => i.id === id)?.text ?? id;

  const move = (index: number, delta: number) =>
    setOrder((o) => {
      const next = [...o];
      const j = index + delta;
      if (j < 0 || j >= next.length) return o;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });

  const small = (label: string, a11y: string, onPress: () => void, disabled: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a11y}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={{
        minWidth: theme.size.touch,
        minHeight: theme.size.touch,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: theme.radius.sm,
        borderWidth: theme.line.thin,
        borderColor: theme.color.line,
        opacity: disabled ? 0.4 : 1,
      }}
    >
      <AppText variant="label" tone="primary">
        {label}
      </AppText>
    </Pressable>
  );

  return (
    <View style={{ gap: theme.space.sm }}>
      {shown.map((id, i) => {
        const right = answered ? card.answer[i] === id : undefined;
        return (
          <View
            key={id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: theme.space.md,
              padding: theme.space.md,
              borderRadius: theme.radius.md,
              backgroundColor: theme.color.surface,
              borderWidth: answered ? theme.line.accent + 1 : theme.line.thick,
              borderColor:
                right === undefined
                  ? theme.color.line
                  : right
                    ? theme.color.primary
                    : theme.color.signalText,
            }}
          >
            <AppText variant="label" tone="muted">
              {t.train.position(i + 1)}
            </AppText>
            <AppText variant="option" style={{ flex: 1 }}>
              {text(id)}
            </AppText>
            {right !== undefined && (
              <AppText variant="meta" tone={right ? 'primary' : 'signal'}>
                {right ? t.train.correctMark : t.train.wrongMark}
              </AppText>
            )}
            {!answered && (
              <>
                {small(t.train.up, t.train.moveUp(text(id)), () => move(i, -1), i === 0)}
                {small(
                  t.train.down,
                  t.train.moveDown(text(id)),
                  () => move(i, 1),
                  i === shown.length - 1,
                )}
              </>
            )}
          </View>
        );
      })}
      {!answered && (
        <Button
          label={t.train.confirm}
          onPress={() =>
            onAnswer({
              cardId: card.id,
              kind: card.kind,
              response: order,
              correct: score(card, order),
            })
          }
        />
      )}
    </View>
  );
}
