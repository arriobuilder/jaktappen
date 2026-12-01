/** Text för idéskärmarna i Test1. Beskriver idéer, aldrig jaktfakta eller regler. */
export const ideas = {
  badge: 'Idé',
  note: 'Det här är en idé. Vi bygger det om det är något du vill ha.',
  listLabel: 'Det här skulle finnas med',
  question: 'Skulle du använda det här?',
  options: { ja: 'Ja', kanske: 'Kanske', nej: 'Nej' },
  sending: 'Skickar ditt svar …',
  saved: 'Tack! Ditt svar är sparat.',
  earlier: (answer: string) => `Du har svarat ${answer}. Du kan ändra ditt svar när du vill.`,
  error: 'Det gick inte att skicka ditt svar. Kontrollera nätet och försök igen.',
  retry: 'Försök igen',
  areas: {
    prepare: {
      title: 'Inför jakten',
      intro: 'Ett ställe där du gör dig redo inför jakten.',
      points: [
        'Paket som du tränar på, efter vilt, jaktform, hund och vapen.',
        'En mätare som visar hur redo du är.',
        'Checklistor för vapen, jaktkort och försäkring.',
        'En påminnelse om uppskjutning.',
        '”Nytt i år”: regler som har ändrats.',
        '”Året runt”: vad du kan göra när det inte är säsong, som spårträning och viltvård.',
      ],
    },
    lookup: {
      title: 'Slå upp',
      intro: 'Ett ställe där du snabbt hittar det du vill veta.',
      points: [
        'Sök bland arter, vapen och ammunition, hundar och regler.',
        'Korta texter som är granskade.',
        'Varje text visar källan och när den granskades.',
      ],
    },
    team: {
      title: 'Laget',
      intro: 'Träna tillsammans med dem du jagar med.',
      points: [
        'Duell mot en vän.',
        'En topplista för laget.',
        'Jaktledaren skickar ett paket med frågor till laget före jakten.',
        'Bjud in laget med en länk.',
      ],
    },
    pass: {
      title: 'På pass',
      intro: 'Ett stöd medan du sitter på pass.',
      points: [
        'Se var du är.',
        'Solens tider där du sitter.',
        'En klocka för väntan.',
        'Ett spel medan du väntar.',
      ],
    },
  },
} as const;
