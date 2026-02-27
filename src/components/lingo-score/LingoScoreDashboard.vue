<script setup lang="ts">
import { useLingoScore } from '@/composables/use-lingo-score'
import { useTierProgression } from '@/composables/use-tier-progression'
import { MAX_TOTAL_SCORE } from '@/types/lingo-score'
import { TIER_DEFINITIONS } from '@/const/tiers'
import ScoreTrackBar from './ScoreTrackBar.vue'
import TierBadge from './TierBadge.vue'

defineProps<{
  compact?: boolean
}>()

const {
  totalScore,
  trackProgress,
  currentTier,
  nextTier,
  progressToNextTier,
} = useLingoScore()

const {
  pointsToNextTier,
  progressionSummary,
} = useTierProgression()
</script>

<template>
  <!-- Compact mode: single-row summary -->
  <div
    v-if="compact"
    class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] rounded-2xl p-5"
  >
    <div class="flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="text-2xl font-bold text-lavender">
          {{ totalScore.toLocaleString() }}
        </div>
        <span class="text-sm text-purple-gray">LINGO Score</span>
      </div>
      <TierBadge
        :tier="currentTier"
        size="md"
      />
    </div>

    <!-- Mini progress to next tier -->
    <div
      v-if="nextTier"
      class="mt-3"
    >
      <div class="flex items-center justify-between text-xs text-purple-gray mb-1">
        <span>{{ nextTier.name }} at {{ nextTier.scoreMin.toLocaleString() }} pts</span>
        <span>{{ (nextTier.scoreMin - totalScore).toLocaleString() }} pts to go</span>
      </div>
      <div class="h-1.5 rounded-full bg-dark3 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500 ease-out"
          :style="{
            width: `${progressToNextTier}%`,
            backgroundColor: nextTier.hexColor,
          }"
        />
      </div>
    </div>
  </div>

  <!-- Full mode: expanded dashboard -->
  <div
    v-else
    class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)] rounded-2xl p-6 md:p-8"
  >
    <!-- Header -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <div>
        <h2 class="text-2xl md:text-3xl font-medium text-lavender mb-1">
          LINGO Score
        </h2>
        <p class="text-sm text-purple-gray">
          60-day rolling average
        </p>
      </div>
      <div class="flex items-center gap-4">
        <div class="text-right">
          <div class="text-3xl md:text-4xl font-bold text-lavender">
            {{ totalScore.toLocaleString() }}
          </div>
          <div class="text-xs text-purple-gray">
            of {{ MAX_TOTAL_SCORE.toLocaleString() }} max
          </div>
        </div>
        <TierBadge
          :tier="currentTier"
          size="lg"
        />
      </div>
    </div>

    <!-- Visual tier journey -->
    <div class="mb-8">
      <!-- Tier labels above the bar -->
      <div class="flex justify-between mb-3">
        <div
          v-for="(tier, idx) in TIER_DEFINITIONS"
          :key="tier.id"
          class="flex flex-col items-center"
          :class="{ 'opacity-40': idx > progressionSummary.currentTierIndex + 1 }"
        >
          <span
            class="text-[11px] font-semibold mb-1.5 hidden sm:block"
            :style="{ color: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-purple-gray)' }"
          >
            {{ tier.name }}
          </span>
          <span class="text-[10px] text-purple-gray/60 hidden sm:block">
            {{ tier.scoreMin }}{{ tier.scoreMax === Infinity ? '+' : '' }}
          </span>
        </div>
      </div>

      <!-- Progress track -->
      <div class="relative h-4 rounded-full bg-dark3 overflow-hidden">
        <div
          class="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
          :style="{
            width: `${((progressionSummary.currentTierIndex + (progressToNextTier / 100)) / (TIER_DEFINITIONS.length - 1)) * 100}%`,
            background: `linear-gradient(90deg, ${TIER_DEFINITIONS[0].hexColor}, ${currentTier.hexColor})`,
          }"
        />
        <div
          class="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full blur-[8px] animate-pulse"
          :style="{
            left: `calc(${((progressionSummary.currentTierIndex + (progressToNextTier / 100)) / (TIER_DEFINITIONS.length - 1)) * 100}% - 12px)`,
            backgroundColor: currentTier.hexColor,
            opacity: 0.6,
          }"
        />
      </div>

      <!-- Tier milestone dots -->
      <div class="relative -mt-4 flex justify-between h-4 items-center">
        <div
          v-for="(tier, idx) in TIER_DEFINITIONS"
          :key="tier.id"
          class="relative z-10"
        >
          <div
            class="w-4 h-4 rounded-full border-2 transition-all duration-500 shadow-sm"
            :style="{
              backgroundColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-dark2)',
              borderColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-purple-gray)',
              boxShadow: idx === progressionSummary.currentTierIndex ? `0 0 12px ${tier.hexColor}60` : 'none',
            }"
          />
          <div
            v-if="idx === progressionSummary.currentTierIndex"
            class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap"
            :style="{ color: tier.hexColor }"
          >
            YOU
          </div>
        </div>
      </div>

      <!-- Points to next tier callout -->
      <div
        v-if="nextTier"
        class="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl border"
        :style="{
          borderColor: `${nextTier.hexColor}25`,
          backgroundColor: `${nextTier.hexColor}08`,
        }"
      >
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            :style="{
              backgroundColor: `${nextTier.hexColor}20`,
            }"
          >
            🎯
          </div>
          <div>
            <div class="text-sm font-semibold text-lavender">
              <span :style="{ color: nextTier.hexColor }">{{ pointsToNextTier.toLocaleString() }} points</span> to {{ nextTier.name }}
            </div>
            <div class="text-xs text-purple-gray">
              You're {{ Math.round(progressToNextTier) }}% of the way there
            </div>
          </div>
        </div>
        <TierBadge
          :tier="nextTier"
          size="md"
        />
      </div>

      <!-- Max tier reached -->
      <div
        v-else
        class="mt-10 p-4 rounded-xl border text-center"
        :style="{
          borderColor: `${currentTier.hexColor}30`,
          backgroundColor: `${currentTier.hexColor}10`,
        }"
      >
        <span class="text-lg">👑</span>
        <span
          class="ml-2 text-sm font-semibold"
          :style="{ color: currentTier.hexColor }"
        >
          You've reached the highest tier!
        </span>
      </div>
    </div>

    <!-- Score tracks -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ScoreTrackBar
        v-for="track in trackProgress"
        :key="track.id"
        :track-name="track.name"
        :description="track.description"
        :current="track.current"
        :max="track.maxPoints"
        :color="track.color"
        :percentage="track.percentage"
      />
    </div>
  </div>
</template>
