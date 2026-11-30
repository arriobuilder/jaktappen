/**
 * LÅTSASINNEHÅLL för steg 1, hämtat ur A2-skärmen så att Hem kan jämföras med designen.
 * Ingenting här är granskat innehåll. Ersätts av innehållstjänsten (steg 2) och riktig
 * data för veckor i rad och paket (steg 4 och 5).
 */
export const mockHome = {
  streakWeeks: 3,
  dailyQuestion: {
    category: 'Ammunition',
    text: 'Du har helmantlade kulor över från skjutbanan. På vilket vilt får de användas?',
  },
  packages: [
    { id: 'radjur-vaktjakt', title: 'Rådjur, vaktjakt', ready: 0.7 },
    { id: 'vildsvin-atel', title: 'Vildsvin på åtel', ready: 0.4 },
    { id: 'drevjakt-hund', title: 'Drevjakt med hund', ready: null },
  ],
  newThisYear: '3 regler har ändrats',
  yearRound: 'Vad kan du göra nu?',
};
