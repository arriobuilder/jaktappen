# Release och publicering

## Miljöer

| Miljö | Var | När |
| --- | --- | --- |
| Lokalt | `npm run web`, Expo Go via `npm start` | Under arbetet |
| Förhandsversion | EAS Hosting, egen länk per PR | Varje PR (CI) |
| Produktion, webb | https://jaktappen.expo.app | Vid sammanslagning till `main` (CI) |
| App Store, Google Play | EAS Build och Submit | Senare. Kräver konton och beslut |

## Versioner

- Semantisk versionering i `package.json` och `app.json`. `0.x` tills appen släpps i butikerna.
- Varje avslutat steg i byggplanen ger en ny minor-version och en tagg: `v0.1.0` = steg 1, `v0.2.0` = steg 2.
- [CHANGELOG.md](../../CHANGELOG.md) uppdateras i samma PR som ändringen.

## Så släpps en version

1. PR:en är grön och godkänd. Den slås ihop med squash.
2. CI publicerar till produktion.
3. Testa produktionslänken: öppna, gå igenom flikarna, en kortrunda.
4. Tagga: `git tag v0.x.0 && git push --tags`.

## Backa en release

Webben: peka produktion till den tidigare publiceringen. Listan finns i Expo-panelen under Hosting → Deployments.

```bash
npx eas-cli@latest deploy:alias --prod --id=<tidigare-deployment-id>
```

Därefter: återställ ändringen med `git revert` i en ny PR.

## Butikerna (senare)

EAS Build per plattform, intern testning (TestFlight och Google Plays slutna test, som kräver 12 testare i 14 dagar för nya privata konton), sedan granskning i butikerna. Uppdateringar av JavaScript kan gå via EAS Update. Ändringar i inbyggd kod kräver ett nytt bygge.
