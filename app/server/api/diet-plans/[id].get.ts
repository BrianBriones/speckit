import dietPlansData from '../../data/diet-plans.json'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const plan = dietPlansData.find(p => p.id === id)

  if (!plan) {
    throw createError({ statusCode: 404, message: 'Diet plan not found' })
  }

  return { data: plan }
})
