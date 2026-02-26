<script setup lang="ts">
defineProps<{
  title: string
  description: string
  color: string
  prizes: { name: string; value: string }[]
  expectedValue: string
  spinsAvailable: number
  totalSpins: number
  isLocked: boolean
  lockReason?: string
  frequency: string
  tierLabel?: string
  currentSpinsPerWeek?: number
  nextTierSpinsPerWeek?: number
  nextTierName?: string
  nextTierColor?: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    class="group relative w-full text-left rounded-2xl border overflow-hidden transition-all duration-300 ease-out cursor-pointer"
    :class="[
      isLocked
        ? 'border-[color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] opacity-80 hover:opacity-100'
        : 'border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] hover:-translate-y-1',
    ]"
    :style="{
      background: isLocked
        ? 'radial-gradient(120% 120% at 0% 0%, color-mix(in srgb, var(--color-purple-gray) 10%, transparent) 0%, color-mix(in srgb, var(--color-dark2) 95%, transparent) 55%, color-mix(in srgb, var(--color-dark1) 95%, transparent) 100%)'
        : `radial-gradient(120% 120% at 0% 0%, ${color}15 0%, color-mix(in srgb, var(--color-dark2) 90%, transparent) 55%, color-mix(in srgb, var(--color-dark1) 90%, transparent) 100%)`,
    }"
    type="button"
    @click="$emit('click')"
  >
    <!-- Glow on hover (unlocked only) -->
    <div
      v-if="!isLocked"
      class="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      :style="{
        boxShadow: `inset 0 0 48px ${color}20, 0 12px 30px color-mix(in srgb, var(--color-dark1) 40%, transparent)`,
      }"
    />

    <!-- Hover border glow -->
    <div
      v-if="!isLocked"
      class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      :style="{
        boxShadow: `inset 0 0 0 1px ${color}40`,
      }"
    />

    <!-- Lock overlay -->
    <div
      v-if="isLocked"
      class="absolute inset-0 z-10 flex items-center justify-center bg-dark1/30 backdrop-blur-[1px] rounded-2xl"
    >
      <div class="flex flex-col items-center gap-2 text-center px-4">
        <div
          class="w-10 h-10 rounded-full flex items-center justify-center"
          :style="{
            backgroundColor: nextTierColor ? `${nextTierColor}15` : 'var(--color-dark3)',
            border: nextTierColor ? `1px solid ${nextTierColor}30` : '1px solid var(--color-purple-gray-20)',
          }"
        >
          <svg
            class="w-5 h-5"
            :style="{ color: nextTierColor || 'var(--color-purple-gray)' }"
            viewBox="0 0 20 20"
            fill="none"
          >
            <rect
              x="4"
              y="9"
              width="12"
              height="9"
              rx="2"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M7 9V6a3 3 0 016 0v3"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <span class="text-xs font-medium text-purple-gray max-w-[180px]">
          {{ lockReason }}
        </span>
        <span
          v-if="nextTierName"
          class="text-[10px] font-semibold"
          :style="{ color: nextTierColor || 'var(--color-purple-gray)' }"
        >
          Requires {{ nextTierName }} &rarr;
        </span>
      </div>
    </div>

    <div class="relative z-0 p-5 md:p-6">
      <!-- Top row: Title + Frequency badge + Spins badge -->
      <div class="flex items-start justify-between gap-3 mb-4">
        <div class="flex-1 min-w-0">
          <!-- Tier label -->
          <div
            v-if="tierLabel"
            class="inline-flex items-center text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-2"
            :style="{
              backgroundColor: `${color}18`,
              color: color,
              border: `1px solid ${color}25`,
            }"
          >
            {{ tierLabel }}
          </div>
          <h3 class="text-lg md:text-xl font-medium text-lavender leading-snug">
            {{ title }}
          </h3>
          <p class="text-sm text-purple-gray mt-1 leading-relaxed">
            {{ description }}
          </p>
        </div>

        <!-- Right side badges -->
        <div class="flex flex-col items-end gap-2 flex-shrink-0">
          <!-- Spins available -->
          <div
            v-if="!isLocked && spinsAvailable > 0"
            class="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            :style="{
              backgroundColor: `${color}18`,
              border: `1px solid ${color}25`,
            }"
          >
            <div
              class="w-1.5 h-1.5 rounded-full animate-pulse"
              :style="{ backgroundColor: color }"
            />
            <span
              class="text-xs font-bold tabular-nums"
              :style="{ color }"
            >
              {{ spinsAvailable }}
            </span>
            <span class="text-[10px] text-purple-gray">spins</span>
          </div>
          <div
            v-else-if="!isLocked"
            class="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark3/50 border border-dark3"
          >
            <span class="text-xs text-purple-gray/70">0 spins</span>
          </div>

          <!-- Frequency -->
          <span class="text-[10px] text-purple-gray/60 uppercase tracking-wider">
            {{ frequency }}
          </span>
        </div>
      </div>

      <!-- Prize preview strip -->
      <div class="mb-4">
        <div class="text-[10px] text-purple-gray/50 uppercase tracking-wider mb-2 font-medium">
          Sample Prizes
        </div>
        <div class="flex flex-wrap gap-1.5">
          <div
            v-for="prize in prizes.slice(0, 4)"
            :key="prize.name"
            class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark3/40 border border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]"
          >
            <span class="text-xs text-lavender/80">{{ prize.name }}</span>
            <span
              class="text-[10px] font-semibold"
              :style="{ color }"
            >{{ prize.value }}</span>
          </div>
        </div>
      </div>

      <!-- "What You're Missing" tier comparison callout -->
      <div
        v-if="!isLocked && nextTierSpinsPerWeek && nextTierName && currentSpinsPerWeek !== undefined && nextTierSpinsPerWeek > currentSpinsPerWeek"
        class="mb-4 flex items-center gap-2 px-3 py-2 rounded-lg"
        :style="{
          backgroundColor: `${nextTierColor || '#C95CFF'}08`,
          border: `1px solid ${nextTierColor || '#C95CFF'}15`,
        }"
      >
        <span class="text-xs">🎡</span>
        <p class="text-[11px] text-lavender/80 flex-1">
          <span
            class="font-semibold"
            :style="{ color: nextTierColor || '#C95CFF' }"
          >{{ nextTierName }}</span>
          gets
          <span
            class="font-bold"
            :style="{ color: nextTierColor || '#C95CFF' }"
          >{{ nextTierSpinsPerWeek }}</span>
          spins vs your
          <span class="font-semibold text-lavender">{{ currentSpinsPerWeek }}</span>
        </p>
      </div>

      <!-- Bottom row: Expected value + CTA arrow -->
      <div class="flex items-center justify-between pt-3 border-t border-[color-mix(in_srgb,var(--color-purple-gray)_10%,transparent)]">
        <div class="flex items-center gap-4">
          <!-- Expected value -->
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] text-purple-gray/50 uppercase tracking-wider">Avg. Value</span>
            <span
              class="text-sm font-bold tabular-nums"
              :style="{ color }"
            >{{ expectedValue }}</span>
          </div>
          <!-- Spins progress mini-bar -->
          <div
            v-if="!isLocked"
            class="hidden sm:flex items-center gap-2"
          >
            <div class="w-20 h-1 rounded-full bg-dark3 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :style="{
                  width: `${totalSpins > 0 ? ((totalSpins - spinsAvailable) / totalSpins) * 100 : 0}%`,
                  backgroundColor: color,
                }"
              />
            </div>
            <span class="text-[10px] text-purple-gray/50 tabular-nums">
              {{ totalSpins - spinsAvailable }}/{{ totalSpins }} used
            </span>
          </div>
        </div>

        <!-- CTA arrow -->
        <div
          class="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5"
          :style="{
            backgroundColor: isLocked ? 'var(--color-dark3)' : `${color}18`,
          }"
        >
          <svg
            class="w-4 h-4 transition-colors duration-200"
            :style="{ color: isLocked ? 'var(--color-purple-gray)' : color }"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  </button>
</template>
