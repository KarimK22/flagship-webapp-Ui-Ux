<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'
import { LingoRouteName } from '@/router/routes'
import { useBalance } from '@/composables/contracts/balance'

const router = useRouter()
const { totalClaimableBalance } = useBalance()

// Demo mode toggle — forces card visible with mock amount
const demoMode = ref(false)
const DEMO_AMOUNT = 1250

const claimableAmount = computed(() => {
  if (demoMode.value) return DEMO_AMOUNT
  return totalClaimableBalance.value
})

const hasClaimable = computed(() => {
  return claimableAmount.value > 0
})

const formattedAmount = computed(() => {
  return claimableAmount.value.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
})

function goToClaim() {
  router.push({ name: LingoRouteName.CLAIM })
}

function toggleDemo() {
  demoMode.value = !demoMode.value
}
</script>

<template>
  <!-- Demo toggle (dev only — remove before production) -->
  <button
    class="mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-colors duration-200 cursor-pointer"
    :class="demoMode
      ? 'bg-[#5EB851]/15 text-[#5EB851] border border-[#5EB851]/25'
      : 'bg-dark3/50 text-purple-gray/60 border border-dark3 hover:text-purple-gray'"
    type="button"
    @click="toggleDemo"
  >
    <div
      class="w-1.5 h-1.5 rounded-full"
      :class="demoMode ? 'bg-[#5EB851]' : 'bg-purple-gray/40'"
    />
    {{ demoMode ? 'Demo ON' : 'Demo claim' }}
  </button>

  <!-- Claim card — only visible when there's something to claim -->
  <Transition
    enter-active-class="transition-all duration-500 ease-out"
    leave-active-class="transition-all duration-300 ease-in"
    enter-from-class="opacity-0 -translate-y-3 scale-[0.98]"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 -translate-y-3 scale-[0.98]"
  >
    <div
      v-if="hasClaimable"
      class="border rounded-2xl p-5 md:p-6 overflow-hidden relative"
      style="
        border-color: color-mix(in srgb, #5EB851 30%, transparent);
        background: radial-gradient(120% 120% at 0% 0%, color-mix(in srgb, #5EB851 8%, transparent) 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 50%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%);
      "
    >
      <!-- Subtle glow -->
      <div class="absolute top-0 right-0 w-[200px] h-[100px] rounded-full bg-[#5EB851] opacity-[0.06] blur-[60px] pointer-events-none" />

      <div class="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <!-- Icon -->
          <div class="w-11 h-11 rounded-xl bg-[#5EB851]/15 border border-[#5EB851]/20 flex items-center justify-center flex-shrink-0">
            <svg
              class="w-5 h-5 text-[#5EB851]"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 2v16M6 6l4-4 4 4"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <rect
                x="3"
                y="10"
                width="14"
                height="8"
                rx="2"
                stroke="currentColor"
                stroke-width="1.5"
              />
            </svg>
          </div>

          <div>
            <div class="flex items-center gap-2 mb-0.5">
              <h3 class="text-base font-semibold text-lavender">
                Claim Rewards
              </h3>
              <div class="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5EB851]/12 border border-[#5EB851]/20">
                <div class="w-1.5 h-1.5 rounded-full bg-[#5EB851] animate-pulse" />
                <span class="text-[10px] font-bold text-[#5EB851] uppercase tracking-wider">Ready</span>
              </div>
            </div>
            <p class="text-sm text-purple-gray">
              You have
              <span class="text-[#5EB851] font-semibold">{{ formattedAmount }} LINGO</span>
              available to claim
            </p>
          </div>
        </div>

        <GlowButton
          :color="EButtonColor.BLUE"
          class="flex-shrink-0"
          @click="goToClaim"
        >
          Claim Now
        </GlowButton>
      </div>
    </div>
  </Transition>
</template>
