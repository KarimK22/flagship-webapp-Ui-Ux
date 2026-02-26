<script setup lang="ts">
defineProps<{
  label: string
  tierName: string
  tierColor: string
}>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5">
    <span>{{ label }}</span>
    <span
      class="inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
      :style="{
        color: tierColor,
        backgroundColor: `${tierColor}15`,
        border: `1px solid ${tierColor}25`,
      }"
    >
      <svg
        class="w-2.5 h-2.5"
        viewBox="0 0 12 12"
        fill="none"
      >
        <rect
          x="2"
          y="5.5"
          width="8"
          height="5.5"
          rx="1"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          d="M4 5.5V4a2 2 0 014 0v1.5"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
        />
      </svg>
      {{ tierName }}
    </span>
  </span>
</template>
