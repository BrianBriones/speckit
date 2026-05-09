import mealsData from '../data/meals.json'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  let meals = [...mealsData]

  if (query.category) {
    meals = meals.filter(m => m.category === query.category)
  }

  if (query.tags) {
    const tag = String(query.tags)
    meals = meals.filter(m => m.tags.includes(tag))
  }

  return { data: meals }
})
