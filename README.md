# jaktappen

Arbetsnamn. En app för den som jagar och vill vara lite bättre förberedd nästa gång, året runt. Ledord: rätt och riktigt, kul och inbjudande.

**Webb:** https://jaktappen.expo.app · **Läge:** första bygget. Alla fem flikar finns. Träna har de riktiga frågorna. Allt annat har märkt låtsasinnehåll bakom brytare. Se [färdplanen](docs/fardplan.md).

## Kom igång

Kräver Node (LTS) och npm.

```bash
npm install
npm run web       # öppnar appen i webbläsaren
npm start         # QR-kod för Expo Go på telefonen
```

## Kontroller

```bash
npm run check                          # typkontroll, lint, format och tester
npm run build:web && npm run test:a11y # tillgänglighet i webbläsare (WCAG 2.2 AA)
npm run mock:report                    # allt låtsasinnehåll som ska bytas ut
npm run regler:bevaka                  # har lagarna som korten bygger på ändrats?
npm run bilder:licens                  # licens och upphov för bildkandidaterna
```

CI kör kontroller, tillgänglighet och säkerhet vid varje push och PR. En PR får en egen förhandslänk, och `main` publiceras till webben.

## Appen

| Flik eller sida                      | Innehåll                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------- |
| Hem                                  | Dagens fråga (riktigt kort), dagens art, inför jakten, genvägar             |
| Träna                                | Rundor med alla kortsorter, kategorier, sparade frågor, facit med källa     |
| Inför                                | Paket med redo-mätare, checklistor, uppskjutningslogg, Nytt i år, Året runt |
| Slå upp                              | Sök, kategorier, artiklar, ordlista                                         |
| Laget                                | Mitt lag, duell, topplista, jaktledarens paket, bjud in, Nytt               |
| På pass, Jaktkalender, Inställningar | Position, soltider, väntklocka, kalender, anonymt id, brytare               |

## Dokumentation

Börja i [docs/](docs/README.md): [struktur](docs/struktur.md), [praxis](docs/praxis/README.md), [beslut](docs/beslut/README.md), [färdplan](docs/fardplan.md), [tillgänglighet](docs/tillganglighet.md) och [underlag](docs/underlag/).

Ingenting kommer från den gamla appen.
