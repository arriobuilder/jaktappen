# Struktur

Hur koden är upplagd, så att design, innehåll och text kan bytas utan att skärmarna skrivs om. Bakgrund finns i [beslut/](beslut/README.md).

## Mappar

| Mapp | Vad |
| --- | --- |
| `src/app/` | Rutter (Expo Router). Tunna filer som bara pekar på en skärm i `src/features`. |
| `src/app/(tabs)/` | De fem flikarna. Varje flik är en mapp med en egen stack (`_layout.tsx`). Hem ligger i gruppen `(hem)` så att adressen blir `/`. |
| `src/app/pass`, `kalender`, `installningar` | Sidor utanför flikarna. |
| `src/features/<område>/` | Skärmar, logik, typer och tjänst per område: `home`, `prepare`, `train`, `lookup`, `team`, `news`, `pass`, `calendar`, `settings`. |
| `src/components/` | Gemensamma byggstenar: text, knapp, kort, mätare, chips, listrad, fält, kryssruta, ikon, maskotplats, låtsasmärkning. |
| `src/cards/` | Kortsorterna som ett register: en ny sort är en fil plus en rad i `registry.ts`. |
| `src/content/` | Innehållstjänsten för korten och kortformatet (`types.ts`). Skärmar frågar tjänsten, aldrig filerna. |
| `content/` | Korten som data, med källa, granskningsdatum, utgångsdatum och media med licens. |
| `src/services/` | Lagring, anonymt id, plats, tid och soltider, mätning. Var och en har ett gränssnitt och en implementation. |
| `src/theme/` | Teman (`themes/a2.ts`, `themes/a2-morkt.ts`), typer och `ThemeProvider`. `active.ts` väljer tema. |
| `src/text/<språk>/` | All text, en fil per område. `index.ts` sätter ihop dem. |
| `src/navigation/` | Menyn som en lista (`menu.ts`) och flikknappen. |
| `src/config/features.ts` | Brytare per funktion. |
| `src/brand/` | Maskot per plats. Tom tills en maskot är vald. |
| `src/mock/` | Låtsasinnehåll. Varje fil är märkt. `npm run mock:report` listar allt. |
| `src/lib/` | Små hjälpfunktioner utan koppling till skärmar: datum, kontrast, asynkron hämtning, store. |
| `__tests__/` | Enhets- och komponenttester (Jest). |
| `e2e/` | Webbläsartester (Playwright), bland annat tillgänglighet. |
| `scripts/` | Verktyg: rapport om låtsasinnehåll, regelbevakning, licenskontroll för bilder. |
| `docs/` | Dokumentation: praxis, beslut, färdplan, tillgänglighet, underlag. |
| `public/index.html` | HTML-mall för webben (`lang="sv"`). |

## Byta något

| Vill byta | Ändra |
| --- | --- |
| Färger, typsnitt, mått | Ett tema i `src/theme/themes/` och `src/theme/active.ts` |
| Text eller språk | `src/text/sv/<område>.ts`, eller en ny språkmapp |
| Menyns flikar, ordning, ikoner | `src/navigation/menu.ts` (och en mapp i `src/app/(tabs)/` för en ny flik) |
| Ikonuppsättning | `src/components/icon/registry.ts` |
| Maskot | `src/brand/mascot.ts` |
| Ny kortsort | En fil i `src/cards/kinds/` och en rad i `src/cards/registry.ts` |
| Var innehållet kommer ifrån | Implementationen bakom `src/content/service.ts` eller områdets `service.ts` |
| Gömma en del | `src/config/features.ts` |

## Regler

- Inga färger, mått eller strängar direkt i skärmarna. Ett test stoppar färgkoder utanför `src/theme`.
- Skärmar läser data via tjänster, så att data kan flytta till en databas.
- Nya delar hamnar bakom en brytare.
- `npm run check` och `npm run test:a11y` ska gå igenom innan något slås ihop. Se [praxis/](praxis/README.md).
