export type NewsBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

export interface NewsItem {
  id: string;
  /** ÅÅÅÅ-MM-DD */
  date: string;
  title: string;
  lead: string;
  blocks: NewsBlock[];
}

export interface NewsVideo {
  id: string;
  title: string;
}
