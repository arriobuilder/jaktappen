# 0005 Brytare per funktion

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Många delar byggs tidigt för att provas. Det som inte blir bra ska kunna gömmas utan att koden tas bort.

## Beslut
`src/config/features.ts` har en brytare per del. Skärmar och menyn frågar `isEnabled('nyckel')`. Inställningar visar brytarnas läge.

## Följder
Att gömma en del är en ändring på en rad. Brytarna är fasta i koden. Om de behöver styras utan ny version flyttas de till fjärrkonfiguration, och då ändras bara `isEnabled`.
