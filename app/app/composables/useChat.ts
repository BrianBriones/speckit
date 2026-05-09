import { ref } from 'vue'
import type { ChatMessage } from '~/types/index'

export function useChat() {
  const messages = ref<ChatMessage[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function sendMessage(text: string, userProfile?: object | null) {
    if (!text.trim()) return

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toISOString()
    }
    messages.value.push(userMsg)
    isLoading.value = true
    error.value = null

    try {
      const history = messages.value
        .slice(0, -1)
        .map(m => ({ role: m.role, content: m.content }))

      const data = await $fetch<{ reply: string; suggestions?: string[] }>('/api/chat', {
        method: 'POST',
        body: { message: text.trim(), history, userProfile: userProfile ?? null }
      })

      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString()
      }
      messages.value.push(assistantMsg)
    } catch (e: unknown) {
      error.value = 'No s\'ha pogut obtenir resposta. Torna-ho a intentar.'
    } finally {
      isLoading.value = false
    }
  }

  function clearMessages() {
    messages.value = []
    error.value = null
  }

  return { messages, isLoading, error, sendMessage, clearMessages }
}
