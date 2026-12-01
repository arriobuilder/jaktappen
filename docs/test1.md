# Test1

En enkel och tidig version till tio jägare. Frågan vi vill ha svar på:

> Det här är en enkel och tidig version. Om den här appen fanns, skulle du använda den?

## Vad Test1 innehåller

| Del | I Test1 |
| --- | --- |
| Första minuten | Kort intro, sedan tre kort direkt. Inget konto. |
| Hem | Dagens fråga, genväg till träning, "Berätta vad du tycker", idéer vi funderar på |
| Träna | De 25 frågorna och sugga-kortet: svep, ett rätt, flera rätta, ordna, sortera. Allt med granskat facit och källa. Inga bildkort. |
| Inför, Slå upp, Laget, På pass | Idéskärmar: en kort beskrivning och "Skulle du använda det här?" (ja, kanske, nej) |
| Feedback | Skulle du använda den, varför, vilka kort du vill ha fler av, vad som saknas, hur länge du jagat |
| Integritet | Anonymt. Ingen kontaktinformation. Se `/integritet` i appen |

Allt styrs av profilen `test1` (`src/config/profile.ts` och `src/config/features.ts`). Koden för de andra delarna finns kvar och visas i den vanliga versionen.

## Före utskick

1. **Databasen:** kör `supabase/migrations/0001_test1.sql` en gång i Supabase → SQL Editor (projektet jaktapp).
2. **Byt databaslösenordet** om det har delats någonstans: Project Settings → Database.
3. **Publicera:** `npm run deploy:test1`. Testlänken blir https://jaktappen--test1.expo.app.
4. **Prova själv** på telefonen: intro, tre kort, en runda, feedback. Kontrollera i Supabase → Table Editor att svaret kom in.
5. **Frys versionen:** `git tag -a v0.3.0-test1 -m "Test1" && git push origin refs/tags/v0.3.0-test1` (gjort 2026-12-01).
6. Skicka utskicket nedan.

## Utskick

> Hej!
>
> Jag bygger en app för oss som jagar: korta rundor med frågor om regler, vapen och jakt, med facit och källa efter varje svar. Tanken är att man ska känna sig lite bättre förberedd inför nästa jakt.
>
> Det här är en enkel och tidig version. Det tar fem minuter att prova:
> https://jaktappen--test1.expo.app
>
> Efteråt får du en fråga: om den här appen fanns, skulle du använda den? Svara ärligt, ett nej hjälper lika mycket som ett ja. Allt är anonymt.
>
> Tips: öppna länken i telefonen. I Safari kan du välja Dela → Lägg till på hemskärmen.
>
> Tack!

## Läsa svaren

I Supabase → Table Editor:

- `test1_feedback`: ett svar per formulär
- `test1_idea_votes`: röster på idéerna
- `test1_events`: vad som spelades, rätt och fel, tid per kort
- `test1_summary`: sammanställning (vy)

Exempel i SQL Editor:

```sql
-- Andel rätt och tid per format
select props->>'kind' as format,
       count(*) as svar,
       round(avg((props->>'correct')::boolean::int) * 100) as procent_ratt,
       round(avg((props->>'ms')::numeric) / 1000, 1) as sekunder
from test1_events where name = 'card_answered'
group by 1 order by 2 desc;

-- Hur långt kom folk? (antal besvarade kort per testare)
select anonymous_id, count(*) filter (where name = 'card_answered') as kort
from test1_events group by 1 order by 2 desc;

-- Idéer: bara senaste rösten per testare och område räknas
select area, vote, count(*) from (
  select distinct on (anonymous_id, area) area, vote
  from test1_idea_votes order by anonymous_id, area, created_at desc
) senaste group by 1, 2 order by 1, 2;
```

## Efter testet

Radera svaren senast 2027-06-30, som integritetstexten lovar:

```sql
truncate test1_feedback, test1_idea_votes, test1_events;
```
