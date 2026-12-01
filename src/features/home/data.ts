import { content } from '@/content';
import { getPackages } from '@/features/prepare/data';
import { t } from '@/text';
import { mockHome } from '@/mock/home';

/**
 * Data för Hem. Asynkront redan nu, så att innehållstjänsten (@/content/service)
 * kan kopplas in här utan att skärmen ändras.
 */
export interface DailyQuestion {
  id: string;
  category: string;
  text: string;
}

export interface DailySpecies {
  id: string;
  name: string;
  /** Bild och text saknas tills granskat innehåll finns. */
  image?: undefined;
  text?: string;
}

/** Dagens fråga kommer från innehållstjänsten: ett granskat kort per dag. Låtsasfrågan används bara om inget finns. */
export async function getDailyQuestion(date: Date = new Date()): Promise<DailyQuestion> {
  const card = await content.getDailyQuestion(date);
  if (!card) return mockHome.dailyQuestion;
  return { id: card.id, category: t.train.categories[card.category], text: card.prompt };
}

export async function getDailySpecies(_date: Date = new Date()): Promise<DailySpecies> {
  return mockHome.dailySpecies;
}

export function getStreakWeeks(): number {
  return mockHome.streakWeeks;
}

export function getHomePackages() {
  return getPackages();
}
