<script setup lang="ts">
defineProps<{
  trackName: string
  description: string
  current: number
  max: number
  color: string
  percentage: number
}>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <!-- Label row -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div
          class="w-2 h-2 rounded-full"
          :style="{ backgroundColor: color }"
        />
        <span class="text-sm font-medium text-lavender">{{ trackName }}</span>
      </div>
      <span class="text-xs text-purple-gray">
        {{ current.toLocaleString() }} / {{ max.toLocaleString() }}
      </span>
    </div>

    <!-- Progress bar -->
    <div class="h-2 rounded-full bg-dark3 overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-500 ease-out"
        :style="{
          width: `${percentage}%`,
          backgroundColor: color,
        }"
      />
    </div>

    <!-- Description -->
    <p class="text-xs text-purple-gray/70">
      {{ description }}
    </p>
  </div>
</template>
