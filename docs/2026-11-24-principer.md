# Jaktapp: arkitekturprinciper

24 november 2026. Utkast. Teknikvalet är inte låst.

## Principer

1. **Uppdelat i moduler.** Varje del i funktionskartan ska kunna läggas till utan att de andra byggs om.
2. **Innehållet skilt från appen.** Kort, paket och källor ligger i en databas och kan ändras utan ny appversion.
3. **Fungerar utan täckning.** På pass och i skogen är nätet dåligt. Kort och paket ska gå att ha med sig.
4. **Passet förberett.** Plats och tid läggs som egna tjänster från början, även om inget använder dem än.
5. **Konto valfritt.** Framsteg sparas i telefonen först och flyttas till kontot när man skapar ett.
6. **Lite drift.** Inget användarskapat innehåll, betalning via butikerna, inloggning via Apple eller Google.
7. **Mät från dag ett.** Vilket alternativ som valdes, vem som kom tillbaka, vad som delades.

## Lutar åt

Expo (React Native): en kodbas för iPhone, Android och webb. App Store kostar 99 dollar per år, Google Play 25 dollar en gång. Nya privata Google-konton kräver ett slutet test med 12 testare i 14 dagar.

Repetition med ökande mellanrum: ts-fsrs, MIT-licens.

Repot skapas på Arrio Builder när vi börjar bygga, och kan flyttas till DS privata GitHub senare.
