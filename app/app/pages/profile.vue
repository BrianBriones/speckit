<script setup lang="ts">
import { reactive } from 'vue'
import { useProfile } from '~/composables/useProfile'

const { profile, saveProfile } = useProfile()

const form = reactive({
  name: profile.value.name,
  age: profile.value.age,
  weight: profile.value.weight,
  height: profile.value.height,
  goal: profile.value.goal,
  dietType: profile.value.dietType,
  allergiesInput: profile.value.allergies.join(', ')
})

const saved = ref(false)

function handleSubmit() {
  const allergies = form.allergiesInput
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)

  saveProfile({
    name: form.name,
    age: Number(form.age),
    weight: Number(form.weight),
    height: Number(form.height),
    goal: form.goal,
    dietType: form.dietType,
    allergies
  })

  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <div class="max-w-lg mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">El meu perfil</h1>

    <form @submit.prevent="handleSubmit" class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
        <input v-model="form.name" type="text" placeholder="El teu nom"
          class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
      </div>

      <div class="grid grid-cols-3 gap-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Edat</label>
          <input v-model="form.age" type="number" min="10" max="100" placeholder="25"
            class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Pes (kg)</label>
          <input v-model="form.weight" type="number" min="30" max="250" placeholder="70"
            class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Alçada (cm)</label>
          <input v-model="form.height" type="number" min="100" max="250" placeholder="170"
            class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Objectiu</label>
        <select v-model="form.goal"
          class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="lose_weight">Perdre pes</option>
          <option value="maintain">Mantenir el pes</option>
          <option value="gain_muscle">Guanyar massa muscular</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Tipus de dieta</label>
        <select v-model="form.dietType"
          class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="omnivore">Omnívora</option>
          <option value="vegetarian">Vegetariana</option>
          <option value="vegan">Vegana</option>
          <option value="keto">Cetogènica (keto)</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Al·lèrgies / intoleràncies</label>
        <input v-model="form.allergiesInput" type="text" placeholder="gluten, lactosa, fruits secs..."
          class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <p class="text-xs text-gray-400 mt-1">Separa per comes</p>
      </div>

      <button type="submit"
        class="w-full bg-primary-600 text-white font-semibold py-3 rounded-xl hover:bg-primary-700 transition-colors">
        Desar perfil
      </button>

      <Transition enter-active-class="transition-opacity duration-300" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-300" leave-to-class="opacity-0">
        <p v-if="saved" class="text-center text-sm text-primary-600 font-medium">
          Perfil desat correctament ✓
        </p>
      </Transition>
    </form>
  </div>
</template>
