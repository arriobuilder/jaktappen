# Innehåll

## Facit

- Facit ändras bara efter granskning av någon som kan ämnet. Det gäller även små ändringar.
- Ser något fel ut flaggas det i en issue med mallen "Innehållsfel". Det rättas inte på egen hand.
- Varje kort har frågetext, svar, förklaring, källa, källänk, granskningsdatum och utgångsdatum.
- Utgångna kort flaggas av valideringstestet och ska granskas på nytt.

## Bilder och ljud

- Bara fria licenser: CC0, CC BY, CC BY-SA eller public domain.
- Licensen kontrolleras på filens egen sida när filen hämtas, inte utifrån en sökträff.
- På kortet sparas: fil, upphovsperson, licens, länk till källan och bildtext.
- Träffzoner sätts av en instruktör. Artbestämningar, kön och ålder granskas av någon som kan. De gissas aldrig.

## Låtsasinnehåll

Under bygget fylls skärmar med låtsasinnehåll så att vi kan prova design och flöden. Regler:

- Det ligger i `src/mock/`, och varje fil börjar med kommentaren `LÅTSASINNEHÅLL`.
- I appen märks det med `MockNotice` eller `MockBadge`.
- Det får **aldrig se ut som riktiga jaktfakta**. Inga jakttider, regler, kalibrar, artfakta eller träffzoner. Använd neutral text som "Exempeltext. Granskad text saknas."
- Allt som ska bytas ut hittas med `grep -rn "LÅTSASINNEHÅLL\|MockNotice\|MockBadge" src`.

## Källor och spårbarhet

Varje svar visar en länk till källan för den som vill läsa mer. Granskning och uppdatering ska automatiseras så långt det går. Valideringstestet är första steget.
