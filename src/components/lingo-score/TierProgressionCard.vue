<script setup lang="ts">
import { useTierProgression } from '@/composables/use-tier-progression'
import { TIER_DEFINITIONS } from '@/const/tiers'
import TierBadge from './TierBadge.vue'
import MissingBenefitsCard from './MissingBenefitsCard.vue'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

defineProps<{
  compact?: boolean
  hideJourney?: boolean
}>()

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

function goToStaking() {
  router.push('/staking')
}
</script>

<template>
  <!-- ==================== COMPACT MODE ==================== -->
  <div
    v-if="compact"
    class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] rounded-2xl p-5"
  >
    <!-- Header row -->
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-3">
        <TierBadge
          :tier="currentTier"
          size="md"
        />
        <div>
          <div class="text-lg font-bold text-lavender tabular-nums">
            {{ totalScore.toLocaleString() }} pts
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
          class="text-sm font-semibold"
          :style="{ color: nextTier.hexColor }"
        >
          {{ pointsToNextTier.toLocaleString() }} pts
        </div>
        <div class="text-xs text-purple-gray">
          to {{ nextTier.name }}
        </div>
      </div>
    </div>

    <!-- Tier journey bar (compact) -->
    <div class="relative mb-4">
      <!-- Track -->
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
          <!-- Tooltip -->
          <div class="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover/dot:block whitespace-nowrap text-[10px] text-purple-gray bg-dark2 border border-dark3 px-1.5 py-0.5 rounded">
            {{ tier.name }}
          </div>
        </div>
      </div>
    </div>

    <!-- Top 2 upgrade actions (compact) -->
    <div
      v-if="upgradeActions.length > 0"
      class="space-y-2"
    >
      <div
        v-for="action in upgradeActions.slice(0, 2)"
        :key="action.trackId"
        class="flex items-center gap-3 p-2.5 rounded-lg bg-dark2/50 border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]"
      >
        <span class="text-base flex-shrink-0">{{ action.icon }}</span>
        <div class="flex-1 min-w-0">
          <span class="text-xs font-medium text-lavender">{{ action.action }}</span>
        </div>
        <span
          class="text-xs font-bold tabular-nums flex-shrink-0"
          :style="{ color: action.trackColor }"
        >
          +{{ action.estimatedPoints }} pts
        </span>
      </div>
    </div>

    <!-- What You're Missing (compact teaser) -->
    <div
      v-if="nextTier && missingBenefits.length > 0"
      class="mt-4"
    >
      <div class="text-[10px] uppercase tracking-wider text-purple-gray/60 font-semibold mb-2 px-0.5">
        {{ t('tierProgression.whatYoureMissing') }}
      </div>
      <div class="space-y-1.5">
        <div
          v-for="benefit in missingBenefits.slice(0, 3)"
          :key="benefit.label"
          class="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-dark2/40 border border-[color-mix(in_srgb,var(--color-purple-gray)_8%,transparent)]"
        >
          <span class="text-xs flex-shrink-0">{{ typeIcons[benefit.type] || '⭐' }}</span>
          <span class="text-[11px] text-purple-gray/80 flex-1 min-w-0 truncate">{{ benefit.label }}</span>
          <span class="text-[10px] text-purple-gray/50 line-through flex-shrink-0">{{ benefit.currentValue }}</span>
          <svg class="w-2.5 h-2.5 text-purple-gray/30 flex-shrink-0" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span
            class="text-[11px] font-semibold flex-shrink-0"
            :style="{ color: nextTier.hexColor }"
          >
            {{ benefit.nextValue }}
          </span>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <button
      v-if="nextTier"
      class="w-full mt-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
      :style="{
        backgroundColor: `${nextTier.hexColor}15`,
        color: nextTier.hexColor,
        border: `1px solid ${nextTier.hexColor}30`,
      }"
      @click="router.push('/membership')"
    >
      {{ t('tierProgression.viewFullProgression') }}
    </button>
  </div>

  <!-- ==================== FULL MODE ==================== -->
  <div
    v-else
    class="space-y-6"
  >
    <!-- ─── SECTION 1: Your Journey (hidden when journey bar is in LingoScoreDashboard) ─── -->
    <div
      v-if="!hideJourney"
      class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)] rounded-2xl p-6 md:p-8"
    >
      <!-- Header -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 class="text-2xl md:text-3xl font-medium text-lavender mb-1">
            Your Journey
          </h2>
          <p class="text-sm text-purple-gray">
            Level up to unlock exclusive rewards
          </p>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right">
            <div class="text-3xl md:text-4xl font-bold text-lavender tabular-nums">
              {{ totalScore.toLocaleString() }}
            </div>
            <div class="text-xs text-purple-gray">
              LINGO Score
            </div>
          </div>
          <TierBadge
            :tier="currentTier"
            size="lg"
          />
        </div>
      </div>

      <!-- Visual tier journey -->
      <div class="relative mb-6">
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
            <span
              class="text-[10px] text-purple-gray/60 hidden sm:block"
            >
              {{ tier.scoreMin }}{{ tier.scoreMax === Infinity ? '+' : '' }}
            </span>
          </div>
        </div>

        <!-- Progress track -->
        <div class="relative h-4 rounded-full bg-dark3 overflow-hidden">
          <!-- Filled portion -->
          <div
            class="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
            :style="{
              width: `${((progressionSummary.currentTierIndex + (progressToNextTier / 100)) / (TIER_DEFINITIONS.length - 1)) * 100}%`,
              background: `linear-gradient(90deg, ${TIER_DEFINITIONS[0].hexColor}, ${currentTier.hexColor})`,
            }"
          />
          <!-- Glow pulse at the leading edge -->
          <div
            class="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full blur-[8px] animate-pulse"
            :style="{
              left: `calc(${((progressionSummary.currentTierIndex + (progressToNextTier / 100)) / (TIER_DEFINITIONS.length - 1)) * 100}% - 12px)`,
              backgroundColor: currentTier.hexColor,
              opacity: 0.6,
            }"
          />
        </div>

        <!-- Tier milestone dots on the track -->
        <div class="absolute bottom-0 left-0 right-0 flex justify-between h-4 items-center">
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
            <!-- Current tier indicator -->
            <div
              v-if="idx === progressionSummary.currentTierIndex"
              class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap"
              :style="{ color: tier.hexColor }"
            >
              YOU
            </div>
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
            class="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
            :style="{
              backgroundColor: `${nextTier.hexColor}20`,
              color: nextTier.hexColor,
            }"
          >
            {{ pointsToNextTier > 0 ? '🎯' : '✅' }}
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

    <!-- ─── SECTION 2: How to Level Up ─── -->
    <div
      v-if="upgradeActions.length > 0"
      class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_50%_0%,color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)] rounded-2xl p-6 md:p-8"
    >
      <div class="flex items-center justify-between mb-6">
        <div>
          <h3 class="text-xl md:text-2xl font-medium text-lavender mb-1">
            How to Level Up
          </h3>
          <p class="text-sm text-purple-gray">
            Actions you can take to reach {{ nextTier?.name || 'the next tier' }}
          </p>
        </div>
        <div
          v-if="nextTier"
          class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
          :style="{
            backgroundColor: `${nextTier.hexColor}12`,
            border: `1px solid ${nextTier.hexColor}25`,
          }"
        >
          <span class="text-xs text-purple-gray">Target:</span>
          <span
            class="text-xs font-bold"
            :style="{ color: nextTier.hexColor }"
          >
            {{ nextTier.scoreMin.toLocaleString() }} pts
          </span>
        </div>
      </div>

      <!-- Hard gate warnings -->
      <div
        v-if="hardGateBlockers.length > 0"
        class="mb-5 space-y-2"
      >
        <div
          v-for="blocker in hardGateBlockers"
          :key="blocker"
          class="flex items-center gap-3 p-3 rounded-xl bg-[#FF7847]/8 border border-[#FF7847]/20"
        >
          <svg
            class="w-4 h-4 text-[#FF7847] flex-shrink-0"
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
          <span class="text-xs text-[#FF7847]/90">{{ blocker }}</span>
        </div>
      </div>

      <!-- Track sections -->
      <div class="space-y-4">
        <div
          v-for="action in upgradeActions"
          :key="action.trackId"
          class="relative rounded-xl border overflow-hidden"
          :style="{
            border: `1px solid ${action.trackColor}20`,
            background: `color-mix(in srgb, var(--color-dark2) 60%, transparent)`,
          }"
        >
          <!-- Track header bar -->
          <div
            class="flex items-center justify-between px-5 py-4"
            :style="{
              background: `linear-gradient(135deg, ${action.trackColor}10 0%, transparent 70%)`,
            }"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                :style="{
                  backgroundColor: `${action.trackColor}15`,
                  border: `1px solid ${action.trackColor}20`,
                }"
              >
                {{ action.icon }}
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span
                    class="text-base font-bold uppercase tracking-wider"
                    :style="{ color: action.trackColor }"
                  >
                    {{ action.trackName }}
                  </span>
                  <span
                    v-if="action.priority === 'high'"
                    class="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#FF7847]/15 text-[#FF7847]"
                  >
                    Required
                  </span>
                </div>
                <p class="text-xs text-purple-gray mt-0.5">
                  {{ action.detail }}
                </p>
              </div>
            </div>
            <div class="text-right flex-shrink-0 ml-4">
              <div
                class="text-lg font-bold tabular-nums"
                :style="{ color: action.trackColor }"
              >
                +{{ action.estimatedPoints }}
              </div>
              <div class="text-[10px] text-purple-gray/50">
                pts available
              </div>
            </div>
          </div>

          <!-- Progress bar -->
          <div class="px-5 pb-1 pt-0">
            <div class="flex items-center gap-3">
              <div class="flex-1 h-1.5 rounded-full bg-dark3 overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-700 ease-out"
                  :style="{
                    width: `${Math.min(100, action.percentage)}%`,
                    backgroundColor: action.trackColor,
                  }"
                />
              </div>
              <span class="text-[10px] text-purple-gray/60 flex-shrink-0 tabular-nums">
                {{ action.currentPoints.toLocaleString() }}/{{ action.maxPoints.toLocaleString() }}
              </span>
            </div>
          </div>

          <!-- Sub-tasks -->
          <div class="px-5 pb-4 pt-3">
            <div class="space-y-2">
              <div
                v-for="task in action.subTasks"
                :key="task.label"
                class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors"
                :style="{
                  backgroundColor: task.done ? `${action.trackColor}08` : 'color-mix(in srgb, var(--color-dark3) 40%, transparent)',
                  border: `1px solid ${task.done ? action.trackColor + '20' : 'color-mix(in srgb, var(--color-purple-gray) 10%, transparent)'}`,
                }"
              >
                <!-- Check circle -->
                <div
                  class="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border"
                  :style="{
                    backgroundColor: task.done ? action.trackColor : 'transparent',
                    borderColor: task.done ? action.trackColor : 'color-mix(in srgb, var(--color-purple-gray) 30%, transparent)',
                  }"
                >
                  <svg
                    v-if="task.done"
                    class="w-3 h-3 text-dark1"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2.5 6l2.5 2.5 4.5-5"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <!-- Task label -->
                <span
                  class="text-sm"
                  :class="task.done ? 'text-purple-gray/50 line-through' : 'text-lavender/90'"
                >
                  {{ task.label }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="mt-6 flex justify-center">
        <GlowButton
          :color="EButtonColor.BLUE"
          class="!h-11 px-8"
          @click="goToStaking"
        >
          <span class="text-sm font-bold">Start Earning Points</span>
        </GlowButton>
      </div>
    </div>

    <!-- ─── SECTION 3: What You're Missing ─── -->
    <MissingBenefitsCard
      v-if="nextTier && missingBenefits.length > 0"
      :benefits="missingBenefits"
      :next-tier="nextTier"
    />
  </div>
</template>
