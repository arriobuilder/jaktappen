import type { SingleCard } from '@/content/types';

import { score } from '../scoring';
import type { CardRendererProps } from '../types';
import { ChoiceList } from './ChoiceList';

export function SingleRenderer({ card, answered, onAnswer }: CardRendererProps<SingleCard>) {
  return (
    <ChoiceList
      seed={card.id}
      options={card.options}
      correctId={card.answer}
      answered={answered}
      onPick={(id) =>
        onAnswer({ cardId: card.id, kind: card.kind, response: id, correct: score(card, id) })
      }
    />
  );
}
