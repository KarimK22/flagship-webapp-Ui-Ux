<script setup lang="ts">
import type { UpgradeAction } from '@/composables/use-tier-progression'

defineProps<{
  action: UpgradeAction
}>()
</script>

<template>
  <div
    class="group relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 ease-out hover:-translate-y-0.5"
    :class="[
      action.priority === 'high'
        ? 'border-[color-mix(in_srgb,var(--color-purple-gray)_30%,transparent)] bg-[color-mix(in_srgb,var(--color-purple-gray)_8%,transparent)]'
        : 'border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] bg-[color-mix(in_srgb,var(--color-dark2)_50%,transparent)]',
    ]"
  >
    <!-- Track icon + color indicator -->
    <div
      class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
      :style="{
        backgroundColor: `${action.trackColor}18`,
        boxShadow: `inset 0 0 12px ${action.trackColor}15`,
      }"
    >
      {{ action.icon }}
    </div>

    <!-- Content -->
    <div class="flex-1 min-w-0">
      <!-- Track label + priority badge -->
      <div class="flex items-center gap-2 mb-1">
        <span
          class="text-xs font-semibold uppercase tracking-wider"
          :style="{ color: action.trackColor }"
        >
          {{ action.trackName }}
        </span>
        <span
          v-if="action.priority === 'high'"
          class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#FF7847]/15 text-[#FF7847]"
        >
          Required
        </span>
      </div>

      <!-- Action title -->
      <h4 class="text-sm font-medium text-lavender mb-0.5 leading-snug">
        {{ action.action }}
      </h4>

      <!-- Detail description -->
      <p class="text-xs text-purple-gray leading-relaxed">
        {{ action.detail }}
      </p>

      <!-- Progress bar for this track -->
      <div class="mt-2.5 flex items-center gap-3">
        <div class="flex-1 h-1.5 rounded-full bg-dark3 overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-700 ease-out"
            :style="{
              width: `${Math.min(100, action.percentage)}%`,
              backgroundColor: action.trackColor,
            }"
          />
        </div>
        <span class="text-[10px] text-purple-gray/70 flex-shrink-0 tabular-nums">
          {{ action.currentPoints.toLocaleString() }}/{{ action.maxPoints.toLocaleString() }}
        </span>
      </div>
    </div>

    <!-- Estimated points gain -->
    <div class="flex-shrink-0 text-right">
      <div
        class="text-sm font-bold tabular-nums"
        :style="{ color: action.trackColor }"
      >
        +{{ action.estimatedPoints }}
      </div>
      <div class="text-[10px] text-purple-gray/60">
        pts
      </div>
    </div>
  </div>
</template>
