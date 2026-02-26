<script setup lang="ts">
import { ref } from 'vue'
import { useTierProgression } from '@/composables/use-tier-progression'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

defineProps<{
  context: 'pm-earn-rate' | 'wheels' | 'raffles'
}>()

const router = useRouter()
const { t } = useI18n()

const {
  nextTier,
  pointsToNextTier,
} = useTierProgression()

const dismissed = ref(false)

const contextConfig: Record<string, { icon: string; i18nKey: string }> = {
  'pm-earn-rate': { icon: '⚡', i18nKey: 'upgradeNudge.pmEarnRate' },
  'wheels': { icon: '🎡', i18nKey: 'upgradeNudge.wheels' },
  'raffles': { icon: '🎟️', i18nKey: 'upgradeNudge.raffles' },
}

function goToMembership() {
  router.push('/membership')
}
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    leave-active-class="transition-all duration-200 ease-in"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div
      v-if="nextTier && !dismissed"
      class="group relative flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all duration-200 hover:brightness-110"
      :style="{
        backgroundColor: `${nextTier.hexColor}08`,
        borderColor: `${nextTier.hexColor}20`,
      }"
      @click="goToMembership"
    >
      <!-- Tier-colored accent bar -->
      <div
        class="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
        :style="{ backgroundColor: nextTier.hexColor }"
      />

      <!-- Icon -->
      <span class="text-base flex-shrink-0 ml-1">
        {{ contextConfig[context]?.icon || '🚀' }}
      </span>

      <!-- Message -->
      <p class="flex-1 text-xs text-lavender/90 leading-snug">
        <span
          class="font-semibold"
          :style="{ color: nextTier.hexColor }"
        >
          {{ nextTier.name }}
        </span>
        {{ ' ' }}
        <template v-if="context === 'pm-earn-rate' && nextTier.pmBonus !== '-'">
          {{ t('upgradeNudge.pmEarnRate', { bonus: nextTier.pmBonus, points: pointsToNextTier.toLocaleString() }) }}
        </template>
        <template v-else-if="context === 'wheels'">
          {{ t('upgradeNudge.wheels', { spins: nextTier.spinsPerWeek, points: pointsToNextTier.toLocaleString() }) }}
        </template>
        <template v-else-if="context === 'raffles'">
          {{ t('upgradeNudge.raffles', { tier: nextTier.name }) }}
        </template>
      </p>

      <!-- Upgrade arrow -->
      <svg
        class="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        :style="{ color: nextTier.hexColor }"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M3 8h10M10 5l3 3-3 3"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>

      <!-- Dismiss button -->
      <button
        class="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-purple-gray/40 hover:text-purple-gray hover:bg-dark3/50 transition-colors"
        @click.stop="dismissed = true"
      >
        <svg
          class="w-3 h-3"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 3l6 6M9 3l-6 6"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>
  </Transition>
</template>
