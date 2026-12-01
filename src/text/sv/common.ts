/** Gemensam text: appen, menyn, hälsningar, knappar som återkommer. */
export const common = {
  locale: 'sv-SE',
  appName: 'jaktappen',
  menu: {
    home: 'Hem',
    train: 'Träna',
    prepare: 'Inför',
    lookup: 'Slå upp',
    team: 'Laget',
    label: 'Huvudmeny',
  },
  greeting: {
    morning: 'God morgon',
    day: 'Hej',
    evening: 'God kväll',
  },
  actions: {
    back: 'Tillbaka',
    close: 'Stäng',
    next: 'Nästa',
    done: 'Klar',
    save: 'Spara',
    saved: 'Sparad',
    share: 'Dela',
    search: 'Sök',
    showAll: 'Visa alla',
    retry: 'Försök igen',
  },
  mock: {
    badge: 'Låtsas',
    notice: 'Låtsasinnehåll. Byts ut innan appen visas för testare.',
  },
  placeholder: {
    comingSoon: 'Kommer i ett senare steg.',
  },
  source: {
    label: 'Källa',
    reviewed: (date: string) => `Granskad ${date}`,
  },
} as const;
