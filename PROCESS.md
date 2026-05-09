# PROCESS.md — Registre del Procés de Desenvolupament amb IA

## DietAI — PWA de Dietes amb Chatbot

> Document requerit per a l'avaluació acadèmica.
> Registra el procés iteratiu de desenvolupament assistit per IA.

---

## Resum del Projecte

- **Nom**: DietAI
- **Stack**: Nuxt.js 3 + Serverless + IA (OpenRouter/Gemma) + PWA
- **Metodologia**: Specification-Driven Development (SDD) amb OpenSpec v1.3.1 + Claude Code
- **Eines d'IA utilitzades**: Claude Code (Anthropic), OpenSpec v1.3.1
- **Data d'inici**: 2026-05-08
- **Data de finalització**: 2026-05-09

---

## Fase 1: Arquitectura i Especificació

### Prompt inicial per definir l'arquitectura

**Data**: 2026-05-08
**Eina**: Claude Code

**Prompt utilitzat**:
```
Projecte: PWA de dietes amb chatbot d'IA
Stack obligatori:
- Frontend: Nuxt.js (Vue 3) amb SSR/SSG
- Backend: Funcions serverless (Nuxt server routes o Vercel/Netlify functions)
- Tipus d'app: Progressive Web App instal·lable (manifest + service worker)
- IA: Integració del chatbot amb l'API de Claude (Anthropic)
[...descripció completa de funcionalitats, actors, endpoints i lliurables]
```

**Resposta de l'agent (resum)**:
> L'agent va proposar una arquitectura amb Nuxt server routes com a capa serverless,
> comunicació via `$fetch` des del frontend, i integració del SDK d'IA al servidor
> per no exposar la clau API al client. Va generar els fitxers GUIDE.md, SPEC.md,
> PROCESS.md i CLAUDE.md automàticament.

**Iteració**: Es va demanar també el comandament `/opsx:verify` personalitzat,
que no existia per defecte a OpenSpec. L'agent el va crear com a skill personalitzada
a `.claude/commands/opsx/verify.md`.

---

## Fase 2: Desenvolupament amb OpenSpec

### Sessió 1: Propose

**Data**: 2026-05-08
**Comandament**: `/opsx:propose diet-pwa-app`

**Prompt de context proporcionat a l'agent**:
```
Projecte: PWA de dietes amb chatbot d'IA
Stack obligatori: Nuxt.js (Vue 3), serverless, PWA instal·lable, Claude API
Funcionalitats: pàgina d'inici, catàleg de plans, chatbot IA, perfil d'usuari,
llista de la compra
Arquitectura serverless: /api/chat, /api/meals, /api/diet-plans, /api/user/profile
Lliurables acadèmics: SPEC.md, PROCESS.md, codi font
```

**Artifacts generats**:
- `proposal.md` — Motivació del projecte, 5 capacitats noves definides (chatbot, diet-plans, meals, user-profile, pwa-shell)
- `design.md` — 6 decisions tècniques amb alternatives descartades i riscos
- `specs/chatbot/spec.md` — 4 requisits amb escenaris testejables
- `specs/diet-plans/spec.md`, `specs/meals/spec.md`, `specs/user-profile/spec.md`, `specs/pwa-shell/spec.md`
- `tasks.md` — 10 grups, 34 tasques checkbox ordenades per dependència

**Observacions crítiques**:
> Els artifacts eren coherents amb l'especificació. La `design.md` va documentar
> correctament les decisions clau (model IA, JSON estàtics, localStorage per al perfil).
> El `tasks.md` tenia un ordre lògic i tasques accionables.

---

### Sessió 2: Apply — Implementació completa

**Data**: 2026-05-09
**Comandament**: `/opsx:apply`

**Tasques implementades**: totes 34 (grups 1–10)

**Codi generat**:
- `app/nuxt.config.ts`, `app/package.json`, `app/tailwind.config.ts`
- `app/app/types/index.ts` — interfaces TypeScript
- `server/data/diet-plans.json`, `server/data/meals.json`
- `server/api/chat.post.ts`, `diet-plans.get.ts`, `meals.get.ts`, `user/profile.ts`
- `app/app/composables/useChat.ts`, `useProfile.ts`
- `app/app/components/ChatBot.vue`, `ChatMessage.vue`, `DietPlanCard.vue`, `MealCard.vue`
- `app/app/pages/index.vue`, `plans.vue`, `chat.vue`, `profile.vue`
- `app/app/layouts/default.vue`
- `app/public/manifest.json`, icones PWA

---

## Bugs Trobats i Solucionats

### Bug 1: `nuxi init` requereix input interactiu

**Problema**: El comandament `npx nuxi@latest init app` demana triar una plantilla
de forma interactiva, cosa que no funciona en un entorn no interactiu.

**Causa**: La nova versió de `nuxi` (3.35.1) afegeix un selector de plantilles
que bloqueja l'execució automatitzada.

**Solució**: Crear l'estructura de directoris i fitxers manualment en lloc d'usar
el comandament init. El projecte Nuxt no requereix un generador — amb `package.json`
i `nuxt.config.ts` correctes és suficient.

**Prompt per corregir-ho**:
```
nuxi init requereix input interactiu i no es pot automatitzar.
Crea l'estructura del projecte Nuxt manualment amb els fitxers necessaris.
```

---

### Bug 2: Endpoints 404 amb `srcDir: 'app/'`

**Problema**: Tots els endpoints `/api/*` retornaven 404 després de configurar
`srcDir: 'app/'` a `nuxt.config.ts`.

**Causa**: Amb `srcDir: 'app/'`, Nuxt mou la ubicació dels fitxers frontend
(pàgines, components, composables) però la carpeta `server/` continua sent
llegida des de l'arrel del projecte. El problema era que Nitro no trobava
els server routes perquè no estava configurat `serverDir` explícitament.

**Solució aplicada**: Afegir `serverDir: './server'` a `nuxt.config.ts` per
indicar explícitament on es troben les server routes.

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'app/',
  serverDir: './server',  // ← solució
  ...
})
```

**Prompt per corregir-ho**:
```
Els endpoints /api/* retornen 404. El servidor arrenca bé però les rutes
serverless no es troben. srcDir és 'app/' i serverDir no estava configurat.
```

---

### Bug 3: Imports incorrectes amb `~/app/` prefix

**Problema**: Tots els components i pàgines Vue tenien imports del tipus
`~/app/composables/useProfile` i `~/app/types`, que retornaven error de
resolució al navegador.

**Causa**: Amb `srcDir: 'app/'`, l'àlies `~` apunta directament a `app/`,
per tant el path correcte és `~/composables/useProfile` (sense el segment `app/`
extra). L'agent havia generat els imports amb el prefix redundant.

**Solució aplicada**: Correcció massiva amb `sed` en tots els fitxers afectats:
```bash
find app/app -name "*.vue" -o -name "*.ts" | xargs sed -i \
  "s|~/app/composables/|~/composables/|g; \
   s|~/app/types|~/types/index|g"
```

**Fitxers afectats**: ChatBot.vue, ChatMessage.vue, DietPlanCard.vue, MealCard.vue,
useChat.ts, useProfile.ts, chat.vue, index.vue, plans.vue, profile.vue

---

### Bug 4: Proveïdor d'IA — Quota exhaurida (Anthropic)

**Problema**: El projecte originalment usava l'API de Claude (Anthropic) però
l'usuari no volia pagar. Es va canviar a Google Gemini (gratuït).

**Causa**: Anthropic requereix crèdits de pagament per usar l'API, fins i tot
per a peticions de prova.

**Solució**: Canvi a Google Gemini API (gratuït sense targeta de crèdit) via
Google AI Studio.

---

### Bug 5: Quota exhaurida a Google Gemini — `limit: 0`

**Problema**: Després d'obtenir una API key de Google Gemini, totes les crides
retornaven `429 Too Many Requests` amb `limit: 0` per a tots els models
(`gemini-2.0-flash`, `gemini-2.0-flash-lite`, `gemini-1.5-flash`).

**Causa**: El compte de Google ja havia consumit el free tier de Gemini API
en sessions anteriors (el límit és per compte, no per key). Crear keys noves
en el mateix compte no resol el problema.

**Diagnosi**: L'error `limit: 0` indica que la quota del projecte Google Cloud
és zero — el compte havia consumit tot el free tier prèviament.

**Solució**: Canvi a **OpenRouter** — servei intermediari gratuït (sense targeta)
que dóna accés a múltiples models d'IA open source.

```typescript
// Canvi de SDK: @google/generative-ai → openai (compatible amb OpenRouter)
const client = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: config.openrouterApiKey
})
```

---

### Bug 6: Model `meta-llama/llama-3.1-8b-instruct:free` no disponible

**Problema**: El primer model free d'OpenRouter triat (`llama-3.1-8b-instruct:free`)
retornava `404 No endpoints found`.

**Causa**: OpenRouter elimina i afegeix models del catàleg free constantment.
El model havia estat retirat.

**Solució**: Consultar els models disponibles en temps real via l'API d'OpenRouter
i triar `google/gemma-4-31b-it:free` (proveïdor: Google AI Studio), que va
retornar una resposta correcta a la primera crida.

```bash
# Consulta de models free disponibles
curl https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer $KEY" | grep ':free'
```

---

### Bug 7: Rate limit intermitent d'OpenRouter free tier

**Problema**: `google/gemma-4-31b-it:free` funcionava correctament en crides
directes a l'API d'OpenRouter però retornava `429` intermitentment quan es
cridava a través del servidor Nuxt.

**Causa**: El free tier d'OpenRouter és un servei compartit amb límits de
peticions per minut per proveïdor. En hores de màxim tràfic, les crides
s'encuen i s'acaba la quota momentàniament.

**Solució aplicada**: Implementació de reintentos automàtics al servidor
amb espera exponencial:

```typescript
async function callWithRetry(client, messages, retries = 3): Promise<string> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await client.chat.completions.create({ ... })
      return response.choices[0]?.message?.content ?? ''
    } catch (err) {
      const isRateLimit = err instanceof Error && err.message.includes('429')
      if (isRateLimit && attempt < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, (attempt + 1) * 8000))
        continue
      }
      throw err
    }
  }
}
```

**Resultat**: El chatbot ara reintenta fins a 3 vegades amb 8/16 segons d'espera.
La primera resposta confirmada en producció: pregunta sobre carbohidrats, resposta
completa en català amb llista de suggeriments.

---

### Bug 8: Errors de Nuxt DevTools a la consola del navegador

**Problema**: La consola del navegador mostrava errors `[DF0020] RPC function
"devtoolskit:internal:messages:list" declares jsonSerializable: true but value
at "[0]" is undefined`.

**Causa**: Nuxt DevTools intenta serialitzar l'estat reactiu de Vue (`ref()`)
per mostrar-lo al seu panel de debug. Els missatges del xat (array de `ChatMessage`)
no eren directament serialitzables per DevTools.

**Solució**: Desactivar Nuxt DevTools en mode dev:
```typescript
// nuxt.config.ts
devtools: { enabled: false }
```

**Nota**: Aquests errors no afectaven el funcionament de l'aplicació — eren
interns de l'eina de desenvolupament, no del codi de producció.

---

## Fase 3: Disseny UI

La interfície es va implementar directament amb Tailwind CSS seguint un disseny
mobile-first. No es va usar Google Stitch per al prototipat — el disseny es va
generar directament per l'agent durant la fase d'implementació.

**Decisions de disseny preses**:
- Color principal: verd (`primary-600 = #16a34a`) — associat a salut i alimentació
- Tipografia: sistema per defecte de Tailwind (Inter/system-ui)
- Targetes arrodonides (`rounded-2xl`) per a un aspecte modern i amable
- Navbar sticky amb menú hamburguesa per a mòbil
- Bombolles de xat diferenciades: verd per a l'usuari, gris per al bot

---

## Resultats Finals

### Endpoints verificats ✓
| Endpoint | Mètode | Resultat |
|----------|--------|---------|
| `/api/diet-plans` | GET | 200 — 3 plans retornats |
| `/api/diet-plans/:id` | GET | 200 / 404 correctes |
| `/api/meals` | GET | 200 — filtres per category i tags funcionant |
| `/api/meals/:id` | GET | 200 / 404 correctes |
| `/api/user/profile` | GET/PUT | 200 amb validació |
| `/api/chat` | POST | 200 — resposta IA en català confirmada |

### Pàgines verificades ✓
- `/` — 200, hero + plans destacats
- `/plans` — 200, catàleg amb filtres per objectiu
- `/chat` — 200, chatbot funcional amb resposta d'IA
- `/profile` — 200, formulari de perfil

### PWA verificada ✓
- `manifest.json` amb tots els camps requerits
- Icones 192x192 i 512x512 presents
- Service worker configurat amb `GenerateSW`
- API `/api/*` exclosa del caché (NetworkOnly)

---

## Reflexió Final

### Què ha funcionat bé amb la metodologia SDD?

Tenir el `SPEC.md` com a referència central va fer que l'agent generés codi molt
més coherent. Els endpoints implementats coincidien exactament amb els noms i
formats definits a l'especificació. Les interfaces TypeScript del SPEC.md es van
reutilitzar directament al codi sense modificacions.

El flux propose → verify → apply d'OpenSpec va obligar a pensar l'arquitectura
ABANS de generar codi, evitant decisions ad-hoc durant la implementació.

### Quins han estat els reptes principals?

La integració de proveïdors d'IA gratuïts va ser el repte més gran. Cap dels
proveïdors gratuïts (Anthropic, Google Gemini) funcionava sense pagament o tenia
la quota exhaurida. Va caldre investigar alternatives (OpenRouter) i diagnosticar
problemes en temps real (rate limits, models retirats, quotes per compte).

La configuració de `srcDir` a Nuxt va generar errors de resolució d'imports que
l'agent havia generat amb paths incorrectes. Va caldre una correcció massiva.

### Valoració de les eines d'IA com a eina de desenvolupament

Claude Code + OpenSpec és una combinació molt potent per a projectes nous.
L'especificació com a "font de veritat" redueix l'ambigüitat i fa que l'agent
generi codi consistent. El principal risc és la dependència de serveis externs
(APIs d'IA) que poden tenir problemes de disponibilitat o cost inesperat.

L'agent va ser especialment útil per a tasques repetitives (crear múltiples
endpoints amb estructura similar) i per diagnosticar errors a partir de missatges
de la consola. Va ser menys útil quan el problema era extern al codi (rate limits
de proveïdors d'IA).

---

## Log de Commits

| Data | Descripció |
|------|------------|
| 2026-05-08 | Inicialització OpenSpec + docs base (GUIDE, SPEC, PROCESS, CLAUDE) |
| 2026-05-09 | Implementació completa via /opsx:apply — 34 tasques completades |
| 2026-05-09 | Fix imports `~/app/` → `~/` + serverDir config + canvi proveïdor IA a OpenRouter |
