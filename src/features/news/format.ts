import { t } from '@/text';

/** "28 november 2026" från ÅÅÅÅ-MM-DD. */
export function formatNewsDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(t.locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
