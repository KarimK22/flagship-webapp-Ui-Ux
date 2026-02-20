<template>
  <div class="flex-shrink-0 w-[220px] md:w-[240px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl overflow-hidden flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--color-lavender)_50%,transparent)] hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-lavender)_20%,transparent),0_12px_30px_color-mix(in_srgb,var(--color-dark1)_40%,transparent)]">
    <!-- Top badges -->
    <div class="flex items-center justify-between px-4 pt-4 pb-2">
      <span class="bg-green1/80 text-lavender text-[11px] font-bold rounded-[80px] px-2.5 py-0.5">
        {{ raffle.entries }} Entries
      </span>
      <span class="text-[11px] text-purple-gray font-medium">
        {{ raffle.daysLeft }} Days Left
      </span>
    </div>

    <!-- Prize name & price -->
    <div class="px-4 mb-2">
      <h4 class="text-lg font-medium text-lavender leading-tight">{{ raffle.name }}</h4>
      <p class="text-sm text-purple-gray">${{ raffle.price.toLocaleString() }}</p>
    </div>

    <!-- Image -->
    <div class="flex-1 flex items-center justify-center px-4 py-4 min-h-[140px]">
      <img
        v-if="raffle.imageUrl"
        :src="raffle.imageUrl"
        :alt="raffle.name"
        class="max-w-full max-h-[130px] object-contain"
      >
      <div
        v-else
        class="w-24 h-24 rounded-xl bg-dark3 flex items-center justify-center text-3xl"
      >
        🎁
      </div>
    </div>

    <!-- Enter Button -->
    <div class="px-4 pb-4">
      <GlowButton
        :color="EButtonColor.BLUE"
        class="w-full !rounded-full !py-2.5"
      >
        <span class="text-sm font-semibold flex items-center gap-2">
          Enter for
          <span class="inline-flex items-center gap-1">
            <svg
              width="14"
              height="14"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M6 1L7.5 4.5L11 6L7.5 7.5L6 11L4.5 7.5L1 6L4.5 4.5L6 1Z"
                fill="white"
              />
            </svg>
            {{ raffle.powermilesCost }} Powermiles
          </span>
        </span>
      </GlowButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'

defineProps<{
  raffle: {
    id: string
    name: string
    price: number
    entries: number
    daysLeft: number
    powermilesCost: number
    imageUrl?: string
  }
}>()
</script>
