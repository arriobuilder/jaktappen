# 0001 Expo med TypeScript

**Datum:** 2026-11-30 · **Läge:** Gäller

## Sammanhang
Appen ska testas på webben först och sedan finnas i App Store och Google Play, med en enda kodbas. Teamet är litet och drift ska vara lätt.

## Beslut
Expo (SDK 58) med React Native, TypeScript strict och Expo Router för navigering. Flikarna byggs med `expo-router/ui`, de frikopplade flikarna, så att menyn helt styrs av vår egen lista och design.

## Följder
- Samma kod går till webben, iPhone och Android. Butiksbyggen görs med EAS Build.
- Expo ändras mellan SDK-versioner. Uppgraderingar görs medvetet, en i taget, med `npx expo install --fix` och `expo-doctor`.
- Rutter ligger i `src/app/`. Logiken ligger utanför, i `src/features/`.
