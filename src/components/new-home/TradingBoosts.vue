<template>
  <!-- Same card pattern as WheelsOverview -->
  <div class="rounded-[18px] border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] p-5 shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)]">
    <h3 class="text-base font-semibold text-lavender mb-4">Trading Boosts</h3>
    <div class="grid grid-cols-3 gap-3">
      <div
        v-for="(boost, i) in boosts"
        :key="i"
        class="bg-dark2 border border-[color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)] rounded-2xl p-4 flex flex-col cursor-pointer hover:border-[color-mix(in_srgb,var(--color-lavender)_40%,transparent)] transition-colors relative min-h-[120px]"
      >
        <!-- Toggle circle -->
        <div
          class="absolute top-3 right-3 w-7 h-7 rounded-full border-2 flex items-center justify-center"
          :class="boost.active ? 'border-tier-gold bg-tier-gold/10' : 'border-dark3 bg-dark3'"
        >
          <div
            v-if="boost.active"
            class="w-2.5 h-2.5 rounded-full bg-tier-gold"
          />
        </div>
        <span class="text-3xl font-medium text-lavender mt-auto -tracking-[1px]">{{ boost.value }}</span>
        <span class="text-xs text-purple-gray leading-tight mt-1">{{ boost.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  boosts: Array<{
    value: string
    label: string
    active: boolean
  }>
}>()
</script>
