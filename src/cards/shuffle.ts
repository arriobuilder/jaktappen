/**
 * Visningsordning för alternativ. I källan står rätt svar alltid först, så alternativen
 * blandas här. Ordningen är stabil per kort (seed = kortets id) så att den inte hoppar
 * mellan renderingar och går att testa. Facit påverkas inte.
 */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const a = [...items];
  const next = rng(hash(seed));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Blandar men undviker att lämna listan i samma ordning som `avoid`. */
export function shuffleAvoiding<T>(items: readonly T[], seed: string, avoid: readonly T[]): T[] {
  const same = (x: T[]) => x.length === avoid.length && x.every((v, i) => v === avoid[i]);
  let out = seededShuffle(items, seed);
  for (let n = 1; same(out) && n < 10; n++) out = seededShuffle(items, `${seed}:${n}`);
  if (same(out) && out.length > 1) out = [...out].reverse();
  return out;
}
