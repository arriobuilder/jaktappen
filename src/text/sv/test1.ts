/** Text för Test1: första minuten, feedback, integritet, Hem i testversionen. */
export const test1 = {
  // Första minuten
  welcome: {
    eyebrow: 'Tidig testversion',
    title: 'Välkommen',
    what: 'Jaktappen är en träningsapp för jägare. Du svarar på korta rundor med frågor och får facit och källa efter varje svar.',
    early:
      'Det här är en enkel och tidig version. Vi vill veta om du skulle använda en app som den här.',
    anonymous: 'Dina svar är anonyma.',
    privacyLink: 'Så hanterar vi svaren',
    start: 'Testa tre kort',
    skip: 'Hoppa över',
  },
  // Kortrundan i Test1
  intro: {
    summaryLead: 'Det var tre kort. Vad tyckte du?',
    trainMore: 'Träna mer',
  },
  feedbackButton: 'Berätta vad du tycker',
  // Feedback
  feedback: {
    title: 'Berätta vad du tycker',
    lead: 'Detta är en enkel och tidig version. Svara på det du vill, bara första frågan krävs.',
    wouldUse: 'Om den här appen fanns, skulle du använda den?',
    required: 'Krävs',
    wouldUseError: 'Välj ja, kanske eller nej.',
    answers: { ja: 'Ja', kanske: 'Kanske', nej: 'Nej' },
    why: 'Varför?',
    moreOf: 'Vilken sorts kort vill du ha fler av?',
    missing: 'Vad saknas?',
    experience: 'Hur länge har du jagat?',
    experiences: {
      ny: 'Ny, under 2 år',
      'nagra-ar': 'Några år',
      van: 'Van jägare',
    },
    optional: 'Frivilligt',
    maxLength: (max: number) => `Frivilligt. Högst ${max} tecken.`,
    anonymous: 'Svaren är anonyma. Vi sparar inte namn, e-post eller var du är.',
    privacyLink: 'Så hanterar vi svaren',
    submit: 'Skicka svaren',
    sending: 'Skickar …',
    sendingHint: 'Svaren skickas just nu.',
    error: 'Det gick inte att skicka. Kontrollera nätet och försök igen. Dina svar finns kvar.',
    retry: 'Försök igen',
    thanksTitle: 'Tack!',
    thanksText:
      'Dina svar har kommit fram. De hjälper oss att bestämma om appen ska byggas vidare.',
    backHome: 'Till Hem',
    off: 'Feedback är inte på i den här versionen.',
  },
  // Integritet
  privacy: {
    title: 'Integritet',
    eyebrow: 'Test1',
    intro: 'Så här hanterar vi det du svarar i testversionen.',
    sections: [
      {
        heading: 'Vad vi sparar',
        items: [
          'Ett anonymt id som skapas i telefonen. Det säger inte vem du är.',
          'Det du skriver och väljer i formuläret "Berätta vad du tycker".',
          'Vilka kort du har svarat på, om svaret var rätt eller fel och hur lång tid det tog.',
        ],
      },
      {
        heading: 'Vad vi inte sparar',
        items: ['Namn', 'E-post', 'Var du är', 'Dina kontakter'],
      },
      {
        heading: 'Var det sparas',
        items: ['Hos Supabase, i en databas i EU (Stockholm).'],
      },
      {
        heading: 'Varför',
        items: ['För Test1: för att bestämma om appen ska byggas vidare.'],
      },
      {
        heading: 'Hur länge',
        items: ['Svaren raderas efter testperioden, senast den 30 juni 2027.'],
      },
      {
        heading: 'Frågor',
        items: ['Fråga den som skickade länken till dig.'],
      },
    ],
  },
  // Hem i Test1
  home: {
    testTitle: 'Tidig testversion',
    testText: 'Appen är tidig och enkel. Dina svar avgör om vi bygger vidare.',
    thanks: 'Tack för ditt svar',
    thanksText: 'Vill du lägga till något kan du svara igen.',
    sendAgain: 'Svara igen',
    startThree: 'Starta tre kort',
    train: 'Träna',
    ideasTitle: 'Idéer vi funderar på',
    ideas: {
      prepare: { title: 'Inför jakten', text: 'Paket och checklistor inför jakt' },
      lookup: { title: 'Slå upp', text: 'Regler och fakta när du behöver dem' },
      team: { title: 'Laget', text: 'Dueller och topplista med jaktlaget' },
      pass: { title: 'På pass', text: 'Stöd när du sitter på pass' },
    },
  },
} as const;
