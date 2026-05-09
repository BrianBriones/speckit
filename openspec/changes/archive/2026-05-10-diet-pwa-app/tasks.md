## 1. Project Initialization

- [x] 1.1 Create Nuxt.js 3 project with `npx nuxi@latest init app` inside the repo root
- [x] 1.2 Install dependencies: `@anthropic-ai/sdk`, `@vite-pwa/nuxt`, `@nuxtjs/tailwindcss`
- [x] 1.3 Configure `nuxt.config.ts` with Vercel preset, Tailwind module, and PWA module
- [x] 1.4 Create `.env` file with `ANTHROPIC_API_KEY` placeholder and add it to `.gitignore`
- [x] 1.5 Configure Tailwind CSS with `tailwind.config.ts` (green theme, mobile-first breakpoints)

## 2. TypeScript Types

- [x] 2.1 Create `app/types/index.ts` with interfaces: `UserProfile`, `DietPlan`, `Meal`, `ChatMessage`, `ChatSession`

## 3. Static Data

- [x] 3.1 Create `server/data/diet-plans.json` with at least 3 plans (one per goal: `lose_weight`, `maintain`, `gain_muscle`)
- [x] 3.2 Create `server/data/meals.json` with at least 8 meals covering all 4 categories (`breakfast`, `lunch`, `dinner`, `snack`)

## 4. Server API Endpoints

- [x] 4.1 Create `server/api/diet-plans.get.ts` — returns all plans from JSON, no filtering needed
- [x] 4.2 Create `server/api/diet-plans/[id].get.ts` — returns single plan by ID, 404 if not found
- [x] 4.3 Create `server/api/meals.get.ts` — returns meals with optional `?category=` and `?tags=` query filters
- [x] 4.4 Create `server/api/meals/[id].get.ts` — returns single meal by ID, 404 if not found
- [x] 4.5 Create `server/api/user/profile.ts` — GET returns default profile shape, PUT validates and echoes body
- [x] 4.6 Create `server/api/chat.post.ts` — integrates Anthropic SDK, builds system prompt with optional userProfile, limits history to last 20 messages, returns `{ reply, suggestions }`

## 5. Composables

- [x] 5.1 Create `app/composables/useChat.ts` — manages `messages` ref, `isLoading` ref, `sendMessage()` function that calls `POST /api/chat`
- [x] 5.2 Create `app/composables/useProfile.ts` — reads/writes `localStorage["dietai_profile"]` with `process.client` guard, exposes reactive `profile` ref and `saveProfile()` function

## 6. Components

- [x] 6.1 Create `app/components/ChatMessage.vue` — renders a single message bubble with different styles for `role: user` vs `role: assistant`
- [x] 6.2 Create `app/components/ChatBot.vue` — renders message list using `ChatMessage.vue`, input field, send button; uses `useChat` composable
- [x] 6.3 Create `app/components/DietPlanCard.vue` — card showing plan name, goal badge, calories/day, and macros bar
- [x] 6.4 Create `app/components/MealCard.vue` — card showing meal name, category, calories, prep time, and tags

## 7. Pages

- [x] 7.1 Create `app/pages/index.vue` — hero section, features overview, 3 featured diet plan cards fetched from `/api/diet-plans`
- [x] 7.2 Create `app/pages/plans.vue` — full catalogue of diet plans with goal filter tabs, using `DietPlanCard.vue`
- [x] 7.3 Create `app/pages/chat.vue` — full-page chatbot using `ChatBot.vue`, shows profile summary if profile exists
- [x] 7.4 Create `app/pages/profile.vue` — form to fill `UserProfile` fields (goal select, diet type select, allergies multi-input), saves via `useProfile`

## 8. PWA Configuration

- [x] 8.1 Create `public/manifest.json` with all required fields: `name`, `short_name`, `start_url`, `display`, `theme_color`, `background_color`, `icons`
- [x] 8.2 Add placeholder icons at `public/icons/icon-192.png` and `public/icons/icon-512.png`
- [x] 8.3 Configure `@vite-pwa/nuxt` in `nuxt.config.ts` with `GenerateSW` strategy and offline fallback for `/`

## 9. Navigation & Layout

- [x] 9.1 Create `app/layouts/default.vue` — top navbar with links to Inici, Plans, Xat, Perfil; mobile hamburger menu
- [x] 9.2 Ensure all pages use `NuxtLink` for internal navigation (no `<a>` tags)

## 10. Validation & Polish

- [x] 10.1 Test all 4 endpoints locally with `npm run dev` and verify responses match SPEC.md § 5
- [x] 10.2 Test chatbot with empty history, non-empty history, and a user profile attached
- [x] 10.3 Test PWA installability with Chrome DevTools → Application → Manifest (no errors)
- [x] 10.4 Test responsive layout at 375px viewport width (no horizontal overflow)
- [x] 10.5 Run `npm run build` and verify `ANTHROPIC_API_KEY` is absent from `.output/public/`
