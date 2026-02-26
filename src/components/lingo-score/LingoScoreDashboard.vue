<script setup lang="ts">
import { useLingoScore } from '@/composables/use-lingo-score'
import { MAX_TOTAL_SCORE } from '@/types/lingo-score'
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

    <!-- Progress to next tier -->
    <div
      v-if="nextTier"
      class="mb-8 p-4 rounded-xl bg-dark2/50 border border-dark3"
    >
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm text-lavender/80">
          Progress to <span
            class="font-semibold"
            :style="{ color: nextTier.hexColor }"
          >{{ nextTier.name }}</span>
        </span>
        <span class="text-sm text-purple-gray">
          {{ (nextTier.scoreMin - totalScore).toLocaleString() }} pts to go
        </span>
      </div>
      <div class="h-3 rounded-full bg-dark3 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500 ease-out"
          :style="{
            width: `${progressToNextTier}%`,
            backgroundColor: nextTier.hexColor,
          }"
        />
      </div>
      <div class="flex justify-between mt-1.5 text-xs text-purple-gray/60">
        <span>{{ currentTier.scoreMin.toLocaleString() }}</span>
        <span>{{ nextTier.scoreMin.toLocaleString() }}</span>
      </div>
      <!-- Hard gate warnings -->
      <div
        v-if="nextTier.lockMonthsMin > 0"
        class="mt-3 flex flex-wrap gap-2"
      >
        <span class="text-xs px-2 py-0.5 rounded-full bg-dark3 text-purple-gray border border-dark3">
          Requires: ${{ nextTier.stakeMinUsd }}+ stake
        </span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-dark3 text-purple-gray border border-dark3">
          Requires: {{ nextTier.lockMonthsMin }}mo lock
        </span>
      </div>
    </div>
    <div
      v-else
      class="mb-8 p-4 rounded-xl bg-dark2/50 border border-dark3 text-center"
    >
      <span
        class="text-sm font-medium"
        :style="{ color: currentTier.hexColor }"
      >
        Max tier reached
      </span>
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
