# 0006 WCAG 2.2 AA som krav

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Appen ska vara öppen för alla. Kraven blir svårare att uppfylla ju senare de kommer in.

## Beslut
WCAG 2.2 nivå AA gäller från första bygget. Det kontrolleras automatiskt: kontrast i temat, roller i komponenttester, och axe i webbläsare på varje flik i CI. Delar som axe inte fångar kontrolleras för hand före varje testrunda. Se [tillganglighet.md](../tillganglighet.md).

## Följder
En PR som bryter mot kraven blir röd. Gester har alltid ett alternativ med knappar. Nya färgpar läggs till i kontrasttestet.
