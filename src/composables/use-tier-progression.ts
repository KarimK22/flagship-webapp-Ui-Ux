import { computed } from 'vue'
import { useLingoScore } from '@/composables/use-lingo-score'
import { TIER_DEFINITIONS } from '@/const/tiers'
import { ScoreTrack, SCORE_TRACKS } from '@/types/lingo-score'

export interface SubTask {
  label: string
  done: boolean
}

export interface UpgradeAction {
  trackId: ScoreTrack
  trackName: string
  trackColor: string
  icon: string
  action: string
  detail: string
  estimatedPoints: number
  currentPoints: number
  maxPoints: number
  percentage: number
  priority: 'high' | 'medium' | 'low'
  subTasks: SubTask[]
}

export interface MissingBenefit {
  label: string
  currentValue: string
  nextValue: string
  improvement: string
  type: 'spins' | 'pm' | 'shield' | 'raffle' | 'special'
}

export function useTierProgression() {
  const {
    totalScore,
    trackScores,
    currentTier,
    nextTier,
    progressToNextTier,
    stakeUsd,
    lockMonths,
  } = useLingoScore()

  // Points needed to reach next tier
  const pointsToNextTier = computed(() => {
    if (!nextTier.value) return 0
    return Math.max(0, nextTier.value.scoreMin - totalScore.value)
  })

  // Percentage of journey completed across all tiers (0 → Legend)
  const overallProgress = computed(() => {
    const legendMin = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].scoreMin
    return Math.min(100, (totalScore.value / legendMin) * 100)
  })

  // Per-track upgrade actions with actionable suggestions
  const upgradeActions = computed<UpgradeAction[]>(() => {
    if (!nextTier.value) return []

    const pointsNeeded = pointsToNextTier.value
    const tracks = trackScores.value
    const actions: UpgradeAction[] = []

    // Stake track
    const stakeTrack = SCORE_TRACKS.find(t => t.id === ScoreTrack.STAKE)!
    const stakeGap = stakeTrack.maxPoints - tracks[ScoreTrack.STAKE]
    if (stakeGap > 0) {
      const stakeAction = stakeUsd.value < nextTier.value.stakeMinUsd
        ? `Stake $${nextTier.value.stakeMinUsd - stakeUsd.value} more`
        : lockMonths.value < nextTier.value.lockMonthsMin
          ? `Lock for ${nextTier.value.lockMonthsMin} months`
          : `Increase your stake amount`

      const stakeDetail = stakeUsd.value < nextTier.value.stakeMinUsd
        ? `You need $${nextTier.value.stakeMinUsd}+ staked (currently $${stakeUsd.value})`
        : nextTier.value.lockMonthsMin > 0 && lockMonths.value < nextTier.value.lockMonthsMin
          ? `${nextTier.value.name} requires a ${nextTier.value.lockMonthsMin}-month lock`
          : 'Every $100 staked earns more points over time'

      const stakeSubTasks: SubTask[] = [
        {
          label: `Stake $${nextTier.value.stakeMinUsd}+ in LINGO`,
          done: stakeUsd.value >= nextTier.value.stakeMinUsd,
        },
        ...(nextTier.value.lockMonthsMin > 0
          ? [{
              label: `Lock tokens for ${nextTier.value.lockMonthsMin}+ months`,
              done: lockMonths.value >= nextTier.value.lockMonthsMin,
            }]
          : []),
        {
          label: 'Claim your staking rewards',
          done: false,
        },
      ]

      actions.push({
        trackId: ScoreTrack.STAKE,
        trackName: stakeTrack.name,
        trackColor: stakeTrack.color,
        icon: '💎',
        action: stakeAction,
        detail: stakeDetail,
        estimatedPoints: Math.min(stakeGap, Math.ceil(pointsNeeded * 0.5)),
        currentPoints: tracks[ScoreTrack.STAKE],
        maxPoints: stakeTrack.maxPoints,
        percentage: (tracks[ScoreTrack.STAKE] / stakeTrack.maxPoints) * 100,
        priority: stakeUsd.value < nextTier.value.stakeMinUsd ? 'high' : 'medium',
        subTasks: stakeSubTasks,
      })
    }

    // Play track
    const playTrack = SCORE_TRACKS.find(t => t.id === ScoreTrack.PLAY)!
    const playGap = playTrack.maxPoints - tracks[ScoreTrack.PLAY]
    if (playGap > 0) {
      actions.push({
        trackId: ScoreTrack.PLAY,
        trackName: playTrack.name,
        trackColor: playTrack.color,
        icon: '🎰',
        action: 'Use all your weekly spins',
        detail: 'Spin the wheel, complete tasks & enter raffles',
        estimatedPoints: Math.min(playGap, Math.ceil(pointsNeeded * 0.25)),
        currentPoints: tracks[ScoreTrack.PLAY],
        maxPoints: playTrack.maxPoints,
        percentage: (tracks[ScoreTrack.PLAY] / playTrack.maxPoints) * 100,
        priority: tracks[ScoreTrack.PLAY] < playTrack.maxPoints * 0.3 ? 'high' : 'medium',
        subTasks: [
          { label: 'Spin the wheel every week', done: false },
          { label: 'Enter raffle draws', done: false },
          { label: 'Complete daily tasks', done: false },
        ],
      })
    }

    // Grow track
    const growTrack = SCORE_TRACKS.find(t => t.id === ScoreTrack.GROW)!
    const growGap = growTrack.maxPoints - tracks[ScoreTrack.GROW]
    if (growGap > 0) {
      actions.push({
        trackId: ScoreTrack.GROW,
        trackName: growTrack.name,
        trackColor: growTrack.color,
        icon: '🌱',
        action: 'Refer a friend to earn points',
        detail: 'Grow the community & maintain your streak',
        estimatedPoints: Math.min(growGap, Math.ceil(pointsNeeded * 0.15)),
        currentPoints: tracks[ScoreTrack.GROW],
        maxPoints: growTrack.maxPoints,
        percentage: (tracks[ScoreTrack.GROW] / growTrack.maxPoints) * 100,
        priority: tracks[ScoreTrack.GROW] < growTrack.maxPoints * 0.2 ? 'high' : 'low',
        subTasks: [
          { label: 'Send a referral invite', done: false },
          { label: 'Maintain a daily login streak', done: false },
          { label: 'Join the Discord community', done: false },
        ],
      })
    }

    // Trade track
    const tradeTrack = SCORE_TRACKS.find(t => t.id === ScoreTrack.TRADE)!
    const tradeGap = tradeTrack.maxPoints - tracks[ScoreTrack.TRADE]
    if (tradeGap > 0) {
      actions.push({
        trackId: ScoreTrack.TRADE,
        trackName: tradeTrack.name,
        trackColor: tradeTrack.color,
        icon: '📈',
        action: 'Buy $LINGO on supported exchanges',
        detail: 'Trading activity boosts your score',
        estimatedPoints: Math.min(tradeGap, Math.ceil(pointsNeeded * 0.1)),
        currentPoints: tracks[ScoreTrack.TRADE],
        maxPoints: tradeTrack.maxPoints,
        percentage: (tracks[ScoreTrack.TRADE] / tradeTrack.maxPoints) * 100,
        priority: tracks[ScoreTrack.TRADE] < tradeTrack.maxPoints * 0.1 ? 'high' : 'low',
        subTasks: [
          { label: 'Buy $LINGO on a supported exchange', done: false },
          { label: 'Complete a swap on the platform', done: false },
        ],
      })
    }

    // Sort by priority (high first) then by largest gap
    return actions.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return (b.maxPoints - b.currentPoints) - (a.maxPoints - a.currentPoints)
    })
  })

  // Hard gate blockers (stake amount or lock duration required)
  const hardGateBlockers = computed<string[]>(() => {
    if (!nextTier.value) return []
    const blockers: string[] = []

    if (stakeUsd.value < nextTier.value.stakeMinUsd) {
      blockers.push(`Minimum stake of $${nextTier.value.stakeMinUsd} required (you have $${stakeUsd.value})`)
    }
    if (nextTier.value.lockMonthsMin > 0 && lockMonths.value < nextTier.value.lockMonthsMin) {
      blockers.push(`${nextTier.value.lockMonthsMin}-month lock required (you have ${lockMonths.value}mo)`)
    }
    return blockers
  })

  // Missing benefits comparison (current tier vs next tier)
  const missingBenefits = computed<MissingBenefit[]>(() => {
    if (!nextTier.value) return []

    const current = currentTier.value
    const next = nextTier.value
    const benefits: MissingBenefit[] = []

    // Spins per week
    if (next.spinsPerWeek > current.spinsPerWeek) {
      benefits.push({
        label: 'Weekly Spins',
        currentValue: `${current.spinsPerWeek}/week`,
        nextValue: `${next.spinsPerWeek}/week`,
        improvement: `+${next.spinsPerWeek - current.spinsPerWeek} more spins`,
        type: 'spins',
      })
    }

    // PM Bonus
    if (next.pmBonus !== current.pmBonus && next.pmBonus !== '-') {
      benefits.push({
        label: 'PM Earnings Bonus',
        currentValue: current.pmBonus === '-' ? 'None' : current.pmBonus,
        nextValue: next.pmBonus,
        improvement: current.pmBonus === '-' ? `Unlock ${next.pmBonus}` : `Upgrade to ${next.pmBonus}`,
        type: 'pm',
      })
    }

    // Expiry Shield
    if (next.expiryShield !== current.expiryShield && next.expiryShield !== '-') {
      benefits.push({
        label: 'Expiry Shield',
        currentValue: current.expiryShield === '-' ? 'None' : current.expiryShield,
        nextValue: next.expiryShield,
        improvement: current.expiryShield === '-' ? `Unlock ${next.expiryShield} shield` : `Upgrade to ${next.expiryShield}`,
        type: 'shield',
      })
    }

    // Raffle access (compare benefits arrays for raffle-related entries)
    const currentRaffles = current.benefits.filter(b => b.toLowerCase().includes('raffle'))
    const nextRaffles = next.benefits.filter(b => b.toLowerCase().includes('raffle'))
    if (nextRaffles.length > currentRaffles.length || (nextRaffles.length > 0 && nextRaffles[0] !== currentRaffles[0])) {
      benefits.push({
        label: 'Raffle Access',
        currentValue: currentRaffles[0] || 'Starter only',
        nextValue: nextRaffles[0] || 'More tiers',
        improvement: 'Unlock higher-tier raffles',
        type: 'raffle',
      })
    }

    // Special perks (free entries, etc.)
    const nextSpecials = next.benefits.filter(b => b.toLowerCase().includes('free'))
    if (nextSpecials.length > 0) {
      benefits.push({
        label: 'Special Perks',
        currentValue: '-',
        nextValue: nextSpecials[0],
        improvement: `Unlock: ${nextSpecials[0]}`,
        type: 'special',
      })
    }

    return benefits
  })

  // Summary stats for the progression header
  const progressionSummary = computed(() => {
    const tierIndex = TIER_DEFINITIONS.findIndex(t => t.id === currentTier.value.id)
    return {
      currentTierIndex: tierIndex,
      totalTiers: TIER_DEFINITIONS.length,
      tiersUnlocked: tierIndex + 1,
      tiersRemaining: TIER_DEFINITIONS.length - tierIndex - 1,
      isMaxTier: !nextTier.value,
    }
  })

  return {
    totalScore,
    currentTier,
    nextTier,
    progressToNextTier,
    pointsToNextTier,
    overallProgress,
    upgradeActions,
    hardGateBlockers,
    missingBenefits,
    progressionSummary,
    stakeUsd,
    lockMonths,
  }
}
