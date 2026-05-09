## Why

Les aplicacions de nutrició existents sovint separen la informació nutricional del consell personalitzat. DietAI unifica un catàleg de plans de dieta estructurats amb un chatbot d'IA conversacional, permetent a l'usuari obtenir suggeriments de menjars adaptats al seu perfil en una sola PWA instal·lable des del navegador, sense necessitat d'app nativa.

## What Changes

- Creació d'una nova aplicació Nuxt.js 3 completa (no existia codi prèviament)
- Nou endpoint serverless `/api/chat` que integra l'API de Claude (Anthropic) com a chatbot nutricional
- Nou endpoint `/api/diet-plans` que serveix plans de dieta des de dades JSON estàtiques
- Nou endpoint `/api/meals` que serveix receptes i menjars filtrats per categoria
- Nou endpoint `/api/user/profile` per a gestionar el perfil d'usuari via localStorage
- Configuració PWA completa amb `manifest.json`, icones i service worker via `@vite-pwa/nuxt`
- Interfície responsive mobile-first amb Tailwind CSS

## Capabilities

### New Capabilities

- `chatbot`: Assistent nutricional IA via Claude API — rep missatges, manté historial de sessió, personalitza respostes segons el perfil de l'usuari
- `diet-plans`: Catàleg de plans de dieta (manteniment, pèrdua de pes, guany muscular) amb macronutrients i menjars associats
- `meals`: Llista de receptes/menjars filtrables per categoria (esmorzar, dinar, sopar, berenar) i etiquetes nutricionals
- `user-profile`: Perfil d'usuari (pes, alçada, objectiu dietètic, tipus de dieta, al·lèrgies) persistit a localStorage
- `pwa-shell`: Configuració PWA instal·lable amb manifest, icones i caché offline per a l'shell de l'aplicació

### Modified Capabilities

## Impact

- **Nou projecte**: no hi ha codi existent afectat
- **Dependències noves**: `nuxt@3`, `@anthropic-ai/sdk`, `@vite-pwa/nuxt`, `tailwindcss`, `@nuxtjs/tailwindcss`
- **Variable d'entorn requerida**: `ANTHROPIC_API_KEY` (només server-side, mai exposada al client)
- **Desplegament**: Vercel amb preset Nuxt serverless
- **Dades**: fitxers JSON estàtics a `server/data/` (sense base de dades externa al MVP)
