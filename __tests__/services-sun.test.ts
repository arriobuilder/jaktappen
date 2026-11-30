import { getSunTimes, julianDay } from '@/services/time/sun';

const stockholm = { lat: 59.3293, lng: 18.0686 };
const kiruna = { lat: 67.8558, lng: 20.2253 };

/** Minuter efter midnatt UTC. */
const utcMinutes = (d: Date | null) => (d ? d.getUTCHours() * 60 + d.getUTCMinutes() : NaN);
const hm = (h: number, m: number) => h * 60 + m;

describe('Soltider (NOAA)', () => {
  it('julianskt dagnummer för J2000', () => {
    expect(julianDay(2000, 1, 1)).toBe(2451544.5);
  });

  // Referens: tabeller för Stockholm, vintersolståndet. Soluppgång 08:43, solnedgång 14:48 svensk tid (UTC+1).
  it('Stockholm 21 december', () => {
    const s = getSunTimes(new Date(2026, 11, 21, 12), stockholm);
    expect(Math.abs(utcMinutes(s.sunrise) - hm(7, 43))).toBeLessThanOrEqual(3);
    expect(Math.abs(utcMinutes(s.sunset) - hm(13, 48))).toBeLessThanOrEqual(3);
    expect(s.polar).toBeNull();
    expect(utcMinutes(s.civilDawn)).toBeLessThan(utcMinutes(s.sunrise));
    expect(utcMinutes(s.civilDusk)).toBeGreaterThan(utcMinutes(s.sunset));
  });

  // Midsommar: soluppgång cirka 03:31, solnedgång cirka 22:08 sommartid (UTC+2).
  it('Stockholm 21 juni', () => {
    const s = getSunTimes(new Date(2026, 5, 21, 12), stockholm);
    expect(Math.abs(utcMinutes(s.sunrise) - hm(1, 31))).toBeLessThanOrEqual(3);
    expect(Math.abs(utcMinutes(s.sunset) - hm(20, 8))).toBeLessThanOrEqual(3);
    expect(utcMinutes(s.civilDusk)).toBeGreaterThan(utcMinutes(s.sunset));
  });

  it('Kiruna har mörkertid i december och midnattssol i juni', () => {
    const winter = getSunTimes(new Date(2026, 11, 21, 12), kiruna);
    expect(winter.sunrise).toBeNull();
    expect(winter.sunset).toBeNull();
    expect(winter.polar).toBe('night');
    const summer = getSunTimes(new Date(2026, 5, 21, 12), kiruna);
    expect(summer.sunrise).toBeNull();
    expect(summer.polar).toBe('day');
  });
});
