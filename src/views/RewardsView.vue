<template>
  <div class="pb-8 pt-4 sm:pt-[58px]">
    <NotificationsBar />

    <div class="container flex max-md:flex-col items-center md:items-end justify-between">
      <h1 class="md:max-w-[256px] text-lavender text-[56px] font-normal leading-10 tracking-[-2.24px] mb-9">
        {{ t('views.rewardsView.title') }}
      </h1>
      <div class="flex gap-1">
        <BadgesWidget v-if="isConnected || isDemoMode" />
      </div>
    </div>
    <div class="mb-20">
      <BaseTabs
        class="w-full bg-transparent"
        :model-value="activeTab"
        @update:model-value="handleTabChange"
      >
        <TabsList class="w-full">
          <div class="container">
            <div class="inline-block border-b border-b-purple-gray/40 space-x-8 relative">
              <div
                class="tabs-indicator"
                :style="indicatorStyle"
              />
              <TabsTrigger
                v-for="tab in tabs"
                :key="tab.value"
                ref="tabRefs"
                :value="tab.value"
                :class="{ 'active text-lavender': activeTab === tab.value }"
                @click="updateActiveTab(tab.value)"
              >
                <TabLabelBadge
                  v-if="tab.badgeText && !isTabLocked(tab.value)"
                  :label="tab.label"
                  :badge-text="tab.badgeText"
                />
                <TabLabelLock
                  v-else-if="isTabLocked(tab.value) && tabLockRules[tab.value]"
                  :label="tab.label"
                  :tier-name="tabLockRules[tab.value]!"
                  :tier-color="TIER_COLORS[tabLockRules[tab.value]!]"
                />
                <span v-else>{{ tab.label }}</span>
              </TabsTrigger>
            </div>
          </div>
        </TabsList>

        <div class="tabs-content">
          <div v-if="activeTab === 'wheels'">
            <div class="container mt-4 mb-4">
              <UpgradeNudge context="wheels" />
            </div>
            <WheelsOverview />
            <div class="container mt-8">
              <HowItWorksCard :sections="wheelsExplainers" />
            </div>
          </div>
          <div v-if="activeTab === 'asteroid'">
            <div class="container mt-6">
              <AsteroidContainer />
            </div>
          </div>
          <div v-if="activeTab === 'tasks'">
            <TasksWrapper />
          </div>
          <div v-if="activeTab === 'raffle'">
            <div class="container mb-4 mt-4">
              <UpgradeNudge context="raffles" />
            </div>
            <RaffleTypeGrid class="mt-2" />
            <RafflesWrapper />
            <div class="container mt-8">
              <HowItWorksCard :sections="rafflesExplainers" />
            </div>
          </div>
          <div v-if="activeTab === 'airdrop'">
            <AirdropsWrapper />
          </div>
          <div v-if="activeTab === 'experiences'">
            <LockedTabContent
              v-if="isTabLocked('experiences') && tabLockRules['experiences']"
              :tier-name="tabLockRules['experiences']!"
              :tier-color="TIER_COLORS[tabLockRules['experiences']!]"
              :points-away="pointsToNextTier"
              feature-description="Exclusive Experiences"
            />
            <ExperiencesWrapper v-else />
          </div>
        </div>
      </BaseTabs>
    </div>
    <RaffleWonModal
      :model-value="showUnclaimedRaffleModal"
      :raffle="unclaimedRaffle!"
      :prize-submitted-data="unclaimedRaffle?.prizeSubmittedData"
      :won-prize="unclaimedRaffle?.wonPrizeV2"
      :prize-title="prizeTitle"
      :prize-image="prizeImage"
      @update:model-value="hideWonRaffleModal"
    />
    <AirdropCardModal />
    <AirdropsFinishedModal />
    <AirdropClaimCardModal />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { type LocationQueryRaw, useRoute, useRouter } from 'vue-router'
import { BaseTabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import RafflesWrapper from '@/components/rewards/RafflesWrapper.vue'
import AirdropsWrapper from '@/components/rewards/airdrops/AirdropsWrapper.vue'
import BadgesWidget from '@/components/rewards/badges/BadgesWidget.vue'
import mixpanel from 'mixpanel-browser'
import { rewardsEventsTabs } from '@/const/mixpanel-maps'
import ExperiencesWrapper from '@/components/rewards/experiences/ExperiencesWrapper.vue'
import RaffleWonModal from '@/components/rewards/raffles/raffles-won/RaffleWonModal.vue'
import AirdropCardModal from '@/components/rewards/airdrops/AirdropCardModal.vue'
import AirdropsFinishedModal from '@/components/rewards/airdrops/AirdropsFinishedModal.vue'
import AirdropClaimCardModal from '@/components/rewards/airdrops/AirdropClaimCardModal.vue'
import { useGetMe } from '@/composables/get-me'
import { useDemoMode } from '@/composables/use-demo-mode'
import NotificationsBar from '@/components/NotificationsBar.vue'
import { useUnclaimedRaffles } from '@/composables/unclaimed-raffles'
import { useI18n } from 'vue-i18n'
import TasksWrapper from '@/components/rewards/tasks/TasksWrapper.vue'
import TabLabelBadge from '@/components/rewards/TabLabelBadge.vue'
import WheelsOverview from '@/components/rewards/WheelsOverview.vue'
import RaffleTypeGrid from '@/components/rewards/raffles/RaffleTypeGrid.vue'
import AsteroidContainer from '@/components/home-view/AsteroidContainer.vue'
import HowItWorksCard from '@/components/ui/HowItWorksCard.vue'
import type { HowItWorksSection } from '@/components/ui/HowItWorksCard.vue'
import UpgradeNudge from '@/components/lingo-score/UpgradeNudge.vue'
import TabLabelLock from '@/components/rewards/TabLabelLock.vue'
import LockedTabContent from '@/components/rewards/LockedTabContent.vue'
import { useTierProgression } from '@/composables/use-tier-progression'
import { TierName } from '@/const/tiers'

type TabValue =
  | 'raffle'
  | 'airdrop'
  | 'experiences'
  | 'tasks'
  | 'wheels'
  | 'asteroid'

const validTabs: TabValue[] = [
  'raffle',
  'airdrop',
  'experiences',
  'tasks',
  'wheels',
  'asteroid',
]

const tabs = computed(() => {
  return [
    { value: 'wheels' as const, label: t('views.rewardsView.wheels'), badgeText: t('common.new') },
    { value: 'asteroid' as const, label: t('views.rewardsView.asteroid') },
    { value: 'raffle' as const, label: t('views.rewardsView.raffles') },
    { value: 'tasks' as const, label: t('views.rewardsView.tasks'), badgeText: t('common.new') },
    { value: 'airdrop' as const, label: t('views.rewardsView.airdrops') },
    { value: 'experiences' as const, label: t('views.rewardsView.experiences') },
  ]
})

const route = useRoute()
const router = useRouter()
const { showUnclaimedRaffleModal, unclaimedRaffle, hideWonRaffleModal, prizeTitle, prizeImage } = useUnclaimedRaffles()
const { isConnected } = useGetMe()
const { isDemoMode } = useDemoMode()
const { t } = useI18n()
const { currentTier, pointsToNextTier } = useTierProgression()

// Tab lock rules: experiences requires Elite tier
const tabLockRules: Partial<Record<TabValue, TierName>> = {
  experiences: TierName.ELITE,
}

const TIER_ORDER: TierName[] = [TierName.EXPLORER, TierName.MEMBER, TierName.HOLDER, TierName.ELITE, TierName.LEGEND]

function isTabLocked(tabValue: TabValue): boolean {
  const requiredTier = tabLockRules[tabValue]
  if (!requiredTier) return false
  const currentIdx = TIER_ORDER.indexOf(currentTier.value.id as TierName)
  const requiredIdx = TIER_ORDER.indexOf(requiredTier)
  return currentIdx < requiredIdx
}

// Get the required tier color for locked tabs
const TIER_COLORS: Record<TierName, string> = {
  [TierName.EXPLORER]: '#7B8794',
  [TierName.MEMBER]: '#5EB851',
  [TierName.HOLDER]: '#5858F5',
  [TierName.ELITE]: '#C95CFF',
  [TierName.LEGEND]: '#FFBC70',
}

const wheelsExplainers = computed<HowItWorksSection[]>(() => [
  {
    id: 'wheels',
    icon: '🎡',
    title: t('howItWorks.rewards.wheels.title'),
    items: [
      t('howItWorks.rewards.wheels.item1'),
      t('howItWorks.rewards.wheels.item2'),
      t('howItWorks.rewards.wheels.item3'),
    ],
  },
  {
    id: 'spins',
    icon: '🎯',
    title: t('howItWorks.rewards.spins.title'),
    items: [
      t('howItWorks.rewards.spins.item1'),
      t('howItWorks.rewards.spins.item2'),
      t('howItWorks.rewards.spins.item3'),
    ],
  },
])

const rafflesExplainers = computed<HowItWorksSection[]>(() => [
  {
    id: 'raffles',
    icon: '🎟️',
    title: t('howItWorks.rewards.raffles.title'),
    items: [
      t('howItWorks.rewards.raffles.item1'),
      t('howItWorks.rewards.raffles.item2'),
      t('howItWorks.rewards.raffles.item3'),
      t('howItWorks.rewards.raffles.item4'),
    ],
  },
  {
    id: 'raffle-types',
    icon: '🏆',
    title: t('howItWorks.rewards.raffleTypes.title'),
    items: [
      t('howItWorks.rewards.raffleTypes.item1'),
      t('howItWorks.rewards.raffleTypes.item2'),
      t('howItWorks.rewards.raffleTypes.item3'),
      t('howItWorks.rewards.raffleTypes.item4'),
      t('howItWorks.rewards.raffleTypes.item5'),
    ],
  },
])

const activeTab = ref<TabValue>('raffle')
const tabRefs = ref<HTMLElement[]>([])
const activeTabIndex = computed(() => tabs.value.findIndex(tab => tab.value === activeTab.value))

const indicatorStyle = computed(() => {
  if (tabRefs.value.length === 0 || activeTabIndex.value === -1) return {}

  const activeTabElement = tabRefs.value[activeTabIndex.value]
  if (!activeTabElement) return {}

  return {
    width: `${activeTabElement.offsetWidth}px`,
    transform: `translateX(${activeTabElement.offsetLeft}px)`,
  }
})

const updateActiveTab = (tab: TabValue) => {
  activeTab.value = tab
}

const handleTabChange = (value: string | number) => {
  const newValue = String(value)
  if (validTabs.includes(newValue as TabValue)) {
    activeTab.value = newValue as TabValue
  }
}

watch(activeTab, (newTab) => {
  mixpanel.track(`${rewardsEventsTabs[newTab]} Tab View`)
  nextTick(() => {
    const nextQuery: LocationQueryRaw = {
      ...route.query,
      tab: newTab,
    }

    if (newTab !== 'wheels') {
      delete nextQuery.wheel
    }

    router.replace({
      query: nextQuery,
    })
  })
})

onMounted(() => {
  const tabParam = route.query.tab as TabValue
  if (tabParam && validTabs.includes(tabParam as TabValue)) {
    activeTab.value = tabParam as TabValue
  } else {
    activeTab.value = 'raffle'
    router.replace({
      query: {
        ...route.query,
        tab: activeTab.value,
      },
    })
  }
})
</script>

<style scoped>
:deep(.tabs-trigger) {
  background-color: transparent;
  color: white;
  padding: 0.5rem 1rem;
  position: relative;
  z-index: 1;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  will-change: transform;
}

:deep(.tabs-trigger[data-state="active"]) {
  color: var(--color-lavender);
}

.tabs-indicator {
  position: absolute;
  bottom: -1px;
  left: 0;
  height: 2px;
  background-color: var(--color-lavender, #9D8DF1);
  transition: transform 0.3s ease, width 0.3s ease;
  z-index: 2;
  transform: translateZ(0);
  will-change: transform, width;
}

.tabs-content {
  transform: translateZ(0);
  will-change: transform;
  backface-visibility: hidden;
}
</style>
