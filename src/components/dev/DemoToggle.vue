<script setup lang="ts">
import { useDemoMode } from '@/composables/use-demo-mode'

const { isDemoMode, toggleDemo } = useDemoMode()
</script>

<template>
  <Teleport to="body">
    <button
      class="fixed bottom-4 right-4 z-[9999] flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer backdrop-blur-sm"
      :class="isDemoMode
        ? 'bg-[#C95CFF]/20 text-[#C95CFF] border border-[#C95CFF]/40 shadow-[0_0_20px_rgba(201,92,255,0.2)]'
        : 'bg-dark2/80 text-purple-gray/70 border border-dark3 hover:text-purple-gray hover:border-purple-gray/30'"
      type="button"
      @click="toggleDemo"
    >
      <!-- Pulsing indicator -->
      <div
        class="w-2 h-2 rounded-full transition-colors"
        :class="isDemoMode ? 'bg-[#C95CFF] animate-pulse' : 'bg-purple-gray/40'"
      />
      {{ isDemoMode ? 'Demo ON' : 'Demo Mode' }}
      <!-- Eye icon -->
      <svg
        class="w-4 h-4"
        :class="isDemoMode ? 'text-[#C95CFF]' : 'text-purple-gray/50'"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          v-if="isDemoMode"
          d="M10 4C4.5 4 2 10 2 10s2.5 6 8 6 8-6 8-6-2.5-6-8-6z"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle
          v-if="isDemoMode"
          cx="10"
          cy="10"
          r="2.5"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <template v-else>
          <path
            d="M10 4C4.5 4 2 10 2 10s2.5 6 8 6 8-6 8-6-2.5-6-8-6z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M3 17L17 3"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </template>
      </svg>
    </button>
  </Teleport>
</template>
