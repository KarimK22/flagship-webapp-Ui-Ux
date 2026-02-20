<template>
  <section class="px-6 md:px-16 lg:px-24 py-20">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <h2 class="text-3xl md:text-4xl font-medium text-lavender text-center mb-4">
        The More You Stake,<br>The More You Win
      </h2>
      <p class="text-lavender/70 text-center text-lg mb-14 max-w-xl mx-auto">
        Higher tiers unlock bigger multipliers on all your rewards
      </p>

      <!-- Tier cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div
          v-for="tier in tiers"
          :key="tier.name"
          class="relative border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl p-5 md:p-6 text-center overflow-hidden transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5"
          :class="tier.hoverClass"
        >
          <!-- Glow effect -->
          <div
            class="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[60px] rounded-full blur-[40px] pointer-events-none"
            :class="tier.glowClass"
          />

          <!-- Multiplier badge -->
          <div
            class="relative inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl mb-4"
            :class="tier.badgeBgClass"
          >
            <span
              class="text-2xl md:text-3xl font-bold"
              :class="tier.textClass"
            >
              {{ tier.multiplier }}
            </span>
          </div>

          <!-- Tier name -->
          <h3
            class="text-lg md:text-xl font-medium mb-2"
            :class="tier.textClass"
          >
            {{ tier.name }}
          </h3>

          <!-- Stake requirement -->
          <p class="text-sm text-purple-gray mb-4">
            Stake {{ tier.stakeMin }}
          </p>

          <!-- Benefits -->
          <ul class="space-y-2 text-left">
            <li
              v-for="benefit in tier.benefits"
              :key="benefit"
              class="flex items-start gap-2 text-sm text-lavender/70"
            >
              <svg
                class="w-4 h-4 flex-shrink-0 mt-0.5"
                :class="tier.checkClass"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 8L7 11L12 5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center mt-12">
        <GlowButton
          :color="EButtonColor.BLUE"
          class="!h-12 px-10"
        >
          <span class="text-base font-bold">Start Staking Now</span>
        </GlowButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'

const tiers = [
  {
    name: 'Bronze',
    multiplier: '1x',
    stakeMin: '$500+',
    hoverClass: 'hover:border-tier-bronze/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-bronze)_15%,transparent)]',
    glowClass: 'bg-tier-bronze/10',
    badgeBgClass: 'bg-tier-bronze/10 border border-tier-bronze/20',
    textClass: 'text-tier-bronze',
    checkClass: 'text-tier-bronze',
    benefits: ['1 daily spin', '1x raffle entries', 'Basic rewards'],
  },
  {
    name: 'Silver',
    multiplier: '2x',
    stakeMin: '$2,500+',
    hoverClass: 'hover:border-tier-silver/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-silver)_15%,transparent)]',
    glowClass: 'bg-tier-silver/10',
    badgeBgClass: 'bg-tier-silver/10 border border-tier-silver/20',
    textClass: 'text-tier-silver',
    checkClass: 'text-tier-silver',
    benefits: ['2 daily spins', '2x raffle entries', 'Boosted rewards'],
  },
  {
    name: 'Gold',
    multiplier: '3x',
    stakeMin: '$10,000+',
    hoverClass: 'hover:border-tier-gold/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-gold)_15%,transparent)]',
    glowClass: 'bg-tier-gold/10',
    badgeBgClass: 'bg-tier-gold/10 border border-tier-gold/20',
    textClass: 'text-tier-gold',
    checkClass: 'text-tier-gold',
    benefits: ['3 daily spins', '3x raffle entries', 'Premium prizes'],
  },
  {
    name: 'Diamond',
    multiplier: '5x',
    stakeMin: '$50,000+',
    hoverClass: 'hover:border-tier-diamond/60 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-diamond)_20%,transparent)]',
    glowClass: 'bg-tier-diamond/20',
    badgeBgClass: 'bg-gradient-to-br from-tier-diamond/20 to-[#C4B5FD]/20 border border-tier-diamond/30',
    textClass: 'text-tier-diamond',
    checkClass: 'text-tier-diamond',
    benefits: ['5 daily spins', '5x raffle entries', 'Exclusive prizes'],
  },
]
</script>
