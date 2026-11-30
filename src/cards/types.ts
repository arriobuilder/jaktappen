import type { Card, CardKind } from '@/content/types';

/** Utfallet av ett svar. `correct` är null när kortet inte kan rättas, t.ex. träffzon som saknas. */
export interface CardResult {
  cardId: string;
  kind: CardKind;
  correct: boolean | null;
  /** Det användaren svarade, i kortets egen form. */
  response: unknown;
}

/** Gemensamt kontrakt för alla kortsorter. */
export interface CardRendererProps<C extends Card = Card> {
  card: C;
  /** Svaret om kortet redan är besvarat, annars null. */
  answered: CardResult | null;
  onAnswer: (result: CardResult) => void;
}
