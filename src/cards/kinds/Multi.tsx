import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components';
import type { MultiCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import { seededShuffle } from '../shuffle';
import type { CardRendererProps } from '../types';
import { LETTERS, OptionButton, optionState } from './parts';

export function MultiRenderer({ card, answered, onAnswer }: CardRendererProps<MultiCard>) {
  const theme = useTheme();
  const [picked, setPicked] = useState<string[]>([]);
  const shown = answered ? (answered.response as string[]) : picked;
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <View style={{ gap: theme.space.sm }}>
      {seededShuffle(card.options, card.id).map((o, i) => (
        <OptionButton
          key={o.id}
          letter={LETTERS[i]}
          label={o.text}
          role="checkbox"
          disabled={!!answered}
          state={optionState(o.id, { picked: shown, correct: card.answers, answered: !!answered })}
          onPress={() => toggle(o.id)}
        />
      ))}
      {!answered && (
        <Button
          label={t.train.confirm}
          onPress={() =>
            onAnswer({
              cardId: card.id,
              kind: card.kind,
              response: picked,
              correct: score(card, picked),
            })
          }
        />
      )}
    </View>
  );
}
