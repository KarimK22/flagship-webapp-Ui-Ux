<script setup lang="ts">
import { computed } from 'vue'
import { TIER_DEFINITIONS } from '@/const/tiers'
import type { TierDefinition } from '@/const/tiers'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'
import { useRouter } from 'vue-router'
import { useTierProgression } from '@/composables/use-tier-progression'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'

const router = useRouter()
const { accountAddress } = useGetMe()
const { isDemoMode } = useDemoMode()
const { currentTier, nextTier, pointsToNextTier } = useTierProgression()

const isAuthenticated = computed(() => !!accountAddress.value || isDemoMode.value)

function isCurrentTier(tier: TierDefinition): boolean {
  return isAuthenticated.value && tier.id === currentTier.value.id
}

function isNextTier(tier: TierDefinition): boolean {
  return isAuthenticated.value && !!nextTier.value && tier.id === nextTier.value.id
}

// Social proof: derive mock member counts from userShare percentages
function getMemberCount(tier: TierDefinition): string {
  const totalUsers = 15800
  const shareStr = tier.userShare.replace('~', '').replace('%', '')
  const share = parseInt(shareStr) / 100
  const count = Math.round(totalUsers * share)
  return count.toLocaleString()
}

// Get incremental gains for next tier
const nextTierGains = computed(() => {
  if (!nextTier.value) return null
  const current = currentTier.value
  const next = nextTier.value
  const gains: string[] = []
  if (next.spinsPerWeek > current.spinsPerWeek) {
    gains.push(`+${next.spinsPerWeek - current.spinsPerWeek} spins/week`)
  }
  if (next.pmBonus !== current.pmBonus && next.pmBonus !== '-') {
    gains.push(`${next.pmBonus} PM bonus`)
  }
  if (next.expiryShield !== current.expiryShield && next.expiryShield !== '-') {
    gains.push(`${next.expiryShield} shield`)
  }
  return gains
})

const tierStyles: Record<string, { hoverClass: string; glowClass: string; badgeBgClass: string; textClass: string }> = {
  explorer: {
    hoverClass: 'hover:border-tier-explorer/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-explorer)_15%,transparent)]',
    glowClass: 'bg-tier-explorer/10',
    badgeBgClass: 'bg-tier-explorer/10 border border-tier-explorer/20',
    textClass: 'text-tier-explorer',
  },
  member: {
    hoverClass: 'hover:border-tier-member/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-member)_15%,transparent)]',
    glowClass: 'bg-tier-member/10',
    badgeBgClass: 'bg-tier-member/10 border border-tier-member/20',
    textClass: 'text-tier-member',
  },
  holder: {
    hoverClass: 'hover:border-tier-holder/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-holder)_15%,transparent)]',
    glowClass: 'bg-tier-holder/10',
    badgeBgClass: 'bg-tier-holder/10 border border-tier-holder/20',
    textClass: 'text-tier-holder',
  },
  elite: {
    hoverClass: 'hover:border-tier-elite/40 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-elite)_15%,transparent)]',
    glowClass: 'bg-tier-elite/10',
    badgeBgClass: 'bg-tier-elite/10 border border-tier-elite/20',
    textClass: 'text-tier-elite',
  },
  legend: {
    hoverClass: 'hover:border-tier-legend/60 hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-tier-legend)_20%,transparent)]',
    glowClass: 'bg-tier-legend/20',
    badgeBgClass: 'bg-gradient-to-br from-tier-legend/20 to-[#FFD700]/20 border border-tier-legend/30',
    textClass: 'text-tier-legend',
  },
}

function getStyle(color: string) {
  return tierStyles[color] ?? tierStyles.explorer
}
</script>

<template>
  <section class="px-6 md:px-16 lg:px-24 py-20">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <h2 class="text-3xl md:text-4xl font-medium text-lavender text-center mb-4">
        LINGO Score Tiers
      </h2>
      <p class="text-lavender/70 text-center text-lg mb-14 max-w-2xl mx-auto">
        Your tier is based on your LINGO Score, stake amount, and lock duration
      </p>

      <!-- Tier cards -->
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        <div
          v-for="tier in TIER_DEFINITIONS"
          :key="tier.id"
          class="relative border bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl p-4 md:p-5 text-center overflow-hidden transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5"
          :class="[
            getStyle(tier.color).hoverClass,
            isCurrentTier(tier)
              ? `border-[${tier.hexColor}] shadow-[0_0_20px_${tier.hexColor}20,inset_0_0_40px_${tier.hexColor}10]`
              : 'border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)]',
          ]"
          :style="isCurrentTier(tier) ? { borderColor: `${tier.hexColor}60`, boxShadow: `0 0 20px ${tier.hexColor}20, inset 0 0 40px ${tier.hexColor}10` } : {}"
        >
          <!-- "YOU" badge for current tier -->
          <div
            v-if="isCurrentTier(tier)"
            class="absolute top-2 right-2 z-10"
          >
            <span
              class="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
              :style="{
                backgroundColor: `${tier.hexColor}20`,
                color: tier.hexColor,
                border: `1px solid ${tier.hexColor}40`,
              }"
            >
              YOU
            </span>
          </div>

          <!-- Glow effect -->
          <div
            class="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[50px] rounded-full blur-[40px] pointer-events-none"
            :class="getStyle(tier.color).glowClass"
          />

          <!-- Score range badge -->
          <div
            class="relative inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl mb-3"
            :class="getStyle(tier.color).badgeBgClass"
          >
            <span
              class="text-xs md:text-sm font-bold leading-tight text-center"
              :class="getStyle(tier.color).textClass"
            >
              {{ tier.scoreMin }}{{ tier.scoreMax === Infinity ? '+' : `–${tier.scoreMax}` }}
            </span>
          </div>

          <!-- Tier name -->
          <h3
            class="text-base md:text-lg font-medium mb-1"
            :class="getStyle(tier.color).textClass"
          >
            {{ tier.name }}
          </h3>

          <!-- Requirements -->
          <div class="space-y-0.5 mb-3">
            <p class="text-xs text-purple-gray">
              <template v-if="tier.stakeMinUsd > 0">
                Stake ${{ tier.stakeMinUsd }}+
              </template>
              <template v-else>
                No stake required
              </template>
            </p>
            <p
              v-if="tier.lockMonthsMin > 0"
              class="text-xs text-purple-gray"
            >
              {{ tier.lockMonthsMin }}mo lock required
            </p>
          </div>

          <!-- Social proof: member count -->
          <p class="text-xs text-purple-gray/60 mb-1">
            <template v-if="isAuthenticated">
              Join {{ getMemberCount(tier) }} stakers
            </template>
            <template v-else>
              {{ tier.userShare }} of users
            </template>
          </p>

          <!-- Identity tagline -->
          <p class="text-[10px] text-purple-gray/40 italic mb-3">
            {{ tier.identity }}
          </p>

          <!-- Headline stats -->
          <div class="flex flex-wrap justify-center gap-1.5">
            <span
              class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              :style="{
                backgroundColor: `${tier.hexColor}12`,
                color: tier.hexColor,
                border: `1px solid ${tier.hexColor}20`,
              }"
            >
              🎰 {{ tier.spinsPerWeek }} spins/wk
            </span>
            <span
              v-if="tier.pmBonus !== '-'"
              class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              :style="{
                backgroundColor: `${tier.hexColor}12`,
                color: tier.hexColor,
                border: `1px solid ${tier.hexColor}20`,
              }"
            >
              ⚡ {{ tier.pmBonus }} PM
            </span>
            <span
              v-if="tier.expiryShield !== '-'"
              class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              :style="{
                backgroundColor: `${tier.hexColor}12`,
                color: tier.hexColor,
                border: `1px solid ${tier.hexColor}20`,
              }"
            >
              🛡️ {{ tier.expiryShield }} shield
            </span>
          </div>

          <!-- Incremental gains callout for next tier -->
          <div
            v-if="isNextTier(tier) && nextTierGains && nextTierGains.length > 0"
            class="mt-3 pt-3 border-t border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]"
          >
            <p
              class="text-[10px] font-semibold mb-1"
              :style="{ color: tier.hexColor }"
            >
              {{ pointsToNextTier.toLocaleString() }} pts away
            </p>
            <div class="flex flex-wrap gap-1">
              <span
                v-for="gain in nextTierGains"
                :key="gain"
                class="text-[9px] px-1.5 py-0.5 rounded-full"
                :style="{
                  backgroundColor: `${tier.hexColor}12`,
                  color: tier.hexColor,
                  border: `1px solid ${tier.hexColor}20`,
                }"
              >
                {{ gain }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center mt-12">
        <GlowButton
          :color="EButtonColor.BLUE"
          class="!h-12 px-10"
          @click="router.push('/staking')"
        >
          <span class="text-base font-bold">Start Staking Now</span>
        </GlowButton>
      </div>
    </div>
  </section>
</template>
