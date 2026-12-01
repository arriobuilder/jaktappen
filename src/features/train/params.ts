import type { CategoryId } from '@/content/types';

import type { RoundRequest } from './round';

const CATEGORIES: CategoryId[] = ['vapen', 'jaktmedel', 'eftersok', 'jakt', 'vilt'];

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

/** Läser rundans parametrar: ?kort=<id>, ?typ=alla-format|sparade|intro, ?paket=<id>, ?kategori=a,b. */
export function requestFromParams(
  params: Record<string, string | string[] | undefined>,
  savedIds: readonly string[],
): RoundRequest {
  const kort = first(params.kort);
  if (kort) return { mode: 'saved', savedIds: [kort] };
  const typ = first(params.typ);
  const paket = first(params.paket);
  if (paket) return { mode: 'package', packageId: paket };
  if (typ === 'alla-format') return { mode: 'all-formats' };
  if (typ === 'sparade') return { mode: 'saved', savedIds };
  if (typ === 'intro') return { mode: 'intro' };
  const kategori = first(params.kategori);
  const categories = (kategori?.split(',') ?? []).filter((c): c is CategoryId =>
    CATEGORIES.includes(c as CategoryId),
  );
  return { mode: 'mixed', categories };
}
