import type { UserProfile } from '~/app/types'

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

export default defineEventHandler(async (event) => {
  if (event.method === 'GET') {
    return { data: defaultProfile }
  }

  if (event.method === 'PUT') {
    const body = await readBody(event)

    if (!body?.goal || !body?.dietType) {
      throw createError({ statusCode: 400, message: 'Invalid profile data' })
    }

    const profile: UserProfile = {
      ...defaultProfile,
      ...body,
      createdAt: body.createdAt ?? new Date().toISOString()
    }

    return { data: profile }
  }

  throw createError({ statusCode: 405, message: 'Method not allowed' })
})
