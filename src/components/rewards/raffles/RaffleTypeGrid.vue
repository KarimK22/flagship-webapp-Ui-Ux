<script setup lang="ts">
import { computed } from 'vue'
import { useMockRaffles } from '@/composables/use-mock-raffles'
import { RAFFLE_TYPE_DEFINITIONS } from '@/types/raffle-types'
import { useTierProgression } from '@/composables/use-tier-progression'
import { TIER_DEFINITIONS } from '@/const/tiers'
import RaffleTypeCard from './RaffleTypeCard.vue'

const { getActiveCountForType } = useMockRaffles()
const { stakeUsd, nextTier, pointsToNextTier, totalScore } = useTierProgression()

// Tier-aware eligibility based on user's actual stake
function isEligible(minStakeUsd: number): boolean {
  return minStakeUsd <= stakeUsd.value
}

// Find the minimum tier required for a given stake threshold
function getRequiredTier(minStakeUsd: number) {
  if (minStakeUsd <= stakeUsd.value) return null
  const tier = TIER_DEFINITIONS.find(t => t.stakeMinUsd >= minStakeUsd)
  if (!tier) return TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
  return tier
}

function getPointsToUnlock(minStakeUsd: number): number | undefined {
  const tier = getRequiredTier(minStakeUsd)
  if (!tier) return undefined
  return Math.max(0, tier.scoreMin - totalScore.value)
}

// Count accessible vs total raffle types
const accessibleCount = computed(() =>
  RAFFLE_TYPE_DEFINITIONS.filter(d => isEligible(d.minStakeUsd)).length,
)
const totalRaffleTypes = RAFFLE_TYPE_DEFINITIONS.length
</script>

<template>
  <div class="container mb-8">
    <!-- Section header -->
    <div class="mb-6">
      <h3 class="text-xl md:text-2xl font-medium text-lavender mb-2">
        Raffle Types
      </h3>
      <p class="text-sm text-purple-gray">
        Five ways to win — from free draws to exclusive prizes
      </p>
    </div>

    <!-- Access summary banner -->
    <div
      v-if="nextTier && accessibleCount < totalRaffleTypes"
      class="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl border"
      :style="{
        backgroundColor: `${nextTier.hexColor}08`,
        borderColor: `${nextTier.hexColor}20`,
      }"
    >
      <span class="text-sm">🎟️</span>
      <p class="flex-1 text-xs text-lavender/90">
        You have access to
        <span class="font-semibold text-lavender">{{ accessibleCount }} of {{ totalRaffleTypes }}</span>
        raffle types.
        Reach
        <span
          class="font-semibold"
          :style="{ color: nextTier.hexColor }"
        >{{ nextTier.name }}</span>
        to unlock more.
      </p>
      <span
        class="text-[10px] font-semibold flex-shrink-0"
        :style="{ color: nextTier.hexColor }"
      >
        {{ pointsToNextTier.toLocaleString() }} pts away
      </span>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
      <RaffleTypeCard
        v-for="definition in RAFFLE_TYPE_DEFINITIONS"
        :key="definition.id"
        :definition="definition"
        :active-count="getActiveCountForType(definition.id)"
        :is-eligible="isEligible(definition.minStakeUsd)"
        :required-tier-name="getRequiredTier(definition.minStakeUsd)?.name"
        :required-tier-color="getRequiredTier(definition.minStakeUsd)?.hexColor"
        :points-to-unlock="getPointsToUnlock(definition.minStakeUsd)"
      />
    </div>
  </div>
</template>
