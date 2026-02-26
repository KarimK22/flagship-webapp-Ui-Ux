<script setup lang="ts">
/**
 * HowItWorksCard — contextual education accordion
 *
 * Embeds collapsible "How does this work?" explainers anywhere in the app.
 * Uses the existing AccordionRoot/Item/Trigger/Content from reka-ui.
 *
 * Usage:
 *   <HowItWorksCard
 *     :sections="[
 *       { id: 'pm', icon: '⚡', title: 'Power Miles', items: ['Earned by staking...', ...] },
 *     ]"
 *   />
 */
import { AccordionRoot, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

export interface HowItWorksSection {
  id: string
  icon: string
  title: string
  items: string[]
}

defineProps<{
  sections: HowItWorksSection[]
}>()
</script>

<template>
  <div class="rounded-2xl border border-dark3/60 overflow-hidden">
    <!-- Header -->
    <div class="flex items-center gap-2 px-5 pt-4 pb-2">
      <svg
        class="w-4 h-4 text-purple-gray/50"
        viewBox="0 0 20 20"
        fill="none"
      >
        <circle
          cx="10"
          cy="10"
          r="8"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <path
          d="M8 7.5a2 2 0 1 1 2.5 1.94V11"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <circle
          cx="10"
          cy="13.5"
          r="0.75"
          fill="currentColor"
        />
      </svg>
      <span class="text-xs font-semibold text-purple-gray/50 uppercase tracking-wider">
        How it works
      </span>
    </div>

    <!-- Accordion sections -->
    <AccordionRoot
      type="single"
      collapsible
      class="px-5 pb-3"
    >
      <AccordionItem
        v-for="section in sections"
        :key="section.id"
        :value="section.id"
        class="border-none border-t border-dark3/40 first:border-t-0"
      >
        <AccordionTrigger class="py-3 hover:no-underline group">
          <div class="flex items-center gap-2.5">
            <span class="text-base">{{ section.icon }}</span>
            <span class="text-sm font-medium text-lavender group-hover:text-white transition-colors">
              {{ section.title }}
            </span>
          </div>
        </AccordionTrigger>

        <AccordionContent class="pb-3 pt-0">
          <ul class="space-y-2 ml-7">
            <li
              v-for="(item, idx) in section.items"
              :key="idx"
              class="flex items-start gap-2 text-[13px] text-purple-gray/70 leading-relaxed"
            >
              <span class="text-purple-gray/30 mt-1 text-[8px]">●</span>
              <span v-html="item" />
            </li>
          </ul>
        </AccordionContent>
      </AccordionItem>
    </AccordionRoot>
  </div>
</template>
