import { mockNewThisYear, mockPackages, mockYearRound, type PackageFilter } from '@/mock/prepare';

/**
 * Data för Inför jakten. Skärmarna frågar här, aldrig mock-filerna direkt,
 * så att innehållstjänsten kan kopplas in på ett ställe.
 */
export type { MockPackage as PrepPackage, PackageFilter } from '@/mock/prepare';

export const packageFilters: PackageFilter[] = ['species', 'huntType', 'dog', 'weapon'];

export function getPackages() {
  return mockPackages;
}

export function getPackage(id: string) {
  return mockPackages.find((p) => p.id === id);
}

/** Paket som har något av de valda filtren. Inga valda filter visar alla. */
export function filterPackages(packages: typeof mockPackages, selected: readonly PackageFilter[]) {
  if (selected.length === 0) return packages;
  return packages.filter((p) => p.filters.some((f) => selected.includes(f)));
}

export function getNewThisYear() {
  return mockNewThisYear;
}

export function getYearRound() {
  return mockYearRound;
}
