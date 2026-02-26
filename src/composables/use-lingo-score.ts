import { ref, computed } from 'vue'
import { ScoreTrack, SCORE_TRACKS, type UserScoreData } from '@/types/lingo-score'
import { TIER_DEFINITIONS, getTierByScore, type TierDefinition } from '@/const/tiers'

// Mock data — replace with API call when backend is ready
const MOCK_SCORE_DATA: UserScoreData = {
  tracks: {
    [ScoreTrack.STAKE]: 400,
    [ScoreTrack.PLAY]: 210,
    [ScoreTrack.GROW]: 95,
    [ScoreTrack.TRADE]: 45,
  },
  totalScore: 750,
  rollingAverageDays: 60,
  lastUpdated: new Date().toISOString(),
}

const MOCK_STAKE_USD = 250
const MOCK_LOCK_MONTHS = 0

export function useLingoScore() {
  const scoreData = ref<UserScoreData>(MOCK_SCORE_DATA)
  const stakeUsd = ref(MOCK_STAKE_USD)
  const lockMonths = ref(MOCK_LOCK_MONTHS)
  const isLoading = ref(false)

  const totalScore = computed(() => scoreData.value.totalScore)
  const trackScores = computed(() => scoreData.value.tracks)

  const trackProgress = computed(() => {
    return SCORE_TRACKS.map(track => ({
      ...track,
      current: scoreData.value.tracks[track.id],
      percentage: Math.min(100, (scoreData.value.tracks[track.id] / track.maxPoints) * 100),
    }))
  })

  const currentTier = computed<TierDefinition>(() => {
    return getTierByScore(totalScore.value, stakeUsd.value, lockMonths.value)
  })

  const nextTier = computed<TierDefinition | null>(() => {
    const idx = TIER_DEFINITIONS.findIndex(t => t.id === currentTier.value.id)
    return idx < TIER_DEFINITIONS.length - 1 ? TIER_DEFINITIONS[idx + 1] : null
  })

  const progressToNextTier = computed(() => {
    if (!nextTier.value) return 100
    const range = nextTier.value.scoreMin - currentTier.value.scoreMin
    if (range === 0) return 100
    const progress = totalScore.value - currentTier.value.scoreMin
    return Math.min(100, Math.max(0, (progress / range) * 100))
  })

  return {
    scoreData,
    isLoading,
    totalScore,
    trackScores,
    trackProgress,
    currentTier,
    nextTier,
    progressToNextTier,
    stakeUsd,
    lockMonths,
  }
}
