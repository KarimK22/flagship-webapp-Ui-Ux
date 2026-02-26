<script setup lang="ts">
import HeroBackground from '@/components/textures/HeroBackground.vue'
import StakingLevel from '@/components/staking-view/StakingLevel.vue'
import HoldingCards from '@/components/staking-view/HoldingCards.vue'
import HoldingActivities from '@/components/staking-view/HoldingActivities.vue'
import PowerActivities from '@/components/staking-view/PowerActivities.vue'
import StakingTokens from '@/components/staking-view/StakingTokens.vue'
import HoldingsTable from '@/components/staking-view/HoldingsTable.vue'
import APYDetails from '@/components/staking-view/APYDetails.vue'
import BuyLingoBanner from '@/components/staking-view/BuyLingoBanner.vue'
import ClaimSummaryCard from '@/components/staking-view/ClaimSummaryCard.vue'
import PMEarnRateCard from '@/components/staking-view/PMEarnRateCard.vue'
import TierProgressionCard from '@/components/lingo-score/TierProgressionCard.vue'
import TierComparisonCard from '@/components/lingo-score/TierComparisonCard.vue'
import UpgradeNudge from '@/components/lingo-score/UpgradeNudge.vue'
import HowItWorksCard from '@/components/ui/HowItWorksCard.vue'
import type { HowItWorksSection } from '@/components/ui/HowItWorksCard.vue'
import mixpanel from 'mixpanel-browser'
import { computed, onMounted } from 'vue'
import { useGetMe } from '@/composables/get-me'
import { useBalance } from '@/composables/contracts/balance'
import BaseBanner from '@/components/rewards/BaseBanner.vue'
import { useApy } from '@/composables/use-apy'
import { EButtonColor } from '@/types/shared/button'
import router from '@/router'
import { LingoRouteName } from '@/router/routes'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const { failedClaims } = useApy()
const { isConnected } = useGetMe()
const { tokenBalance } = useBalance()

const showBuyBanner = computed(() => isConnected.value && tokenBalance.value === 0)

const stakingExplainers = computed<HowItWorksSection[]>(() => [
  {
    id: 'power-miles',
    icon: '⚡',
    title: t('howItWorks.staking.powerMiles.title'),
    items: [
      t('howItWorks.staking.powerMiles.item1'),
      t('howItWorks.staking.powerMiles.item2'),
      t('howItWorks.staking.powerMiles.item3'),
      t('howItWorks.staking.powerMiles.item4'),
    ],
  },
  {
    id: 'locking',
    icon: '🔒',
    title: t('howItWorks.staking.locking.title'),
    items: [
      t('howItWorks.staking.locking.item1'),
      t('howItWorks.staking.locking.item2'),
      t('howItWorks.staking.locking.item3'),
      t('howItWorks.staking.locking.item4'),
    ],
  },
  {
    id: 'expiry-shield',
    icon: '🛡️',
    title: t('howItWorks.staking.expiryShield.title'),
    items: [
      t('howItWorks.staking.expiryShield.item1'),
      t('howItWorks.staking.expiryShield.item2'),
      t('howItWorks.staking.expiryShield.item3'),
    ],
  },
])

const goToClaimWizard = () => {
  const claimId = failedClaims.value[0].id
  router.push({
    name: LingoRouteName.CLAIM_WIZARD,
    query: {
      apy: 'true',
      claimId,
    },
  })
}

onMounted(() => {
  mixpanel.track('Staking Page View')
})
</script>

<template>
  <div class="py-10 px-4 md:px-6 flex flex-col relative overflow-hidden md:overflow-visible">
    <div
      class="container overflow-hidden mb-0 opacity-0 h-0 transition-all duration-300 ease-in-out w-full"
      :class="{ 'mb-2 sm:mb-6 opacity-100 sm:h-[72px] h-auto': isConnected && failedClaims.length > 0 }"
    >
      <BaseBanner
        :title="t('views.stakingView.warningTitle')"
        title-class="text-lg! md:text-xl! tracking-[-0.6px]! leading-tight"
        :cta-button="t('views.stakingView.retry')"
        :show-close-button="false"
        :colors="['#FF7847', '#C95CFF', '#C95CFF', '#FF7847', '#FF7847', '#FF7847', '#FF7847']"
        :button-color="EButtonColor.ORANGE"
        @cta-button-click="goToClaimWizard"
      />
    </div>
    <!-- !top-[calc(40% - 5px)] = !top-[218.672px] -->
    <HeroBackground class="!w-screen !top-[218.672px]" />
    <!-- Orbs -->
    <StakingTokens />
    <!-- Hero levels -->
    <StakingLevel />
  </div>
  <div class="flex flex-col px-6 pb-12">
    <!-- Buy LINGO banner for users with zero balance -->
    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      leave-active-class="transition-all duration-300 ease-in"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <BuyLingoBanner
        v-if="showBuyBanner"
        class="mb-6"
      />
    </Transition>

    <APYDetails />

    <!-- How It Works — right after hero stats, before action cards -->
    <div class="container mb-6">
      <HowItWorksCard :sections="stakingExplainers" />
    </div>

    <!-- Claim summary (merged from Claim nav) -->
    <div class="container mb-6">
      <ClaimSummaryCard />
    </div>

    <!-- PM Earn Rate (lock multiplier breakdown) -->
    <div class="container mb-6">
      <PMEarnRateCard />
    </div>

    <!-- PM Upgrade Nudge -->
    <div class="container mb-6">
      <UpgradeNudge context="pm-earn-rate" />
    </div>

    <!-- You vs Next Tier (compact side-by-side comparison) -->
    <div class="container mb-6">
      <TierComparisonCard compact />
    </div>

    <!-- Tier Progression (compact Starbucks-style loyalty card) -->
    <div class="container mb-6">
      <TierProgressionCard compact />
    </div>

    <HoldingCards />

    <!-- active holdings -->
    <HoldingsTable />

    <!-- power miles usage history -->
    <PowerActivities />

    <!-- holding history -->
    <HoldingActivities />
  </div>
</template>
