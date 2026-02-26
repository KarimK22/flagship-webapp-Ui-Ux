<script setup lang="ts">
import { useMockRaffles } from '@/composables/use-mock-raffles'
import { RAFFLE_TYPE_DEFINITIONS } from '@/types/raffle-types'
import RaffleTypeCard from './RaffleTypeCard.vue'

const { getActiveCountForType } = useMockRaffles()

// Mock: assume user is a Member ($100+ staked) for eligibility display
function isEligible(minStakeUsd: number): boolean {
  return minStakeUsd <= 250 // Mock: Holder-level user
}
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

    <!-- Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
      <RaffleTypeCard
        v-for="definition in RAFFLE_TYPE_DEFINITIONS"
        :key="definition.id"
        :definition="definition"
        :active-count="getActiveCountForType(definition.id)"
        :is-eligible="isEligible(definition.minStakeUsd)"
      />
    </div>
  </div>
</template>
