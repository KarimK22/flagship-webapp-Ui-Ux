<template>
  <section class="relative px-6 md:px-16 lg:px-24 pt-12 pb-16 overflow-hidden">
    <!-- Background glow effects -->
    <div class="absolute inset-0 pointer-events-none">
      <div
        class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(51,51,255,0.1)_0%,transparent_70%)]"
      />
      <div
        class="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,92,255,0.06)_0%,transparent_70%)]"
      />
    </div>

    <div class="relative max-w-6xl mx-auto">
      <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <!-- Left: Headline + CTA -->
        <div class="flex-1 text-center lg:text-left">
          <h1
            class="text-4xl md:text-5xl lg:text-6xl font-normal text-lavender leading-tight tracking-[-2.24px] mb-6"
          >
            Stake $500.<br />
            <span
              class="bg-gradient-to-r from-[#FF7847] to-[#FFBC70] bg-clip-text text-transparent"
            >
              Win up to $20,000
            </span>
            <br />in real prizes.
          </h1>

          <p class="text-lg text-lavender/70 mb-8 max-w-lg mx-auto lg:mx-0">
            Stake your LINGO tokens, earn daily spins, and win real-world prizes
            from iPhones to Rolexes.
          </p>

          <!-- Single primary CTA -->
          <div class="flex flex-col sm:flex-row items-center gap-4 mb-10 lg:justify-start justify-center">
            <GlowButton
              :color="EButtonColor.BLUE"
              class="!h-12 px-10"
              @click="$emit('stake')"
            >
              <span class="text-base font-bold">Start Staking</span>
            </GlowButton>
            <button
              class="text-lavender font-semibold text-base hover:text-white transition-colors underline underline-offset-4 decoration-purple-gray/40"
              @click="$emit('learn-more')"
            >
              How does it work?
            </button>
          </div>

          <!-- Stats bar -->
          <div class="inline-flex flex-wrap items-center gap-6 lg:gap-0 justify-center lg:justify-start border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl px-2 py-3">
            <div class="text-center px-5">
              <p class="text-2xl font-semibold text-lavender">15,950+</p>
              <p class="text-xs text-purple-gray mt-1">Active Stakers</p>
            </div>
            <div class="w-px h-12 bg-[color-mix(in_srgb,var(--color-purple-gray)_30%,transparent)] hidden sm:block" />
            <div class="text-center px-5">
              <p class="text-2xl font-semibold text-lavender">$127K+</p>
              <p class="text-xs text-purple-gray mt-1">Prizes Awarded</p>
            </div>
            <div class="w-px h-12 bg-[color-mix(in_srgb,var(--color-purple-gray)_30%,transparent)] hidden sm:block" />
            <div class="text-center px-5">
              <p class="text-2xl font-semibold text-lavender">$2.4M+</p>
              <p class="text-xs text-purple-gray mt-1">Total Staked</p>
            </div>
          </div>
        </div>

        <!-- Right: Featured Prize Card -->
        <div class="flex-shrink-0 w-full max-w-[380px]">
          <div
            class="relative border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-3xl p-6 overflow-hidden"
          >
            <!-- Card glow -->
            <div
              class="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,188,112,0.1)_0%,transparent_70%)] pointer-events-none"
            />

            <!-- Featured tag -->
            <div class="flex items-center gap-2 mb-4">
              <span
                class="bg-sosiska/[88%] backdrop-blur-[2px] text-lavender text-xs font-bold rounded-[80px] px-3 py-1"
              >
                FEATURED PRIZE
              </span>
            </div>

            <!-- Prize image -->
            <div class="flex items-center justify-center mb-4">
              <div
                class="relative w-full h-[200px] flex items-center justify-center"
              >
                <div
                  class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,92,255,0.12)_0%,transparent_70%)] rounded-2xl"
                />
                <div class="relative z-10 flex flex-col items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24 text-[#FFBC70] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                  </svg>
                  <span class="text-lavender text-sm font-semibold">Rolex Submariner</span>
                </div>
              </div>
            </div>

            <!-- Prize info -->
            <h3 class="text-xl font-medium text-lavender mb-1">
              Rolex Submariner
            </h3>
            <p class="text-lavender/70 text-sm mb-4">
              Value: <span class="text-gold font-semibold">$20,000</span>
            </p>

            <!-- Winner progress -->
            <div class="flex items-center justify-between text-xs text-purple-gray mb-2">
              <span>842 participants</span>
              <span>Drawing in 4d 12h</span>
            </div>
            <div class="w-full h-1.5 bg-dark3 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-[#C95CFF] to-[#5858F5] rounded-full"
                style="width: 68%"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'

defineEmits<{
  stake: []
  'learn-more': []
}>()
</script>
