import { t } from '@/text';

/** "1 november 2026" från ett ISO-datum (ÅÅÅÅ-MM-DD). Visar texten som den är om den inte går att läsa. */
export function formatReviewDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return date.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Första bokstaven för ordlistans rubriker. Å, Ä och Ö får egna rubriker. */
export function initialLetter(title: string): string {
  return (title.trim()[0] ?? '#').toLocaleUpperCase(t.locale);
}
