<script setup lang="ts">
import type { DietPlan } from '~/types/index'

const { data } = await useFetch<{ data: DietPlan[] }>('/api/diet-plans')
const featuredPlans = computed(() => data.value?.data.slice(0, 3) ?? [])
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
      <div class="max-w-2xl mx-auto text-center">
        <h1 class="text-3xl sm:text-4xl font-bold mb-4">Menja bé. Viu millor.</h1>
        <p class="text-primary-100 text-lg mb-8">
          DietAI combina plans de dieta personalitzats amb un assistent d'intel·ligència artificial que t'ajuda a assolir els teus objectius nutricionals.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <NuxtLink to="/chat" class="bg-white text-primary-700 font-semibold px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors text-center">
            Parla amb DietBot 🤖
          </NuxtLink>
          <NuxtLink to="/plans" class="border border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors text-center">
            Veure plans de dieta
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-12 px-4 bg-gray-50">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-2xl font-bold text-gray-800 text-center mb-8">Per què DietAI?</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl p-5 shadow-sm text-center">
            <div class="text-3xl mb-3">🤖</div>
            <h3 class="font-semibold text-gray-800 mb-1">Chatbot nutricional</h3>
            <p class="text-sm text-gray-500">Respostes personalitzades sobre menjars, calories i receptes en temps real.</p>
          </div>
          <div class="bg-white rounded-2xl p-5 shadow-sm text-center">
            <div class="text-3xl mb-3">📋</div>
            <h3 class="font-semibold text-gray-800 mb-1">Plans de dieta</h3>
            <p class="text-sm text-gray-500">Plans professionals per a pèrdua de pes, manteniment o guany muscular.</p>
          </div>
          <div class="bg-white rounded-2xl p-5 shadow-sm text-center">
            <div class="text-3xl mb-3">📱</div>
            <h3 class="font-semibold text-gray-800 mb-1">PWA instal·lable</h3>
            <p class="text-sm text-gray-500">Instal·la l'app al teu mòbil i accedeix-hi sense connexió.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured plans -->
    <section class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Plans destacats</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <DietPlanCard v-for="plan in featuredPlans" :key="plan.id" :plan="plan" />
        </div>
        <div class="text-center mt-6">
          <NuxtLink to="/plans" class="text-primary-600 font-medium hover:text-primary-700 text-sm">
            Veure tots els plans →
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
