<template>
  <!-- Same card pattern as rewards/raffles/RaffleCard.vue -->
  <div
    class="bg-dark2 text-white p-2 rounded-2xl relative overflow-hidden w-[288px] h-[512px] flex flex-col bg-cover bg-center mx-auto flex-shrink-0"
    :style="{ backgroundImage: `url(${cardBg})` }"
  >
    <!-- Content area — same pattern as RaffleCardContent -->
    <div class="relative z-10 flex flex-col h-full bg-contain bg-center bg-no-repeat min-h-[416px]">
      <!-- Header badges — same as RaffleCardContent -->
      <div class="flex items-center gap-2 mt-4 mx-2">
        <div class="bg-purple-gray text-lavender text-sm leading-6 font-semibold rounded-[80px] px-2 whitespace-nowrap">
          <span>{{ raffle.entries }} participants</span>
        </div>
        <div class="text-purple-gray text-[18px] leading-8 -tracking-[0.6px]">
          Ends in {{ raffle.daysLeft }}d
        </div>
      </div>
      <!-- Title — same typography as RaffleCardContent -->
      <div class="mb-8 mx-2">
        <h1 class="text-5xl leading-10 font-medium -tracking-[2.4px]">
          {{ raffle.name }}
          <span class="inline-flex bg-sosiska/[88%] backdrop-blur-[2px] px-2 py-1 ml-1 rounded-[80px] h-10 min-w-[47px] text-xl leading-8 -tracking-[1px] align-top">
            <span class="mx-auto font-normal">X1</span>
          </span>
        </h1>
      </div>
    </div>

    <!-- CTA button — GlowButton BLUE same as rewards RaffleCard -->
    <div class="mb-6 mx-5 mt-auto">
      <GlowButton
        :color="EButtonColor.BLUE"
        class="w-full"
      >
        Enter Now
      </GlowButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'
import cardBg from '@/assets/images/dummies/raffle-card-test.png'

defineProps<{
  raffle: {
    id: string
    name: string
    price: number
    entries: number
    daysLeft: number
    powermilesCost: number
    imageUrl?: string
  }
}>()
</script>
