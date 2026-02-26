<script setup lang="ts">
import { useTierProgression } from '@/composables/use-tier-progression'
import { TIER_DEFINITIONS } from '@/const/tiers'
import TierBadge from './TierBadge.vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t } = useI18n()

const typeIcons: Record<string, string> = {
  spins: '🎡',
  pm: '⚡',
  shield: '🛡️',
  raffle: '🎟️',
  special: '✨',
}

const {
  totalScore,
  currentTier,
  nextTier,
  progressToNextTier,
  pointsToNextTier,
  upgradeActions,
  hardGateBlockers,
  missingBenefits,
  progressionSummary,
} = useTierProgression()
</script>

<template>
  <div
    class="border rounded-2xl overflow-hidden"
    :style="{
      borderColor: nextTier
        ? `color-mix(in srgb, ${nextTier.hexColor} 20%, transparent)`
        : `color-mix(in srgb, ${currentTier.hexColor} 20%, transparent)`,
      background: nextTier
        ? `radial-gradient(140% 120% at 0% 0%, ${currentTier.hexColor}10 0%, color-mix(in srgb, var(--color-dark2) 92%, transparent) 40%, ${nextTier.hexColor}06 100%)`
        : `radial-gradient(120% 120% at 0% 0%, ${currentTier.hexColor}10 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 55%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
    }"
  >
    <!-- ═══════ SECTION 1: Score + Progress ═══════ -->
    <div class="p-5 pb-0">
      <!-- Score row -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3">
          <TierBadge
            :tier="currentTier"
            size="md"
          />
          <div>
            <div class="text-xl font-bold text-lavender tabular-nums">
              {{ totalScore.toLocaleString() }}
            </div>
            <div class="text-xs text-purple-gray">
              LINGO Score
            </div>
          </div>
        </div>
        <div
          v-if="nextTier"
          class="text-right"
        >
          <div
            class="text-lg font-bold tabular-nums"
            :style="{ color: nextTier.hexColor }"
          >
            {{ pointsToNextTier.toLocaleString() }}
          </div>
          <div class="text-xs text-purple-gray">
            pts to {{ nextTier.name }}
          </div>
        </div>
        <div
          v-else
          class="flex items-center gap-2"
        >
          <span class="text-lg">👑</span>
          <span
            class="text-sm font-semibold"
            :style="{ color: currentTier.hexColor }"
          >
            Max Tier
          </span>
        </div>
      </div>

      <!-- Tier progress bar -->
      <div class="relative mb-5">
        <div class="h-2.5 rounded-full bg-dark3 overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-700 ease-out"
            :style="{
              width: `${progressToNextTier}%`,
              background: nextTier
                ? `linear-gradient(90deg, ${currentTier.hexColor}, ${nextTier.hexColor})`
                : currentTier.hexColor,
            }"
          />
        </div>
        <!-- Tier dots -->
        <div class="absolute inset-0 flex items-center justify-between px-0">
          <div
            v-for="(tier, idx) in TIER_DEFINITIONS"
            :key="tier.id"
            class="relative group/dot"
          >
            <div
              class="w-3 h-3 rounded-full border-2 transition-all duration-300"
              :class="idx <= progressionSummary.currentTierIndex ? 'scale-100' : 'scale-75 opacity-50'"
              :style="{
                backgroundColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-dark3)',
                borderColor: idx <= progressionSummary.currentTierIndex ? tier.hexColor : 'var(--color-purple-gray)',
              }"
            />
            <div class="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover/dot:block whitespace-nowrap text-[10px] text-purple-gray bg-dark2 border border-dark3 px-1.5 py-0.5 rounded z-10">
              {{ tier.name }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════ SECTION 2: What You'll Unlock ═══════ -->
    <div
      v-if="nextTier && missingBenefits.length > 0"
      class="px-5 pb-4"
    >
      <!-- Divider -->
      <div
        class="h-px mb-4"
        :style="{ background: `linear-gradient(90deg, transparent, ${nextTier.hexColor}20, transparent)` }"
      />

      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-2">
          <span class="text-sm">🔓</span>
          <span
            class="text-xs font-bold uppercase tracking-wider"
            :style="{ color: nextTier.hexColor }"
          >
            {{ t('tierProgression.whatYoureMissing') }}
          </span>
        </div>
        <TierBadge
          :tier="nextTier"
          size="sm"
        />
      </div>

      <!-- Comparison rows — compact inline style -->
      <div class="space-y-1.5">
        <div
          v-for="benefit in missingBenefits.slice(0, 4)"
          :key="benefit.label"
          class="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]"
        >
          <span class="text-sm flex-shrink-0">{{ typeIcons[benefit.type] || '⭐' }}</span>
          <span class="text-xs text-purple-gray flex-1 min-w-0 truncate">{{ benefit.label }}</span>
          <span class="text-[11px] text-purple-gray/50 line-through flex-shrink-0 tabular-nums">{{ benefit.currentValue }}</span>
          <svg
            class="w-2.5 h-2.5 text-purple-gray/30 flex-shrink-0"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M2 6h8M7 3l3 3-3 3"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            class="text-xs font-semibold flex-shrink-0 tabular-nums"
            :style="{ color: nextTier.hexColor }"
          >
            {{ benefit.nextValue }}
          </span>
        </div>
      </div>
    </div>

    <!-- ═══════ SECTION 3: Fastest Path ═══════ -->
    <div
      v-if="upgradeActions.length > 0"
      class="px-5 pb-4"
    >
      <!-- Divider -->
      <div class="h-px bg-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)] mb-4" />

      <div class="text-[10px] uppercase tracking-wider text-purple-gray/60 font-semibold mb-2.5">
        Fastest Path
      </div>

      <!-- Hard gate warnings -->
      <div
        v-if="hardGateBlockers.length > 0"
        class="mb-3 space-y-1.5"
      >
        <div
          v-for="blocker in hardGateBlockers"
          :key="blocker"
          class="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FF7847]/8 border border-[#FF7847]/15"
        >
          <svg
            class="w-3.5 h-3.5 text-[#FF7847] flex-shrink-0"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M8 1L1 14h14L8 1z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M8 6v3M8 11v.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <span class="text-[11px] text-[#FF7847]/90">{{ blocker }}</span>
        </div>
      </div>

      <!-- Top 2 upgrade actions -->
      <div class="space-y-2">
        <div
          v-for="action in upgradeActions.slice(0, 2)"
          :key="action.trackId"
          class="flex items-center gap-3 p-2.5 rounded-lg bg-dark2/50 border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]"
        >
          <div
            class="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
            :style="{
              backgroundColor: `${action.trackColor}15`,
            }"
          >
            {{ action.icon }}
          </div>
          <div class="flex-1 min-w-0">
            <span class="text-xs font-medium text-lavender">{{ action.action }}</span>
            <!-- Mini progress -->
            <div class="mt-1 flex items-center gap-2">
              <div class="flex-1 h-1 rounded-full bg-dark3 overflow-hidden">
                <div
                  class="h-full rounded-full"
                  :style="{
                    width: `${Math.min(100, action.percentage)}%`,
                    backgroundColor: action.trackColor,
                  }"
                />
              </div>
              <span class="text-[9px] text-purple-gray/60 tabular-nums flex-shrink-0">
                {{ action.currentPoints.toLocaleString() }}/{{ action.maxPoints.toLocaleString() }}
              </span>
            </div>
          </div>
          <span
            class="text-xs font-bold tabular-nums flex-shrink-0"
            :style="{ color: action.trackColor }"
          >
            +{{ action.estimatedPoints }} pts
          </span>
        </div>
      </div>
    </div>

    <!-- ═══════ CTA ═══════ -->
    <div
      v-if="nextTier"
      class="px-5 pb-5"
    >
      <button
        class="w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:brightness-110 cursor-pointer"
        :style="{
          backgroundColor: `${nextTier.hexColor}15`,
          color: nextTier.hexColor,
          border: `1px solid ${nextTier.hexColor}30`,
        }"
        @click="router.push('/membership')"
      >
        {{ t('tierComparison.howToReach', { tier: nextTier.name }) }}
      </button>
    </div>
  </div>
</template>
