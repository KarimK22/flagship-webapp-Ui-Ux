<template>
  <section class="py-20">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8 px-6 md:px-16 lg:px-24">
      <div>
        <h2 class="text-3xl md:text-4xl font-medium text-lavender mb-1">
          Live Raffles
        </h2>
        <p class="text-lavender/70 text-base">
          Enter for a chance to win — new prizes every week
        </p>
      </div>
      <router-link
        to="/rewards"
        class="hidden sm:flex items-center gap-2 text-sm text-lavender font-semibold hover:text-gold transition-colors"
      >
        View All
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </router-link>
    </div>

    <!-- Raffle Cards — horizontal scroll on mobile, grid on desktop -->
    <div class="px-6 md:px-16 lg:px-24">
      <div class="flex gap-5 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible scrollbar-hide">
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
