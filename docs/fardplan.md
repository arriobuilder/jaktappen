# Färdplan

30 november 2026. Utkast. Bygger på visionen, funktionskartan, målgrupper och resa, innehåll och bilder, känsla och maskot, affär samt idélådan i planeringsunderlaget. Horisonterna anger ordning, inte datum.

**Målbild:** en app för den som jagar och vill vara lite bättre förberedd nästa gång, året runt. Rätt och riktigt, kul och inbjudande.

## Var vi står

Första bygget har ett skal med alla fem flikar, Träna med de riktiga frågorna och testkorten, tjänster för lagring, id, plats, tid och mätning, samt På pass, kalender och inställningar. Allt utöver Träna har märkt låtsasinnehåll och sitter bakom brytare. Det som saknas för att visa appen för testare står under **Nu**.

## Nu: första testrundan med jägare

Målet är att få svar på frågorna i testkortsdokumentet: tid per kort, andel rätt, var folk slutar, vilket format som är roligast.

| Sak | Varför | Läge |
| --- | --- | --- |
| Steg 2 till 7 i byggplanen klara på riktigt | Grunden i bygget | Pågår |
| **Första minuten**: kort intro, sedan tre kort direkt | Princip 2 i visionen: roligt först, inget konto | Saknas |
| **Gör den till din**: vad du jagar, hund, van eller ny. Kort och går att ändra | Samma app för ny och erfaren. Styr paket och dagens fråga | Saknas |
| Fria bilder med kontrollerad licens för bildkorten | Bildkorten kan inte testas utan dem | Skript för licenskontroll finns, se nedan |
| Instruktörsgranskning av bildkort och träffzon | Rätt och riktigt | Väntar på person |
| Mätning per format (steg 6) | Utan siffror lär vi oss inget | Tjänsten finns, valet av mättjänst återstår |
| Låtsasinnehåll bortplockat eller gömt | Testare ska inte se låtsasfakta | `npm run mock:report` listar allt, och brytarna gömmer |
| Integritetstext: vad som sparas, att plats stannar i telefonen | Krävs innan någon utanför oss testar | Saknas |
| Manuell tillgänglighetsgenomgång: VoiceOver, TalkBack, stor text | Automatiska test fångar ungefär hälften | Rutin finns i docs/tillganglighet.md |

## Sedan: mitten

| Sak | Varför |
| --- | --- |
| **Konto, frivilligt**: Apple och Google. Lokala framsteg flyttas över | "Dina svar försvinner om du inte skapar ett konto." Princip 3 och 5 |
| **Databas för innehåll** och ett enkelt redaktörsverktyg med granskningsflöde och granskarens namn | Innehållet ska kunna ändras utan ny app, och granskningen ska synas |
| **Regelspåret automatiserat**: bevakning av lagtext och flaggning av kort när paragrafen ändras | Princip 6: ingen ska göra det för hand. Prototyp finns |
| **Kunskapsspåret**: AI skriver utkast, en utbildare godkänner med namn | Fler kort än regelfrågor, med bibehållen kvalitet |
| Repetition med ts-fsrs och veckorytm | Vana utan tjat |
| **Dela ett kort** med en länk som öppnar kortet | Appen sprider sig själv |
| Laget på riktigt: duell, topplista, jaktledarens paket | Spridning genom lag |
| Slå upp med riktiga, granskade texter | Mitten i funktionskartan |
| Notiser: dagens fråga och påminnelse om uppskjutning, valbara | Veckorytm och årsrytm |
| Mörkt läge, för kvällen i soffan | Finns i designunderlaget. Tema finns som prototyp |
| Maskot vald och inlagd i maskotplatserna | Leder en genom appen |
| Butikerna: TestFlight, Google Plays slutna test (12 testare i 14 dagar) | Senare samma kod |
| Fungerar utan täckning: kort och paket sparas för att användas offline | Princip 3: på pass och i skogen |

## Senare

| Sak | Varför |
| --- | --- |
| **På pass** fullt ut: var är jag, jakttider kopplade till regler och plats, ett spel medan man väntar | Förberett i arkitekturen. Kräver säkra regeldata |
| Video: "tryck när faran uppstår" | Svåraste kortsorten |
| Provplugg: lektioner, teoribok, provläge | Samma app från prov till aktiv jägare |
| Nytt: korta nyheter, utvalda videor, nyhetsbrev | Anledning att komma tillbaka |
| Jakt i andra länder, fler språk | Namn och app ska fungera utomlands. Texterna ligger redan per språk |
| Affär: testgrupp, sedan utbildare och kretsar, sedan förbund eller sponsor med siffror | Se affärsunderlaget |

## Det som måste vara sant för att visionen ska hålla

1. **Innehållet är rätt och spårbart.** Källa, granskning och utgångsdatum på allt, och en automatisk bevakning som säger till när något blir inaktuellt.
2. **Bilderna är lagliga och riktiga.** Licensen hämtas maskinellt och bekräftas av en människa. Arten bekräftas av en granskare.
3. **Driften går mot noll.** Automatisera granskning, publicering och kontroller. Annars räcker inte timpengen, enligt affärsunderlaget.
4. **Första minuten är rolig**, och folk kommer tillbaka. Det mäts från dag ett.
5. **Öppet för alla.** WCAG 2.2 AA från början.

## Prova redan nu

| Prototyp | Var | Vad den visar |
| --- | --- | --- |
| Mörkt läge | `src/theme/themes/a2-morkt.ts`, följer telefonens inställning | Att temat går att byta, och att kontrasten håller i båda lägena |
| Regelbevakning | `npm run regler:bevaka` | Hämtar paragraferna som korten bygger på från riksdagens öppna data och flaggar ändringar |
| Licenskontroll för bilder | `npm run bilder:licens` | Hämtar licens och upphovsperson för bildkandidaterna från Wikimedia Commons, utan att ladda ner filerna |
| Brytare | `src/config/features.ts`, och läget visas i Inställningar | Att delar går att gömma utan att koden tas bort |
