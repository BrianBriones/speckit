<script setup lang="ts">
import { ref } from 'vue'

const isMenuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Inici' },
  { to: '/plans', label: 'Plans' },
  { to: '/chat', label: 'Xat 🤖' },
  { to: '/profile', label: 'Perfil' }
]
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Navbar -->
    <nav class="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div class="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <NuxtLink to="/" class="font-bold text-primary-600 text-lg">DietAI</NuxtLink>

        <!-- Desktop links -->
        <div class="hidden sm:flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-colors"
            active-class="bg-primary-50 text-primary-700"
          >
            {{ link.label }}
          </NuxtLink>
        </div>

        <!-- Mobile hamburger -->
        <button @click="isMenuOpen = !isMenuOpen" class="sm:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
          <svg v-if="!isMenuOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <Transition enter-active-class="transition-all duration-200" enter-from-class="opacity-0 -translate-y-2" leave-active-class="transition-all duration-200" leave-to-class="opacity-0 -translate-y-2">
        <div v-if="isMenuOpen" class="sm:hidden border-t border-gray-100 bg-white px-4 py-2">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            @click="isMenuOpen = false"
            class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            active-class="bg-primary-50 text-primary-700"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
      </Transition>
    </nav>

    <!-- Page content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="text-center text-xs text-gray-400 py-4 border-t border-gray-100">
      DietAI © 2026 — Assistit per IA
    </footer>
  </div>
</template>
