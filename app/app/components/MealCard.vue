<script setup lang="ts">
import type { Meal } from '~/types/index'

defineProps<{ meal: Meal }>()

const categoryIcons: Record<string, string> = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍎'
}

const categoryLabels: Record<string, string> = {
  breakfast: 'Esmorzar',
  lunch: 'Dinar',
  dinner: 'Sopar',
  snack: 'Berenar'
}
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
    <div class="flex items-center gap-2 mb-2">
      <span class="text-lg">{{ categoryIcons[meal.category] }}</span>
      <span class="text-xs font-medium text-gray-500">{{ categoryLabels[meal.category] }}</span>
    </div>

    <h3 class="font-semibold text-gray-800 text-sm mb-1">{{ meal.name }}</h3>

    <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
      <span>🔥 {{ meal.calories }} kcal</span>
      <span>⏱ {{ meal.prepTime }} min</span>
    </div>

    <div class="flex flex-wrap gap-1">
      <span
        v-for="tag in meal.tags"
        :key="tag"
        class="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>
