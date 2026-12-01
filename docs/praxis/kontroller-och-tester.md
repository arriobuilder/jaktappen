# Kontroller och tester

## Vad som körs, och var

| Kontroll | Kommando | Lokalt | CI |
| --- | --- | --- | --- |
| Typkontroll (TypeScript strict) | `npm run typecheck` | ✓ | ✓ |
| Lint (ESLint, expo-config) och format (Prettier) | `npm run lint` | ✓ | ✓ |
| Enhets- och komponenttester (Jest, jest-expo, Testing Library) | `npm run test` | ✓ | ✓ |
| Allt ovan | `npm run check` | ✓ | ✓ |
| Webbbygge | `npm run build:web` | ✓ | ✓ |
| Tillgänglighet i webbläsare (Playwright + axe) | `npm run test:a11y` | ✓ | ✓ |
| Beroenden med kända sårbarheter | `npm audit --omit=dev --audit-level=high` | | ✓ |
| Hemligheter i koden | gitleaks | | ✓ |
| Kodanalys | CodeQL | | ✓ |
| Expo-konfiguration | `npx expo-doctor` | ✓ | |

## Testnivåer

1. **Rena funktioner** (`src/lib`, `src/services`, kortlogik): enhetstester utan rendering. Snabba, många.
2. **Komponenter och skärmar**: `renderRouter` från `expo-router/testing-library`. Testa det användaren ser och kan göra: text, roller, tryck. Inte implementationsdetaljer.
3. **Innehåll**: valideringstest som kräver facit, källa och granskningsdatum på varje kort, och flaggar utgångna kort.
4. **Regler för koden**: tester som stoppar färgkoder utanför temat och kontrollerar att varje menyflik har en skärm.
5. **Webbläsare** (`e2e/`): tillgänglighet, språk, omflödning vid 320 px, tangentbord.
6. **Manuellt** före varje testrunda: VoiceOver, TalkBack, största textstorlek, telefon via Expo Go.

## Skriva tester

- Testfiler: `__tests__/<område>-<vad>.test.ts(x)`. Webbläsartester: `e2e/*.spec.ts`.
- Testnamnen skrivs på svenska och beskriver beteendet: `it('visar facit efter svar')`.
- Hitta element efter roll och namn (`getByRole('button', { name: 'Nästa kort' })`), inte efter test-id.
- `render` och `renderRouter` är asynkrona i Testing Library v14: `await render(...)`.
- Mocka gränser (lagring, plats, urklipp), inte våra egna moduler.
- Ett fel som hittas får ett test som fångar det innan det rättas.
