<template>
  <div>
    <h3 class="text-2xl font-medium text-lavender mb-5 -tracking-[1px]">Live Wins</h3>
    <div class="flex flex-col gap-1">
      <div
        v-for="(win, i) in wins"
        :key="i"
        class="flex items-center gap-3 py-3 border-b border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] last:border-0"
      >
        <!-- Avatar — sosiska badge -->
        <span class="inline-flex bg-sosiska/[88%] backdrop-blur-[2px] rounded-full h-10 w-10 text-sm items-center justify-center flex-shrink-0">
          {{ win.user.charAt(0).toUpperCase() }}
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-lavender truncate">{{ win.prize }}</p>
          <p class="text-xs text-purple-gray">{{ win.user }}</p>
        </div>
        <span class="text-xs text-purple-gray flex-shrink-0">{{ win.time }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  wins: Array<{
    prize: string
    user: string
    time: string
    color: string
  }>
}>()
</script>
