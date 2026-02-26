<template>
  <div class="relative border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-[32px] p-5 overflow-hidden">
    <div class="flex items-center gap-5">
      <!-- APY Gauge (Squircle) -->
      <div class="relative w-[152px] h-[152px] flex-shrink-0">
        <!-- Background squircle -->
        <div class="absolute inset-0 rounded-[32px] bg-[#0C0C14]" />

        <!-- Glow effect layer (blurred behind border) -->
        <div class="absolute inset-0 rounded-[32px] overflow-hidden blur-[8px]">
          <div class="absolute -top-[16px] -left-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-80" style="border-radius: 50%;" />
          <div class="absolute -top-[8px] left-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-60" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute top-[2px] left-[12px] w-[40px] h-[24px] bg-[#FF7847] opacity-50" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute top-[10px] left-[18px] w-[24px] h-[8px] bg-white opacity-40" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute -bottom-[16px] -right-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-80" style="border-radius: 50%;" />
          <div class="absolute -bottom-[8px] right-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-60" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute bottom-[2px] right-[12px] w-[40px] h-[24px] bg-[#FF7847] opacity-50" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute bottom-[10px] right-[18px] w-[24px] h-[8px] bg-white opacity-40" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
        </div>

        <!-- Inner fill of squircle -->
        <div class="absolute inset-0 rounded-[32px] overflow-hidden">
          <div class="absolute -top-[16px] -left-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-30 blur-[40px]" style="border-radius: 50%;" />
          <div class="absolute -top-[8px] left-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-25 blur-[28px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute -bottom-[16px] -right-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-30 blur-[40px]" style="border-radius: 50%;" />
          <div class="absolute -bottom-[8px] right-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-25 blur-[28px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
        </div>

        <!-- Glowing border of squircle -->
        <div class="absolute inset-0 rounded-[32px] overflow-hidden">
          <div class="absolute -top-[16px] -left-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-60 blur-[8px]" style="border-radius: 50%;" />
          <div class="absolute -top-[8px] left-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-50 blur-[6px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute top-[2px] left-[12px] w-[40px] h-[24px] bg-[#FF7847] opacity-40 blur-[4px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute top-[10px] left-[18px] w-[24px] h-[8px] bg-white opacity-30 blur-[2px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute -bottom-[16px] -right-[16px] w-[104px] h-[32px] bg-[#C95CFF] opacity-60 blur-[8px]" style="border-radius: 50%;" />
          <div class="absolute -bottom-[8px] right-[4px] w-[64px] h-[32px] bg-[#FF7847] opacity-50 blur-[6px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute bottom-[2px] right-[12px] w-[40px] h-[24px] bg-[#FF7847] opacity-40 blur-[4px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          <div class="absolute bottom-[10px] right-[18px] w-[24px] h-[8px] bg-white opacity-30 blur-[2px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
        </div>

        <!-- Border stroke -->
        <div class="absolute inset-0 rounded-[32px] border border-[#1C1C29]" />

        <!-- APY text centered -->
        <div class="absolute inset-0 flex flex-col items-center justify-center z-10">
          <span class="text-[50px] font-bold text-lavender leading-none tracking-tight">{{ apy }}</span>
          <span class="text-sm text-purple-gray mt-0.5">% APY</span>
        </div>
      </div>

      <!-- Staking Info -->
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2.5 mb-1">
          <span class="text-lg font-semibold text-lavender">Staking</span>
          <span
            class="rounded-[80px] px-4 py-1.5 text-xs font-bold"
            :class="tierClass"
          >
            {{ tier }}
          </span>
        </div>
        <p class="text-[42px] font-medium text-lavender leading-tight tracking-[-2.4px]">
          $ {{ stakedAmount.toLocaleString() }}
        </p>
        <p class="text-sm text-purple-gray mt-0.5">Staked</p>
      </div>

      <!-- Dynamic CTA Button with glow -->
      <div class="relative flex-shrink-0">
        <button
          class="relative rounded-full px-10 py-4 text-base font-bold text-lavender bg-[#0C0C14] overflow-hidden whitespace-nowrap hover:brightness-110 transition-all cursor-pointer"
          @click="$emit('stake')"
        >
          <!-- Blue/Purple glow effects inside button -->
          <div class="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
            <div class="absolute -top-[28px] left-[10px] w-[104px] h-[32px] bg-[#3333FF] opacity-70 blur-[40px]" style="border-radius: 50%;" />
            <div class="absolute -top-[4px] left-[30px] w-[64px] h-[32px] bg-[#C95CFF] opacity-50 blur-[28px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute top-[4px] left-[40px] w-[40px] h-[24px] bg-[#C95CFF] opacity-40 blur-[16px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute top-[8px] left-[46px] w-[24px] h-[8px] bg-white opacity-30 blur-[7px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute -bottom-[28px] right-[10px] w-[104px] h-[32px] bg-[#3333FF] opacity-70 blur-[40px]" style="border-radius: 50%;" />
            <div class="absolute -bottom-[4px] right-[30px] w-[64px] h-[32px] bg-[#C95CFF] opacity-50 blur-[28px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute bottom-[4px] right-[40px] w-[40px] h-[24px] bg-[#C95CFF] opacity-40 blur-[16px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute bottom-[8px] right-[46px] w-[24px] h-[8px] bg-white opacity-30 blur-[7px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          </div>
          <!-- Border glow -->
          <div class="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
            <div class="absolute -top-[28px] left-[10px] w-[104px] h-[32px] bg-[#3333FF] opacity-80 blur-[8px]" style="border-radius: 50%;" />
            <div class="absolute -top-[4px] left-[30px] w-[64px] h-[32px] bg-[#C95CFF] opacity-60 blur-[6px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
            <div class="absolute -bottom-[28px] right-[10px] w-[104px] h-[32px] bg-[#3333FF] opacity-80 blur-[8px]" style="border-radius: 50%;" />
            <div class="absolute -bottom-[4px] right-[30px] w-[64px] h-[32px] bg-[#C95CFF] opacity-60 blur-[6px]" style="border-radius: 50%; mix-blend-mode: plus-lighter;" />
          </div>
          <!-- Button border -->
          <div class="absolute inset-0 rounded-full border border-[#1C1C29] pointer-events-none" />
          <!-- Button text -->
          <span class="relative z-10">{{ dynamicCtaText }}</span>
        </button>
      </div>
    </div>

    <!-- Tier requirement checklist + dual progress bars -->
    <div
      v-if="tierNextTier"
      class="mt-5 pt-4 border-t border-[color-mix(in_srgb,var(--color-purple-gray)_12%,transparent)]"
    >
      <div class="flex flex-col md:flex-row gap-4 md:gap-8">
        <!-- Tier requirement checklist -->
        <div class="flex-1 space-y-2">
          <p class="text-[10px] font-semibold uppercase tracking-wider text-purple-gray mb-2">
            {{ tierNextTier.name }} Requirements
          </p>
          <!-- Stake requirement -->
          <div class="flex items-center gap-2">
            <div
              class="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
              :class="stakeRequirementMet ? 'bg-green1/20' : 'bg-[#FF7847]/15'"
            >
              <svg
                v-if="stakeRequirementMet"
                class="w-2.5 h-2.5 text-green1"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M3 6L5 8L9 4"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span
                v-else
                class="text-[8px] text-[#FF7847]"
              >!</span>
            </div>
            <span class="text-xs text-purple-gray">
              Stake:
              <span :class="stakeRequirementMet ? 'text-green1' : 'text-[#FF7847]'">
                ${{ tierStakeUsd.toLocaleString() }}
              </span>
              / ${{ tierNextTier.stakeMinUsd.toLocaleString() }}
              <span
                v-if="stakeRequirementMet"
                class="text-green1"
              >&#10003;</span>
            </span>
          </div>
          <!-- Lock requirement -->
          <div
            v-if="tierNextTier.lockMonthsMin > 0"
            class="flex items-center gap-2"
          >
            <div
              class="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
              :class="lockRequirementMet ? 'bg-green1/20' : 'bg-[#FF7847]/15'"
            >
              <svg
                v-if="lockRequirementMet"
                class="w-2.5 h-2.5 text-green1"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M3 6L5 8L9 4"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span
                v-else
                class="text-[8px] text-[#FF7847]"
              >!</span>
            </div>
            <span class="text-xs text-purple-gray">
              Lock:
              <span :class="lockRequirementMet ? 'text-green1' : 'text-[#FF7847]'">
                {{ tierLockMonths }}mo
              </span>
              / {{ tierNextTier.lockMonthsMin }}mo
              <span
                v-if="lockRequirementMet"
                class="text-green1"
              >&#10003;</span>
            </span>
          </div>
        </div>

        <!-- Dual progress bars -->
        <div class="flex-1 space-y-3">
          <!-- Score progress -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <span class="text-[10px] text-purple-gray">Score Progress</span>
              <span
                class="text-[10px] font-semibold tabular-nums"
                :style="{ color: tierNextTier.hexColor }"
              >
                {{ tierTotalScore.toLocaleString() }}/{{ tierNextTier.scoreMin.toLocaleString() }}
              </span>
            </div>
            <div class="h-1.5 rounded-full bg-dark3 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700 ease-out"
                :style="{
                  width: `${tierProgressToNext}%`,
                  background: `linear-gradient(90deg, ${tierCurrentTier.hexColor}, ${tierNextTier.hexColor})`,
                }"
              />
            </div>
          </div>
          <!-- Stake progress -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <span class="text-[10px] text-purple-gray">Stake Progress</span>
              <span
                class="text-[10px] font-semibold tabular-nums"
                :style="{ color: tierNextTier.hexColor }"
              >
                ${{ tierStakeUsd.toLocaleString() }}/${{ tierNextTier.stakeMinUsd.toLocaleString() }}
              </span>
            </div>
            <div class="h-1.5 rounded-full bg-dark3 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700 ease-out"
                :style="{
                  width: `${Math.min(100, tierNextTier.stakeMinUsd > 0 ? (tierStakeUsd / tierNextTier.stakeMinUsd) * 100 : 100)}%`,
                  backgroundColor: tierNextTier.hexColor,
                }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTierProgression } from '@/composables/use-tier-progression'

const props = defineProps<{
  apy: number
  tier: string
  stakedAmount: number
}>()

defineEmits<{
  (e: 'stake'): void
}>()

const {
  currentTier: tierCurrentTier,
  nextTier: tierNextTier,
  progressToNextTier: tierProgressToNext,
  totalScore: tierTotalScore,
  stakeUsd: tierStakeUsd,
  lockMonths: tierLockMonths,
} = useTierProgression()

const stakeRequirementMet = computed(() =>
  tierNextTier.value ? tierStakeUsd.value >= tierNextTier.value.stakeMinUsd : true,
)

const lockRequirementMet = computed(() =>
  tierNextTier.value ? tierLockMonths.value >= tierNextTier.value.lockMonthsMin : true,
)

const dynamicCtaText = computed(() => {
  if (!tierNextTier.value) return 'Stake More!'
  if (!stakeRequirementMet.value) {
    const diff = tierNextTier.value.stakeMinUsd - tierStakeUsd.value
    return `Stake $${diff.toLocaleString()} more`
  }
  if (!lockRequirementMet.value) {
    return `Lock for ${tierNextTier.value.lockMonthsMin}mo`
  }
  return `Unlock ${tierNextTier.value.name}`
})

const tierClass = computed(() => {
  switch (props.tier.toLowerCase()) {
    case 'explorer': return 'bg-transparent text-tier-explorer border border-tier-explorer/30'
    case 'member': return 'bg-transparent text-tier-member border border-tier-member/30'
    case 'holder': return 'bg-transparent text-tier-holder border border-tier-holder/30'
    case 'elite': return 'bg-transparent text-tier-elite border border-tier-elite/30'
    case 'legend': return 'bg-transparent text-tier-legend border border-tier-legend/30'
    case 'gold': return 'bg-transparent text-tier-gold border border-tier-gold/30'
    case 'silver': return 'bg-transparent text-tier-silver border border-tier-silver/30'
    case 'diamond': return 'bg-transparent text-tier-diamond border border-tier-diamond/30'
    case 'bronze': return 'bg-transparent text-tier-bronze border border-tier-bronze/30'
    default: return 'bg-transparent text-tier-explorer border border-tier-explorer/30'
  }
})
</script>
