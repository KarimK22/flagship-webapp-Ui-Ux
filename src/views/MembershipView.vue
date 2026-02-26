<script setup lang="ts">
import BenefitsTable from '@/components/membership/BenefitsTable.vue'
import PageHero from '@/components/membership/PageHero.vue'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import LingoScoreDashboard from '@/components/lingo-score/LingoScoreDashboard.vue'
import TierProgressionCard from '@/components/lingo-score/TierProgressionCard.vue'
import TierComparisonCard from '@/components/lingo-score/TierComparisonCard.vue'
import NewTierCards from '@/components/new-home/NewTierCards.vue'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'
import { useTranslation } from '@/composables/use-i18n'
import discordIcon from '@/assets/icons/orange-discord.svg'
import { useDiscord } from '@/composables/use-discord'
import HowItWorksCard from '@/components/ui/HowItWorksCard.vue'
import type { HowItWorksSection } from '@/components/ui/HowItWorksCard.vue'
import { computed } from 'vue'

const { isConnected } = useGetMe()
const { isDemoMode } = useDemoMode()
const { isConnected: isDiscordConnected, joinDiscord } = useDiscord()
const { t } = useTranslation()

const membershipExplainers = computed<HowItWorksSection[]>(() => [
  {
    id: 'tiers',
    icon: '🏅',
    title: t('howItWorks.membership.tiers.title'),
    items: [
      t('howItWorks.membership.tiers.item1'),
      t('howItWorks.membership.tiers.item2'),
      t('howItWorks.membership.tiers.item3'),
      t('howItWorks.membership.tiers.item4'),
    ],
  },
  {
    id: 'lingo-score',
    icon: '📊',
    title: t('howItWorks.membership.lingoScore.title'),
    items: [
      t('howItWorks.membership.lingoScore.item1'),
      t('howItWorks.membership.lingoScore.item2'),
      t('howItWorks.membership.lingoScore.item3'),
      t('howItWorks.membership.lingoScore.item4'),
    ],
  },
  {
    id: 'hard-gates',
    icon: '🚪',
    title: t('howItWorks.membership.hardGates.title'),
    items: [
      t('howItWorks.membership.hardGates.item1'),
      t('howItWorks.membership.hardGates.item2'),
      t('howItWorks.membership.hardGates.item3'),
    ],
  },
])
</script>

<template>
  <div class="mb-8 mt-4 md:mt-[88px]">
    <PageHero
      v-if="isConnected || isDemoMode"
    />

    <!-- LINGO Score Dashboard -->
    <div class="container max-w-[1320px] mb-12">
      <LingoScoreDashboard v-if="isConnected || isDemoMode" />
    </div>

    <!-- You vs Next Tier — side-by-side comparison -->
    <div
      v-if="isConnected || isDemoMode"
      class="container max-w-[1320px] mb-12"
    >
      <TierComparisonCard />
    </div>

    <!-- How It Works — right after score, before progression details -->
    <div class="container max-w-[1320px] mb-12">
      <HowItWorksCard :sections="membershipExplainers" />
    </div>

    <!-- Tier Progression (Starbucks-style loyalty program) -->
    <div
      v-if="isConnected || isDemoMode"
      class="container max-w-[1320px] mb-12"
    >
      <TierProgressionCard />
    </div>

    <!-- Discord CTA -->
    <div class="container max-w-[1320px] mb-12">
      <div
        v-if="!isDiscordConnected && (isConnected || isDemoMode)"
        class="flex flex-col items-center justify-center gap-4 mb-16"
      >
        <h3 class="text-[24px] md:text-[32px] text-lavender tracking-[-1.28px] leading-6 md:leading-8 text-center">
          {{ $t('membership.joinDiscord') }}
        </h3>
        <GlowButton
          class="w-[183px]"
          @click="joinDiscord"
        >
          <InlineSvg
            :src="discordIcon"
            class="size-6 mr-1"
          />
          {{ $t('membership.joinNow') }}
        </GlowButton>
      </div>
    </div>

    <!-- 5-Tier Comparison Cards -->
    <NewTierCards />

    <!-- Benefits Table -->
    <div class="container max-w-[1320px] mb-12">
      <h2 class="text-[56px] md:text-[64px] text-lavender tracking-[-2.56px] leading-14 md:leading-20 text-center mb-8 md:mb-12">
        {{ t('membership.exploreBenefits') }}
      </h2>
      <BenefitsTable />
    </div>
  </div>
</template>
