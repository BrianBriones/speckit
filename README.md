# DietAI — PWA de Dietes amb Chatbot d'Intel·ligència Artificial

> Projecte acadèmic desenvolupat per **Brian** mitjançant la metodologia **Specification-Driven Development (SDD)** amb OpenSpec v1.3.1 i Claude Code.

---

## Descripció

**DietAI** és una Progressive Web App (PWA) instal·lable que combina un catàleg de plans de dieta personalitzats amb un assistent nutricional basat en IA conversacional. L'aplicació permet als usuaris consultar plans de dieta, rebre suggeriments de menjars adaptats al seu perfil i fer preguntes sobre nutrició directament a un chatbot d'intel·ligència artificial.

---

## Funcionalitats

- **Pàgina d'inici** — presentació de la plataforma i plans de dieta destacats
- **Catàleg de plans** — plans de dieta (mediterrà, baix en calories, alt en proteïnes) amb filtres per objectiu i visualització de macronutrients
- **Chatbot IA** — assistent nutricional conversacional (model Gemma-4 via OpenRouter) que respon preguntes sobre menjars, calories i genera menús setmanals
- **Perfil d'usuari** — formulari per configurar pes, alçada, objectiu i restriccions alimentàries; el perfil personalitza les respostes del chatbot
- **PWA instal·lable** — manifest + service worker per a ús offline i instal·lació des del navegador

---

## Stack tecnològic

| Capa | Tecnologia |
|------|-----------|
| Frontend | Nuxt.js 3 + Vue 3 + TypeScript |
| Estils | Tailwind CSS v3 |
| Backend | Nuxt server routes (serverless) |
| IA | OpenRouter API — `google/gemma-4-31b-it:free` |
| PWA | `@vite-pwa/nuxt` (GenerateSW) |
| Desplegament | Vercel |

---

## Estructura del projecte

```
speckit/
├── app/                        # Aplicació Nuxt.js
│   ├── app/
│   │   ├── components/         # ChatBot, ChatMessage, DietPlanCard, MealCard
│   │   ├── composables/        # useChat.ts, useProfile.ts
│   │   ├── pages/              # index, plans, chat, profile
│   │   ├── layouts/            # default.vue (navbar)
│   │   └── types/              # interfaces TypeScript
│   ├── server/
│   │   ├── api/                # Endpoints serverless
│   │   │   ├── chat.post.ts
│   │   │   ├── diet-plans.get.ts
│   │   │   ├── meals.get.ts
│   │   │   └── user/profile.ts
│   │   └── data/               # JSON estàtics (plans, menjars)
│   ├── public/                 # manifest.json, icones PWA
│   └── nuxt.config.ts
├── openspec/                   # Especificació OpenSpec
│   ├── specs/                  # Specs principals per capacitat
│   └── changes/archive/        # Historial de canvis arxivats
├── SPEC.md                     # Especificació tècnica central
├── PROCESS.md                  # Registre del procés de desenvolupament
└── CLAUDE.md                   # Context per a Claude Code
```

---

## Endpoints de l'API

| Mètode | Ruta | Descripció |
|--------|------|------------|
| `POST` | `/api/chat` | Envia missatge al chatbot, retorna `{ reply, suggestions }` |
| `GET` | `/api/diet-plans` | Llista tots els plans de dieta |
| `GET` | `/api/diet-plans/:id` | Detall d'un pla (404 si no existeix) |
| `GET` | `/api/meals` | Menjars amb filtres `?category=` i `?tags=` |
| `GET` | `/api/meals/:id` | Detall d'un menjar |
| `GET/PUT` | `/api/user/profile` | Obté o actualitza el perfil d'usuari |

---

## Instal·lació i execució local

```bash
# Clonar el repositori
git clone <url-del-repo>
cd speckit/app

# Instal·lar dependències
npm install

# Configurar variables d'entorn
cp .env.example .env
# Afegir OPENROUTER_API_KEY a .env

# Executar en mode desenvolupament
npm run dev
```

L'app estarà disponible a `http://localhost:3000`.

### Variables d'entorn necessàries

```env
OPENROUTER_API_KEY=sk-or-v1-...
```

Obtén una clau gratuïta (sense targeta) a [openrouter.ai](https://openrouter.ai).

---

## Metodologia — Specification-Driven Development

El projecte s'ha desenvolupat seguint la metodologia **SDD** amb **OpenSpec v1.3.1**:

```
/opsx:propose  →  Definició d'arquitectura i especificació (proposal.md, design.md, tasks.md)
/opsx:verify   →  Validació de coherència dels artifacts
/opsx:apply    →  Implementació del codi (34 tasques)
/opsx:archive  →  Arxivament del canvi
```

Tota la documentació del procés, incloent bugs trobats i solucions aplicades, es troba a [`PROCESS.md`](PROCESS.md).

---

## Autor

**Brian** — Projecte acadèmic, Maig 2026
