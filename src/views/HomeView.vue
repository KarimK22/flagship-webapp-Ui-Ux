<template>
  <!-- Same layout structure as StakingView -->
  <div class="py-10 px-4 md:px-6 flex flex-col relative overflow-hidden md:overflow-visible">
    <HeroBackground class="!w-screen !top-[218.672px]" />

    <!-- Hero: GlowText headline + CTA + stats cards -->
    <HeroSection
      @stake="handleStake"
      @learn-more="scrollToHowItWorks"
    />
  </div>

  <!-- Main content — same structure as StakingView lower section -->
  <div class="flex flex-col px-6 pb-12">
    <!-- How It Works -->
    <div ref="howItWorksRef">
      <HowItWorks />
    </div>

    <!-- Spin Wheel -->
    <SpinWheelSection />

    <!-- Staking info cards — same as APYDetails -->
    <div class="py-10">
      <div class="container">
        <h1 class="text-lavender text-5.5xl leading-tightest tracking-tighter mb-6">
          Your Staking
        </h1>
      </div>
      <div class="container">
        <StakingCard
          :apy="12"
          tier="Gold"
          :staked-amount="4850"
        />
      </div>
    </div>

    <!-- Live Raffles -->
    <RafflesSection />

    <!-- Live Wins + Trading Boosts -->
    <section class="py-10">
      <div class="container">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Live Wins — same card pattern -->
          <div class="flex-1 rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] p-6 shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]">
            <LiveWins :wins="liveWins" />
          </div>
          <!-- Trading Boosts -->
          <div class="md:w-[340px]">
            <TradingBoosts :boosts="tradingBoosts" />
          </div>
        </div>
      </div>
    </section>

    <!-- Dream Reward -->
    <DreamRewardCard
      title="Custom Gaming PC"
      :value="3500"
      :score="2840"
      :max-score="5000"
      :rank="42"
      :total-participants="1250"
      :days-left="4"
      :hours-left="12"
    />

    <!-- Staking Tiers -->
    <StakingTiers />

    <!-- Social Proof -->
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
import StakingTiers from '@/components/new-home/StakingTiers.vue'
import SocialProof from '@/components/new-home/SocialProof.vue'
import HomeFooter from '@/components/new-home/HomeFooter.vue'

const router = useRouter()
const howItWorksRef = ref<HTMLElement>()

function handleStake() {
  router.push('/staking')
}

function scrollToHowItWorks() {
  howItWorksRef.value?.scrollIntoView({ behavior: 'smooth' })
}

const liveWins = [
  { prize: 'AirPods Pro', user: 'alex_m', time: '2m ago', color: '#C95CFF' },
  { prize: '$50 USDC', user: 'crypto_k', time: '8m ago', color: '#5EB851' },
  { prize: '250 Powermiles', user: 'whale_3', time: '12m ago', color: '#FF7847' },
  { prize: 'Raffle Entry', user: 'luna_22', time: '15m ago', color: '#5858F5' },
  { prize: '$25 LINGO', user: 'staker_99', time: '18m ago', color: '#FFBC70' },
]

const tradingBoosts = [
  { value: '2x', label: 'Spin Multiplier', active: true },
  { value: '3x', label: 'Raffle Entries', active: true },
  { value: '1.5x', label: 'Powermiles Boost', active: false },
]
</script>
