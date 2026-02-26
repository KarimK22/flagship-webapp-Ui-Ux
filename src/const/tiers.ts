import level1 from '@/assets/images/medals/level-1.png'
import level2 from '@/assets/images/medals/level-2.png'
import level3 from '@/assets/images/medals/level-3.png'
import level4 from '@/assets/images/medals/level-4.png'
import level5 from '@/assets/images/medals/level-5.png'

// ─── NEW 5-TIER SYSTEM ────────────────────────────────────────────────

export enum TierName {
  EXPLORER = 'Explorer',
  MEMBER = 'Member',
  HOLDER = 'Holder',
  ELITE = 'Elite',
  LEGEND = 'Legend',
}

export interface TierDefinition {
  id: TierName
  name: string
  scoreMin: number
  scoreMax: number
  stakeMinUsd: number
  lockMonthsMin: number
  color: string
  hexColor: string
  spinsPerWeek: number
  maxSpinsWithBonus: number
  pmBonus: string
  expiryShield: string
  benefits: string[]
  userShare: string
  identity: string
}

export const TIER_DEFINITIONS: TierDefinition[] = [
  {
    id: TierName.EXPLORER,
    name: 'Explorer',
    scoreMin: 0,
    scoreMax: 200,
    stakeMinUsd: 0,
    lockMonthsMin: 0,
    color: 'explorer',
    hexColor: '#7B8794',
    spinsPerWeek: 1,
    maxSpinsWithBonus: 4,
    pmBonus: '-',
    expiryShield: '-',
    benefits: [
      '1 spin/week',
      'Explorer wheel',
      'Starter Raffle access',
    ],
    userShare: '~40%',
    identity: 'Free/airdrop users',
  },
  {
    id: TierName.MEMBER,
    name: 'Member',
    scoreMin: 200,
    scoreMax: 500,
    stakeMinUsd: 100,
    lockMonthsMin: 0,
    color: 'member',
    hexColor: '#5EB851',
    spinsPerWeek: 2,
    maxSpinsWithBonus: 7,
    pmBonus: '-',
    expiryShield: '10%',
    benefits: [
      '2 spins/week',
      'Member wheel',
      'Open Raffle + Fair Draw',
      'Bronze tiered raffle',
    ],
    userShare: '~30%',
    identity: 'In the game',
  },
  {
    id: TierName.HOLDER,
    name: 'Holder',
    scoreMin: 500,
    scoreMax: 900,
    stakeMinUsd: 250,
    lockMonthsMin: 0,
    color: 'holder',
    hexColor: '#5858F5',
    spinsPerWeek: 4,
    maxSpinsWithBonus: 10,
    pmBonus: '+15%',
    expiryShield: '25%',
    benefits: [
      '4 spins/week',
      'Holder wheel',
      'Bronze + Silver raffle',
      '+15% PM earnings',
    ],
    userShare: '~20%',
    identity: 'Committed staker',
  },
  {
    id: TierName.ELITE,
    name: 'Elite',
    scoreMin: 900,
    scoreMax: 1500,
    stakeMinUsd: 500,
    lockMonthsMin: 3,
    color: 'elite',
    hexColor: '#C95CFF',
    spinsPerWeek: 7,
    maxSpinsWithBonus: 15,
    pmBonus: '+35%',
    expiryShield: '50%',
    benefits: [
      '7 spins/week',
      'Elite wheel',
      'Bronze + Silver + Gold raffle',
      '2 free Gold entries/mo',
      '+35% PM earnings',
    ],
    userShare: '~8%',
    identity: 'High conviction',
  },
  {
    id: TierName.LEGEND,
    name: 'Legend',
    scoreMin: 1500,
    scoreMax: Infinity,
    stakeMinUsd: 1000,
    lockMonthsMin: 6,
    color: 'legend',
    hexColor: '#FFBC70',
    spinsPerWeek: 12,
    maxSpinsWithBonus: 22,
    pmBonus: '+60%',
    expiryShield: '75%',
    benefits: [
      '12 spins/week',
      'Legend wheel',
      'All raffles unlocked',
      '4 free Platinum entries/mo',
      '+60% PM earnings',
    ],
    userShare: '~2%',
    identity: 'Inner circle',
  },
]

/**
 * Determine user's tier based on score, stake amount, and lock duration.
 * Walks backwards from Legend to Explorer — returns the highest qualifying tier.
 * Score alone is never enough for Elite or Legend: hard gates must also pass.
 */
export function getTierByScore(score: number, stakeUsd: number, lockMonths: number): TierDefinition {
  for (let i = TIER_DEFINITIONS.length - 1; i >= 0; i--) {
    const tier = TIER_DEFINITIONS[i]
    if (
      score >= tier.scoreMin
      && stakeUsd >= tier.stakeMinUsd
      && lockMonths >= tier.lockMonthsMin
    ) {
      return tier
    }
  }
  return TIER_DEFINITIONS[0]
}

export function getTierByName(name: TierName): TierDefinition {
  return TIER_DEFINITIONS.find(t => t.id === name) ?? TIER_DEFINITIONS[0]
}

// ─── LEGACY LEVEL SYSTEM (deprecated — kept for backward compat) ──────

/** @deprecated Use TierDefinition and TIER_DEFINITIONS instead */
export type Level = {
	id: string
	name: string
	value: number
	imageUrl: string
	description: string
	top: string
}

/** @deprecated */
export const defaultLevel: Level = {
  id: 'level0',
  name: '-',
  value: 0,
  imageUrl: '',
  description: '',
  top: '0%',
}

/** @deprecated Use TIER_DEFINITIONS instead */
export const levelsObj: Level[] = [
  {
    id: 'level1',
    name: 'Level 1',
    value: 1,
    imageUrl: level1,
    description: 'TOP 1',
    top: '99%',
  },
  {
    id: 'level2',
    name: 'Level 2',
    value: 2,
    imageUrl: level2,
    description: 'Next 9%',
    top: '90%',
  },
  {
    id: 'level3',
    name: 'Level 3',
    value: 3,
    imageUrl: level3,
    description: 'Next 20%',
    top: '60%',
  },
  {
    id: 'level4',
    name: 'Level 4',
    value: 4,
    imageUrl: level4,
    description: 'Next 20%',
    top: '50%',
  },
  {
    id: 'level5',
    name: 'Level 5',
    value: 5,
    imageUrl: level5,
    description: 'Last 50%',
    top: '50%',
  },
]
