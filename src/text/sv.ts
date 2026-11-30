/**
 * All text i appen samlas här. Ett nytt språk är en ny fil med samma form.
 * Inga strängar skrivs direkt i skärmarna.
 */
export const sv = {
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
  home: {
    dailyQuestion: 'Dagens fråga',
    answer: 'Svara',
    prepare: 'Inför jakten',
    allPackages: 'Alla paket',
    newThisYear: 'Nytt i år',
    yearRound: 'Året runt',
    streak: (weeks: number) => (weeks === 1 ? '1 vecka i rad' : `${weeks} veckor i rad`),
    ready: (percent: number) => `${percent} % redo`,
    notStarted: 'Inte börjat',
  },
  placeholder: {
    comingSoon: 'Kommer i ett senare steg.',
  },
} as const;

export type Texts = typeof sv;
