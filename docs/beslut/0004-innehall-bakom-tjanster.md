# 0004 Innehåll och data bakom tjänster

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Innehållet ska kunna ändras utan ny appversion och flytta till en databas senare. Appen ska fungera utan täckning. Konto är valfritt.

## Beslut
Skärmarna hämtar allt via asynkrona tjänster: innehåll (`src/content`), områdesdata (`src/features/<område>/service.ts`), lagring, id, plats, tid och mätning (`src/services`). I början läser tjänsterna från filer och från låtsasdata.

## Följder
Att byta till en databas eller ett API är att byta implementation bakom gränssnittet. Skärmar och tester påverkas inte. Lagring sker lokalt först och synkas till ett konto när ett sådant finns.
