export enum RaffleType {
  STARTER = 'starter',
  OPEN = 'open',
  FAIR_DRAW = 'fairDraw',
  TIERED = 'tiered',
  WHEEL_EXCLUSIVE = 'wheelExclusive',
}

export enum TieredRaffleTier {
  BRONZE = 'Bronze',
  SILVER = 'Silver',
  GOLD = 'Gold',
  PLATINUM = 'Platinum',
}

export interface RaffleTypeDefinition {
  id: RaffleType
  name: string
  description: string
  pmCost: string
  frequency: 'weekly' | 'monthly' | 'quarterly'
  eligibility: string
  color: string
  minStakeUsd: number
  autoEntry: boolean
  tierGated: boolean
}

export const RAFFLE_TYPE_DEFINITIONS: RaffleTypeDefinition[] = [
  {
    id: RaffleType.STARTER,
    name: 'Starter Raffle',
    description: 'Open to everyone — including free users. The lowest-barrier raffle on the platform.',
    pmCost: '500 PM',
    frequency: 'weekly',
    eligibility: 'Everyone',
    color: '#7B8794',
    minStakeUsd: 0,
    autoEntry: false,
    tierGated: false,
  },
  {
    id: RaffleType.OPEN,
    name: 'Open Raffle',
    description: 'Every staker can compete. No tier gate. Low PM cost, frequent draws.',
    pmCost: '2,000 PM',
    frequency: 'weekly',
    eligibility: '$100+ stakers',
    color: '#5EB851',
    minStakeUsd: 100,
    autoEntry: false,
    tierGated: false,
  },
  {
    id: RaffleType.FAIR_DRAW,
    name: 'Fair Draw',
    description: '1 ticket per staker. Equal odds for everyone. No exceptions.',
    pmCost: 'Free',
    frequency: 'monthly',
    eligibility: '$100+ stakers (auto)',
    color: '#5858F5',
    minStakeUsd: 100,
    autoEntry: true,
    tierGated: false,
  },
  {
    id: RaffleType.TIERED,
    name: 'Tiered Raffle',
    description: 'Better tier = better prizes. No entry cap — spend as much PM as you want.',
    pmCost: '5K–80K PM',
    frequency: 'monthly',
    eligibility: 'Member+',
    color: '#C95CFF',
    minStakeUsd: 100,
    autoEntry: false,
    tierGated: true,
  },
  {
    id: RaffleType.WHEEL_EXCLUSIVE,
    name: 'Wheel Exclusive',
    description: 'Tickets only from spinning. Can\'t buy with PM. Prizes that feel rare and un-buyable.',
    pmCost: 'Spin only',
    frequency: 'monthly',
    eligibility: 'Wheel spinners',
    color: '#FFBC70',
    minStakeUsd: 0,
    autoEntry: false,
    tierGated: false,
  },
]

export interface TieredRaffleDefinition {
  tier: TieredRaffleTier
  minTier: string
  pmPerEntry: number
  frequency: 'weekly' | 'monthly' | 'quarterly'
  prizeExamples: string
}

export const TIERED_RAFFLE_TIERS: TieredRaffleDefinition[] = [
  {
    tier: TieredRaffleTier.BRONZE,
    minTier: 'Member+',
    pmPerEntry: 5000,
    frequency: 'weekly',
    prizeExamples: 'AirPods, $50–100 USDC, gift cards',
  },
  {
    tier: TieredRaffleTier.SILVER,
    minTier: 'Holder+',
    pmPerEntry: 10000,
    frequency: 'monthly',
    prizeExamples: 'iPhone, PS5, $200 USDC',
  },
  {
    tier: TieredRaffleTier.GOLD,
    minTier: 'Elite+',
    pmPerEntry: 30000,
    frequency: 'quarterly',
    prizeExamples: 'Rolex, Dubai trip, 1 ETH',
  },
  {
    tier: TieredRaffleTier.PLATINUM,
    minTier: 'Legend',
    pmPerEntry: 80000,
    frequency: 'quarterly',
    prizeExamples: 'Car, $10k USDC, grand experiences',
  },
]
