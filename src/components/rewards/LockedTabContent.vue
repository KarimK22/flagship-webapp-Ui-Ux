<script setup lang="ts">
import { useRouter } from 'vue-router'

defineProps<{
  tierName: string
  tierColor: string
  pointsAway: number
  featureDescription: string
}>()

const router = useRouter()
</script>

<template>
  <div class="container mt-12 mb-12">
    <div
      class="max-w-lg mx-auto text-center border rounded-2xl p-8"
      :style="{
        borderColor: `${tierColor}20`,
        background: `radial-gradient(120% 120% at 50% 0%, ${tierColor}08 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 50%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
      }"
    >
      <!-- Lock icon -->
      <div
        class="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
        :style="{
          backgroundColor: `${tierColor}12`,
          border: `1px solid ${tierColor}25`,
        }"
      >
        <svg
          class="w-8 h-8"
          :style="{ color: tierColor }"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <rect
            x="3"
            y="11"
            width="18"
            height="11"
            rx="2"
            ry="2"
          />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>

      <!-- Title -->
      <h3 class="text-xl font-medium text-lavender mb-2">
        Unlock {{ featureDescription }}
      </h3>

      <!-- Tier requirement -->
      <p class="text-sm text-purple-gray mb-4">
        Available at
        <span
          class="font-bold"
          :style="{ color: tierColor }"
        >{{ tierName }}</span>
        tier and above
      </p>

      <!-- Points away -->
      <p
        class="text-2xl font-bold mb-6 tabular-nums"
        :style="{ color: tierColor }"
      >
        {{ pointsAway.toLocaleString() }} pts away
      </p>

      <!-- CTA -->
      <button
        class="px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:brightness-110 cursor-pointer"
        :style="{
          backgroundColor: `${tierColor}15`,
          color: tierColor,
          border: `1px solid ${tierColor}30`,
        }"
        @click="router.push('/membership')"
      >
        See How to Reach {{ tierName }}
      </button>
    </div>
  </div>
</template>
