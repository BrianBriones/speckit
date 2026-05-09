import mealsData from '../../data/meals.json'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const meal = mealsData.find(m => m.id === id)

  if (!meal) {
    throw createError({ statusCode: 404, message: 'Meal not found' })
  }

  return { data: meal }
})
