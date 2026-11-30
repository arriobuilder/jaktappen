/**
 * All text i appen samlas här. Ett nytt språk är en ny fil med samma nycklar.
 * Inga strängar skrivs direkt i skärmarna.
 */
export const sv = {
  appName: 'jaktappen',
  start: {
    subtitle: 'Första bygget. Här kommer appen att växa fram.',
  },
} as const;

export type Texts = typeof sv;
