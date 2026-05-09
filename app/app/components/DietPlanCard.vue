<script setup lang="ts">
import type { DietPlan } from '~/types/index'

defineProps<{ plan: DietPlan }>()

const goalLabels: Record<string, string> = {
  lose_weight: 'Pèrdua de pes',
  maintain: 'Manteniment',
  gain_muscle: 'Guany muscular'
}

const goalColors: Record<string, string> = {
  lose_weight: 'bg-blue-100 text-blue-700',
  maintain: 'bg-green-100 text-green-700',
  gain_muscle: 'bg-orange-100 text-orange-700'
}
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
    <div class="flex items-start justify-between mb-3">
      <h3 class="font-semibold text-gray-800 text-base leading-tight">{{ plan.name }}</h3>
      <span :class="['text-xs font-medium px-2 py-1 rounded-full ml-2 shrink-0', goalColors[plan.goal]]">
        {{ goalLabels[plan.goal] }}
      </span>
    </div>

    <p class="text-gray-500 text-sm mb-4 leading-relaxed">{{ plan.description }}</p>

    <div class="text-sm font-medium text-gray-700 mb-2">
      {{ plan.caloriesPerDay }} kcal/dia
    </div>

    <!-- Macros bar -->
    <div class="space-y-1">
      <div class="flex text-xs text-gray-500 justify-between">
        <span>Proteïna {{ plan.macros.protein }}%</span>
        <span>Carbohidrats {{ plan.macros.carbs }}%</span>
        <span>Greixos {{ plan.macros.fat }}%</span>
      </div>
      <div class="flex h-2 rounded-full overflow-hidden gap-0.5">
        <div class="bg-orange-400" :style="`width: ${plan.macros.protein}%`" />
        <div class="bg-primary-400" :style="`width: ${plan.macros.carbs}%`" />
        <div class="bg-yellow-400" :style="`width: ${plan.macros.fat}%`" />
      </div>
    </div>
  </div>
</template>
