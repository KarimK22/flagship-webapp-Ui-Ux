<template>
  <div class="container">
    <div
      v-if="!activeWheel"
      class="space-y-6 mt-6"
    >
      <!-- ─── Spins Summary Bar ─── -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 rounded-2xl border border-[color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)]">
        <!-- Total spins -->
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <div class="w-11 h-11 rounded-xl bg-[#C95CFF]/15 border border-[#C95CFF]/20 flex items-center justify-center flex-shrink-0">
            <svg
              class="w-5 h-5 text-[#C95CFF]"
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
                d="M10 6v4l2.5 2.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div>
            <div class="flex items-baseline gap-1.5">
              <span class="text-2xl font-bold text-lavender tabular-nums">{{ totalAvailableSpins }}</span>
              <span class="text-sm text-purple-gray">{{ t('wheels.spinsAvailable') }}</span>
            </div>
            <div class="text-xs text-purple-gray/60 mt-0.5">
              {{ t('wheels.acrossAllWheels') }}
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="hidden sm:block w-px h-10 bg-dark3" />
        <div class="sm:hidden h-px w-full bg-dark3" />

        <!-- Quick stats -->
        <div class="flex items-center gap-6 flex-shrink-0">
          <div class="text-center">
            <div class="text-lg font-bold text-lavender tabular-nums">
              {{ wheelsUnlocked }}
            </div>
            <div class="text-[10px] text-purple-gray/60 uppercase tracking-wider">
              {{ t('wheels.unlocked') }}
            </div>
          </div>
          <div class="text-center">
            <div class="text-lg font-bold text-[#5EB851] tabular-nums">
              {{ bestExpectedValue }}
            </div>
            <div class="text-[10px] text-purple-gray/60 uppercase tracking-wider">
              {{ t('wheels.bestAvgValue') }}
            </div>
          </div>
        </div>
      </div>

      <!-- ─── Recent Winners Ticker ─── -->
      <RecentWinnersTicker />

      <!-- ─── Wheel Cards ─── -->
      <div class="space-y-4">
        <WheelOverviewCard
          v-for="card in wheelCards"
          :key="card.value"
          :title="card.title"
          :description="card.description"
          :color="card.color"
          :prizes="card.prizes"
          :expected-value="card.expectedValue"
          :spins-available="card.spinsAvailable"
          :total-spins="card.totalSpins"
          :is-locked="card.isLocked"
          :lock-reason="card.lockReason"
          :frequency="card.frequency"
          :tier-label="card.tierLabel"
          :current-spins-per-week="currentTier.spinsPerWeek"
          :next-tier-spins-per-week="nextTier?.spinsPerWeek"
          :next-tier-name="nextTier?.name"
          :next-tier-color="nextTier?.hexColor"
          @click="goToWheel(card.value)"
        />
      </div>
    </div>

    <div v-else>
      <button
        class="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-dark3)_80%,transparent)] bg-[color-mix(in_srgb,var(--color-dark3)_70%,transparent)] px-4 text-sm font-semibold text-[color-mix(in_srgb,var(--color-lavender)_80%,transparent)] transition-[border-color,color] duration-200 hover:border-[color-mix(in_srgb,var(--color-lavender)_60%,transparent)] hover:text-lavender cursor-pointer"
        type="button"
        @click="clearWheel"
      >
        <ChevronLeft :size="16" />
        {{ t('views.rewardsView.backToWheels') }}
      </button>

      <div
        v-if="activeWheel === 'whale'"
        class="-mt-8"
      >
        <WhaleSpins />
      </div>
      <div
        v-else-if="activeWheel === 'staking'"
        class="-mt-8"
      >
        <WheelStaking />
      </div>
      <div
        v-else
        class="-mt-8"
      >
        <TieredStakingWheels />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ChevronLeft } from 'lucide-vue-next'
import WhaleSpins from '@/components/rewards/WhaleSpins.vue'
import WheelStaking from '@/components/rewards/WheelStaking.vue'
import TieredStakingWheels from '@/components/rewards/TieredStakingWheels.vue'
import WheelOverviewCard from '@/components/rewards/wheel/WheelOverviewCard.vue'
import RecentWinnersTicker from '@/components/rewards/wheel/RecentWinnersTicker.vue'
import { useGetMe } from '@/composables/get-me'
import { useTierProgression } from '@/composables/use-tier-progression'

type WheelValue = 'whale' | 'staking' | 'tiered'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const { isConnected } = useGetMe()
const { currentTier, nextTier } = useTierProgression()

const activeWheel = computed<WheelValue | null>(() => {
  const wheel = route.query.wheel
  if (wheel === 'whale' || wheel === 'staking' || wheel === 'tiered') {
    return wheel
  }
  return null
})

// Mock spin data — will be replaced with real API data
// When APIs are connected, pull from useWheelSpin(), useStakingWheelSpin(), useTieredStakingWheels()
const mockSpinData = computed(() => {
  if (!isConnected.value) {
    return { welcome: 0, staking: 0, vip: 0, welcomeTotal: 2, stakingTotal: 4, vipTotal: 1 }
  }
  return {
    welcome: 2,
    staking: 3,
    vip: 0,
    welcomeTotal: 2,
    stakingTotal: 4,
    vipTotal: 1,
  }
})

const totalAvailableSpins = computed(() => {
  const d = mockSpinData.value
  return d.welcome + d.staking + d.vip
})

const wheelsUnlocked = computed(() => {
  // Mock: Welcome always unlocked, Staking unlocked if connected, VIP locked
  if (!isConnected.value) return 0
  return 2 // Welcome + Staking Rewards
})

const bestExpectedValue = computed(() => {
  if (!isConnected.value) return '$0'
  return '$7.00' // Best unlocked wheel avg
})

const wheelCards = computed(() => [
  {
    value: 'staking' as const,
    title: t('wheels.welcomeWheel'),
    description: t('wheels.welcomeDesc'),
    color: '#5EB851',
    tierLabel: undefined,
    prizes: [
      { name: '500 PM', value: '' },
      { name: '$5 USDC', value: '' },
      { name: '1000 PM', value: '' },
      { name: 'Raffle Entry', value: '' },
    ],
    expectedValue: '$4.93',
    spinsAvailable: mockSpinData.value.welcome,
    totalSpins: mockSpinData.value.welcomeTotal,
    isLocked: !isConnected.value,
    lockReason: t('wheels.lockStake3mo'),
    frequency: t('wheels.monthly'),
  },
  {
    value: 'tiered' as const,
    title: t('wheels.stakingRewardsWheel'),
    description: t('wheels.stakingRewardsDesc'),
    color: '#5858F5',
    tierLabel: 'Bronze — Diamond',
    prizes: [
      { name: '$10 USDC', value: '' },
      { name: '$25 Voucher', value: '' },
      { name: '2500 PM', value: '' },
      { name: '$50 LINGO', value: '' },
    ],
    expectedValue: '$1.50 – $12',
    spinsAvailable: mockSpinData.value.staking,
    totalSpins: mockSpinData.value.stakingTotal,
    isLocked: !isConnected.value,
    lockReason: t('wheels.lockStakeMore'),
    frequency: t('wheels.weekly'),
  },
  {
    value: 'whale' as const,
    title: t('wheels.vipWheel'),
    description: t('wheels.vipDesc'),
    color: '#FFBC70',
    tierLabel: 'VIP',
    prizes: [
      { name: 'AirPods Pro', value: '' },
      { name: '$100 USDC', value: '' },
      { name: '$50 Voucher', value: '' },
      { name: 'Exclusive NFT', value: '' },
    ],
    expectedValue: '$13.30',
    spinsAvailable: mockSpinData.value.vip,
    totalSpins: mockSpinData.value.vipTotal,
    isLocked: true,
    lockReason: t('wheels.lockVip'),
    frequency: t('wheels.monthly'),
  },
])

const goToWheel = (wheel: WheelValue) => {
  router.push({
    query: {
      ...route.query,
      wheel,
    },
  })
}

const clearWheel = () => {
  const nextQuery = { ...route.query }
  delete nextQuery.wheel
  router.push({ query: nextQuery })
}
</script>
