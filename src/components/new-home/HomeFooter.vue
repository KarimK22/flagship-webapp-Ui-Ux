<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import GlowText from '@/components/glow-text/GlowText.vue'
import { EButtonColor } from '@/types/shared/button'
</script>

<template>
  <footer class="mt-8 py-12 border-t border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]">
    <div class="container">
      <!-- CTA banner — same card pattern as WheelsOverview -->
      <div
        class="rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] px-8 py-10 mb-12 text-center shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]"
      >
        <GlowText
          class="text-[32px] leading-8 tracking-[-1.28px] max-w-[400px] mx-auto !font-normal mb-4"
          text="Ready to Start Winning?"
          variant="orange"
        />
        <p class="text-purple-gray mb-6 max-w-md mx-auto text-base -tracking-[0.6px]">
          Join 15,950+ stakers already earning daily rewards and winning real prizes.
        </p>
        <GlowButton
          :color="EButtonColor.BLUE"
          class="w-[200px]"
        >
          <span class="tracking-[-0.42px]">Start Staking</span>
        </GlowButton>
      </div>

      <!-- Bottom: Links -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-lavender font-medium text-xl tracking-[-0.8px]">
          LINGO
        </div>

        <p class="text-sm text-purple-gray">
          &copy; 2026 Lingo. All rights reserved.
        </p>

        <div class="flex items-center gap-6">
          <router-link
            to="/terms-of-service"
            class="text-sm text-purple-gray hover:text-lavender transition-colors"
          >
            Terms & Conditions
          </router-link>
          <router-link
            to="/privacy-policy"
            class="text-sm text-purple-gray hover:text-lavender transition-colors"
          >
            Privacy Policy
          </router-link>
          <router-link
            to="/faq"
            class="text-sm text-purple-gray hover:text-lavender transition-colors"
          >
            FAQ
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>
