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
    class="rounded-2xl border border-[color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)] overflow-hidden"
    :style="{
      background: `radial-gradient(120% 120% at 100% 0%, ${nextTier.hexColor}12 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 50%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
    }"
  >
    <!-- Header -->
    <div class="px-5 pt-5 pb-4 flex items-center gap-3">
      <div
        class="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
        :style="{
          backgroundColor: `${nextTier.hexColor}20`,
        }"
      >
        🔒
      </div>
      <div>
        <h4 class="text-sm font-semibold text-lavender">
          Unlock with <span :style="{ color: nextTier.hexColor }">{{ nextTier.name }}</span>
        </h4>
        <p class="text-xs text-purple-gray">
          Here's what you're missing out on
        </p>
      </div>
    </div>

    <!-- Benefits list -->
    <div class="px-5 pb-5 space-y-2.5">
      <div
        v-for="benefit in benefits"
        :key="benefit.label"
        class="flex items-center gap-3 p-3 rounded-xl bg-[color-mix(in_srgb,var(--color-dark2)_80%,transparent)] border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]"
      >
        <!-- Icon -->
        <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-dark3/50 flex items-center justify-center text-sm">
          {{ typeIcons[benefit.type] || '⭐' }}
        </div>

        <!-- Label + improvement -->
        <div class="flex-1 min-w-0">
          <div class="text-xs font-medium text-lavender">
            {{ benefit.label }}
          </div>
          <div class="text-[11px] text-purple-gray mt-0.5">
            {{ benefit.improvement }}
          </div>
        </div>

        <!-- Current → Next comparison -->
        <div class="flex-shrink-0 flex items-center gap-1.5 text-right">
          <span class="text-xs text-purple-gray/60 line-through">
            {{ benefit.currentValue }}
          </span>
          <svg
            class="w-3 h-3 text-purple-gray/40"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M2 6h8M7 3l3 3-3 3"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            class="text-xs font-semibold"
            :style="{ color: nextTier.hexColor }"
          >
            {{ benefit.nextValue }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
