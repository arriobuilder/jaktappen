import { hasStarted, readiness, readinessPercent } from '@/features/prepare/readiness';

describe('Redo-mätaren', () => {
  it('är andel rätt svar av alla frågor', () => {
    expect(readiness({ total: 10, answered: 8, correct: 7 })).toBeCloseTo(0.7);
    expect(readinessPercent({ total: 3, answered: 3, correct: 1 })).toBe(33);
  });

  it('ger 0 för tomt paket och inga svar', () => {
    expect(readiness({ total: 0, answered: 0, correct: 0 })).toBe(0);
    expect(readiness({ total: 10, answered: 0, correct: 0 })).toBe(0);
    expect(readiness({ total: Number.NaN, answered: 0, correct: 0 })).toBe(0);
  });

  it('håller sig mellan 0 och 1', () => {
    expect(readiness({ total: 5, answered: 9, correct: 9 })).toBe(1);
    expect(readiness({ total: 5, answered: 1, correct: -2 })).toBe(0);
  });

  it('vet om paketet är påbörjat', () => {
    expect(hasStarted({ total: 5, answered: 0, correct: 0 })).toBe(false);
    expect(hasStarted({ total: 5, answered: 1, correct: 0 })).toBe(true);
  });
});
