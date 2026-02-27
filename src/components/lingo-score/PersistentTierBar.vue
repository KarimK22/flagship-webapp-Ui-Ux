<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTierProgression } from '@/composables/use-tier-progression'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'
import { TIER_DEFINITIONS } from '@/const/tiers'
import TierBadge from './TierBadge.vue'

const route = useRoute()
const { accountAddress } = useGetMe()
const { isDemoMode } = useDemoMode()

// Hide on membership page — LingoScoreDashboard already shows the journey bar there
const isMembershipPage = computed(() => route.path === '/membership')

const {
  totalScore,
  currentTier,
  nextTier,
  pointsToNextTier,
  progressToNextTier,
  missingBenefits,
  progressionSummary,
} = useTierProgression()
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    leave-active-class="transition-all duration-200 ease-in"
    enter-from-class="opacity-0 -translate-y-1 max-h-0"
    enter-to-class="opacity-100 translate-y-0 max-h-12"
    leave-from-class="opacity-100 translate-y-0 max-h-12"
    leave-to-class="opacity-0 -translate-y-1 max-h-0"
  >
    <div
      v-if="(accountAddress || isDemoMode) && nextTier && !isMembershipPage"
      class="w-full border-b border-[color-mix(in_srgb,var(--color-purple-gray)_12%,transparent)] bg-[color-mix(in_srgb,var(--color-dark1)_95%,transparent)]"
    >
      <div class="w-full max-w-full lg:max-w-screen-lg xl:max-w-screen-2xl mx-auto px-4 lg:px-8 py-1.5 flex items-center gap-3 md:gap-5">
        <!-- Left: Score + Current Tier -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <span class="text-xs font-semibold text-lavender tabular-nums hidden sm:inline">
            {{ totalScore.toLocaleString() }}
          </span>
          <TierBadge
            :tier="currentTier"
            size="sm"
          />
        </div>

        <!-- Center: Progress bar with tier dots -->
        <div class="flex-1 flex items-center gap-1.5 min-w-0">
          <div class="relative flex-1 h-1.5 rounded-full bg-dark3 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-700 ease-out"
              :style="{
                width: `${progressToNextTier}%`,
                background: `linear-gradient(90deg, ${currentTier.hexColor}, ${nextTier.hexColor})`,
              }"
            />
          </div>
          <!-- Tier milestone dots (desktop only) -->
          <div class="hidden md:flex items-center gap-0.5">
            <div
              v-for="(tier, idx) in TIER_DEFINITIONS"
              :key="tier.id"
              class="w-1.5 h-1.5 rounded-full transition-all"
              :style="{
                backgroundColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-dark3)',
              }"
            />
          </div>
        </div>

        <!-- Right: Points to next + benefit teaser -->
        <div class="flex items-center gap-2 flex-shrink-0 text-right">
          <div class="flex flex-col items-end">
            <span
              class="text-xs font-bold tabular-nums leading-tight"
              :style="{ color: nextTier.hexColor }"
            >
              {{ pointsToNextTier.toLocaleString() }} pts
            </span>
            <span class="text-[10px] text-purple-gray leading-tight">
              to {{ nextTier.name }}
            </span>
          </div>
          <!-- Benefit teaser (desktop) -->
          <div
            v-if="missingBenefits.length > 0"
            class="hidden lg:flex items-center gap-1 px-2 py-1 rounded-md"
            :style="{
              backgroundColor: `${nextTier.hexColor}08`,
              border: `1px solid ${nextTier.hexColor}15`,
            }"
          >
            <span class="text-[10px] text-purple-gray">Unlocks:</span>
            <span
              class="text-[10px] font-medium max-w-[140px] truncate"
              :style="{ color: nextTier.hexColor }"
            >
              {{ missingBenefits[0].improvement }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
