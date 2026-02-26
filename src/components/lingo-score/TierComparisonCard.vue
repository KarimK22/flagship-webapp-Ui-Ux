<script setup lang="ts">
import { useTierProgression } from '@/composables/use-tier-progression'
import TierBadge from './TierBadge.vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

defineProps<{
  compact?: boolean
}>()

const router = useRouter()
const { t } = useI18n()

const {
  currentTier,
  nextTier,
  pointsToNextTier,
} = useTierProgression()
</script>

<template>
  <div
    v-if="nextTier"
    class="border border-[color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)] rounded-2xl overflow-hidden"
    :style="{
      background: `radial-gradient(120% 120% at 0% 0%, ${currentTier.hexColor}10 0%, color-mix(in srgb, var(--color-dark2) 92%, transparent) 40%, ${nextTier.hexColor}08 100%)`,
    }"
  >
    <!-- Header -->
    <div class="px-5 pt-5 pb-4">
      <h3
        v-if="!compact"
        class="text-lg md:text-xl font-medium text-lavender mb-1"
      >
        {{ t('tierComparison.title') }}
      </h3>
      <p
        v-if="!compact"
        class="text-xs text-purple-gray mb-4"
      >
        {{ t('tierComparison.subtitle') }}
      </p>

      <!-- Tier vs Tier header -->
      <div class="flex items-center justify-between gap-2">
        <!-- Current tier -->
        <div class="flex-1 flex flex-col items-center gap-1.5">
          <TierBadge
            :tier="currentTier"
            :size="compact ? 'sm' : 'md'"
          />
          <span class="text-[10px] uppercase tracking-wider text-purple-gray font-semibold">
            {{ t('tierComparison.yourTier') }}
          </span>
        </div>

        <!-- Arrow divider with point gap -->
        <div class="flex flex-col items-center gap-1 px-2">
          <div
            class="text-sm font-bold tabular-nums"
            :style="{ color: nextTier.hexColor }"
          >
            {{ pointsToNextTier.toLocaleString() }}
          </div>
          <div class="flex items-center gap-1">
            <div
              class="w-8 h-[2px]"
              :style="{ backgroundColor: `${currentTier.hexColor}60` }"
            />
            <svg
              class="w-4 h-4"
              :style="{ color: nextTier.hexColor }"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3 8h10M10 5l3 3-3 3"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <div
              class="w-8 h-[2px]"
              :style="{ backgroundColor: `${nextTier.hexColor}60` }"
            />
          </div>
          <span class="text-[9px] text-purple-gray">
            {{ t('tierComparison.ptsAway') }}
          </span>
        </div>

        <!-- Next tier -->
        <div class="flex-1 flex flex-col items-center gap-1.5">
          <TierBadge
            :tier="nextTier"
            :size="compact ? 'sm' : 'md'"
          />
          <span class="text-[10px] uppercase tracking-wider font-semibold" :style="{ color: nextTier.hexColor }">
            {{ t('tierComparison.nextTier') }}
          </span>
        </div>
      </div>
    </div>

    <!-- Comparison rows -->
    <div class="px-5 pb-2 space-y-1.5">
      <!-- Spins per week -->
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]">
        <span class="text-sm flex-shrink-0">🎡</span>
        <span class="text-xs text-purple-gray flex-1">{{ t('tierComparison.rows.spins') }}</span>
        <span class="text-xs text-purple-gray/60 tabular-nums">{{ currentTier.spinsPerWeek }}/wk</span>
        <svg class="w-3 h-3 text-purple-gray/30" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span
          class="text-xs font-semibold tabular-nums"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.spinsPerWeek }}/wk
        </span>
      </div>

      <!-- PM Bonus -->
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]">
        <span class="text-sm flex-shrink-0">⚡</span>
        <span class="text-xs text-purple-gray flex-1">{{ t('tierComparison.rows.pmBonus') }}</span>
        <span class="text-xs text-purple-gray/60 tabular-nums">{{ currentTier.pmBonus === '-' ? t('tierComparison.none') : currentTier.pmBonus }}</span>
        <svg class="w-3 h-3 text-purple-gray/30" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span
          class="text-xs font-semibold tabular-nums"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.pmBonus === '-' ? t('tierComparison.none') : nextTier.pmBonus }}
        </span>
      </div>

      <!-- Expiry Shield -->
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]">
        <span class="text-sm flex-shrink-0">🛡️</span>
        <span class="text-xs text-purple-gray flex-1">{{ t('tierComparison.rows.shield') }}</span>
        <span class="text-xs text-purple-gray/60 tabular-nums">{{ currentTier.expiryShield === '-' ? t('tierComparison.none') : currentTier.expiryShield }}</span>
        <svg class="w-3 h-3 text-purple-gray/30" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span
          class="text-xs font-semibold tabular-nums"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.expiryShield === '-' ? t('tierComparison.none') : nextTier.expiryShield }}
        </span>
      </div>

      <!-- Max Spins (with bonus) -->
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]">
        <span class="text-sm flex-shrink-0">🎯</span>
        <span class="text-xs text-purple-gray flex-1">{{ t('tierComparison.rows.maxSpins') }}</span>
        <span class="text-xs text-purple-gray/60 tabular-nums">{{ currentTier.maxSpinsWithBonus }}/wk</span>
        <svg class="w-3 h-3 text-purple-gray/30" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span
          class="text-xs font-semibold tabular-nums"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.maxSpinsWithBonus }}/wk
        </span>
      </div>

      <!-- Raffle Access -->
      <div
        v-if="!compact"
        class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[color-mix(in_srgb,var(--color-dark2)_70%,transparent)]"
      >
        <span class="text-sm flex-shrink-0">🎟️</span>
        <span class="text-xs text-purple-gray flex-1">{{ t('tierComparison.rows.raffleAccess') }}</span>
        <span class="text-xs text-purple-gray/60 max-w-[80px] truncate">{{ currentTier.benefits.find(b => b.toLowerCase().includes('raffle')) || t('tierComparison.starterOnly') }}</span>
        <svg class="w-3 h-3 text-purple-gray/30 flex-shrink-0" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span
          class="text-xs font-semibold max-w-[80px] truncate"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.benefits.find(b => b.toLowerCase().includes('raffle')) || t('tierComparison.moreTiers') }}
        </span>
      </div>
    </div>

    <!-- CTA -->
    <div class="px-5 pb-5 pt-3">
      <button
        class="w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:brightness-110"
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
