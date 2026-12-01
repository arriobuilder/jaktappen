# Arbetsflöde

## Grenar

- `main` är alltid publicerbar. Allt som hamnar där publiceras till webben automatiskt.
- Allt arbete görs på en gren: `steg-2-kortformat`, `fix-tabb-fokus`, `innehall-vap-lan`.
- En gren gäller en sak. Blir den stor delas den upp.

## Commits

- Ämnesraden är kort och på svenska, med området först: `Träna: lägg till sorteringskort`, `CI: kör axe på alla flikar`.
- Brödtexten berättar *varför*, inte bara vad.
- Commits som AI-agenter gör avslutas med en `Co-Authored-By`-rad.
- Inga hemligheter, inga byggfiler (`dist/`), inga lokala inställningar.

## Pull requests

1. Öppna en PR mot `main` och fyll i mallen. Den frågar efter vad, varför, hur det är testat, skärmbilder samt tillgänglighet och innehåll.
2. CI kör kontroller, tillgänglighet och säkerhet, och publicerar en förhandsversion med egen länk.
3. Granskning görs enligt [granskning.md](granskning.md).
4. PR:en slås ihop med *squash* när den är grön och godkänd. Då publiceras den till produktion.

Rekommenderade inställningar för `main` (görs av repots ägare under GitHub → Settings → Branches):
grenskydd, krav på grön CI (`Kontroller och webbbygge`, `Tillgänglighet`, `Säkerhet`), krav på en granskning, ingen force-push.

## Steg i byggplanen

Varje steg i [byggplanen](../underlag/2026-11-30-byggplan.md) blir en PR. Den stannar för godkännande innan nästa steg börjar.

## AI-agenter

- Agenter följer samma praxis. Läs `AGENTS.md` och den här mappen först.
- Agenter ändrar aldrig facit, och de hittar inte på innehåll, träffzoner eller artbestämningar.
- Arbetar flera agenter samtidigt får var och en egna filer. Gemensamma filer (tema, byggstenar, brytare, meny, textindex) ändras av en åt gången.
