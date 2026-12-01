# Granskning

Varje PR granskas av någon annan än författaren. En AI-granskning (`/code-review`) är ett bra första steg men ersätter inte en människa för innehåll.

## Checklista

**Funktion**
- [ ] Gör det som PR:en säger, och inget annat.
- [ ] Felvägar är hanterade: nekad behörighet, inget nät, tom lista.
- [ ] Inga hemligheter, personuppgifter eller loggar med känslig data.

**Struktur**
- [ ] Skärmar är tunna. Logiken ligger i `src/features/<område>`, och data hämtas via en tjänst.
- [ ] Inga färger, mått eller texter direkt i skärmar.
- [ ] En ny sak går att gömma med en brytare i `src/config/features.ts` om den är osäker.
- [ ] Inget nytt beroende utan anledning. Om ett läggs till: licensen är kontrollerad och står i PR:en.

**Tillgänglighet** (se [tillganglighet.md](../tillganglighet.md))
- [ ] Rubriker, roller och namn finns. Inmatningsfält har etiketter.
- [ ] Tryckytor är minst 44 punkter. Gester har ett alternativ med knappar.
- [ ] Färg bär aldrig betydelse ensam.
- [ ] Nya färgpar finns i kontrasttestet.

**Innehåll** (se [innehall.md](innehall.md))
- [ ] Inget facit är ändrat, eller så är ändringen granskad av någon som kan ämnet.
- [ ] Varje kort har källa, länk och granskningsdatum.
- [ ] Bilder och ljud har fri licens, och upphovsperson och licens är sparade.
- [ ] Låtsasinnehåll är märkt.

**Tester och dokumentation**
- [ ] Nya beteenden har tester. CI är grön.
- [ ] Dokumentationen är uppdaterad. Ett nytt arkitekturbeslut har fått en ADR i `docs/beslut/`.
