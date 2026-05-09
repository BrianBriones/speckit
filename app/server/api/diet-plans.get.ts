import dietPlansData from '../data/diet-plans.json'

export default defineEventHandler(() => {
  return { data: dietPlansData }
})
