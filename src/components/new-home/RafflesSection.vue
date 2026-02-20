<template>
  <section class="py-10">
    <div class="container">
      <!-- Header — same as WheelsOverview -->
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px]">
          Live Raffles
        </h1>
        <router-link
          to="/rewards"
          class="inline-flex h-10 items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-dark3)_80%,transparent)] bg-[color-mix(in_srgb,var(--color-dark3)_70%,transparent)] px-4 text-sm font-semibold text-[color-mix(in_srgb,var(--color-lavender)_80%,transparent)] transition-[border-color,color] duration-200 hover:border-[color-mix(in_srgb,var(--color-lavender)_60%,transparent)] hover:text-lavender"
        >
          View All
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </router-link>
      </div>

      <p class="text-lavender/70 text-base mb-8">
        Enter for a chance to win — new prizes every week
      </p>
    </div>

    <!-- Raffle Cards — horizontal scroll, same card dimensions as rewards RaffleCard -->
    <div class="container">
      <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        <RaffleCard
          v-for="raffle in raffles"
          :key="raffle.id"
          :raffle="raffle"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import RaffleCard from '@/components/new-home/RaffleCard.vue'

const raffles = [
  { id: 'ps5', name: 'PlayStation 5', price: 499, entries: 1247, daysLeft: 2, powermilesCost: 50, imageUrl: '' },
  { id: 'iphone', name: 'iPhone 16 Pro', price: 1199, entries: 2103, daysLeft: 3, powermilesCost: 100, imageUrl: '' },
  { id: 'gopro', name: 'GoPro Hero 13', price: 399, entries: 856, daysLeft: 1, powermilesCost: 35, imageUrl: '' },
  { id: 'pc', name: 'Custom Gaming PC', price: 3500, entries: 3421, daysLeft: 5, powermilesCost: 200, imageUrl: '' },
]
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
