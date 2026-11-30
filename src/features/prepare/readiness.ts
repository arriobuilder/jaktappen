/**
 * Redo-mätaren: andel rätt svar av paketets alla frågor.
 * Ren funktion, så att steg 5 kan koppla in riktiga svar utan att röra skärmarna.
 */
export interface PackageProgress {
  /** Antal frågor i paketet. */
  total: number;
  /** Antal frågor användaren har svarat på. */
  answered: number;
  /** Antal rätta svar. */
  correct: number;
}

/** 0 till 1. Ett tomt paket ger 0. */
export function readiness({ total, correct }: PackageProgress): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  const value = Math.max(0, correct) / total;
  return Math.min(1, value);
}

/** Heltal 0 till 100. */
export function readinessPercent(progress: PackageProgress): number {
  return Math.round(readiness(progress) * 100);
}

export function hasStarted({ answered }: PackageProgress): boolean {
  return answered > 0;
}
