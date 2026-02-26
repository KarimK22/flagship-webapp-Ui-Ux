<script setup lang="ts">
import { computed } from 'vue'
import type { WeeklyTask } from '@/composables/use-weekly-tasks'
import { useWeeklyTasks } from '@/composables/use-weekly-tasks'
import { useTierProgression } from '@/composables/use-tier-progression'

defineProps<{
  tasks: WeeklyTask[]
  completedCount: number
  totalCount: number
}>()

const emit = defineEmits<{
  (e: 'viewAll'): void
}>()

const { fullSetBonus, resetDate } = useWeeklyTasks()
const { totalScore, nextTier, pointsToNextTier } = useTierProgression()

// Calculate remaining points from incomplete tasks
const remainingPoints = computed(() => {
  const { tasks } = useWeeklyTasks()
  const incomplete = tasks.value.filter(t => !t.completed)
  const taskPts = incomplete.reduce((sum, t) => sum + t.points, 0)
  return taskPts + fullSetBonus
})

const projectedScore = computed(() => totalScore.value + remainingPoints.value)

// Find fastest path task (highest points, incomplete)
const fastestTask = computed(() => {
  const { tasks } = useWeeklyTasks()
  const incomplete = tasks.value.filter(t => !t.completed)
  if (incomplete.length === 0) return null
  return incomplete.reduce((max, t) => t.points > max.points ? t : max, incomplete[0])
})

// Countdown to reset
const countdown = computed(() => {
  const now = new Date()
  const reset = new Date(resetDate.value)
  const diff = reset.getTime() - now.getTime()
  if (diff <= 0) return null
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  return `${days}d ${hours}h`
})
</script>

<template>
  <section class="px-6 md:px-16 lg:px-24 py-6">
    <div class="max-w-5xl mx-auto">
      <div class="border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_20%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] rounded-2xl p-5 md:p-6">
        <!-- Header row -->
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            <h3 class="text-sm font-semibold text-lavender">
              Weekly Tasks
            </h3>
            <span class="text-xs text-purple-gray px-2 py-0.5 rounded-full bg-dark3 border border-dark3">
              {{ completedCount }}/{{ totalCount }}
            </span>
          </div>
          <div class="flex items-center gap-3">
            <!-- Urgency countdown -->
            <span
              v-if="countdown && (totalCount - completedCount) > 0"
              class="text-[10px] text-purple-gray/60 hidden sm:inline"
            >
              {{ totalCount - completedCount }} left · Resets in {{ countdown }}
            </span>
            <button
              class="text-xs text-purple-gray hover:text-lavender transition-colors cursor-pointer"
              @click="emit('viewAll')"
            >
              View All
            </button>
          </div>
        </div>

        <!-- Task progress dots -->
        <div class="flex items-center gap-0">
          <template
            v-for="(task, index) in tasks"
            :key="task.id"
          >
            <!-- Connector line (before each dot except first) -->
            <div
              v-if="index > 0"
              class="flex-1 h-0.5 transition-colors duration-300"
              :class="task.completed ? 'bg-green1' : 'bg-dark3'"
            />

            <!-- Task dot -->
            <div class="relative group">
              <div
                class="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0"
                :class="task.completed
                  ? 'border-green1 bg-green1/20'
                  : fastestTask?.id === task.id
                    ? 'border-[#FF7847] bg-[#FF7847]/10'
                    : 'border-dark3 bg-dark2'"
              >
                <!-- Checkmark -->
                <svg
                  v-if="task.completed"
                  class="w-4 h-4 md:w-5 md:h-5 text-green1"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 8L7 11L12 5"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <!-- Fire icon for fastest path -->
                <span
                  v-else-if="fastestTask?.id === task.id"
                  class="text-xs"
                >🔥</span>
                <!-- Number -->
                <span
                  v-else
                  class="text-xs font-medium text-purple-gray"
                >
                  {{ index + 1 }}
                </span>
              </div>

              <!-- Enhanced Tooltip -->
              <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-dark1 border border-dark3 text-xs text-lavender whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <span :class="task.completed ? 'line-through text-purple-gray' : ''">
                  {{ task.name }}
                </span>
                <span class="text-purple-gray/60 ml-1">{{ task.description }}</span>
                <!-- Tier progress info -->
                <div
                  v-if="!task.completed && nextTier && pointsToNextTier > 0"
                  class="mt-1 pt-1 border-t border-dark3"
                >
                  <span
                    class="text-[10px]"
                    :style="{ color: nextTier.hexColor }"
                  >
                    {{ fastestTask?.id === task.id ? '🔥 Fastest · ' : '' }}{{ Math.round((task.points / pointsToNextTier) * 100) }}% closer to {{ nextTier.name }}
                  </span>
                </div>
              </div>
            </div>
          </template>
        </div>

        <!-- Tier context row -->
        <div
          v-if="nextTier && (totalCount - completedCount) > 0"
          class="mt-3 flex items-center justify-between gap-2"
        >
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="text-[11px] text-purple-gray">
              Complete all {{ totalCount }} tasks = <span class="font-semibold text-lavender">+{{ remainingPoints }} pts</span>
            </span>
            <span class="text-[11px] text-purple-gray/60 hidden sm:inline">
              → brings you to
              <span
                class="font-semibold"
                :style="{ color: nextTier.hexColor }"
              >
                {{ projectedScore.toLocaleString() }}/{{ nextTier.scoreMin.toLocaleString() }}
              </span>
              for {{ nextTier.name }}
            </span>
          </div>
        </div>

        <!-- Full set bonus indicator -->
        <div
          v-if="completedCount === totalCount"
          class="mt-3 text-center"
        >
          <span class="text-xs text-green1 font-medium">
            +50 pts full set bonus earned!
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
