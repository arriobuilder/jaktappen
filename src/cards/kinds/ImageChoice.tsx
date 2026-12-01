import { View } from 'react-native';

import type { ImageChoiceCard } from '@/content/types';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import type { CardRendererProps } from '../types';
import { ChoiceList } from './ChoiceList';
import { MediaFrame } from './parts';

export function ImageChoiceRenderer({
  card,
  answered,
  onAnswer,
}: CardRendererProps<ImageChoiceCard>) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.lg }}>
      <MediaFrame media={card.media} kind="image" />
      <ChoiceList
        seed={card.id}
        options={card.options}
        correctId={card.answer}
        answered={answered}
        onPick={(id) =>
          onAnswer({ cardId: card.id, kind: card.kind, response: id, correct: score(card, id) })
        }
      />
    </View>
  );
}
