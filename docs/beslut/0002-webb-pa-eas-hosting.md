# 0002 Webben på EAS Hosting

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Första testytan är en länk. Vercel och GitHub Pages övervägdes. Ett Expo-konto behövs ändå för butiksbyggen.

## Beslut
EAS Hosting, med `web.output: "single"` (en enkelsidesapp). Produktion: https://jaktappen.expo.app. Publicering sker från GitHub Actions med `EXPO_TOKEN`.

## Följder
- Webbversionen är vanliga statiska filer och kan flyttas till vilken värd som helst. Värden måste skicka alla adresser till `index.html`, som `serve -s` gör i testerna.
- Inga serverfunktioner används, och därmed blir det ingen inlåsning.
- Statisk rendering (`"static"`) kan väljas senare för snabbare första visning och bättre sökbarhet.
