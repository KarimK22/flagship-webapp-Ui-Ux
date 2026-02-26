import { ref, computed } from 'vue'

export interface WeeklyTask {
  id: string
  name: string
  description: string
  completed: boolean
  points: number
}

const MOCK_WEEKLY_TASKS: WeeklyTask[] = [
  {
    id: 'login-3',
    name: 'Log in 3 days',
    description: '+15 pts/week',
    completed: true,
    points: 15,
  },
  {
    id: 'use-spins',
    name: 'Use all base spins',
    description: '+20 pts/week',
    completed: true,
    points: 20,
  },
  {
    id: 'enter-raffle',
    name: 'Enter 1 raffle',
    description: '+25 pts/week',
    completed: false,
    points: 25,
  },
  {
    id: 'buy-lingo',
    name: 'Buy $LINGO',
    description: '+30 pts/week',
    completed: false,
    points: 30,
  },
  {
    id: 'refer-friend',
    name: 'Refer 1 friend',
    description: '+40 pts/week',
    completed: false,
    points: 40,
  },
]

const FULL_SET_BONUS = 50

export function useWeeklyTasks() {
  const tasks = ref<WeeklyTask[]>(MOCK_WEEKLY_TASKS)
  const isLoading = ref(false)

  const completedCount = computed(() => tasks.value.filter(t => t.completed).length)
  const totalCount = computed(() => tasks.value.length)
  const progressPercentage = computed(() => (completedCount.value / totalCount.value) * 100)
  const allCompleted = computed(() => completedCount.value === totalCount.value)
  const fullSetBonus = FULL_SET_BONUS

  const earnedPoints = computed(() => {
    const taskPoints = tasks.value
      .filter(t => t.completed)
      .reduce((sum, t) => sum + t.points, 0)
    return allCompleted.value ? taskPoints + FULL_SET_BONUS : taskPoints
  })

  // Next Monday 00:00 UTC
  const resetDate = computed(() => {
    const now = new Date()
    const daysUntilMonday = (8 - now.getUTCDay()) % 7 || 7
    const next = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + daysUntilMonday,
      0, 0, 0,
    ))
    return next.toISOString()
  })

  return {
    tasks,
    isLoading,
    completedCount,
    totalCount,
    progressPercentage,
    allCompleted,
    fullSetBonus,
    earnedPoints,
    resetDate,
  }
}
