# Tillgänglighet

Mål: WCAG 2.2 nivå AA på webben, och motsvarande på iPhone och Android.

## Automatiskt, vid varje push

| Kontroll | Var | WCAG |
| --- | --- | --- |
| Kontrast för alla färgpar, i varje tema (ljust och mörkt) | `__tests__/a11y-contrast-test.ts` | 1.4.3, 1.4.11 |
| Rubriker, roller, namn och värden | `__tests__/a11y-roles-test.tsx` | 1.3.1, 4.1.2 |
| axe-core på varje flik, mobil och dator | `e2e/a11y.spec.ts` | A och AA |
| Sidans språk är svenska | `e2e/a11y.spec.ts` | 3.1.1 |
| Ingen sidledes rullning vid 320 px | `e2e/a11y.spec.ts` | 1.4.10 |
| Menyn med tangentbord, synligt fokus | `e2e/a11y.spec.ts` | 2.1.1, 2.4.7 |
| Inga färgkoder utanför temat | `__tests__/theme-rules-test.ts` | (håller kontrasten samlad) |

Kör lokalt: `npm run check`, sedan `npm run build:web && npm run test:a11y`.

## Regler för byggstenar

- Text går genom `AppText`, och storleken skalar med telefonens textstorlek.
- Tryckytor är minst 44 punkter. Små länkar får `hitSlop`.
- Färg bär aldrig betydelse ensam. Signalpricken döljs för skärmläsare, och betydelsen står i text bredvid.
- Mätare har `accessible`, rollen `progressbar`, ett namn och ett värde.
- Inmatningsfält har synlig etikett och etikett för skärmläsare. Fel läses upp (`FormMessage`).
- Avstängda knappar förklarar varför (`accessibilityHint`).
- Svep och andra gester har alltid ett alternativ med knappar (2.5.1).
- Nya färgpar läggs till i kontrasttestet.
- Zoom stängs aldrig av.

## Manuellt, före varje testrunda

Automatiska verktyg hittar ungefär hälften av alla fel. Resten kräver en människa:

- VoiceOver på iPhone och TalkBack på Android: gå igenom Hem och en kortrunda.
- Största textstorleken i telefonen: inget får klippas eller överlappa.
- Webben förstorad till 200 %.
- Hela flödet med bara tangentbord.

## Kända observationer

- Kortens kantlinjer har kontrast 1,3:1. Det är tillåtet eftersom korten inte är knappar. Blir ett kort klickbart behöver kanten eller ytan bli tydligare.
- En tom mätare ("Inte börjat") syns svagt mot den vita ytan (1,3:1). Statusen står också i text, så kravet är uppfyllt, men det kan vara värt att se över i designen.
