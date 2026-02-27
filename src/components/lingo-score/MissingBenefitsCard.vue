<script setup lang="ts">
import type { MissingBenefit } from '@/composables/use-tier-progression'
import type { TierDefinition } from '@/const/tiers'

defineProps<{
  benefits: MissingBenefit[]
  nextTier: TierDefinition
}>()

const typeIcons: Record<string, string> = {
  spins: '🎡',
  pm: '⚡',
  shield: '🛡️',
  raffle: '🎟️',
  special: '✨',
}
</script>

<template>
  <div
    class="relative rounded-2xl overflow-hidden"
    :style="{
      border: `1px solid ${nextTier.hexColor}30`,
      boxShadow: `0 0 40px ${nextTier.hexColor}10, inset 0 0 60px ${nextTier.hexColor}06`,
    }"
  >
    <!-- Gradient background -->
    <div
      class="absolute inset-0 pointer-events-none"
      :style="{
        background: `radial-gradient(ellipse 120% 80% at 0% 0%, ${nextTier.hexColor}18 0%, transparent 60%), radial-gradient(ellipse 80% 100% at 100% 100%, ${nextTier.hexColor}0A 0%, transparent 50%), linear-gradient(180deg, color-mix(in srgb, var(--color-dark2) 92%, transparent) 0%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
      }"
    />

    <!-- Header -->
    <div class="relative px-6 pt-6 pb-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          :style="{
            background: `linear-gradient(135deg, ${nextTier.hexColor}30, ${nextTier.hexColor}10)`,
            border: `1px solid ${nextTier.hexColor}30`,
            boxShadow: `0 0 16px ${nextTier.hexColor}20`,
          }"
        >
          🔓
        </div>
        <div>
          <h4 class="text-base font-bold text-lavender">
            Unlock with <span :style="{ color: nextTier.hexColor }">{{ nextTier.name }}</span>
          </h4>
          <p class="text-xs text-purple-gray/70">
            Here's what you're missing out on
          </p>
        </div>
      </div>
      <!-- Tier glow accent -->
      <div
        class="w-2 h-2 rounded-full animate-pulse"
        :style="{
          backgroundColor: nextTier.hexColor,
          boxShadow: `0 0 12px ${nextTier.hexColor}80, 0 0 4px ${nextTier.hexColor}`,
        }"
      />
    </div>

    <!-- Benefits list -->
    <div class="relative px-6 pb-6 space-y-2">
      <div
        v-for="benefit in benefits"
        :key="benefit.label"
        class="group flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
        :style="{
          background: `linear-gradient(135deg, ${nextTier.hexColor}08, transparent 60%)`,
          border: `1px solid ${nextTier.hexColor}15`,
        }"
      >
        <!-- Icon with tier-colored ring -->
        <div
          class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-base transition-transform duration-200 group-hover:scale-110"
          :style="{
            backgroundColor: `${nextTier.hexColor}12`,
            border: `1px solid ${nextTier.hexColor}20`,
          }"
        >
          {{ typeIcons[benefit.type] || '⭐' }}
        </div>

        <!-- Label + improvement -->
        <div class="flex-1 min-w-0">
          <div class="text-sm font-semibold text-lavender">
            {{ benefit.label }}
          </div>
          <div class="text-xs text-purple-gray/70 mt-0.5">
            {{ benefit.improvement }}
          </div>
        </div>

        <!-- Current → Next comparison -->
        <div class="flex-shrink-0 flex items-center gap-2">
          <span class="text-xs text-purple-gray/50 line-through">
            {{ benefit.currentValue }}
          </span>
          <svg
            class="w-4 h-4"
            :style="{ color: `${nextTier.hexColor}60` }"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            class="text-sm font-bold"
            :style="{ color: nextTier.hexColor }"
          >
            {{ benefit.nextValue }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
