# 0003 Utbytbar design

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Designriktningen A2 är inte låst. Tema, meny, ikoner, maskot, kortsorter och text måste kunna bytas utan att skärmarna skrivs om.

## Beslut
- **Tema** i `src/theme/themes/<namn>.ts` bakom `ThemeProvider`. Byggstenarna läser färger, typsnitt, textstilar, hörn, avstånd och storlekar därifrån. Ett test stoppar färgkoder utanför temat.
- **Text** i `src/text/<språk>/<område>.ts`. Inga strängar skrivs i skärmarna.
- **Meny** som en lista i `src/navigation/menu.ts`.
- **Ikoner** via `Icon` och ett register som är tomt från början.
- **Maskot** via `MascotSlot` och ett register per plats, också tomt från början.
- **Kortsorter** via ett register: en ny sort är en fil plus en rad.

## Följder
Byta riktning är att lägga till ett tema och peka om `src/theme/active.ts`. Ett nytt språk är en ny textmapp med samma form.
