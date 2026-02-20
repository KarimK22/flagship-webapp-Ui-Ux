<template>
  <!-- APY section — same card pattern as APYDetails -->
  <div class="flex gap-[5px] w-full flex-wrap justify-center md:justify-start md:flex-nowrap">
    <div
      :style="{ backgroundImage: `url(${apyBg})` }"
      class="flex flex-col gap-2 overflow-hidden rounded-2xl p-4 h-36 relative justify-between w-[237px] min-w-[237px] bg-cover bg-left"
    >
      <h2 class="whitespace-pre-line font-semibold text-lavender leading-4 tracking-wide">
        Staking Tier
      </h2>
      <h1 class="text-lavender text-5xl tracking-[-2.4px] leading-14">
        {{ tier }}
      </h1>
    </div>
    <div
      :style="{ backgroundImage: `url(${apyBg})` }"
      class="flex flex-col gap-2 overflow-hidden rounded-2xl p-4 h-36 relative justify-between w-[237px] min-w-[237px] bg-cover bg-center"
    >
      <h2 class="whitespace-pre-line font-semibold text-lavender leading-4 tracking-wide">
        Total Staked
      </h2>
      <h1 class="text-lavender text-5xl tracking-[-2.4px] leading-14">
        ${{ stakedAmount.toLocaleString() }}
      </h1>
    </div>
    <div
      :style="{ backgroundImage: `url(${apyBg})` }"
      class="flex flex-col gap-2 overflow-hidden rounded-2xl p-4 h-36 relative justify-between w-[237px] min-w-[237px] bg-cover bg-right"
    >
      <!-- Stake More button — same as APYDetails claim button -->
      <div class="absolute top-2 right-2 h-[40px]">
        <GlowButton
          class="text-lavender"
          :color="EButtonColor.BLUE"
        >
          <span class="text-sm tracking-[0.42px] whitespace-pre-line">Stake More</span>
        </GlowButton>
      </div>
      <h2 class="whitespace-pre-line font-semibold text-lavender leading-4 tracking-wide">
        Current APY
      </h2>
      <h1 class="text-lavender text-5xl tracking-[-2.4px] leading-14">
        {{ apy }}%
      </h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'
import apyBg from '@/assets/images/staking/apy-cards-bg.png'

defineProps<{
  apy: number
  tier: string
  stakedAmount: number
}>()
</script>
