<script setup lang="ts">
import type { RaffleTypeDefinition } from '@/types/raffle-types'

defineProps<{
  definition: RaffleTypeDefinition
  activeCount: number
  isEligible: boolean
  requiredTierName?: string
  requiredTierColor?: string
  pointsToUnlock?: number
}>()

defineEmits<{
  (e: 'enter'): void
  (e: 'viewDetails'): void
}>()

const frequencyLabel: Record<string, string> = {
  weekly: 'Weekly',
  monthly: 'Monthly',
  quarterly: 'Quarterly',
}
</script>

<template>
  <div
    class="relative border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] rounded-2xl p-5 overflow-hidden transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 cursor-pointer"
    :class="isEligible
      ? 'hover:border-opacity-60 hover:shadow-[inset_0_0_40px_rgba(255,255,255,0.03)]'
      : 'opacity-70'"
    @click="$emit('viewDetails')"
  >
    <!-- Accent top border -->
    <div
      class="absolute top-0 left-0 right-0 h-0.5"
      :style="{ backgroundColor: definition.color }"
    />

    <!-- Glow -->
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-[80px] h-[40px] rounded-full blur-[30px] pointer-events-none opacity-20"
      :style="{ backgroundColor: definition.color }"
    />

    <!-- Frequency badge -->
    <div class="flex items-center justify-between mb-3">
      <span
        class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
        :style="{
          color: definition.color,
          backgroundColor: `${definition.color}15`,
          border: `1px solid ${definition.color}30`,
        }"
      >
        {{ frequencyLabel[definition.frequency] || definition.frequency }}
      </span>
      <span
        v-if="activeCount > 0"
        class="text-[10px] text-green1 font-medium"
      >
        {{ activeCount }} active
      </span>
    </div>

    <!-- Name -->
    <h4
      class="text-base font-semibold mb-1"
      :style="{ color: definition.color }"
    >
      {{ definition.name }}
    </h4>

    <!-- Description -->
    <p class="text-xs text-purple-gray/80 mb-3 line-clamp-2">
      {{ definition.description }}
    </p>

    <!-- Entry info -->
    <div class="flex items-center justify-between text-xs">
      <span class="text-purple-gray">
        {{ definition.pmCost }}
      </span>
      <span class="text-purple-gray/60">
        {{ definition.eligibility }}
      </span>
    </div>

    <!-- Auto-entry badge -->
    <div
      v-if="definition.autoEntry"
      class="mt-3 text-center"
    >
      <span class="text-[10px] px-2 py-0.5 rounded-full bg-dark3 text-purple-gray border border-dark3">
        Auto-entry — no action needed
      </span>
    </div>

    <!-- Rich locked overlay with FOMO -->
    <div
      v-if="!isEligible"
      class="absolute inset-0 flex items-center justify-center bg-dark1/70 backdrop-blur-[2px] rounded-2xl"
    >
      <div class="text-center px-4">
        <!-- Lock icon -->
        <div
          class="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center"
          :style="{
            backgroundColor: requiredTierColor ? `${requiredTierColor}15` : 'var(--color-dark3)',
            border: requiredTierColor ? `1px solid ${requiredTierColor}30` : '1px solid var(--color-dark3)',
          }"
        >
          <svg
            class="w-5 h-5"
            :style="{ color: requiredTierColor || 'var(--color-purple-gray)' }"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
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

        <!-- Raffle name hint -->
        <p class="text-xs text-lavender/80 font-medium mb-1">
          {{ definition.name }}
        </p>

        <!-- Tier requirement -->
        <p
          v-if="requiredTierName"
          class="text-[11px] font-semibold mb-1"
          :style="{ color: requiredTierColor || 'var(--color-purple-gray)' }"
        >
          Available at {{ requiredTierName }}
        </p>

        <!-- Points away -->
        <p
          v-if="pointsToUnlock && pointsToUnlock > 0"
          class="text-[10px] text-purple-gray/70 mb-2"
        >
          {{ pointsToUnlock.toLocaleString() }} pts away
        </p>

        <!-- Upgrade CTA -->
        <span
          class="text-[10px] font-semibold"
          :style="{ color: requiredTierColor || 'var(--color-purple-gray)' }"
        >
          Upgrade &rarr;
        </span>
      </div>
    </div>
  </div>
</template>
