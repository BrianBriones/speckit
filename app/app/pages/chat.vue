<script setup lang="ts">
import { useProfile } from '~/composables/useProfile'

const { profile, hasProfile } = useProfile()

const goalLabels: Record<string, string> = {
  lose_weight: 'Pèrdua de pes',
  maintain: 'Manteniment',
  gain_muscle: 'Guany muscular'
}
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-4rem)]">
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-xl font-bold text-gray-800">DietBot 🤖</h1>
      <NuxtLink v-if="!hasProfile()" to="/profile" class="text-xs text-primary-600 hover:underline">
        Configura el teu perfil
      </NuxtLink>
      <div v-else class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
        Perfil: {{ goalLabels[profile.goal] }}
      </div>
    </div>
    <div class="flex-1 min-h-0">
      <ChatBot class="h-full" />
    </div>
  </div>
</template>
