import { profile, type Profile } from './profile';

/**
 * Brytare per funktion. Sätt till false för att gömma en del utan att ta bort koden.
 * Skärmar frågar med `isEnabled('nyckel')`. Lägg till nycklar här när nya delar byggs.
 * En profil (se profile.ts) kan slå av eller på brytare för en viss version, t.ex. Test1.
 */
const base = {
  // Hem
  'home.dailyQuestion': true,
  'home.dailySpecies': true,
  'home.prepare': true,
  'home.tiles': true,
  // Träna
  'train.categories': true,
  'train.saved': true,
  'train.formats.image': true,
  'train.formats.tapImage': true,
  'train.formats.shootOrNot': true,
  'train.formats.sound': true,
  // Inför
  'prepare.packages': true,
  'prepare.checklists': true,
  'prepare.shootingLog': true,
  'prepare.newThisYear': true,
  'prepare.yearRound': true,
  // Slå upp
  'lookup.search': true,
  'lookup.articles': true,
  // Laget
  'team.duel': true,
  'team.leaderboard': true,
  'team.leaderPackages': true,
  'team.news': true,
  // På pass, kalender, plats
  'pass.screen': true,
  'pass.location': true,
  'calendar.screen': true,
  // Hela områden. Av = idéskärm med röstning i stället för området.
  'area.prepare': true,
  'area.lookup': true,
  'area.team': true,
  'area.pass': true,
  // Test1: första minuten, feedback, svar till databasen
  'test1.intro': false,
  'test1.feedback': false,
  'test1.remote': false,
  // Utseende
  'theme.dark': true,
  // Utveckling
  'dev.menu': true,
} satisfies Record<string, boolean>;

export type FeatureKey = keyof typeof base;

/** Ändringar per profil. Bara det som skiljer från `base`. */
const overrides: Record<Profile, Partial<Record<FeatureKey, boolean>>> = {
  full: {},
  test1: {
    'home.dailySpecies': false,
    'home.prepare': false,
    'home.tiles': false,
    'train.formats.image': false,
    'train.formats.tapImage': false,
    'train.formats.shootOrNot': false,
    'train.formats.sound': false,
    'area.prepare': false,
    'area.lookup': false,
    'area.team': false,
    'area.pass': false,
    'calendar.screen': false,
    'dev.menu': false,
    'test1.intro': true,
    'test1.feedback': true,
    'test1.remote': true,
  },
};

export function featuresFor(p: Profile): Record<FeatureKey, boolean> {
  return { ...base, ...overrides[p] };
}

/** Brytarna för den aktiva profilen. */
export const features: Record<FeatureKey, boolean> = featuresFor(profile);

export function isEnabled(key: FeatureKey): boolean {
  return features[key];
}
