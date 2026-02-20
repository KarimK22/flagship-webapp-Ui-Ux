<template>
  <section class="relative pt-12 pb-16 overflow-hidden">
    <div class="container">
      <div class="flex flex-col items-center text-center">
        <!-- GlowText headline — same pattern as StakingLevel -->
        <GlowText
          class="text-[40px] leading-8 tracking-[-2px] max-w-[500px] !font-normal mb-6"
          text="Stake, Spin & Win Real Prizes"
          variant="mixed"
        />

        <p class="text-purple-gray text-lg -tracking-[0.6px] mb-8 max-w-md">
          Stake your LINGO tokens, earn daily spins, and win real-world prizes
          from iPhones to Rolexes.
        </p>

        <!-- CTA — same pattern as StakingLevel (GlowButton BLUE) -->
        <div class="flex items-center gap-3 mb-10">
          <GlowButton
            :color="EButtonColor.BLUE"
            class="w-[158px]"
            @click="$emit('stake')"
          >
            <span class="tracking-[-0.42px]">Start Staking</span>
          </GlowButton>
          <!-- Back-button style from WheelsOverview -->
          <button
            class="inline-flex h-10 items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-dark3)_80%,transparent)] bg-[color-mix(in_srgb,var(--color-dark3)_70%,transparent)] px-4 text-sm font-semibold text-[color-mix(in_srgb,var(--color-lavender)_80%,transparent)] transition-[border-color,color] duration-200 hover:border-[color-mix(in_srgb,var(--color-lavender)_60%,transparent)] hover:text-lavender cursor-pointer"
            @click="$emit('learn-more')"
          >
            How does it work?
          </button>
        </div>

        <!-- Stats row — same card pattern as HoldingCards -->
        <div class="flex gap-2 w-full flex-wrap justify-center md:flex-nowrap">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            :style="{ backgroundImage: `url(${holdingBg})` }"
            :class="bgPositions[index]"
            class="flex flex-col gap-2 overflow-hidden rounded-2xl p-4 h-36 relative justify-between w-[238px] min-w-[238px]"
          >
            <h2 class="font-semibold text-lavender leading-6 tracking-wide">
              {{ stat.label }}
            </h2>
            <h1 class="text-purple text-5.5xl tracking-[-4.48px] leading-14">
              {{ stat.value }}
            </h1>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import GlowText from '@/components/glow-text/GlowText.vue'
import { EButtonColor } from '@/types/shared/button'
import holdingBg from '@/assets/images/staking/holding-cards-bg.png'

defineEmits<{
  stake: []
  'learn-more': []
}>()

const stats = [
  { label: 'Active Stakers', value: '15,950+' },
  { label: 'Prizes Awarded', value: '$127K+' },
  { label: 'Total Staked', value: '$2.4M+' },
]

const bgPositions = ['bg-cover bg-left', 'bg-cover bg-center', 'bg-cover bg-right']
</script>
