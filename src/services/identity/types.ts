/**
 * Vem användaren är. Från start bara ett anonymt id på enheten, inget konto.
 * Ett konto kan kopplas senare utan att det anonyma id:t byts.
 */
export interface Identity {
  anonymousId: string;
  createdAt: string;
  /** Sätts när ett konto kopplas. Tomt tills dess. */
  accountId?: string;
}

export interface IdentityService {
  /** Skapar id:t vid första start och sparar det. Samma id sedan. */
  getAnonymousId(): Promise<string>;
  getIdentity(): Promise<Identity>;
  /** Plats för kontokoppling. Inte byggd än. */
  linkAccount(accountId: string): Promise<Identity>;
  /** Glömmer id:t i minnet så att nästa anrop läser lagringen igen (efter rensning). */
  reset(): void;
}
