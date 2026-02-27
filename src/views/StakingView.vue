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
import TierJourneyCard from '@/components/lingo-score/TierJourneyCard.vue'
import UpgradeNudge from '@/components/lingo-score/UpgradeNudge.vue'
import HowItWorksCard from '@/components/ui/HowItWorksCard.vue'
import type { HowItWorksSection } from '@/components/ui/HowItWorksCard.vue'
import NewTierCards from '@/components/new-home/NewTierCards.vue'
import { TIER_DEFINITIONS } from '@/const/tiers'
import mixpanel from 'mixpanel-browser'
import { computed, onMounted } from 'vue'
import { useGetMe } from '@/composables/get-me'
import { useBalance } from '@/composables/contracts/balance'
import { useWalletConnect } from '@/composables/wallet/use-wallet-connect'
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
const { connect } = useWalletConnect()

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

    <!-- ═══ PUBLIC-FACING CONTENT (logged out) ═══ -->
    <template v-if="!isConnected">
      <!-- APY Highlight -->
      <div class="container max-w-[1320px] mb-14 flex justify-center">
        <div
          class="relative inline-flex flex-col items-center gap-3 px-14 py-10 rounded-2xl overflow-hidden"
          style="
            background: radial-gradient(ellipse 140% 80% at 50% 0%, color-mix(in srgb, var(--color-purple-gray) 12%, transparent) 0%, transparent 60%),
              linear-gradient(180deg, color-mix(in srgb, var(--color-dark2) 90%, transparent) 0%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%);
            border: 1px solid color-mix(in srgb, var(--color-purple-gray) 20%, transparent);
            box-shadow: 0 0 60px color-mix(in srgb, var(--color-purple-gray) 8%, transparent);
          "
        >
          <span class="text-xs text-purple-gray tracking-[0.2em] uppercase font-semibold">
            Current APY
          </span>
          <span class="text-7xl md:text-8xl font-bold text-lavender tracking-tight leading-none">
            12%
          </span>
          <span class="text-sm text-purple-gray/70">
            Earn LINGO rewards just by staking
          </span>
        </div>
      </div>

      <!-- What You Earn Per Tier -->
      <div class="container max-w-[1320px] mb-14">
        <h2 class="text-3xl md:text-4xl font-medium text-lavender text-center mb-3">
          What You Earn Per Tier
        </h2>
        <p class="text-purple-gray/60 text-center text-sm mb-10 max-w-xl mx-auto">
          Higher tiers unlock more spins, Power Miles bonuses, and expiry shields
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div
            v-for="tier in TIER_DEFINITIONS"
            :key="tier.id"
            class="rounded-xl p-5 text-center transition-all duration-200 hover:-translate-y-0.5"
            :style="{
              background: `linear-gradient(180deg, ${tier.hexColor}08 0%, transparent 60%), linear-gradient(180deg, color-mix(in srgb, var(--color-dark2) 92%, transparent) 0%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)`,
              border: `1px solid ${tier.hexColor}25`,
            }"
          >
            <!-- Tier name -->
            <h3
              class="text-lg font-semibold mb-3"
              :style="{ color: tier.hexColor }"
            >
              {{ tier.name }}
            </h3>

            <!-- Stats -->
            <div class="space-y-2.5">
              <!-- Spins -->
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs text-purple-gray/60">Spins/wk</span>
                <span
                  class="text-sm font-bold"
                  :style="{ color: tier.hexColor }"
                >
                  {{ tier.spinsPerWeek }}
                </span>
              </div>

              <!-- PM Bonus -->
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs text-purple-gray/60">PM Bonus</span>
                <span
                  class="text-sm font-bold"
                  :style="{ color: tier.pmBonus !== '-' ? tier.hexColor : 'var(--color-purple-gray)' }"
                >
                  {{ tier.pmBonus !== '-' ? tier.pmBonus : '—' }}
                </span>
              </div>

              <!-- Shield -->
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs text-purple-gray/60">Shield</span>
                <span
                  class="text-sm font-bold"
                  :style="{ color: tier.expiryShield !== '-' ? tier.hexColor : 'var(--color-purple-gray)' }"
                >
                  {{ tier.expiryShield !== '-' ? tier.expiryShield : '—' }}
                </span>
              </div>

              <!-- Divider -->
              <div
                class="h-px my-1"
                :style="{ backgroundColor: `${tier.hexColor}15` }"
              />

              <!-- Stake requirement -->
              <div class="text-xs text-purple-gray/50">
                <template v-if="tier.stakeMinUsd > 0">
                  Stake ${{ tier.stakeMinUsd }}+
                  <template v-if="tier.lockMonthsMin > 0">
                    · {{ tier.lockMonthsMin }}mo lock
                  </template>
                </template>
                <template v-else>
                  No stake needed
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tier Cards (reused from homepage) -->
      <NewTierCards />

      <!-- Login CTA -->
      <div class="container max-w-[1320px] mb-12 text-center">
        <h3 class="text-2xl md:text-3xl font-medium text-lavender mb-2">
          Ready to start earning?
        </h3>
        <p class="text-purple-gray/60 text-sm mb-6 max-w-md mx-auto">
          Log in to stake your LINGO and unlock tier rewards
        </p>
        <GlowButton
          :color="EButtonColor.BLUE"
          class="!h-12 px-10"
          @click.stop.prevent="connect"
        >
          <span class="text-base font-bold">Log In to Stake</span>
        </GlowButton>
      </div>
    </template>

    <!-- ═══ AUTHENTICATED CONTENT ═══ -->
    <template v-if="isConnected">
      <APYDetails />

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

      <!-- Unified Tier Journey (replaces separate TierComparisonCard + TierProgressionCard) -->
      <div class="container mb-6">
        <TierJourneyCard />
      </div>

      <HoldingCards />

      <!-- active holdings -->
      <HoldingsTable />

      <!-- power miles usage history -->
      <PowerActivities />

      <!-- holding history -->
      <HoldingActivities />

      <!-- How It Works — bottom of page -->
      <div class="container mt-8 mb-6">
        <HowItWorksCard :sections="stakingExplainers" />
      </div>
    </template>
  </div>
</template>
