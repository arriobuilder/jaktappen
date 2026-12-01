/**
 * LÅTSASINNEHÅLL för Nytt. Inga riktiga händelser eller regler. Ersätts när det finns en
 * redaktion och en server.
 */
import type { NewsItem, NewsVideo } from '@/features/news/types';

const body = 'Platshållartext. Här kommer nyhetens brödtext att stå när den är skriven.';

export const mockNews: NewsItem[] = [1, 2, 3].map((n) => ({
  id: `nyhet-${n}`,
  date: `2026-11-${String(28 - n * 5).padStart(2, '0')}`,
  title: `Exempelnyhet ${n}`,
  lead: `Ingress för exempelnyhet ${n}. Platshållare.`,
  blocks: [
    { type: 'paragraph', text: body },
    { type: 'heading', text: 'Exempelrubrik' },
    { type: 'paragraph', text: body },
    { type: 'list', items: ['Punkt ett (låtsas)', 'Punkt två (låtsas)', 'Punkt tre (låtsas)'] },
  ],
}));

export const mockVideos: NewsVideo[] = [
  { id: 'video-1', title: 'Exempelfilm 1' },
  { id: 'video-2', title: 'Exempelfilm 2' },
];
