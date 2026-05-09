<script setup lang="ts">
import type { DietPlan } from '~/types/index'

const { data } = await useFetch<{ data: DietPlan[] }>('/api/diet-plans')
const plans = computed(() => data.value?.data ?? [])

const activeGoal = ref<string>('all')

const goals = [
  { value: 'all', label: 'Tots' },
  { value: 'lose_weight', label: 'Pèrdua de pes' },
  { value: 'maintain', label: 'Manteniment' },
  { value: 'gain_muscle', label: 'Guany muscular' }
]

const filteredPlans = computed(() =>
  activeGoal.value === 'all'
    ? plans.value
    : plans.value.filter(p => p.goal === activeGoal.value)
)
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Plans de dieta</h1>

    <!-- Filter tabs -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="goal in goals"
        :key="goal.value"
        @click="activeGoal = goal.value"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium transition-colors',
          activeGoal === goal.value
            ? 'bg-primary-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        ]"
      >
        {{ goal.label }}
      </button>
    </div>

    <!-- Plan grid -->
    <div v-if="filteredPlans.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <DietPlanCard v-for="plan in filteredPlans" :key="plan.id" :plan="plan" />
    </div>
    <p v-else class="text-gray-500 text-sm text-center py-8">No hi ha plans per a aquest filtre.</p>
  </div>
</template>
