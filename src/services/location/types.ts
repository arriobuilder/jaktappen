/** Plats. Egen tjänst från start, så att fler delar av appen kan använda den. */
export type LocationPermission = 'granted' | 'denied' | 'undetermined' | 'unavailable';

export interface Position {
  lat: number;
  lng: number;
  /** Osäkerhet i meter, om den är känd. */
  accuracy: number | null;
  /** Millisekunder sedan 1970. */
  timestamp: number;
}

export type PositionResult =
  | { status: 'ok'; position: Position }
  | { status: 'denied' }
  | { status: 'unavailable'; reason?: string };

export interface LocationService {
  getPermission(): Promise<LocationPermission>;
  requestPermission(): Promise<LocationPermission>;
  /** Frågar om lov vid behov och hämtar sedan nuvarande position. */
  getCurrentPosition(): Promise<PositionResult>;
  /** Följer positionen. Returnerar en funktion som slutar följa. */
  watchPosition(
    onPosition: (p: Position) => void,
    onError?: (reason: string) => void,
  ): Promise<() => void>;
}
