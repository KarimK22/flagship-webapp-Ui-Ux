<template>
  <section class="py-10">
    <div class="container">
      <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px] mb-4">
        Dream Reward
      </h1>
      <p class="text-lavender/70 text-base mb-8">
        Compete for the ultimate prize
      </p>

      <!-- Card — same pattern as WheelsOverview -->
      <div class="rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-7 shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]">
        <div class="flex flex-col md:flex-row items-center gap-6">
          <!-- Left: Title & Info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-2">
              <span class="bg-purple-gray text-lavender text-sm leading-6 font-semibold rounded-[80px] px-2 whitespace-nowrap">
                Dream Reward
              </span>
              <span class="text-purple-gray text-sm -tracking-[0.6px]">${{ value.toLocaleString() }}</span>
            </div>
            <h3 class="text-3xl font-medium text-lavender leading-tight -tracking-[1.28px]">
              {{ title }}
            </h3>
            <!-- Countdown — same badge style -->
            <div class="flex items-center gap-2 mt-4">
              <span class="text-sm text-purple-gray -tracking-[0.6px]">Drawing in</span>
              <span class="bg-purple-gray text-lavender text-sm leading-6 font-semibold rounded-[80px] px-2">{{ daysLeft }}d {{ hoursLeft }}h</span>
            </div>
          </div>

          <!-- Right: Score Ring -->
          <div class="flex flex-col items-center flex-shrink-0">
            <div class="relative w-[120px] h-[120px]">
              <svg
                viewBox="0 0 120 120"
                class="w-full h-full -rotate-90"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--color-dark3)"
                  stroke-width="6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--color-sosiska)"
                  stroke-width="6"
                  stroke-linecap="round"
                  :stroke-dasharray="circumference"
                  :stroke-dashoffset="circumference - (circumference * progress)"
                />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="text-2xl font-medium text-lavender -tracking-[1px]">{{ score.toLocaleString() }}</span>
                <span class="text-[10px] text-purple-gray leading-tight">Your Dream Score</span>
              </div>
            </div>
            <GlowButton
              :color="EButtonColor.BLUE"
              class="mt-3 w-[100px]"
            >
              <span class="tracking-[-0.42px] text-sm">Boost!</span>
            </GlowButton>
            <p class="text-xs text-purple-gray mt-2">
              #{{ rank }} place of {{ totalParticipants }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'

const props = defineProps<{
  title: string
  value: number
  score: number
  maxScore: number
  rank: number
  totalParticipants: number
  daysLeft: number
  hoursLeft: number
  imageUrl?: string
}>()

const circumference = 2 * Math.PI * 52
const progress = computed(() => Math.min(props.score / props.maxScore, 1))
</script>
