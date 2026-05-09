export interface UserProfile {
  id: string
  name: string
  age: number
  weight: number
  height: number
  goal: 'lose_weight' | 'maintain' | 'gain_muscle'
  dietType: 'omnivore' | 'vegetarian' | 'vegan' | 'keto'
  allergies: string[]
  createdAt: string
}

export interface MealReference {
  id: string
  name: string
}

export interface DietPlan {
  id: string
  name: string
  description: string
  goal: 'lose_weight' | 'maintain' | 'gain_muscle'
  caloriesPerDay: number
  macros: {
    protein: number
    carbs: number
    fat: number
  }
  meals: MealReference[]
}

export interface Meal {
  id: string
  name: string
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  calories: number
  ingredients: string[]
  prepTime: number
  tags: string[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface ChatSession {
  id: string
  userId?: string
  messages: ChatMessage[]
  createdAt: string
}
