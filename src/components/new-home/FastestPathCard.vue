<script setup lang="ts">
import { computed } from 'vue'
import { useTierProgression } from '@/composables/use-tier-progression'
import { useWeeklyTasks } from '@/composables/use-weekly-tasks'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'
import { useRouter } from 'vue-router'

const router = useRouter()
const { accountAddress } = useGetMe()
const { isDemoMode } = useDemoMode()

const {
  nextTier,
  pointsToNextTier,
  upgradeActions,
} = useTierProgression()

const {
  completedCount,
  totalCount,
  resetDate,
} = useWeeklyTasks()

const remainingTasks = computed(() => totalCount.value - completedCount.value)
const topActions = computed(() => upgradeActions.value.slice(0, 3))

// Countdown to reset
const countdown = computed(() => {
  const now = new Date()
  const reset = new Date(resetDate.value)
  const diff = reset.getTime() - now.getTime()
  if (diff <= 0) return null
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  return { days, hours }
})
</script>

<template>
  <section
    v-if="(accountAddress || isDemoMode) && nextTier"
    class="px-6 md:px-16 lg:px-24 py-4"
  >
    <div class="max-w-5xl mx-auto">
      <div
        class="relative border rounded-2xl p-5 md:p-6 overflow-hidden"
        :style="{
          borderColor: `${nextTier.hexColor}20`,
          background: `radial-gradient(120% 120% at 0% 0%, ${nextTier.hexColor}08 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 50%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
        }"
      >
        <!-- Accent glow -->
        <div
          class="absolute top-0 left-0 w-[200px] h-[100px] rounded-full blur-[60px] pointer-events-none opacity-20"
          :style="{ backgroundColor: nextTier.hexColor }"
        />

        <div class="relative flex flex-col md:flex-row md:items-center gap-4">
          <!-- Left: Headline + tasks remaining -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1.5 flex-wrap">
              <span class="text-xs text-purple-gray font-medium">🎯 Your Weekly Opportunity</span>
              <span
                v-if="countdown"
                class="text-[10px] text-purple-gray/60 px-2 py-0.5 rounded-full bg-dark3 border border-dark3"
              >
                Resets in {{ countdown.days }}d {{ countdown.hours }}h
              </span>
            </div>
            <h3 class="text-lg md:text-xl font-medium text-lavender leading-snug mb-1">
              You're <span :style="{ color: nextTier.hexColor }">{{ pointsToNextTier.toLocaleString() }} pts</span> from {{ nextTier.name }}
            </h3>
            <p
              v-if="remainingTasks > 0"
              class="text-sm text-purple-gray"
            >
              Complete {{ remainingTasks }} more task{{ remainingTasks > 1 ? 's' : '' }} this week to close the gap
            </p>
          </div>

          <!-- Right: Action pills -->
          <div class="flex flex-col gap-2 md:min-w-[260px]">
            <div
              v-for="action in topActions"
              :key="action.trackId"
              class="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-dark2/60 border border-[color-mix(in_srgb,var(--color-purple-gray)_8%,transparent)]"
            >
              <span class="text-sm flex-shrink-0">{{ action.icon }}</span>
              <span class="text-xs text-lavender/80 flex-1 min-w-0 truncate">{{ action.action }}</span>
              <span
                class="text-xs font-bold tabular-nums flex-shrink-0"
                :style="{ color: action.trackColor }"
              >
                +{{ action.estimatedPoints }}
              </span>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="mt-4 flex items-center justify-between">
          <button
            class="text-xs font-semibold transition-colors hover:brightness-110"
            :style="{ color: nextTier.hexColor }"
            @click="router.push('/membership')"
          >
            View Full Plan →
          </button>
          <div class="flex items-center gap-1.5">
            <div
              v-for="i in totalCount"
              :key="i"
              class="w-2 h-2 rounded-full transition-colors"
              :class="i <= completedCount ? 'bg-green1' : 'bg-dark3'"
            />
            <span class="text-[10px] text-purple-gray/60 ml-1">{{ completedCount }}/{{ totalCount }} tasks</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
