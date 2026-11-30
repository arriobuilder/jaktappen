import { View } from 'react-native';

import type { Option } from '@/content/types';
import { useTheme } from '@/theme';

import { seededShuffle } from '../shuffle';
import type { CardResult } from '../types';
import { LETTERS, OptionButton, optionState } from './parts';

/** Ett rätt svar bland alternativ. Delas av single, image-choice och sound. */
export function ChoiceList({
  seed,
  options,
  correctId,
  answered,
  onPick,
}: {
  /** Kortets id, ger stabil blandning. */
  seed: string;
  options: Option[];
  correctId: string;
  answered: CardResult | null;
  onPick: (id: string) => void;
}) {
  const theme = useTheme();
  const picked = answered ? [answered.response as string] : [];
  return (
    <View style={{ gap: theme.space.sm }} accessibilityRole="radiogroup">
      {seededShuffle(options, seed).map((o, i) => (
        <OptionButton
          key={o.id}
          letter={LETTERS[i]}
          label={o.text}
          role="radio"
          disabled={!!answered}
          state={optionState(o.id, { picked, correct: [correctId], answered: !!answered })}
          onPress={() => onPick(o.id)}
        />
      ))}
    </View>
  );
}
