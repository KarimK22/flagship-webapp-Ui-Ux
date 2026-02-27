<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTierProgression } from '@/composables/use-tier-progression'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'
import { TIER_DEFINITIONS } from '@/const/tiers'
import TierBadge from './TierBadge.vue'

const route = useRoute()
const router = useRouter()
const { accountAddress } = useGetMe()
const { isDemoMode } = useDemoMode()

// Hide on membership page — LingoScoreDashboard already shows the journey bar there
const isMembershipPage = computed(() => route.path === '/membership')

const isLoggedIn = computed(() => !!accountAddress.value || isDemoMode.value)

const {
  totalScore,
  currentTier,
  nextTier,
  pointsToNextTier,
  progressToNextTier,
  progressionSummary,
} = useTierProgression()

// Overall progress across the full journey (0-100%) for the bar fill
const overallFillPercent = computed(() => {
  if (!nextTier.value) return 100
  const tierCount = TIER_DEFINITIONS.length - 1
  return ((progressionSummary.value.currentTierIndex + (progressToNextTier.value / 100)) / tierCount) * 100
})

// Top 2 specific benefit values for the next tier teaser
const benefitTeaser = computed(() => {
  if (!nextTier.value) return ''
  const next = nextTier.value
  const parts: string[] = []
  parts.push(`${next.spinsPerWeek} spins/wk`)
  if (next.pmBonus !== '-') parts.push(`${next.pmBonus} PM`)
  if (next.expiryShield !== '-') parts.push(`${next.expiryShield} shield`)
  return parts.slice(0, 2).join(' · ')
})
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    leave-active-class="transition-all duration-200 ease-in"
    enter-from-class="opacity-0 -translate-y-1 max-h-0"
    enter-to-class="opacity-100 translate-y-0 max-h-20"
    leave-from-class="opacity-100 translate-y-0 max-h-20"
    leave-to-class="opacity-0 -translate-y-1 max-h-0"
  >
    <div
      v-if="!isMembershipPage"
      class="w-full border-b border-[color-mix(in_srgb,var(--color-purple-gray)_12%,transparent)] bg-[color-mix(in_srgb,var(--color-dark1)_95%,transparent)]"
    >
      <!-- ═══ AUTHENTICATED STATE ═══ -->
      <div
        v-if="isLoggedIn && nextTier"
        class="w-full max-w-full lg:max-w-screen-lg xl:max-w-screen-2xl mx-auto px-4 lg:px-8 pt-1.5 pb-5"
      >
        <!-- Top row: Score + Points to next + Benefit teaser -->
        <div class="flex items-center justify-between mb-1.5">
          <!-- Left: Score + Current Tier -->
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-lavender tabular-nums">
              {{ totalScore.toLocaleString() }}
            </span>
            <TierBadge
              :tier="currentTier"
              size="sm"
            />
          </div>

          <!-- Right: Points to next + Benefit teaser -->
          <div class="flex items-center gap-2">
            <span
              class="text-xs font-bold tabular-nums"
              :style="{ color: nextTier.hexColor }"
            >
              {{ pointsToNextTier.toLocaleString() }} pts to {{ nextTier.name }}
            </span>
            <!-- Benefit teaser (desktop) -->
            <div
              v-if="benefitTeaser"
              class="hidden lg:flex items-center gap-1 px-2 py-0.5 rounded-md"
              :style="{
                backgroundColor: `${nextTier.hexColor}08`,
                border: `1px solid ${nextTier.hexColor}15`,
              }"
            >
              <span class="text-[10px] text-purple-gray">Unlocks:</span>
              <span
                class="text-[10px] font-semibold"
                :style="{ color: nextTier.hexColor }"
              >
                {{ benefitTeaser }}
              </span>
            </div>
          </div>
        </div>

        <!-- Bottom row: Full journey progress bar with tier markers -->
        <div class="relative">
          <!-- Progress track -->
          <div class="h-2 rounded-full bg-dark3 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-700 ease-out"
              :style="{
                width: `${overallFillPercent}%`,
                background: `linear-gradient(90deg, ${TIER_DEFINITIONS[0].hexColor}, ${currentTier.hexColor})`,
              }"
            />
          </div>

          <!-- Tier milestone markers -->
          <div class="absolute inset-x-0 top-0 h-2 flex items-center pointer-events-none">
            <div
              v-for="(tier, idx) in TIER_DEFINITIONS"
              :key="tier.id"
              class="absolute flex flex-col items-center"
              :style="{
                left: `${(idx / (TIER_DEFINITIONS.length - 1)) * 100}%`,
                transform: idx === 0 ? 'translateX(0)' : idx === TIER_DEFINITIONS.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
              }"
            >
              <!-- Dot -->
              <div
                class="w-3 h-3 rounded-full border-2 transition-all duration-500 -mt-[2px]"
                :style="{
                  backgroundColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-dark2)',
                  borderColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : `${tier.hexColor}40`,
                  boxShadow: idx === progressionSummary.currentTierIndex ? `0 0 8px ${tier.hexColor}90` : 'none',
                }"
              />
              <!-- Label -->
              <span
                class="text-[11px] mt-1.5 whitespace-nowrap hidden md:block"
                :class="idx === progressionSummary.currentTierIndex ? 'font-bold' : 'font-semibold'"
                :style="{
                  color: idx <= progressionSummary.currentTierIndex ? tier.hexColor : `${tier.hexColor}80`,
                  textShadow: idx === progressionSummary.currentTierIndex ? `0 0 10px ${tier.hexColor}60` : 'none',
                }"
              >
                {{ tier.name }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══ LOGGED-OUT TEASER ═══ -->
      <div
        v-else-if="!isLoggedIn"
        class="w-full max-w-full lg:max-w-screen-lg xl:max-w-screen-2xl mx-auto px-4 lg:px-8 pt-1.5 pb-5 cursor-pointer group"
        @click="router.push('/membership')"
      >
        <!-- Top row -->
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs text-purple-gray">
            LINGO Score Tiers
          </span>
          <span class="text-[10px] text-purple-gray/60 group-hover:text-lavender/70 transition-colors">
            Log in to track your progress →
          </span>
        </div>

        <!-- Static journey bar with tier markers -->
        <div class="relative">
          <div class="h-2 rounded-full bg-dark3" />

          <!-- Tier milestone markers (static, all dimmed) -->
          <div class="absolute inset-x-0 top-0 h-2 flex items-center pointer-events-none">
            <div
              v-for="(tier, idx) in TIER_DEFINITIONS"
              :key="tier.id"
              class="absolute flex flex-col items-center"
              :style="{
                left: `${(idx / (TIER_DEFINITIONS.length - 1)) * 100}%`,
                transform: idx === 0 ? 'translateX(0)' : idx === TIER_DEFINITIONS.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
              }"
            >
              <div
                class="w-3 h-3 rounded-full border-2 -mt-[2px]"
                :style="{
                  backgroundColor: 'var(--color-dark2)',
                  borderColor: `${tier.hexColor}50`,
                }"
              />
              <span
                class="text-[11px] font-semibold mt-1.5 whitespace-nowrap hidden md:block"
                :style="{ color: `${tier.hexColor}70` }"
              >
                {{ tier.name }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
