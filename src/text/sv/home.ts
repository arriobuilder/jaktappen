export const home = {
  dailyQuestion: 'Dagens fråga',
  answer: 'Svara',
  prepare: 'Inför jakten',
  allPackages: 'Alla paket',
  newThisYear: 'Nytt i år',
  yearRound: 'Året runt',
  streak: (weeks: number) => (weeks === 1 ? '1 vecka i rad' : `${weeks} veckor i rad`),
  ready: (percent: number) => `${percent} % redo`,
  notStarted: 'Inte börjat',
} as const;
