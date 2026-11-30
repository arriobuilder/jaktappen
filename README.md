# jaktappen

Arbetsnamn. En app för den som jagar och vill vara lite bättre förberedd nästa gång. Ledord: rätt och riktigt, kul och inbjudande.

**Läge:** första bygget, steg 1 av 7. Se [byggplanen](docs/2026-11-30-byggplan.md).

## Kom igång

Kräver Node (LTS) och npm.

```bash
npm install
npm run web       # öppnar appen i webbläsaren
npm start         # QR-kod för Expo Go på telefonen
```

## Kontroller

```bash
npm run check     # typkontroll, lint och tester
npm run format    # formaterar koden
npm run build:web && npm run test:a11y   # tillgänglighet i webbläsare (WCAG 2.2 AA)
```

Samma kontroller körs i GitHub Actions vid varje push och pull request.

## Publicering

Webben byggs med `npm run build:web` till `dist/` och publiceras till EAS Hosting automatiskt vid push till `main`. Det kräver secret `EXPO_TOKEN` i repot. Utan den hoppas publiceringen över.

## Struktur och underlag

- [Struktur](docs/struktur.md): var tema, text, kortsorter och innehåll ligger.
- [Tillgänglighet](docs/tillganglighet.md): WCAG 2.2 AA, vad som kontrolleras automatiskt och vad som görs för hand.
- [Byggplan](docs/2026-11-30-byggplan.md), [överlämning](docs/2026-11-30-overlamning.md), [principer](docs/2026-11-24-principer.md).
- [De 25 frågorna](docs/2026-11-23-jaktapp-25-fragor.json) och [testkort per format](docs/2026-11-30-testkort-format.md).
- [A2-referens](docs/a2-referens/): uppställning och mått, går inte att köra.

Ingenting kommer från den gamla appen.
