/**
 * Datamodell för uppslag. Formen är tänkt att kunna komma från ett CMS eller en databas:
 * allt är vanlig JSON (strängar, listor, ISO-datum), inga funktioner eller komponenter.
 */

export type CategoryId = 'arter' | 'vapen' | 'hundar' | 'regler' | 'ordlista';

/** `articles` visas som lista med uppslag, `glossary` som ordlista med bokstavsrubriker. */
export type CategoryKind = 'articles' | 'glossary';

export interface Category {
  id: CategoryId;
  title: string;
  kind: CategoryKind;
  /** Antal uppslag i kategorin. */
  count: number;
}

export interface Source {
  title: string;
  url?: string;
}

export interface HeadingBlock {
  type: 'heading';
  text: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ListBlock {
  type: 'list';
  items: string[];
  ordered?: boolean;
}

export interface ImageBlock {
  type: 'image';
  /** Sant tills en riktig bild finns. Då visas en tom ram. */
  placeholder: boolean;
  /** Adress till bilden när den finns. */
  uri?: string;
  /** Beskrivning för skärmläsare. */
  alt: string;
  caption: string;
  license: string;
  author: string;
  sourceUrl?: string;
}

export interface FactRow {
  label: string;
  value: string;
}

export interface FactBoxBlock {
  type: 'factBox';
  title?: string;
  rows: FactRow[];
}

export interface CalloutBlock {
  type: 'callout';
  tone: 'info' | 'warning';
  title?: string;
  text: string;
}

export interface SourceListBlock {
  type: 'sourceList';
  title?: string;
  sources: Source[];
}

export type ArticleBlock =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | ImageBlock
  | FactBoxBlock
  | CalloutBlock
  | SourceListBlock;

export type ArticleBlockType = ArticleBlock['type'];

export interface Article {
  id: string;
  title: string;
  category: CategoryId;
  /** Ingress. I ordlistan är det ordets förklaring. */
  lead: string;
  blocks: ArticleBlock[];
  sources: Source[];
  /** ISO-datum (ÅÅÅÅ-MM-DD) då texten granskades, eller null om den inte är granskad. */
  reviewedAt: string | null;
  /** ISO-datum då texten ska ses över igen. */
  expiresAt: string | null;
  /** Id för relaterade uppslag. */
  related: string[];
  tags: string[];
  /** Sant för låtsasinnehåll. Visas med märkning. */
  mock?: boolean;
}

/** Kort form för listor och sökträffar. */
export interface ArticleSummary {
  id: string;
  title: string;
  category: CategoryId;
  lead: string;
  mock?: boolean;
}
