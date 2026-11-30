/**
 * Tid och sol. Beräknad soltid, aldrig juridisk jakttid.
 * Visa alltid etiketten `t.pass.sun.disclaimer` där tiderna visas.
 */
export interface SunTimes {
  /** Borgerlig gryning: solen 6° under horisonten. */
  civilDawn: Date | null;
  sunrise: Date | null;
  sunset: Date | null;
  /** Borgerlig skymning: solen 6° under horisonten. */
  civilDusk: Date | null;
  /** Midnattssol eller mörkertid, när solen inte går upp eller ner. */
  polar: 'day' | 'night' | null;
}

export interface Coordinates {
  lat: number;
  lng: number;
}
