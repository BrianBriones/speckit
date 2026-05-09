# Guia Completa del Projecte — PWA de Dietes amb IA

## Descripció del Projecte

Web app de dietes amb chatbot d'IA que dona suggeriments de menjars personalitzats.
Stack: **Nuxt.js (Vue 3) + Serverless + PWA + Claude AI chatbot**.
Metodologia: **Specification-Driven Development (SDD)** amb **OpenSpec + Claude Code**.

---

## Estructura del Repositori (final esperada)

```
speckit/
├── .claude/                    # Comandos i skills d'OpenSpec (ja creat)
├── openspec/                   # Especificacions i canvis OpenSpec
│   └── changes/
│       └── diet-pwa-app/      # El teu canvi principal
│           ├── proposal.md
│           ├── design.md
│           └── tasks.md
├── app/                        # Codi Nuxt.js (generat per l'agent)
├── SPEC.md                     # Especificació tècnica central del projecte
├── PROCESS.md                  # Registre del procés de desenvolupament
├── CLAUDE.md                   # Context per a Claude Code / OpenSpec
└── GUIDE.md                    # Aquest document
```

---

## Flux de Treball OpenSpec

```
/opsx:propose  →  proposal.md + design.md + tasks.md
/opsx:apply    →  implementació del codi
/opsx:archive  →  arxivar el canvi un cop completat
```

L'esquema que utilitza OpenSpec és `spec-driven`:
**proposal → specs → design → tasks**

---

## Fase 0: Configuració Inicial (JA FET)

```bash
# OpenSpec ja està instal·lat globalment
npm list -g @fission-ai/openspec   # v1.3.1

# OpenSpec ja està inicialitzat en aquest projecte
# S'han creat: .claude/commands/opsx/ i .claude/skills/openspec-*/
```

Reinicia VS Code perquè els slash commands `/opsx:*` siguin visibles.

---

## Fase 1: Propose — Crear l'Especificació del Canvi

### Com llançar el propose

Obre Claude Code i escriu:

```
/opsx:propose diet-pwa-app
```

### Què posar al propose

Copia i enganxa **tot el text** d'aquesta secció com a context inicial:

---

> **Projecte**: PWA de dietes amb chatbot d'IA
>
> **Stack obligatori**:
> - Frontend: Nuxt.js (Vue 3) amb SSR/SSG
> - Backend: Funcions serverless (Nuxt server routes o Vercel/Netlify functions)
> - Tipus d'app: Progressive Web App instal·lable (manifest + service worker)
> - IA: Integració del chatbot amb l'API de Claude (Anthropic)
>
> **Funcionalitats principals**:
> 1. Pàgina d'inici amb presentació de la web de dietes
> 2. Catàleg de plans de dieta (manteniment, pèrdua de pes, guany muscular)
> 3. Chatbot d'IA integrat que:
>    - Dona suggeriments de menjars personalitzats
>    - Respon preguntes sobre nutrients, calories i ingredients
>    - Genera menús setmanals personalitzats
>    - Recorda l'historial de la conversa durant la sessió
> 4. Pàgina de perfil d'usuari (pes, alçada, objectiu, restriccions alimentàries)
> 5. Llista de la compra generada pel chatbot
>
> **Actors del sistema**:
> - Usuari anònim: pot veure plans i parlar amb el chatbot bàsic
> - Usuari registrat: perfil complet, historial, menús personalitzats
>
> **Arquitectura serverless**:
> - `/api/chat` — endpoint serverless que rep el missatge i retorna la resposta de Claude
> - `/api/meals` — llista de receptes/menjars de la base de dades
> - `/api/diet-plans` — plans de dieta disponibles
> - `/api/user/profile` — CRUD del perfil d'usuari
>
> **Requisits PWA**:
> - `manifest.json` amb nom, icones, theme color
> - Service Worker per a caché offline de la pàgina principal
> - Instal·lable des del navegador
>
> **Lliurables del projecte** (per a l'avaluació acadèmica):
> - `SPEC.md`: especificació funcional i tècnica completa
> - `PROCESS.md`: registre del procés amb prompts, iteracions i reflexió
> - Codi font complet i desplegable

---

### Artifacts que generarà el propose

| Arxiu | Contingut |
|-------|-----------|
| `proposal.md` | Descripció del canvi, motivació, abast |
| `design.md` | Arquitectura detallada, estructura de components, flux de dades |
| `tasks.md` | Tasques d'implementació ordenades i accionables |

---

## Fase 2: Apply — Implementació del Codi

Un cop validats els artifacts del propose:

```
/opsx:apply
```

L'agent llegirà `tasks.md` i implementarà el codi pas a pas.

### Ordre de validació abans d'apply

1. Llegeix `proposal.md` — té sentit el que proposa?
2. Llegeix `design.md` — l'arquitectura és la que volies?
3. Llegeix `tasks.md` — les tasques estan ben ordenades?
4. Si cal ajustar, edita els arxius manualment o torna a fer `/opsx:propose` amb correccions

### Consells per a l'apply

- Implementa **una tasca a la vegada**, no tot alhora
- Després de cada tasca, prova el que s'ha generat
- Si hi ha errors, explica-li a l'agent exactament quin error has vist
- Documenta cada iteració a `PROCESS.md`

---

## Fase 3: Disseny UI Generatiu

Utilitza **Google Stitch** o similar per generar mockups de:
- Pàgina d'inici
- Vista del chatbot
- Pàgina de perfil d'usuari

Integra els components generats dins del projecte Nuxt.

---

## Fase 4: Desplegament

Opcions recomanades per a serverless + Nuxt:

| Plataforma | Comandament |
|------------|-------------|
| **Vercel** (recomanat) | `npx vercel deploy` |
| **Netlify** | `netlify deploy --prod` |

```bash
# Build de producció
npm run build

# Preview local
npm run preview
```

---

## Arxius Entregables per a l'Avaluació

| Arxiu | Descripció | Generat per |
|-------|------------|-------------|
| `SPEC.md` | Especificació tècnica central | Tu + IA (iteratiu) |
| `PROCESS.md` | Registre del procés | Tu (documentant) |
| Codi font | App Nuxt completa | Agent via `/opsx:apply` |

---

## Referència Ràpida de Comandos OpenSpec

```bash
openspec list              # Llista canvis actius
openspec status --change diet-pwa-app  # Estat dels artifacts
openspec show diet-pwa-app             # Mostra detalls del canvi
openspec validate diet-pwa-app         # Valida els artifacts
```

```
# Slash commands a Claude Code (reinicia VS Code primer):
/opsx:propose    # Crear proposta + artifacts
/opsx:apply      # Implementar codi
/opsx:explore    # Explorar el codebase
/opsx:archive    # Arxivar canvi completat
```
