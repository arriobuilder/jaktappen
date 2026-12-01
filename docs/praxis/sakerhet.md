# Säkerhet och integritet

## Principer

- **Minsta möjliga data.** Appen fungerar utan konto. Ett anonymt id skapas lokalt vid första start. Inga namn, e-postadresser eller positioner skickas någonstans utan att användaren valt det.
- **Plats stannar i telefonen.** Positionen används lokalt, till exempel för soltider. Den lagras eller skickas inte utan ett uttryckligt beslut och tydlig information till användaren.
- **Inget användarskapat innehåll** i första versionen. Det minskar både risk och drift.
- **Mätning** (steg 6) sker utan personuppgifter, med anonymt id och händelser per format.

## Hemligheter

- Hemligheter (`EXPO_TOKEN` och framtida nycklar) ligger bara i GitHubs secrets. De skrivs aldrig i koden, i chatten eller i loggar.
- Allt som ligger i appen är publikt, även i en byggd app. Lägg aldrig serverhemligheter där.
- `.env*.local` ignoreras av git. gitleaks söker efter hemligheter i varje push.
- Läcker en hemlighet: återkalla den direkt, skapa en ny och skriv ner vad som hänt.

## Beroenden

- Nya paket installeras med `npx expo install`. Kontrollera licens, underhåll och storlek.
- Dependabot föreslår uppdateringar varje vecka. CI stoppar kända sårbarheter på nivå *high* eller högre i paket som följer med i appen.
- Sårbarheter på nivå *moderate* som kommer via Expo följs upp vid varje SDK-uppgradering.

## Rapportera

Säkerhetsproblem rapporteras enligt [SECURITY.md](../../SECURITY.md), inte i en publik issue.

## Inför butikerna (senare)

Integritetspolicy, dataskyddsdeklaration i App Store och Google Play, behörighetstexter för plats på svenska, och en genomgång enligt OWASP MASVS-L1.
