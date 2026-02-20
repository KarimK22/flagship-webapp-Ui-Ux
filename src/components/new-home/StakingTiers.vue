<template>
  <section class="py-10">
    <div class="container">
      <!-- Header -->
      <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px] mb-4">
        Staking Tiers
      </h1>
      <p class="text-lavender/70 text-base mb-8">
        Higher tiers unlock bigger multipliers on all your rewards
      </p>

      <!-- Tier cards — same card pattern as WheelsOverview -->
      <div class="space-y-4">
        <button
          v-for="tier in tiers"
          :key="tier.name"
          class="flex w-full items-center justify-between gap-4 rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-7 text-left text-inherit shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--color-lavender)_50%,transparent)] hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-lavender)_20%,transparent),0_12px_30px_color-mix(in_srgb,var(--color-dark1)_40%,transparent)] cursor-pointer"
          type="button"
        >
          <div class="flex items-center gap-4">
            <!-- Tier multiplier badge — sosiska style -->
            <span
              class="inline-flex backdrop-blur-[2px] px-3 py-1 rounded-[80px] h-10 min-w-[47px] text-xl leading-8 -tracking-[1px] items-center justify-center"
              :class="tier.badgeClass"
            >
              <span class="mx-auto font-normal">{{ tier.multiplier }}</span>
            </span>
            <div>
              <div class="text-2xl sm:text-3xl font-medium" :class="tier.nameClass">
                {{ tier.name }}
              </div>
              <div class="mt-1 text-lavender/70 text-base">
                Stake {{ tier.stakeMin }} · {{ tier.benefits }}
              </div>
            </div>
          </div>
          <svg
            class="shrink-0 text-[color-mix(in_srgb,var(--color-lavender)_60%,transparent)]"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <!-- CTA -->
      <div class="flex justify-center mt-8">
        <GlowButton
          :color="EButtonColor.BLUE"
          class="w-[200px]"
        >
          <span class="tracking-[-0.42px]">Start Staking Now</span>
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
    badgeClass: 'bg-tier-bronze/20 text-tier-bronze border border-tier-bronze/30',
    nameClass: 'text-tier-bronze',
    benefits: '1 daily spin · 1x raffle entries · Basic rewards',
  },
  {
    name: 'Silver',
    multiplier: '2x',
    stakeMin: '$2,500+',
    badgeClass: 'bg-tier-silver/20 text-tier-silver border border-tier-silver/30',
    nameClass: 'text-tier-silver',
    benefits: '2 daily spins · 2x raffle entries · Boosted rewards',
  },
  {
    name: 'Gold',
    multiplier: '3x',
    stakeMin: '$10,000+',
    badgeClass: 'bg-tier-gold/20 text-tier-gold border border-tier-gold/30',
    nameClass: 'text-tier-gold',
    benefits: '3 daily spins · 3x raffle entries · Premium prizes',
  },
  {
    name: 'Diamond',
    multiplier: '5x',
    stakeMin: '$50,000+',
    badgeClass: 'bg-tier-diamond/20 text-tier-diamond border border-tier-diamond/30',
    nameClass: 'text-tier-diamond',
    benefits: '5 daily spins · 5x raffle entries · Exclusive prizes',
  },
]
</script>
