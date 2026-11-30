# Vår praxis

Så här bygger vi jaktappen. Gäller alla, människor och AI-agenter. Ändras genom en pull request som ändrar den här mappen.

| Område | Dokument |
| --- | --- |
| Arbetsflöde: grenar, commits, pull requests | [arbetsflode.md](arbetsflode.md) |
| Kontroller och tester | [kontroller-och-tester.md](kontroller-och-tester.md) |
| Tillgänglighet, WCAG 2.2 AA | [../tillganglighet.md](../tillganglighet.md) |
| Granskning (review) | [granskning.md](granskning.md) |
| Innehåll: facit, källor, licenser, låtsasinnehåll | [innehall.md](innehall.md) |
| Säkerhet och integritet | [sakerhet.md](sakerhet.md) |
| Release och publicering | [release.md](release.md) |
| Arkitekturbeslut | [../beslut/](../beslut/) |

## Klart betyder

En ändring är klar när allt nedan stämmer:

1. `npm run check` går igenom: typkontroll, lint, format och tester.
2. `npm run test:a11y` går igenom: axe mot WCAG 2.2 AA, språk, 320 px och tangentbord.
3. Nya skärmar har tester för innehåll och roller.
4. Inga färger, mått eller texter skrivs direkt i skärmar. De ligger i temat och i textfilerna.
5. Låtsasinnehåll är märkt i koden och i appen.
6. Inget facit är ändrat utan granskning. Innehållsfrågor flaggas, de rättas inte på egen hand.
7. Dokumentationen är uppdaterad om något i struktur, praxis eller beslut har ändrats.
8. CI är grön på pull requesten, och någon annan än författaren har granskat den.

## Grundregler

- **Rätt och riktigt.** Jakt är allvar. Allt innehåll har källa och granskningsdatum.
- **Öppet och utbytbart.** Tema, meny, ikoner, maskot, kortsorter, innehåll och text byts utan att skärmarna skrivs om.
- **Litet och stegvis.** Ett steg i taget, och varje steg slutar med något som går att titta på.
- **Fråga hellre än gissa** när det gäller innehållets riktighet eller val som är svåra att ändra.
