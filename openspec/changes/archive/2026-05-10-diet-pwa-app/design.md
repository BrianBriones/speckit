## Context

DietAI és una aplicació nova (sense codi preexistent). El projecte s'implementa des de zero seguint la metodologia Specification-Driven Development. L'stack és Nuxt.js 3 amb server routes serverless, integració amb l'API de Claude d'Anthropic per al chatbot, i configuració PWA via `@vite-pwa/nuxt`. Les dades (menjars, plans) viuen en JSON estàtics per eliminar la dependència d'una base de dades al MVP.

## Goals / Non-Goals

**Goals:**
- Aplicació Nuxt.js 3 funcional amb 4 pàgines (inici, plans, chat, perfil)
- Chatbot nutricional operatiu integrat amb l'API de Claude (`claude-haiku-4-5-20251001`)
- PWA instal·lable des del navegador (manifest + service worker)
- 4 endpoints serverless (`/api/chat`, `/api/meals`, `/api/diet-plans`, `/api/user/profile`)
- Interfície responsive mobile-first amb Tailwind CSS

**Non-Goals:**
- Autenticació real (JWT, OAuth) — el perfil es guarda a localStorage
- Base de dades relacional o NoSQL — JSON estàtics al MVP
- Streaming de respostes del chatbot — resposta completa per simplicitat
- Internacionalització (i18n) — català/castellà com a idioma principal
- Tests automatitzats (unitaris/e2e) — fora de l'abast del MVP

## Decisions

### D1: Nuxt server routes com a capa serverless
**Decisió**: Usar `server/api/*.ts` de Nuxt en lloc de funcions Lambda independents.
**Motiu**: Els server routes de Nuxt es compilen automàticament com a funcions serverless quan es desplega a Vercel, sense configuració addicional. Manté el monorepo unificat (frontend + backend en un sol projecte).
**Alternativa descartada**: Vercel Functions separades — duplica la configuració i complica el desenvolupament local.

### D2: `claude-haiku-4-5-20251001` com a model del chatbot
**Decisió**: Usar Haiku en lloc de Sonnet o Opus.
**Motiu**: El cas d'ús és xat conversacional amb respostes curtes sobre nutrició. Haiku ofereix latència baixa (~1s) i cost reduït sense sacrificar qualitat per a aquest domini. Sonnet seria excessiu i triplicaria el cost per token.
**Alternativa descartada**: `claude-sonnet-4-6` — millor qualitat però latència i cost innecessaris per a suggeriments de menjars.

### D3: JSON estàtics per a dades de menjars i plans
**Decisió**: Fitxers JSON a `server/data/` servits pels endpoints GET.
**Motiu**: Elimina la necessitat d'una base de dades al MVP, simplifica el desplegament, i les dades de menjars canvien rarament. Els endpoints els poden filtrar en memòria.
**Alternativa descartada**: Supabase o PlanetScale — overhead de configuració innecessari per al MVP.

### D4: localStorage per al perfil d'usuari
**Decisió**: El perfil es guarda al localStorage del navegador via un composable `useProfile.ts`.
**Motiu**: Evita la necessitat d'autenticació i backend de users al MVP. El perfil es passa com a context al chatbot en cada request.
**Risc**: Es perd si l'usuari esborra les dades del navegador. Acceptable per al MVP.

### D5: `@vite-pwa/nuxt` per a la configuració PWA
**Decisió**: Plugin oficial de Vite PWA per a Nuxt, estratègia `GenerateSW`.
**Motiu**: Genera el service worker automàticament a partir de la configuració a `nuxt.config.ts`. No cal escriure SW manual. Gestiona el precaching d'assets estàtics.
**Configuració**: Caché offline per a l'shell (pàgines estàtiques). Les crides a `/api/*` no es cachegen (dades dinàmiques).

### D6: Arquitectura de components Vue
**Decisió**: Components atòmics per a les vistes de xat, separant `ChatBot.vue` (contenidor) de `ChatMessage.vue` (presentació).
**Motiu**: Facilita el testing aïllat i la reutilització. `useChat.ts` encapsula tota la lògica de l'historial i la crida a l'API.

## Risks / Trade-offs

- **[Risc] Exposició de la clau API** → Mitigació: `ANTHROPIC_API_KEY` s'usa únicament a `server/api/chat.post.ts`. Mai importada en cap fitxer de `app/` ni `pages/`. Verificat amb ESLint rule `no-process-env` al client.
- **[Risc] Límit de tokens de l'historial** → Mitigació: L'historial de conversa es limita als últims 20 missatges abans d'enviar-los a Claude, evitant errors per context massa llarg.
- **[Risc] localStorage no disponible en SSR** → Mitigació: El composable `useProfile.ts` usa `process.client` guard per accedir a localStorage només al client.
- **[Trade-off] JSON estàtics vs BD** → Les dades de menjars no es poden actualitzar sense redesplegar. Acceptable per al MVP; es pot migrar a Supabase en una fase posterior.
- **[Trade-off] Sense streaming** → El temps d'espera per a respostes llargues pot ser notable (~3-5s). Acceptable per a la primera versió.

## Migration Plan

1. Inicialitzar el projecte Nuxt: `npx nuxi@latest init app`
2. Instal·lar dependències: `npm install @anthropic-ai/sdk @vite-pwa/nuxt @nuxtjs/tailwindcss`
3. Configurar `nuxt.config.ts` amb preset Vercel, mòduls PWA i Tailwind
4. Crear els endpoints serverless a `server/api/`
5. Crear les dades JSON a `server/data/`
6. Implementar els components i composables
7. Configurar `public/manifest.json` i icones PWA
8. Desplegar a Vercel: `npx vercel deploy`

**Rollback**: Com que és un projecte nou sense sistema previ, no cal pla de rollback.

## Open Questions

- *(resolt)* Model d'IA: `claude-haiku-4-5-20251001` escollit per velocitat/cost
- *(resolt)* Persistència: localStorage per al MVP
- Idioma de la UI: català o castellà? → Implementar en castellà per arribar a més usuaris, mantenint el SPEC.md en català per coherència acadèmica
