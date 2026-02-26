<template>
  <div class="border border-dark3 rounded-2xl flex flex-col relative overflow-auto flex-1">
    <table class="min-w-full border-collapse text-lavender">
      <thead>
        <tr>
          <!-- Sticky benefit label column -->
          <th class="sticky left-0 bg-[var(--color-background)] z-10 border-r border-dark3">
            <div class="flex items-end justify-start min-w-[175px] md:min-w-[280px] w-full h-[140px] md:h-[180px] pl-6 pb-4">
              <span class="text-2xl md:text-[32px] font-light tracking-[-1.6px]">
                {{ t('membership.benefitsTable.powerMiles') }}
              </span>
            </div>
          </th>

          <!-- 5 Tier header columns -->
          <th
            v-for="tier in TIER_DEFINITIONS"
            :key="tier.id"
            class="p-0"
          >
            <div
              class="flex flex-col items-center justify-center gap-1.5 w-[130px] md:w-[180px] h-[140px] md:h-[180px] relative overflow-hidden"
              :style="{
                background: `radial-gradient(120% 120% at 50% 0%, ${tier.hexColor}15 0%, transparent 70%)`,
              }"
            >
              <!-- Color accent bar -->
              <div
                class="absolute top-0 left-0 right-0 h-[3px]"
                :style="{ backgroundColor: tier.hexColor }"
              />

              <!-- Tier icon -->
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center border"
                :style="{
                  backgroundColor: `${tier.hexColor}15`,
                  borderColor: `${tier.hexColor}30`,
                }"
              >
                <div
                  class="w-3 h-3 rounded-full"
                  :style="{ backgroundColor: tier.hexColor }"
                />
              </div>

              <!-- Tier name -->
              <span
                class="text-base md:text-lg font-semibold"
                :style="{ color: tier.hexColor }"
              >
                {{ tier.name }}
              </span>

              <!-- Requirements -->
              <div class="text-center leading-tight">
                <div class="text-[10px] md:text-xs text-purple-gray/60">
                  {{ tier.stakeMinUsd > 0 ? `$${tier.stakeMinUsd}+` : t('membership.benefitsTable.anyAmount') }}
                </div>
                <div
                  v-if="tier.lockMonthsMin > 0"
                  class="text-[10px] text-purple-gray/40"
                >
                  {{ tier.lockMonthsMin }}{{ t('membership.benefitsTable.moLock') }}
                </div>
              </div>
            </div>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(row, index) in benefits"
          :key="index"
          class="border-t border-dark3"
          :class="row.isTitle ? 'h-[56px] md:h-[64px]' : 'h-[48px] md:h-[56px]'"
        >
          <!-- Benefit description (sticky left) -->
          <td class="sticky left-0 z-10 bg-[var(--color-background)] border-r border-dark3">
            <div class="flex items-center pl-6 pr-3">
              <span
                :class="row.isTitle
                  ? 'text-lavender font-semibold text-base md:text-xl tracking-[-0.6px]'
                  : 'text-sm md:text-[15px] text-purple-gray tracking-[-0.3px] leading-tight'"
              >
                {{ row.description }}
              </span>
            </div>
          </td>

          <!-- 5 Tier value columns -->
          <td
            v-for="(tier, tierIdx) in TIER_DEFINITIONS"
            :key="tier.id"
            :class="{ 'border-l border-dark3/40': !row.isTitle }"
          >
            <div
              v-if="!row.isTitle"
              class="flex items-center justify-center px-1"
            >
              <!-- Checkmark icon -->
              <svg
                v-if="row.tiers[tierIdx] === true"
                class="w-5 h-5 md:w-6 md:h-6"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  :stroke="tier.hexColor"
                  stroke-opacity="0.2"
                  stroke-width="1.5"
                />
                <path
                  d="M8 12.5l2.5 2.5 5.5-5.5"
                  :stroke="tier.hexColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <!-- String value (colored) -->
              <span
                v-else-if="typeof row.tiers[tierIdx] === 'string'"
                class="text-xs md:text-sm font-semibold text-center whitespace-nowrap"
                :style="{ color: tier.hexColor }"
              >
                {{ row.tiers[tierIdx] }}
              </span>

              <!-- Not available -->
              <span
                v-else
                class="text-purple-gray/20"
              >—</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import { TIER_DEFINITIONS } from '@/const/tiers'
import { useTranslation } from '@/composables/use-i18n'

const { t } = useTranslation()

interface BenefitRow {
  description: string
  isTitle: boolean
  tiers: (boolean | string)[] // [Explorer, Member, Holder, Elite, Legend]
}

const benefits: BenefitRow[] = [
  // ─── Spins & Earnings ─────────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.spinsPerWeek'),
    isTitle: false,
    tiers: ['1', '2', '4', '7', '12'],
  },
  {
    description: t('membership.benefitsTable.benefits.maxSpinsWithBonus'),
    isTitle: false,
    tiers: ['4', '7', '10', '15', '22'],
  },
  {
    description: t('membership.benefitsTable.benefits.earnPowerMiles'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.pmBonusEarnings'),
    isTitle: false,
    tiers: [false, false, '+15%', '+35%', '+60%'],
  },
  {
    description: t('membership.benefitsTable.benefits.expiryShield'),
    isTitle: false,
    tiers: [false, '10%', '25%', '50%', '75%'],
  },

  // ─── Raffle Access ────────────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.raffleAccess'),
    isTitle: true,
    tiers: [false, false, false, false, false],
  },
  {
    description: t('membership.benefitsTable.benefits.starterRaffles'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.openFairDrawRaffles'),
    isTitle: false,
    tiers: [false, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.tieredRaffles'),
    isTitle: false,
    tiers: [false, 'Bronze', 'Silver', 'Gold', 'All'],
  },
  {
    description: t('membership.benefitsTable.benefits.freeRaffleEntries'),
    isTitle: false,
    tiers: [false, false, false, '2 Gold', '4 Plat.'],
  },
  {
    description: t('membership.benefitsTable.benefits.wheelExclusiveRaffles'),
    isTitle: false,
    tiers: [false, false, false, false, true],
  },

  // ─── Airdrop Access ───────────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.airdropAccess'),
    isTitle: true,
    tiers: [false, false, false, false, false],
  },
  {
    description: t('membership.benefitsTable.benefits.someAirdrops'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.guaranteedAirdrops'),
    isTitle: false,
    tiers: [false, false, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.vipAirdropPool'),
    isTitle: false,
    tiers: [false, false, false, false, true],
  },

  // ─── Element 6 Benefits ───────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.element6Benefits'),
    isTitle: true,
    tiers: [false, false, false, false, false],
  },
  {
    description: t('membership.benefitsTable.benefits.upTo45APY'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.shareInAirdrops'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.luxuryCarTicket'),
    isTitle: false,
    tiers: [true, true, true, true, true],
  },

  // ─── Discord Benefits ────────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.discordBenefits'),
    isTitle: true,
    tiers: [false, false, false, false, false],
  },
  {
    description: t('membership.benefitsTable.benefits.exclusiveRole'),
    isTitle: false,
    tiers: [false, true, true, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.vipBadge'),
    isTitle: false,
    tiers: [false, false, false, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.privateVipChannel'),
    isTitle: false,
    tiers: [false, false, false, false, true],
  },

  // ─── VIP Exclusives ──────────────────────────────────────
  {
    description: t('membership.benefitsTable.benefits.vipExclusives'),
    isTitle: true,
    tiers: [false, false, false, false, false],
  },
  {
    description: t('membership.benefitsTable.benefits.irlEvents'),
    isTitle: false,
    tiers: [false, false, false, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.bidOnItems'),
    isTitle: false,
    tiers: [false, false, false, true, true],
  },
  {
    description: t('membership.benefitsTable.benefits.voteOnRewards'),
    isTitle: false,
    tiers: [false, false, false, false, true],
  },
]
</script>
