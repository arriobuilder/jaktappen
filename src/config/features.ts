/**
 * Brytare per funktion. Sätt till false för att gömma en del utan att ta bort koden.
 * Skärmar frågar med `isEnabled('nyckel')`. Lägg till nycklar här när nya delar byggs.
 */
export const features = {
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
  // Utseende
  'theme.dark': true,
  // Utveckling
  'dev.menu': true,
} as const satisfies Record<string, boolean>;

export type FeatureKey = keyof typeof features;

export function isEnabled(key: FeatureKey): boolean {
  return features[key];
}
