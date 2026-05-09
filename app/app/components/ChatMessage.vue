<script setup lang="ts">
import type { ChatMessage } from '~/types/index'

defineProps<{ message: ChatMessage }>()
</script>

<template>
  <div :class="['flex w-full mb-3', message.role === 'user' ? 'justify-end' : 'justify-start']">
    <div
      :class="[
        'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
        message.role === 'user'
          ? 'bg-primary-600 text-white rounded-br-sm'
          : 'bg-gray-100 text-gray-800 rounded-bl-sm'
      ]"
    >
      <div class="whitespace-pre-wrap">{{ message.content }}</div>
      <div :class="['text-xs mt-1 opacity-60', message.role === 'user' ? 'text-right' : 'text-left']">
        {{ new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
      </div>
    </div>
  </div>
</template>
