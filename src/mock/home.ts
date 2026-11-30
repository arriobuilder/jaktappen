/**
 * LÅTSASINNEHÅLL för Hem. Ingenting här är granskat innehåll.
 * Ersätts av innehållstjänsten (steg 2) och riktig data för veckor i rad (steg 4).
 * Paketen och deras redo-mätare kommer från src/mock/prepare.ts.
 */
export const mockHome = {
  streakWeeks: 3,
  dailyQuestion: {
    id: 'exempelfraga-1',
    category: 'Exempelkategori',
    text: 'Exempelfråga: här visas dagens fråga när granskade kort finns.',
  },
  dailySpecies: {
    id: 'exempelart',
    name: 'Exempelart',
  },
};
