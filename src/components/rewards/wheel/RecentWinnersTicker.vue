<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

interface Winner {
  user: string
  prize: string
  wheel: string
  time: string
  color: string
  tier?: string
  tierColor?: string
}

// Mock recent winners — replace with API/WebSocket feed
const allWinners: Winner[] = [
  { user: 'alex_m', prize: 'AirPods Pro', wheel: 'VIP', time: '2m ago', color: '#FFBC70', tier: 'Legend', tierColor: '#FFBC70' },
  { user: 'crypto_k', prize: '$50 USDC', wheel: 'Staking', time: '5m ago', color: '#5858F5', tier: 'Elite', tierColor: '#C95CFF' },
  { user: 'whale_3', prize: '500 PM', wheel: 'Welcome', time: '8m ago', color: '#5EB851', tier: 'Holder', tierColor: '#5858F5' },
  { user: 'luna_22', prize: '$25 LINGO', wheel: 'VIP', time: '12m ago', color: '#FFBC70', tier: 'Member', tierColor: '#5EB851' },
  { user: 'staker_99', prize: 'Raffle Entry', wheel: 'Staking', time: '15m ago', color: '#5858F5', tier: 'Legend', tierColor: '#FFBC70' },
  { user: 'hodl_xyz', prize: '1000 PM', wheel: 'Welcome', time: '18m ago', color: '#5EB851', tier: 'Holder', tierColor: '#5858F5' },
  { user: 'degen_42', prize: '$100 Voucher', wheel: 'VIP', time: '22m ago', color: '#FFBC70', tier: 'Elite', tierColor: '#C95CFF' },
  { user: 'newbie_1', prize: '250 PM', wheel: 'Welcome', time: '25m ago', color: '#5EB851', tier: 'Explorer', tierColor: '#7B8794' },
]

const visibleIndex = ref(0)
let interval: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  interval = setInterval(() => {
    visibleIndex.value = (visibleIndex.value + 1) % allWinners.length
  }, 3000)
})

onBeforeUnmount(() => {
  if (interval) clearInterval(interval)
})

function getVisible(): Winner[] {
  const result: Winner[] = []
  for (let i = 0; i < Math.min(3, allWinners.length); i++) {
    result.push(allWinners[(visibleIndex.value + i) % allWinners.length])
  }
  return result
}
</script>

<template>
  <div class="flex items-center gap-3 py-3 px-4 rounded-xl bg-[color-mix(in_srgb,var(--color-dark2)_80%,transparent)] border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]">
    <!-- Live indicator -->
    <div class="flex items-center gap-1.5 flex-shrink-0">
      <div class="w-1.5 h-1.5 rounded-full bg-[#5EB851] animate-pulse" />
      <span class="text-[10px] font-bold uppercase tracking-wider text-[#5EB851]">
        Live
      </span>
    </div>

    <!-- Divider -->
    <div class="w-px h-4 bg-dark3 flex-shrink-0" />

    <!-- Winners scroll -->
    <div class="flex-1 overflow-hidden">
      <TransitionGroup
        tag="div"
        class="flex gap-4"
        enter-active-class="transition-all duration-500 ease-out"
        leave-active-class="transition-all duration-300 ease-in absolute"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-for="winner in getVisible()"
          :key="`${winner.user}-${winner.time}`"
          class="flex items-center gap-2 flex-shrink-0"
        >
          <span class="text-xs text-purple-gray">{{ winner.user }}</span>
          <!-- Inline tier badge -->
          <span
            v-if="winner.tier"
            class="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
            :style="{
              color: winner.tierColor || '#7B8794',
              backgroundColor: `${winner.tierColor || '#7B8794'}15`,
              border: `1px solid ${winner.tierColor || '#7B8794'}25`,
            }"
          >{{ winner.tier }}</span>
          <span class="text-xs text-lavender/70">won</span>
          <span
            class="text-xs font-semibold"
            :style="{ color: winner.color }"
          >{{ winner.prize }}</span>
          <span class="text-[10px] text-purple-gray/40">{{ winner.time }}</span>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>
