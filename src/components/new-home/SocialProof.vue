<template>
  <section class="py-10">
    <div class="container">
      <!-- Header -->
      <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px] mb-4">
        Real People. Real Prizes.
      </h1>
      <p class="text-lavender/70 text-base mb-8">
        Join thousands of winners already earning real rewards
      </p>

      <!-- Winner cards — same card pattern as WheelsOverview buttons -->
      <div class="space-y-4">
        <div
          v-for="winner in winners"
          :key="winner.name"
          class="flex w-full items-center gap-4 rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-6 text-left text-inherit shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]"
        >
          <!-- Avatar — sosiska badge style -->
          <span
            class="inline-flex bg-sosiska/[88%] backdrop-blur-[2px] px-0 rounded-full h-10 w-10 text-lg leading-8 items-center justify-center flex-shrink-0"
          >
            <span class="font-normal">{{ winner.initials }}</span>
          </span>
          <div class="flex-1 min-w-0">
            <div class="text-xl font-medium text-lavender">
              {{ winner.name }}
              <span
                class="ml-2 text-sm font-semibold"
                :style="{ color: winner.color }"
              >
                {{ winner.tier }} Tier
              </span>
            </div>
            <div class="mt-1 text-lavender/70 text-base">
              Won <span class="text-lavender font-medium">{{ winner.prize }}</span>
              <span class="text-purple-gray"> · {{ winner.value }}</span>
            </div>
            <p class="text-purple-gray text-sm mt-2 italic">
              "{{ winner.quote }}"
            </p>
          </div>
        </div>
      </div>

      <!-- Live wins feed — same card style -->
      <div class="mt-8 rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-6 shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-2 h-2 rounded-full bg-green1 animate-pulse" />
          <span class="text-sm font-semibold text-lavender">Live Wins</span>
        </div>
        <div class="space-y-3">
          <div
            v-for="(win, i) in recentWins"
            :key="i"
            class="flex items-center justify-between py-2 border-b border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] last:border-0"
          >
            <div class="flex items-center gap-3">
              <!-- Badge — sosiska style -->
              <span
                class="inline-flex bg-sosiska/[88%] backdrop-blur-[2px] rounded-full h-8 w-8 text-sm items-center justify-center flex-shrink-0"
              >
                {{ win.user.charAt(0).toUpperCase() }}
              </span>
              <div>
                <span class="text-sm font-semibold text-lavender">{{ win.user }}</span>
                <span class="text-sm text-purple-gray"> won </span>
                <span class="text-sm font-semibold text-lavender">{{ win.prize }}</span>
              </div>
            </div>
            <span class="text-xs text-purple-gray">{{ win.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const winners = [
  {
    name: 'Alex M.',
    initials: 'AM',
    tier: 'Gold',
    prize: 'Rolex Submariner',
    value: '$20,000',
    color: 'var(--color-tier-gold)',
    quote: 'I staked for the APY and ended up winning a Rolex. Absolutely unreal experience!',
  },
  {
    name: 'Sarah K.',
    initials: 'SK',
    tier: 'Silver',
    prize: 'iPhone 16 Pro',
    value: '$1,199',
    color: 'var(--color-tier-silver)',
    quote: 'Won on my third week of staking. The daily spins make it so exciting.',
  },
  {
    name: 'CryptoWhale',
    initials: 'CW',
    tier: 'Diamond',
    prize: 'Custom Gaming PC',
    value: '$3,500',
    color: 'var(--color-tier-diamond)',
    quote: 'Diamond tier multipliers are insane. Already won multiple prizes this month.',
  },
]

const recentWins = [
  { user: 'alex_m', prize: 'AirPods Pro', time: '2m ago', color: '#C95CFF' },
  { user: 'crypto_k', prize: '$50 USDC', time: '8m ago', color: '#5EB851' },
  { user: 'whale_3', prize: '250 Powermiles', time: '12m ago', color: '#FF7847' },
  { user: 'luna_22', prize: 'Raffle Entry', time: '15m ago', color: '#5858F5' },
  { user: 'staker_99', prize: '$25 LINGO', time: '18m ago', color: '#FFBC70' },
]
</script>
