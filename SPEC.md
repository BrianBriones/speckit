# SPEC.md — Especificació Tècnica del Sistema
## DietAI — PWA de Dietes amb Chatbot d'Intel·ligència Artificial

> Document generat iterativament amb ajuda d'IA (Claude) seguint la metodologia Specification-Driven Development.
> Versió: 1.0 — Data: 2026-05-08

---

## 1. Descripció Funcional

**DietAI** és una Progressive Web App que ajuda els usuaris a gestionar la seva alimentació mitjançant un assistent d'intel·ligència artificial. L'aplicació permet consultar plans de dieta, rebre suggeriments de menjars personalitzats i generar menús setmanals a través d'un chatbot conversacional.

### Objectiu principal
Proporcionar una eina accessible i instal·lable des del navegador que combini informació nutricional estructurada amb les capacitats de generació de text d'un LLM (Claude d'Anthropic).

---

## 2. Actors del Sistema

| Actor | Descripció | Accions principals |
|-------|------------|-------------------|
| **Usuari anònim** | Visitant sense registre | Veure plans de dieta, xatejar amb el bot bàsic |
| **Usuari registrat** | Usuari amb perfil creat | Perfil personalitzat, historial de xats, menús guardats |
| **Sistema IA** | API de Claude (Anthropic) | Respondre preguntes, generar menús, suggerir receptes |

---

## 3. User Journey — Flux d'Usuari

### Flux principal (usuari anònim)
```
Accés a la web
    → Pàgina d'inici (beneficis, plans destacats)
    → Navega el catàleg de plans de dieta
    → Obre el chatbot
    → Escriu una pregunta sobre alimentació
    → Rep resposta de l'assistent IA
    → (opcional) Es registra per guardar l'historial
```

### Flux registrat
```
Login / Registre
    → Omple perfil (pes, alçada, objectiu, al·lèrgies)
    → El chatbot rep el perfil com a context
    → Demana un menú setmanal personalitzat
    → Descarrega/guarda la llista de la compra
```

---

## 4. Estructura de Dades

### Entitat: `UserProfile`
```typescript
interface UserProfile {
  id: string
  name: string
  age: number
  weight: number        // kg
  height: number        // cm
  goal: 'lose_weight' | 'maintain' | 'gain_muscle'
  dietType: 'omnivore' | 'vegetarian' | 'vegan' | 'keto'
  allergies: string[]   // ex: ['gluten', 'lactose']
  createdAt: Date
}
```

### Entitat: `DietPlan`
```typescript
interface DietPlan {
  id: string
  name: string          // ex: "Dieta mediterrània"
  description: string
  goal: 'lose_weight' | 'maintain' | 'gain_muscle'
  caloriesPerDay: number
  macros: {
    protein: number     // % calories
    carbs: number
    fat: number
  }
  meals: MealReference[]
}
```

### Entitat: `Meal`
```typescript
interface Meal {
  id: string
  name: string
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  calories: number
  ingredients: string[]
  prepTime: number      // minuts
  tags: string[]        // ex: ['high-protein', 'quick', 'vegan']
}
```

### Entitat: `ChatMessage`
```typescript
interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}
```

### Entitat: `ChatSession`
```typescript
interface ChatSession {
  id: string
  userId?: string       // null si anònim
  messages: ChatMessage[]
  createdAt: Date
}
```

---

## 5. Endpoints Serverless

Tots els endpoints viuen a `server/api/` (Nuxt server routes).

### Chat

| Mètode | Ruta | Descripció |
|--------|------|------------|
| `POST` | `/api/chat` | Envia missatge al chatbot, retorna resposta de Claude |

**Request body:**
```json
{
  "message": "Quines proteïnes puc menjar per esmorzar?",
  "history": [{ "role": "user", "content": "..." }, { "role": "assistant", "content": "..." }],
  "userProfile": { "goal": "gain_muscle", "dietType": "omnivore" }
}
```

**Response:**
```json
{
  "reply": "Per esmorzar i augmentar massa muscular et recomano...",
  "suggestions": ["Ous remenats amb avena", "Iogurt grec amb nous"]
}
```

### Plans de Dieta

| Mètode | Ruta | Descripció |
|--------|------|------------|
| `GET` | `/api/diet-plans` | Llista tots els plans disponibles |
| `GET` | `/api/diet-plans/:id` | Detall d'un pla concret |

### Menjars

| Mètode | Ruta | Descripció |
|--------|------|------------|
| `GET` | `/api/meals` | Llista de menjars (filtrables per `category`, `tags`) |
| `GET` | `/api/meals/:id` | Detall d'un menjar |

### Perfil d'usuari

| Mètode | Ruta | Descripció |
|--------|------|------------|
| `GET` | `/api/user/profile` | Obté el perfil de l'usuari |
| `PUT` | `/api/user/profile` | Actualitza el perfil |

---

## 6. Comportament del Chatbot

### System prompt base
```
Ets DietBot, un assistent nutricional amable i expert.
El teu objectiu és ajudar l'usuari a millorar la seva alimentació.
Sempre dones respostes concretes, breus i accionables.
No fas diagnòstics mèdics. Si l'usuari té problemes de salut, recomanes consultar un professional.
Respon sempre en l'idioma en el qual et parla l'usuari.
```

### Context dinàmic (si l'usuari té perfil)
```
L'usuari té el següent perfil:
- Objectiu: {goal}
- Tipus de dieta: {dietType}
- Al·lèrgies: {allergies}
Adapta les teves respostes a aquest perfil.
```

### Capacitats del chatbot
- Suggerir menjars per a cada àpat del dia
- Generar menús setmanals personalitzats
- Calcular aproximadament calories d'un menjar
- Explicar beneficis nutricionals d'aliments
- Generar llistes de la compra
- Respondre preguntes sobre dietes específiques (keto, mediterrània, vegana, etc.)

### Límits
- No diagnostica malalties
- No substitueix un nutricionista professional
- Historial de conversa limitat a la sessió activa (no persistit per a usuaris anònims)

---

## 7. Arquitectura Tècnica

### Stack
- **Frontend**: Nuxt.js 3 (Vue 3 + Composition API)
- **Backend**: Nuxt server routes (serverless-compatible)
- **Base de dades**: JSON estàtic per a menjars i plans; localStorage per a perfil (MVP)
- **IA**: API de Claude d'Anthropic (`claude-haiku-4-5` per a velocitat i cost)
- **PWA**: `@vite-pwa/nuxt` (manifest + service worker automàtic)
- **Estils**: Tailwind CSS v3

### Comunicació Frontend ↔ Backend
```
[Vue component]
    → useFetch('/api/chat', { method: 'POST', body: { message, history } })
    → [Nuxt server route: server/api/chat.post.ts]
    → [Anthropic SDK → Claude API]
    → Resposta streaming o JSON
    → [Vue component actualitza la UI]
```

### Variables d'entorn necessàries
```env
ANTHROPIC_API_KEY=sk-ant-...
```

### Estructura de directoris Nuxt
```
app/
├── assets/
│   └── css/main.css
├── components/
│   ├── ChatBot.vue          # Component principal del chatbot
│   ├── ChatMessage.vue      # Bombolla de missatge individual
│   ├── DietPlanCard.vue     # Targeta de pla de dieta
│   └── MealCard.vue         # Targeta de menjar
├── pages/
│   ├── index.vue            # Pàgina d'inici
│   ├── plans.vue            # Catàleg de plans
│   ├── chat.vue             # Pàgina del chatbot
│   └── profile.vue          # Perfil d'usuari
├── server/
│   └── api/
│       ├── chat.post.ts     # Endpoint del chatbot
│       ├── diet-plans.get.ts
│       ├── meals.get.ts
│       └── user/
│           └── profile.ts
├── public/
│   ├── manifest.json        # PWA manifest
│   └── icons/               # Icones PWA (512x512, 192x192)
├── nuxt.config.ts
└── package.json
```

---

## 8. Requisits PWA

### manifest.json
```json
{
  "name": "DietAI — El teu assistent de dietes",
  "short_name": "DietAI",
  "description": "PWA de dietes amb chatbot d'intel·ligència artificial",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#16a34a",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

### Service Worker (via @vite-pwa/nuxt)
- Estratègia: `GenerateSW`
- Caché offline: pàgina d'inici i assets estàtics
- No es cacheja l'API del chatbot (respostes dinàmiques)

---

## 9. Decisions Tècniques

| Decisió | Elecció | Motiu |
|---------|---------|-------|
| Model IA | `claude-haiku-4-5` | Velocitat i cost per a respostes de xat |
| Base de dades | JSON estàtic (MVP) | Simplicitat, sense backend addicional |
| Auth | Sense auth (MVP) | Reduir complexitat, perfil a localStorage |
| Estils | Tailwind CSS | Velocitat de prototipat, responsive per defecte |
| Desplegament | Vercel | Suport natiu per a Nuxt serverless |
