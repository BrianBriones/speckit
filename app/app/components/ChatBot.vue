<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { useChat } from '~/composables/useChat'
import { useProfile } from '~/composables/useProfile'

const { messages, isLoading, error, sendMessage } = useChat()
const { profile, hasProfile } = useProfile()

const inputText = ref('')
const messagesContainer = ref<HTMLElement | null>(null)

async function handleSend() {
  const text = inputText.value.trim()
  if (!text || isLoading.value) return
  inputText.value = ''
  await sendMessage(text, hasProfile() ? profile.value : null)
  await nextTick()
  scrollToBottom()
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

function scrollToBottom() {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

onMounted(() => scrollToBottom())
</script>

<template>
  <div class="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100">
    <!-- Messages area -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-1">
      <div v-if="messages.length === 0" class="flex flex-col items-center justify-center h-full text-center text-gray-400 py-12">
        <div class="text-4xl mb-3">🥗</div>
        <p class="font-medium text-gray-500">Hola! Soc DietBot.</p>
        <p class="text-sm mt-1">Pregunta'm sobre nutrició, receptes o dietes.</p>
      </div>
      <ChatMessage v-for="msg in messages" :key="msg.id" :message="msg" />
      <div v-if="isLoading" class="flex justify-start mb-3">
        <div class="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
          <div class="flex gap-1">
            <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms" />
            <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms" />
            <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms" />
          </div>
        </div>
      </div>
    </div>

    <!-- Error -->
    <div v-if="error" class="px-4 py-2 bg-red-50 text-red-600 text-sm border-t border-red-100">
      {{ error }}
    </div>

    <!-- Input -->
    <div class="p-3 border-t border-gray-100">
      <div class="flex gap-2 items-end">
        <textarea
          v-model="inputText"
          @keydown="handleKeydown"
          placeholder="Escriu el teu missatge..."
          rows="1"
          class="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <button
          @click="handleSend"
          :disabled="!inputText.trim() || isLoading"
          class="bg-primary-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Enviar
        </button>
      </div>
    </div>
  </div>
</template>
