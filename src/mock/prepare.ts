/**
 * LÅTSASINNEHÅLL för Inför jakten. Ingenting här är granskat innehåll.
 * Paketnamnen kommer från A2-designen. Frågeantal, svar, checklistor, logg,
 * regeländringar och månadsaktiviteter är påhittade platshållare.
 */
import type { PackageProgress } from '@/features/prepare/readiness';

export type PackageFilter = 'species' | 'huntType' | 'dog' | 'weapon';

export interface MockPackage {
  id: string;
  title: string;
  filters: PackageFilter[];
  progress: PackageProgress;
  checklist: { id: string; label: string }[];
}

export interface MockLogEntry {
  id: string;
  date: string;
  distance: number;
  shots: number;
  note?: string;
}

const checklist = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    label: `Exempelpunkt ${i + 1} i checklistan`,
  }));

export const mockPackages: MockPackage[] = [
  {
    id: 'radjur-vaktjakt',
    title: 'Rådjur, vaktjakt',
    filters: ['species', 'huntType', 'weapon'],
    progress: { total: 10, answered: 8, correct: 7 },
    checklist: checklist('radjur', 4),
  },
  {
    id: 'vildsvin-atel',
    title: 'Vildsvin på åtel',
    filters: ['species', 'huntType', 'weapon'],
    progress: { total: 10, answered: 5, correct: 4 },
    checklist: checklist('vildsvin', 3),
  },
  {
    id: 'drevjakt-hund',
    title: 'Drevjakt med hund',
    filters: ['huntType', 'dog'],
    progress: { total: 12, answered: 0, correct: 0 },
    checklist: checklist('drevjakt', 5),
  },
];

export const mockShootingLog: MockLogEntry[] = [
  { id: 'logg-1', date: '2026-01-01', distance: 50, shots: 5, note: 'Exempelanteckning' },
  { id: 'logg-2', date: '2026-01-02', distance: 80, shots: 3 },
];

export const mockNewThisYear = [1, 2, 3].map((n) => ({
  id: `regel-${n}`,
  title: `Exempel: regeländring ${n}`,
  text: 'Granskad text saknas.',
}));

/** En platshållare per månad, index 0 = januari. */
export const mockYearRound: string[][] = Array.from({ length: 12 }, (_, i) => [
  `Exempelaktivitet ${i + 1}a`,
  `Exempelaktivitet ${i + 1}b`,
]);
