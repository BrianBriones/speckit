import OpenAI from 'openai'
import type { UserProfile } from '~/types/index'

interface ChatRequestBody {
  message: string
  history?: { role: 'user' | 'assistant'; content: string }[]
  userProfile?: UserProfile | null
}

function buildSystemPrompt(userProfile?: UserProfile | null): string {
  let prompt = `Ets DietBot, un assistent nutricional amable i expert.
El teu objectiu és ajudar l'usuari a millorar la seva alimentació.
Sempre dones respostes concretes, breus i accionables.
No fas diagnòstics mèdics. Si l'usuari té problemes de salut, recomanes consultar un professional.
Respon sempre en l'idioma en el qual et parla l'usuari.
Quan sigui rellevant, acaba la resposta amb 2-3 suggeriments concrets en una llista.`

  if (userProfile?.goal) {
    const goalMap: Record<string, string> = {
      lose_weight: 'perdre pes',
      maintain: 'mantenir el pes',
      gain_muscle: 'guanyar massa muscular'
    }
    const dietMap: Record<string, string> = {
      omnivore: 'omnívora',
      vegetarian: 'vegetariana',
      vegan: 'vegana',
      keto: 'cetogènica'
    }

    prompt += `\n\nL'usuari té el següent perfil:
- Objectiu: ${goalMap[userProfile.goal]}
- Tipus de dieta: ${dietMap[userProfile.dietType]}
- Al·lèrgies/intoleràncies: ${userProfile.allergies.length > 0 ? userProfile.allergies.join(', ') : 'cap'}
Adapta les teves respostes a aquest perfil.`
  }

  return prompt
}

async function callWithRetry(
  client: OpenAI,
  messages: OpenAI.ChatCompletionMessageParam[],
  retries = 3
): Promise<string> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await client.chat.completions.create({
        model: 'google/gemma-4-31b-it:free',
        messages
      })
      return response.choices[0]?.message?.content ?? ''
    } catch (err: unknown) {
      const isRateLimit = err instanceof Error && err.message.includes('429')
      if (isRateLimit && attempt < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, (attempt + 1) * 8000))
        continue
      }
      throw err
    }
  }
  return ''
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ChatRequestBody>(event)

  if (!body?.message) {
    throw createError({ statusCode: 400, message: 'message field is required' })
  }

  const config = useRuntimeConfig()

  const client = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: config.openrouterApiKey as string
  })

  const history = (body.history ?? []).slice(-20)

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    { role: 'system', content: buildSystemPrompt(body.userProfile) },
    ...history.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })),
    { role: 'user', content: body.message }
  ]

  const replyText = await callWithRetry(client, messages)

  const suggestionMatch = replyText.match(/[-•]\s(.+)/g)
  const suggestions = suggestionMatch
    ? suggestionMatch.slice(0, 3).map(s => s.replace(/^[-•]\s/, ''))
    : undefined

  return { reply: replyText, suggestions }
})
