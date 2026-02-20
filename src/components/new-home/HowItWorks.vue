<template>
  <section class="py-10">
    <div class="container">
      <!-- Section header — same typography as RewardsView/WheelsOverview -->
      <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px] mb-4">
        How It Works
      </h1>
      <p class="text-lavender/70 text-base mb-8">
        Three simple steps to start winning real prizes
      </p>

      <!-- Step cards — same card pattern as WheelsOverview buttons -->
      <div class="space-y-4">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="flex w-full items-center justify-between gap-4 rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-7 text-left text-inherit shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--color-lavender)_50%,transparent)] hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-lavender)_20%,transparent),0_12px_30px_color-mix(in_srgb,var(--color-dark1)_40%,transparent)]"
        >
          <div class="flex items-center gap-4">
            <!-- Step number badge — sosiska style from RaffleCardContent -->
            <span class="inline-flex bg-sosiska/[88%] backdrop-blur-[2px] px-3 py-1 rounded-[80px] h-10 min-w-[40px] text-xl leading-8 -tracking-[1px] items-center justify-center">
              <span class="mx-auto font-normal">{{ i + 1 }}</span>
            </span>
            <div>
              <div class="text-2xl sm:text-3xl font-medium text-lavender">
                {{ step.title }}
              </div>
              <div class="mt-2 text-lavender/70 text-base sm:text-lg">
                {{ step.description }}
              </div>
            </div>
          </div>
          <!-- Chevron arrow — same as WheelsOverview -->
          <svg
            class="shrink-0 text-[color-mix(in_srgb,var(--color-lavender)_60%,transparent)]"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    title: 'Stake LINGO',
    description: 'Stake as little as $500 worth of LINGO tokens. Choose your tier for bigger multipliers and more rewards.',
  },
  {
    title: 'Earn Spins & Entries',
    description: 'Get daily wheel spins and raffle entries automatically. Higher tiers earn more entries and bigger prizes.',
  },
  {
    title: 'Win Real Prizes',
    description: 'Win iPhones, Rolexes, gaming PCs, and more. Prizes ship worldwide directly to your door.',
  },
]
</script>
