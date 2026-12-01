/**
 * Kortformatet. Eget från grunden: ett kort per sort (kind), med gemensamma fält i CardBase.
 * Korten ligger som data i `content/cards/*.json` och läses bara via `src/content/service.ts`.
 */

export type CardKind =
  | 'truefalse'
  | 'single'
  | 'multi'
  | 'order'
  | 'sort'
  | 'image-choice'
  | 'tap-image'
  | 'shoot-or-not'
  | 'sound';

export const CARD_KINDS: readonly CardKind[] = [
  'truefalse',
  'single',
  'multi',
  'order',
  'sort',
  'image-choice',
  'tap-image',
  'shoot-or-not',
  'sound',
];

export type CategoryId = 'vapen' | 'jaktmedel' | 'eftersok' | 'jakt' | 'vilt';

/** verified: facit och källa kontrollerade. needs-media: bild eller ljud saknas. needs-review: en människa ska granska. */
export type CardStatus = 'verified' | 'needs-media' | 'needs-review';

export interface CardSource {
  title: string;
  /** Saknas bara när källan är själva bilden eller ljudet, eller en instruktör. */
  url?: string;
  type?: 'lag' | 'myndighet' | string;
}

export interface CardMedia {
  kind: 'image' | 'audio';
  /** Filnamn hos källan, t.ex. "File:…" på Wikimedia Commons. */
  file: string;
  sourceUrl: string;
  /** null tills licensen är kontrollerad. */
  license: string | null;
  author: string;
  caption?: string;
  licenseVerified: boolean;
}

/** Träffzon som andel av bildens bredd och höjd (0 till 1). Sätts av instruktör. */
export interface Hotspot {
  x: number;
  y: number;
  radius: number;
}

export interface Option {
  id: string;
  text: string;
}

export interface CardBase {
  id: string;
  kind: CardKind;
  category: CategoryId;
  status: CardStatus;
  prompt: string;
  explanation: string;
  source: CardSource;
  /** ISO-datum, YYYY-MM-DD. */
  reviewedAt: string;
  /** ISO-datum. Efter detta ska kortet granskas igen. */
  expiresAt?: string;
  difficulty?: number;
  safetyCritical?: boolean;
  /** Årtal när regeln ändrades, om det är relevant. */
  ruleChanged?: string;
  tags: string[];
  /** Paket som kortet ingår i. */
  packages: string[];
  media?: CardMedia;
}

export interface TrueFalseCard extends CardBase {
  kind: 'truefalse';
  answer: boolean;
}

export interface SingleCard extends CardBase {
  kind: 'single';
  options: Option[];
  answer: string;
}

export interface MultiCard extends CardBase {
  kind: 'multi';
  options: Option[];
  answers: string[];
}

export interface OrderCard extends CardBase {
  kind: 'order';
  /** I visningsordning. */
  items: Option[];
  /** Id:n i rätt ordning. */
  answer: string[];
}

export interface SortCard extends CardBase {
  kind: 'sort';
  buckets: { id: string; label: string }[];
  items: (Option & { bucket: string })[];
}

export interface ImageChoiceCard extends CardBase {
  kind: 'image-choice';
  options: Option[];
  answer: string;
}

export interface TapImageCard extends CardBase {
  kind: 'tap-image';
  hotspot?: Hotspot;
}

export interface ShootOrNotCard extends CardBase {
  kind: 'shoot-or-not';
  answer: 'shoot' | 'hold';
}

export interface SoundCard extends CardBase {
  kind: 'sound';
  options: Option[];
  answer: string;
}

export type Card =
  | TrueFalseCard
  | SingleCard
  | MultiCard
  | OrderCard
  | SortCard
  | ImageChoiceCard
  | TapImageCard
  | ShootOrNotCard
  | SoundCard;

export type CardOfKind<K extends CardKind> = Extract<Card, { kind: K }>;

export interface CardFilter {
  categories?: CategoryId[];
  kinds?: CardKind[];
  packageId?: string;
  tag?: string;
  status?: CardStatus[];
  /** Ta med kort vars utgångsdatum har passerat. Standard: nej. */
  includeExpired?: boolean;
  /** Datum att jämföra utgångsdatum mot. Standard: i dag. */
  today?: string;
}

export interface CardFile {
  origin: string;
  cards: Card[];
}
