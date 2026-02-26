<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStakes } from '@/composables/contracts/stakes'
import { useConfig } from '@/composables/config'
import { useGetMe } from '@/composables/get-me'
import { LOCK_DURATION_ID } from '@/types/staking'
import { useI18n } from 'vue-i18n'
import { formatNumberToUS } from '@/composables/helpers'
import { useTierProgression } from '@/composables/use-tier-progression'

const { t } = useI18n()
const { isConnected } = useGetMe()
const { totalStakedLingo, hasStakes, myStakesList } = useStakes()
const { nextTier, lockMonths } = useTierProgression()

// Compute daily PM locally (same logic as stakes composable, but it's not exported)
const currentDailyPowerMileGeneration = computed(() => {
  return myStakesList.value.reduce((acc, stake) => acc + Number(stake.dailyPowerWithBoost), 0)
})
const { lockConfig } = useConfig()

// Demo mode toggle — forces card visible with mock data
const demoMode = ref(false)
const DEMO_DAILY = 4125
const DEMO_STAKED = 2500

const lockDurations = computed(() => {
  const config = lockConfig.value
  if (!config?.lockDurations) return []

  return [
    {
      id: LOCK_DURATION_ID.NO_LOCK,
      label: t('views.stakingView.pmEarnRate.noLock'),
      months: 0,
      boost: 0,
      boostLabel: t('views.stakingView.pmEarnRate.base'),
    },
    {
      id: LOCK_DURATION_ID.THREE_MONTHS,
      label: t('views.stakingView.pmEarnRate.months', { n: 3 }),
      months: 3,
      boost: config.lockDurations[LOCK_DURATION_ID.THREE_MONTHS]?.boost ?? 0.6,
      boostLabel: `+${Math.round((config.lockDurations[LOCK_DURATION_ID.THREE_MONTHS]?.boost ?? 0.6) * 100)}%`,
    },
    {
      id: LOCK_DURATION_ID.SIX_MONTHS,
      label: t('views.stakingView.pmEarnRate.months', { n: 6 }),
      months: 6,
      boost: config.lockDurations[LOCK_DURATION_ID.SIX_MONTHS]?.boost ?? 1.2,
      boostLabel: `+${Math.round((config.lockDurations[LOCK_DURATION_ID.SIX_MONTHS]?.boost ?? 1.2) * 100)}%`,
    },
    {
      id: LOCK_DURATION_ID.TWELVE_MONTHS,
      label: t('views.stakingView.pmEarnRate.months', { n: 12 }),
      months: 12,
      boost: config.lockDurations[LOCK_DURATION_ID.TWELVE_MONTHS]?.boost ?? 1.8,
      boostLabel: `+${Math.round((config.lockDurations[LOCK_DURATION_ID.TWELVE_MONTHS]?.boost ?? 1.8) * 100)}%`,
    },
  ]
})

// Find user's longest active lock duration
const currentLockId = computed(() => {
  if (demoMode.value) return LOCK_DURATION_ID.THREE_MONTHS

  if (!myStakesList.value?.length) return LOCK_DURATION_ID.NO_LOCK

  const lockPriority = [
    LOCK_DURATION_ID.TWELVE_MONTHS,
    LOCK_DURATION_ID.SIX_MONTHS,
    LOCK_DURATION_ID.THREE_MONTHS,
    LOCK_DURATION_ID.ONE_MONTH,
    LOCK_DURATION_ID.NO_LOCK,
  ]

  for (const lockId of lockPriority) {
    if (myStakesList.value.some(s => s.lockDurationId === lockId)) {
      return lockId
    }
  }
  return LOCK_DURATION_ID.NO_LOCK
})

const dailyPM = computed(() => {
  if (demoMode.value) return DEMO_DAILY
  return currentDailyPowerMileGeneration.value
})

const monthlyPM = computed(() => {
  return Math.round(dailyPM.value * 30)
})

const stakedAmount = computed(() => {
  if (demoMode.value) return DEMO_STAKED
  return totalStakedLingo.value
})

const showCard = computed(() => {
  return demoMode.value || (isConnected.value && hasStakes.value)
})

// For the multiplier bar widths — normalize relative to max boost
const maxBoost = computed(() => {
  const durations = lockDurations.value
  if (!durations.length) return 1.8
  return Math.max(...durations.map(d => 1 + d.boost))
})

function getBarWidth(boost: number): string {
  const ratio = (1 + boost) / maxBoost.value
  return `${Math.max(ratio * 100, 15)}%`
}

function isCurrentLock(lockId: LOCK_DURATION_ID): boolean {
  return currentLockId.value === lockId
}

// Next upgrade suggestion
const upgradeSuggestion = computed(() => {
  const durations = lockDurations.value
  const currentIdx = durations.findIndex(d => d.id === currentLockId.value)
  if (currentIdx === -1 || currentIdx >= durations.length - 1) return null

  const next = durations[currentIdx + 1]
  return {
    months: next.months,
    boostLabel: next.boostLabel,
  }
})

// Tier lock context — connect lock duration to tier requirements
const tierLockContext = computed(() => {
  if (!nextTier.value || nextTier.value.lockMonthsMin <= 0) return null
  const required = nextTier.value.lockMonthsMin
  const current = lockMonths.value
  if (current >= required) {
    return {
      met: true,
      message: `${nextTier.value.name} lock requirement met`,
      color: '#5EB851',
    }
  }
  return {
    met: false,
    message: `${nextTier.value.name} requires ${required}mo lock`,
    color: nextTier.value.hexColor,
  }
})

function toggleDemo() {
  demoMode.value = !demoMode.value
}
</script>

<template>
  <!-- Demo toggle (dev only — remove before production) -->
  <button
    class="mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-colors duration-200 cursor-pointer"
    :class="demoMode
      ? 'bg-[#C95CFF]/15 text-[#C95CFF] border border-[#C95CFF]/25'
      : 'bg-dark3/50 text-purple-gray/60 border border-dark3 hover:text-purple-gray'"
    type="button"
    @click="toggleDemo"
  >
    <div
      class="w-1.5 h-1.5 rounded-full"
      :class="demoMode ? 'bg-[#C95CFF]' : 'bg-purple-gray/40'"
    />
    {{ demoMode ? 'Demo ON' : 'Demo PM rate' }}
  </button>

  <!-- PM Earn Rate card — only visible when user has stakes -->
  <Transition
    enter-active-class="transition-all duration-500 ease-out"
    leave-active-class="transition-all duration-300 ease-in"
    enter-from-class="opacity-0 -translate-y-3 scale-[0.98]"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 -translate-y-3 scale-[0.98]"
  >
    <div
      v-if="showCard"
      class="border rounded-2xl p-5 md:p-6 overflow-hidden relative"
      style="
        border-color: color-mix(in srgb, #C95CFF 20%, transparent);
        background: radial-gradient(120% 120% at 0% 0%, color-mix(in srgb, #C95CFF 6%, transparent) 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 50%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%);
      "
    >
      <!-- Subtle glow -->
      <div class="absolute top-0 right-0 w-[200px] h-[100px] rounded-full bg-[#C95CFF] opacity-[0.06] blur-[60px] pointer-events-none" />

      <div class="relative">
        <!-- Header -->
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-xl bg-[#C95CFF]/15 border border-[#C95CFF]/20 flex items-center justify-center flex-shrink-0">
            <svg
              class="w-5 h-5 text-[#C95CFF]"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15.5L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div>
            <h3 class="text-base font-semibold text-lavender">
              {{ t('views.stakingView.pmEarnRate.title') }}
            </h3>
            <p class="text-xs text-purple-gray/60">
              {{ formatNumberToUS(stakedAmount) }} LINGO {{ t('views.stakingView.pmEarnRate.staked') }}
            </p>
          </div>
        </div>

        <!-- Current Rate Stats -->
        <div class="grid grid-cols-2 gap-3 mb-5">
          <!-- Daily -->
          <div class="rounded-xl p-3 bg-[color-mix(in_srgb,var(--color-dark3)_50%,transparent)] border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]">
            <div class="text-[10px] text-purple-gray/60 uppercase tracking-wider mb-1">
              {{ t('views.stakingView.pmEarnRate.currentDaily') }}
            </div>
            <div class="text-xl md:text-2xl font-bold text-lavender tabular-nums">
              {{ formatNumberToUS(Math.round(dailyPM)) }}
            </div>
            <div class="text-[10px] text-purple-gray/40">
              PM / {{ t('views.stakingView.pmEarnRate.day') }}
            </div>
          </div>

          <!-- Monthly -->
          <div class="rounded-xl p-3 bg-[color-mix(in_srgb,var(--color-dark3)_50%,transparent)] border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]">
            <div class="text-[10px] text-purple-gray/60 uppercase tracking-wider mb-1">
              {{ t('views.stakingView.pmEarnRate.currentMonthly') }}
            </div>
            <div class="text-xl md:text-2xl font-bold text-[#C95CFF] tabular-nums">
              {{ formatNumberToUS(monthlyPM) }}
            </div>
            <div class="text-[10px] text-purple-gray/40">
              PM / {{ t('views.stakingView.pmEarnRate.month') }}
            </div>
          </div>
        </div>

        <!-- Lock Multiplier Breakdown -->
        <div class="mb-4">
          <div class="text-xs font-semibold text-purple-gray/70 uppercase tracking-wider mb-3">
            {{ t('views.stakingView.pmEarnRate.lockMultipliers') }}
          </div>

          <div class="space-y-2">
            <div
              v-for="duration in lockDurations"
              :key="duration.id"
              class="flex items-center gap-3"
            >
              <!-- Lock label -->
              <div class="w-[72px] md:w-[80px] flex-shrink-0 text-right">
                <span
                  class="text-xs"
                  :class="isCurrentLock(duration.id) ? 'text-lavender font-semibold' : 'text-purple-gray/60'"
                >
                  {{ duration.label }}
                </span>
              </div>

              <!-- Multiplier bar -->
              <div class="flex-1 relative h-7 rounded-lg bg-[color-mix(in_srgb,var(--color-dark3)_60%,transparent)] overflow-hidden">
                <div
                  class="absolute inset-y-0 left-0 rounded-lg flex items-center justify-end pr-2 transition-all duration-500"
                  :class="isCurrentLock(duration.id)
                    ? 'bg-gradient-to-r from-[#C95CFF]/30 to-[#C95CFF]/50'
                    : 'bg-gradient-to-r from-[#C95CFF]/10 to-[#C95CFF]/20'"
                  :style="{ width: getBarWidth(duration.boost) }"
                >
                  <span
                    class="text-[11px] font-bold whitespace-nowrap"
                    :class="isCurrentLock(duration.id) ? 'text-[#C95CFF]' : 'text-purple-gray/50'"
                  >
                    {{ duration.boostLabel }}
                  </span>
                </div>

                <!-- Current indicator -->
                <div
                  v-if="isCurrentLock(duration.id)"
                  class="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1"
                >
                  <div class="w-1.5 h-1.5 rounded-full bg-[#C95CFF] animate-pulse" />
                  <span class="text-[9px] font-bold text-[#C95CFF] uppercase tracking-wider">
                    {{ t('views.stakingView.pmEarnRate.current') }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Upgrade suggestion -->
        <div
          v-if="upgradeSuggestion"
          class="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#C95CFF]/8 border border-[#C95CFF]/15"
        >
          <svg
            class="w-4 h-4 text-[#C95CFF] flex-shrink-0"
            viewBox="0 0 20 20"
            fill="none"
          >
            <circle
              cx="10"
              cy="10"
              r="8"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M10 7v4M10 13h.01"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <p class="text-xs text-purple-gray">
            {{ t('views.stakingView.pmEarnRate.upgradeMessage', {
              months: upgradeSuggestion.months,
              bonus: upgradeSuggestion.boostLabel,
            }) }}
          </p>
        </div>

        <!-- Tier lock context -->
        <div
          v-if="tierLockContext"
          class="flex items-center gap-2 px-3 py-2.5 rounded-xl mt-2"
          :style="{
            backgroundColor: `${tierLockContext.color}08`,
            border: `1px solid ${tierLockContext.color}15`,
          }"
        >
          <span class="text-sm flex-shrink-0">{{ tierLockContext.met ? '✅' : '🔒' }}</span>
          <p
            class="text-xs font-medium"
            :style="{ color: tierLockContext.color }"
          >
            {{ tierLockContext.message }}
          </p>
          <span
            v-if="!tierLockContext.met"
            class="text-[10px] text-purple-gray/50 ml-auto flex-shrink-0"
          >
            Currently {{ lockMonths }}mo
          </span>
        </div>
      </div>
    </div>
  </Transition>
</template>
