<template>
  <div class="flex flex-col w-full bg-background -mt-20 -mb-24 pt-24 overflow-hidden relative">
    <!-- Background texture (same as StakingView) -->
    <HeroBackground class="!w-screen !top-[200px]" />

    <!-- Hero: Clean headline + single CTA + featured prize -->
    <HeroSection
      @stake="handleStake"
      @learn-more="scrollToHowItWorks"
    />

    <!-- Fastest Path Card (personalized weekly opportunity) -->
    <FastestPathCard />

    <!-- Weekly Tasks Bar -->
    <WeeklyTasksBar
      :tasks="weeklyTasks"
      :completed-count="completedCount"
      :total-count="totalCount"
      @view-all="router.push('/rewards?tab=tasks')"
    />

    <!-- Dream Reward: Featured reward with progress ring (promoted to top) -->
    <DreamRewardCard
      title="Custom Gaming PC"
      :value="3500"
      :score="2840"
      :max-score="5000"
      :rank="42"
      :total-participants="1250"
      :days-left="4"
      :hours-left="12"
      dream-score-gap="160"
      target-rank="38"
      target-percentile="top 3%"
      milestone-text="Top 50 unlocks early access to prize selection"
    />

    <!-- Glow separator (purple/blue) -->
    <div class="relative w-full h-[200px] -my-16 pointer-events-none overflow-hidden">
      <div class="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[200px] rounded-full bg-[#C95CFF] opacity-[0.12] blur-[140px]" />
      <div class="absolute top-1/2 left-1/2 -translate-y-1/2 w-[400px] h-[200px] rounded-full bg-[#5858F5] opacity-[0.12] blur-[140px]" />
    </div>

    <!-- How It Works: 3-step explainer -->
    <div ref="howItWorksRef">
      <HowItWorks />
    </div>

    <!-- Glow separator (blue/cyan) -->
    <div class="relative w-full h-[200px] -my-16 pointer-events-none overflow-hidden">
      <div class="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[200px] rounded-full bg-[#5858F5] opacity-[0.12] blur-[140px]" />
      <div class="absolute top-1/2 right-1/3 -translate-y-1/2 w-[400px] h-[200px] rounded-full bg-[#00C8FF] opacity-[0.10] blur-[140px]" />
    </div>

    <!-- Spin Wheel: Interactive wheel with explanation -->
    <SpinWheelSection />

    <!-- Divider -->
    <div class="w-full h-px bg-gradient-to-r from-transparent via-dark3 to-transparent" />

    <!-- Staking Card: APY display with neon glow gauge -->
    <section class="px-6 md:px-16 lg:px-24 py-10">
      <div class="max-w-5xl mx-auto">
        <StakingCard
          :apy="12"
          :tier="currentTier.name"
          :staked-amount="4850"
        />
      </div>
    </section>

    <!-- Divider -->
    <div class="w-full h-px bg-gradient-to-r from-transparent via-dark3 to-transparent" />

    <!-- Live Raffles: Cards with enter CTA -->
    <RafflesSection />

    <!-- Divider -->
    <div class="w-full h-px bg-gradient-to-r from-transparent via-dark3 to-transparent" />

    <!-- Live Wins + Trading Boosts: Side by side -->
    <section class="px-6 md:px-16 lg:px-24 py-10">
      <div class="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
        <!-- Live Wins -->
        <div class="flex-1 border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl p-6">
          <LiveWins :wins="liveWins" />
        </div>
        <!-- Trading Boosts -->
        <div class="md:w-[340px]">
          <TradingBoosts :boosts="tradingBoosts" />
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="w-full h-px bg-gradient-to-r from-transparent via-dark3 to-transparent" />

    <!-- LINGO Score Tiers: 5-tier comparison -->
    <NewTierCards />

    <!-- Divider -->
    <div class="w-full h-px bg-gradient-to-r from-transparent via-dark3 to-transparent" />

    <!-- Social Proof: Real winners + live feed -->
    <SocialProof />

    <!-- Footer: Final CTA + links -->
    <HomeFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HeroBackground from '@/components/textures/HeroBackground.vue'
import HeroSection from '@/components/new-home/HeroSection.vue'
import HowItWorks from '@/components/new-home/HowItWorks.vue'
import SpinWheelSection from '@/components/new-home/SpinWheelSection.vue'
import StakingCard from '@/components/new-home/StakingCard.vue'
import RafflesSection from '@/components/new-home/RafflesSection.vue'
import LiveWins from '@/components/new-home/LiveWins.vue'
import TradingBoosts from '@/components/new-home/TradingBoosts.vue'
import DreamRewardCard from '@/components/new-home/DreamRewardCard.vue'
import NewTierCards from '@/components/new-home/NewTierCards.vue'
import WeeklyTasksBar from '@/components/new-home/WeeklyTasksBar.vue'
import FastestPathCard from '@/components/new-home/FastestPathCard.vue'
import SocialProof from '@/components/new-home/SocialProof.vue'
import HomeFooter from '@/components/new-home/HomeFooter.vue'
import { useLingoScore } from '@/composables/use-lingo-score'
import { useWeeklyTasks } from '@/composables/use-weekly-tasks'

const router = useRouter()
const howItWorksRef = ref<HTMLElement>()
const { currentTier } = useLingoScore()
const { tasks: weeklyTasks, completedCount, totalCount } = useWeeklyTasks()

function handleStake() {
  router.push('/staking')
}

function scrollToHowItWorks() {
  howItWorksRef.value?.scrollIntoView({ behavior: 'smooth' })
}

const liveWins = [
  { prize: 'AirPods Pro', user: 'alex_m', time: '2m ago', color: '#C95CFF', tier: 'Legend', tierColor: '#FFBC70' },
  { prize: '$50 USDC', user: 'crypto_k', time: '8m ago', color: '#5EB851', tier: 'Elite', tierColor: '#C95CFF' },
  { prize: '250 Powermiles', user: 'whale_3', time: '12m ago', color: '#FF7847', tier: 'Holder', tierColor: '#5858F5' },
  { prize: 'Raffle Entry', user: 'luna_22', time: '15m ago', color: '#5858F5', tier: 'Member', tierColor: '#5EB851' },
  { prize: '$25 LINGO', user: 'staker_99', time: '18m ago', color: '#FFBC70', tier: 'Legend', tierColor: '#FFBC70' },
]

const tradingBoosts = [
  { value: '2x', label: 'Spin Multiplier', active: true },
  { value: '3x', label: 'Raffle Entries', active: true },
  { value: '1.5x', label: 'Powermiles Boost', active: false },
]
</script>
