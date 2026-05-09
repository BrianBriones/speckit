import { ref } from 'vue'
import type { UserProfile } from '~/types/index'

const STORAGE_KEY = 'dietai_profile'

const defaultProfile: UserProfile = {
  id: '',
  name: '',
  age: 0,
  weight: 0,
  height: 0,
  goal: 'maintain',
  dietType: 'omnivore',
  allergies: [],
  createdAt: new Date().toISOString()
}

function loadFromStorage(): UserProfile {
  if (!process.client) return { ...defaultProfile }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { ...defaultProfile }
  } catch {
    return { ...defaultProfile }
  }
}

const profile = ref<UserProfile>(loadFromStorage())

export function useProfile() {
  function saveProfile(data: Partial<UserProfile>) {
    profile.value = {
      ...profile.value,
      ...data,
      id: profile.value.id || crypto.randomUUID(),
      createdAt: profile.value.createdAt || new Date().toISOString()
    }
    if (process.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile.value))
    }
  }

  function hasProfile(): boolean {
    return Boolean(profile.value.name || profile.value.weight)
  }

  return { profile, saveProfile, hasProfile }
}
