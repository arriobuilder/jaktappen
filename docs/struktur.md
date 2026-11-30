# Struktur

Hur koden är upplagd, så att design, innehåll och text kan bytas utan att skärmarna skrivs om. Mappar som ännu inte finns kommer med sina steg i byggplanen.

| Mapp | Vad | Steg |
| --- | --- | --- |
| `src/app/` | Skärmar och rutter (Expo Router). Tunna: hämtar data och sätter ihop byggstenar | 0 |
| `src/text/` | All text i appen. Ett språk per fil | 0 |
| `src/theme/` | Färg, typsnitt, storlekar, hörn och avstånd. Byta riktning är att byta tema | 0, byggs ut i 1 |
| `src/components/` | Byggstenar: text, knapp, kort, mätare, ikon (`icon/registry.ts`), maskotplats | 1 |
| `src/navigation/` | Menyn som en lista: namn, mål, valfri ikon | 1 |
| `src/brand/` | Maskot per plats. Tom tills en maskot är vald | 1 |
| `src/features/` | Skärmarnas innehåll, en mapp per del i funktionskartan | 1 |
| `src/mock/` | Låtsasinnehåll. Försvinner när riktig data finns | 1 |
| `e2e/` | Tester i webbläsare, bl.a. tillgänglighet | 1 |
| `src/cards/` | Kortsorter som ett register. En ny sort är en ny fil som anmäls där | 2–3 |
| `src/content/` | Innehållstjänsten. Skärmarna frågar den, aldrig filerna direkt | 2 |
| `content/` | Korten som data, med källa, licens och granskningsdatum | 2 |
| `src/services/` | Lagring, anonymt id, mätning. Plats och tid som tomma tjänster | 4–6 |
| `__tests__/` | Automatiska tester | 0 |
| `docs/` | Underlag från planeringen: byggplan, överlämning, principer, frågor, testkort, A2-referens | 0 |

## Regler

- Inga färger, mått eller strängar direkt i skärmarna.
- Skärmar läser innehåll via innehållstjänsten, så att det kan flytta till en databas.
- `npm run check` ska gå igenom innan något pushas.
