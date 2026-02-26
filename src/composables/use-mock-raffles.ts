import { ref, computed } from 'vue'
import { RaffleType, RAFFLE_TYPE_DEFINITIONS, type RaffleTypeDefinition } from '@/types/raffle-types'

export interface MockTypedRaffle {
  id: string
  type: RaffleType
  title: string
  description: string
  imageUrl: string
  endDate: string
  entryCount: number
  totalTickets: number
  isActive: boolean
  prizeValue: string
  tierRequired?: string
}

const now = new Date()
const nextSunday = new Date(now)
nextSunday.setDate(now.getDate() + (7 - now.getDay()))
const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)

const MOCK_RAFFLES: MockTypedRaffle[] = [
  {
    id: 'starter-1',
    type: RaffleType.STARTER,
    title: 'Weekly Starter Draw',
    description: '$10 USDC + 50K PM Bonus',
    imageUrl: '',
    endDate: nextSunday.toISOString(),
    entryCount: 3420,
    totalTickets: 8500,
    isActive: true,
    prizeValue: '$10 USDC',
  },
  {
    id: 'open-1',
    type: RaffleType.OPEN,
    title: 'Open Weekly Draw',
    description: 'AirPods Pro + $50 USDC',
    imageUrl: '',
    endDate: nextSunday.toISOString(),
    entryCount: 1280,
    totalTickets: 4200,
    isActive: true,
    prizeValue: '$100 USDC',
  },
  {
    id: 'fair-1',
    type: RaffleType.FAIR_DRAW,
    title: 'Monthly Fair Draw',
    description: 'PS5 — 1 ticket per staker, equal odds',
    imageUrl: '',
    endDate: nextMonth.toISOString(),
    entryCount: 14208,
    totalTickets: 14208,
    isActive: true,
    prizeValue: 'PS5',
  },
  {
    id: 'tiered-bronze-1',
    type: RaffleType.TIERED,
    title: 'Bronze Raffle — Gift Cards',
    description: '$50 Amazon Gift Card',
    imageUrl: '',
    endDate: nextSunday.toISOString(),
    entryCount: 890,
    totalTickets: 2100,
    isActive: true,
    prizeValue: '$50 Gift Card',
    tierRequired: 'Member+',
  },
  {
    id: 'tiered-gold-1',
    type: RaffleType.TIERED,
    title: 'Gold Raffle — Rolex',
    description: 'Rolex Submariner',
    imageUrl: '',
    endDate: nextMonth.toISOString(),
    entryCount: 142,
    totalTickets: 580,
    isActive: true,
    prizeValue: 'Rolex',
    tierRequired: 'Elite+',
  },
  {
    id: 'wheel-1',
    type: RaffleType.WHEEL_EXCLUSIVE,
    title: 'Wheel Exclusive — Limited NFT',
    description: 'Celebrity collab merch — spin to enter',
    imageUrl: '',
    endDate: nextMonth.toISOString(),
    entryCount: 620,
    totalTickets: 3100,
    isActive: true,
    prizeValue: 'Limited NFT',
  },
]

export function useMockRaffles() {
  const raffles = ref<MockTypedRaffle[]>(MOCK_RAFFLES)
  const isLoading = ref(false)

  const rafflesByType = computed(() => {
    const grouped: Record<RaffleType, MockTypedRaffle[]> = {
      [RaffleType.STARTER]: [],
      [RaffleType.OPEN]: [],
      [RaffleType.FAIR_DRAW]: [],
      [RaffleType.TIERED]: [],
      [RaffleType.WHEEL_EXCLUSIVE]: [],
    }
    for (const r of raffles.value) {
      grouped[r.type].push(r)
    }
    return grouped
  })

  const activeRaffles = computed(() => raffles.value.filter(r => r.isActive))

  const typeDefinitions = RAFFLE_TYPE_DEFINITIONS

  const getActiveCountForType = (type: RaffleType) => {
    return rafflesByType.value[type].filter(r => r.isActive).length
  }

  return {
    raffles,
    rafflesByType,
    activeRaffles,
    typeDefinitions,
    getActiveCountForType,
    isLoading,
  }
}
