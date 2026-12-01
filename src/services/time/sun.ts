import type { Coordinates, SunTimes } from './types';

/**
 * Soluppgång, solnedgång och borgerlig skymning enligt NOAA:s solberäkning
 * (General Solar Position, Meeus). Ren funktion. Noggrannhet runt en minut på våra breddgrader.
 * Beräknad soltid. Inte juridisk jakttid.
 */

const ZENITH_SUN = 90.833; // refraktion och solskivans radie
const ZENITH_CIVIL = 96;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function julianCentury(jd: number) {
  return (jd - 2451545) / 36525;
}

function geomMeanLongSun(t: number) {
  const l = 280.46646 + t * (36000.76983 + t * 0.0003032);
  return ((l % 360) + 360) % 360;
}

function geomMeanAnomalySun(t: number) {
  return 357.52911 + t * (35999.05029 - 0.0001537 * t);
}

function eccentricityEarthOrbit(t: number) {
  return 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
}

function sunEqOfCenter(t: number) {
  const m = rad(geomMeanAnomalySun(t));
  return (
    Math.sin(m) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * m) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * m) * 0.000289
  );
}

function sunApparentLong(t: number) {
  const trueLong = geomMeanLongSun(t) + sunEqOfCenter(t);
  return trueLong - 0.00569 - 0.00478 * Math.sin(rad(125.04 - 1934.136 * t));
}

function obliquityCorrection(t: number) {
  const seconds = 21.448 - t * (46.815 + t * (0.00059 - t * 0.001813));
  const e0 = 23 + (26 + seconds / 60) / 60;
  return e0 + 0.00256 * Math.cos(rad(125.04 - 1934.136 * t));
}

function sunDeclination(t: number) {
  return deg(Math.asin(Math.sin(rad(obliquityCorrection(t))) * Math.sin(rad(sunApparentLong(t)))));
}

/** Tidsekvationen i minuter. */
function equationOfTime(t: number) {
  const eps = obliquityCorrection(t);
  const l0 = rad(geomMeanLongSun(t));
  const e = eccentricityEarthOrbit(t);
  const m = rad(geomMeanAnomalySun(t));
  const y = Math.tan(rad(eps) / 2) ** 2;
  const eq =
    y * Math.sin(2 * l0) -
    2 * e * Math.sin(m) +
    4 * e * y * Math.sin(m) * Math.cos(2 * l0) -
    0.5 * y * y * Math.sin(4 * l0) -
    1.25 * e * e * Math.sin(2 * m);
  return deg(eq) * 4;
}

/** Timvinkel i grader, eller NaN om solen inte når vinkeln den dagen. */
function hourAngle(zenith: number, lat: number, decl: number) {
  const latR = rad(lat);
  const dR = rad(decl);
  const cosH =
    Math.cos(rad(zenith)) / (Math.cos(latR) * Math.cos(dR)) - Math.tan(latR) * Math.tan(dR);
  if (cosH < -1 || cosH > 1) return NaN;
  return deg(Math.acos(cosH));
}

/** Minuter efter midnatt UTC för händelsen, eller null. */
function eventUtcMinutes(
  jd0: number,
  { lat, lng }: Coordinates,
  zenith: number,
  rising: boolean,
): number | null {
  const at = (minutes: number) => {
    const t = julianCentury(jd0 + minutes / 1440);
    const ha = hourAngle(zenith, lat, sunDeclination(t));
    if (Number.isNaN(ha)) return null;
    return 720 - 4 * (lng + (rising ? ha : -ha)) - equationOfTime(t);
  };
  const first = at(720);
  if (first == null) return null;
  return at(first);
}

/** Julianskt dagnummer vid midnatt UTC för ett kalenderdatum. */
export function julianDay(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day) / 86400000 + 2440587.5;
}

/**
 * Soltider för kalenderdagen i `date` (enhetens lokala datum) på given plats.
 * Longitud positiv österut.
 */
export function getSunTimes(date: Date, coords: Coordinates): SunTimes {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const jd0 = julianDay(y, m, d);
  const base = Date.UTC(y, m - 1, d);
  const toDate = (min: number | null) => (min == null ? null : new Date(base + min * 60000));

  const sunrise = toDate(eventUtcMinutes(jd0, coords, ZENITH_SUN, true));
  const sunset = toDate(eventUtcMinutes(jd0, coords, ZENITH_SUN, false));

  let polar: SunTimes['polar'] = null;
  if (!sunrise || !sunset) {
    const decl = rad(sunDeclination(julianCentury(jd0 + 0.5)));
    const latR = rad(coords.lat);
    const cosH =
      Math.cos(rad(ZENITH_SUN)) / (Math.cos(latR) * Math.cos(decl)) -
      Math.tan(latR) * Math.tan(decl);
    // Under -1: solen når aldrig ner till horisonten. Över 1: den når aldrig upp.
    polar = cosH < -1 ? 'day' : 'night';
  }

  return {
    civilDawn: toDate(eventUtcMinutes(jd0, coords, ZENITH_CIVIL, true)),
    sunrise,
    sunset,
    civilDusk: toDate(eventUtcMinutes(jd0, coords, ZENITH_CIVIL, false)),
    polar,
  };
}
