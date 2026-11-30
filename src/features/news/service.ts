/**
 * Datalagret för Nytt. Skärmarna frågar bara den här, så att låtsasdatan kan bytas mot en
 * server eller ett CMS utan att skärmarna skrivs om.
 */
import { mockNews, mockVideos } from '@/mock/news';

import type { NewsItem, NewsVideo } from './types';

export interface NewsService {
  getNews(): Promise<NewsItem[]>;
  getNewsItem(id: string): Promise<NewsItem | null>;
  getVideos(): Promise<NewsVideo[]>;
  /** Inte kopplat än. */
  subscribe(email: string): Promise<{ ok: false; reason: 'not-connected' }>;
}

export const mockNewsService: NewsService = {
  async getNews() {
    return [...mockNews].sort((a, b) => b.date.localeCompare(a.date));
  },
  async getNewsItem(id) {
    return mockNews.find((n) => n.id === id) ?? null;
  },
  async getVideos() {
    return mockVideos;
  },
  async subscribe() {
    return { ok: false, reason: 'not-connected' };
  },
};

/** Aktiv tjänst. Byts här när en server finns. */
export const newsService: NewsService = mockNewsService;
