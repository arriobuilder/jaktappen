import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText, Button } from '@/components';
import type { SortCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import { seededShuffle } from '../shuffle';
import type { CardRendererProps } from '../types';

/** Sortera: varje sak läggs i en hink med en knapp per hink. */
export function SortRenderer({ card, answered, onAnswer }: CardRendererProps<SortCard>) {
  const theme = useTheme();
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const shown = answered ? (answered.response as Record<string, string>) : placed;
  const allPlaced = card.items.every((i) => placed[i.id]);

  return (
    <View style={{ gap: theme.space.md }}>
      {seededShuffle(card.items, card.id).map((item) => {
        const chosen = shown[item.id];
        const right = answered ? chosen === item.bucket : undefined;
        return (
          <View
            key={item.id}
            style={{
              gap: theme.space.sm,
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
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', gap: theme.space.sm }}
            >
              <AppText variant="option" style={{ flex: 1 }}>
                {item.text}
              </AppText>
              {right !== undefined && (
                <AppText variant="meta" tone={right ? 'primary' : 'signal'}>
                  {right ? t.train.correctMark : t.train.wrongMark}
                </AppText>
              )}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm }}>
              {card.buckets.map((b) => {
                const selected = chosen === b.id;
                return (
                  <Pressable
                    key={b.id}
                    accessibilityRole="radio"
                    accessibilityLabel={t.train.sortTo(item.text, b.label)}
                    accessibilityState={{ checked: selected, disabled: !!answered }}
                    disabled={!!answered}
                    onPress={() => setPlaced((p) => ({ ...p, [item.id]: b.id }))}
                    style={{
                      minHeight: theme.size.touch,
                      justifyContent: 'center',
                      paddingHorizontal: theme.space.lg,
                      borderRadius: theme.radius.round,
                      borderWidth: theme.line.thick,
                      borderColor: selected ? theme.color.primary : theme.color.line,
                      backgroundColor: selected ? theme.color.primary : theme.color.surface,
                    }}
                  >
                    <AppText variant="label" tone={selected ? 'onPrimary' : 'default'}>
                      {b.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );
      })}
      {!answered && (
        <Button
          label={t.train.confirm}
          variant={allPlaced ? 'primary' : 'secondary'}
          onPress={() =>
            onAnswer({
              cardId: card.id,
              kind: card.kind,
              response: placed,
              correct: score(card, placed),
            })
          }
        />
      )}
    </View>
  );
}
