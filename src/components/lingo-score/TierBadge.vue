<script setup lang="ts">
import type { TierDefinition } from '@/const/tiers'

defineProps<{
  tier: TierDefinition
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <span
    class="inline-flex items-center font-semibold rounded-full border"
    :class="{
      'text-xs px-2 py-0.5': size === 'sm' || !size,
      'text-sm px-3 py-1': size === 'md',
      'text-base px-4 py-1.5': size === 'lg',
    }"
    :style="{
      color: tier.hexColor,
      borderColor: `${tier.hexColor}33`,
      backgroundColor: `${tier.hexColor}15`,
    }"
  >
    {{ tier.name }}
  </span>
</template>
