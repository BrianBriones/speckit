# CLAUDE.md — Context per a Claude Code i OpenSpec

## Projecte: DietAI

PWA de dietes amb chatbot d'IA. Stack: **Nuxt.js 3 + Serverless + Claude AI + Tailwind CSS**.

L'especificació completa és a [SPEC.md](./SPEC.md). Llegeix-la abans de generar codi.

---

## Stack Tecnològic

- **Framework**: Nuxt.js 3 (Vue 3 + Composition API + `<script setup>`)
- **Estils**: Tailwind CSS v3
- **IA**: Anthropic SDK (`@anthropic-ai/sdk`), model `claude-haiku-4-5-20251001`
- **PWA**: `@vite-pwa/nuxt`
- **Linting**: ESLint + Prettier
- **Desplegament**: Vercel (preset `vercel` a `nuxt.config.ts`)

---

## Convencions de Codi

- Usa sempre `<script setup lang="ts">` als components Vue
- Composables a `composables/`, prefixats amb `use` (ex: `useChat.ts`)
- Server routes a `server/api/` amb suffix del mètode (ex: `chat.post.ts`)
- Interfícies TypeScript a `types/index.ts`
- Mai exposis `ANTHROPIC_API_KEY` al client — usa-la només a `server/`
- Respostes d'API: sempre JSON amb format `{ data }` o `{ error, message }`

---

## Variables d'Entorn

```env
ANTHROPIC_API_KEY=sk-ant-...   # Requerit. Mai al client-side.
```

---

## Estructura de Directoris

```
app/                    # Arrel del projecte Nuxt
├── components/
│   ├── ChatBot.vue     # Component principal del xat (input + missatges)
│   ├── ChatMessage.vue # Bombolla individual (user/assistant)
│   ├── DietPlanCard.vue
│   └── MealCard.vue
├── composables/
│   └── useChat.ts      # Lògica del xat (historial, fetch a /api/chat)
├── pages/
│   ├── index.vue       # Landing page
│   ├── plans.vue       # Catàleg de dietes
│   ├── chat.vue        # Pàgina del chatbot
│   └── profile.vue     # Perfil d'usuari
├── server/api/
│   ├── chat.post.ts    # POST /api/chat → Claude API
│   ├── diet-plans.get.ts
│   ├── meals.get.ts
│   └── user/profile.ts
├── types/index.ts      # Interfícies TypeScript
├── public/
│   └── manifest.json   # PWA manifest
└── nuxt.config.ts
```

---

## Endpoint del Chatbot — Referència

**`POST /api/chat`**

```typescript
// Request
{ message: string, history: ChatMessage[], userProfile?: UserProfile }

// Response
{ reply: string, suggestions?: string[] }
```

System prompt base del bot: veure `SPEC.md § 6`.
Model: `claude-haiku-4-5-20251001` (no canviar sense motiu).

---

## Regles per a l'Agent

1. Segueix l'arquitectura de `SPEC.md` — no inventes nous endpoints ni canvia els noms
2. No afegeixis autenticació — el MVP usa localStorage per al perfil
3. Les dades de menjars i plans van en fitxers JSON estàtics a `server/data/`
4. El service worker el gestiona `@vite-pwa/nuxt` automàticament — no escriguis SW manual
5. Tailwind per a tots els estils — no CSS inline ni `<style>` blocks llevat que sigui necessari
6. Cada component ha de ser responsive (mobile-first)
7. Documenta el `PROCESS.md` amb cada tasca implementada
