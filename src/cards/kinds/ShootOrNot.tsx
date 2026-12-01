import { View } from 'react-native';

import { Row } from '@/components';
import type { ShootOrNotCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import type { CardRendererProps } from '../types';
import { BigChoice, MediaFrame, type OptionState } from './parts';

export function ShootOrNotRenderer({
  card,
  answered,
  onAnswer,
}: CardRendererProps<ShootOrNotCard>) {
  const theme = useTheme();
  const pick = (value: 'shoot' | 'hold') =>
    onAnswer({ cardId: card.id, kind: card.kind, response: value, correct: score(card, value) });
  const state = (value: 'shoot' | 'hold'): OptionState => {
    if (!answered) return 'idle';
    if (value === card.answer) return 'correct';
    return answered.response === value ? 'wrong' : 'dimmed';
  };
  return (
    <View style={{ gap: theme.space.lg }}>
      <MediaFrame media={card.media} kind="image" />
      <Row gap={theme.space.md}>
        <BigChoice
          label={t.train.shoot}
          state={state('shoot')}
          disabled={!!answered}
          onPress={() => pick('shoot')}
        />
        <BigChoice
          label={t.train.hold}
          state={state('hold')}
          disabled={!!answered}
          onPress={() => pick('hold')}
        />
      </Row>
    </View>
  );
}
