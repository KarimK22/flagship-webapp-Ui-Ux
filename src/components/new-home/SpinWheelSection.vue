<template>
  <section class="py-10">
    <div class="container">
      <!-- Section header — same as WheelsOverview -->
      <h1 class="text-lavender text-[40px] leading-10 tracking-[-1.6px] mb-4">
        Spin & Win
      </h1>
      <p class="text-lavender/70 text-base mb-8">
        Every stake earns you daily wheel spins. Every spin wins a prize.
      </p>

      <div class="flex flex-col md:flex-row items-center gap-8">
        <!-- Wheel -->
        <div class="flex-shrink-0">
          <div class="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px]">
            <svg
              viewBox="0 0 400 400"
              class="w-full h-full"
              :style="{ transform: `rotate(${wheelRotation}deg)`, transition: isSpinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none' }"
            >
              <defs>
                <linearGradient
                  v-for="(seg, i) in segmentColors"
                  :id="`seg-${i}`"
                  :key="i"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" :stop-color="seg.from" />
                  <stop offset="100%" :stop-color="seg.to" />
                </linearGradient>
              </defs>

              <circle
                cx="200"
                cy="200"
                r="195"
                fill="none"
                stroke="var(--color-dark3)"
                stroke-width="3"
              />

              <g
                v-for="(prize, i) in prizes"
                :key="i"
              >
                <path
                  :d="getSectionPath(i, prizes.length, 190)"
                  :fill="`url(#seg-${i % segmentColors.length})`"
                  stroke="var(--color-dark3)"
                  stroke-width="1.5"
                />
                <text
                  :transform="getTextTransform(i, prizes.length, 190)"
                  fill="var(--color-lavender)"
                  font-size="14"
                  font-weight="500"
                  text-anchor="middle"
                >
                  {{ prize }}
                </text>
              </g>

              <circle
                cx="200"
                cy="200"
                r="45"
                fill="var(--color-dark1)"
                stroke="var(--color-dark3)"
                stroke-width="3"
              />
              <text
                x="200"
                y="205"
                fill="var(--color-lavender)"
                font-size="15"
                font-weight="600"
                text-anchor="middle"
              >
                LINGO
              </text>
            </svg>

            <!-- Pointer -->
            <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
              <div
                class="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[26px] border-t-orange1"
              />
            </div>
          </div>
        </div>

        <!-- Info + CTA -->
        <div class="flex-1">
          <!-- Reward type pills — same badges as RaffleCardContent -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="reward in rewardTypes"
              :key="reward"
              class="bg-purple-gray text-lavender text-sm leading-6 font-semibold rounded-[80px] px-2 whitespace-nowrap"
            >
              {{ reward }}
            </span>
          </div>

          <!-- CTA row -->
          <div class="flex items-center gap-3">
            <GlowButton
              :color="EButtonColor.BLUE"
              :disabled="isSpinning"
              class="w-[158px]"
              @click="handleSpin"
            >
              <span class="tracking-[-0.42px]">{{ isSpinning ? 'Spinning...' : 'Spin Now!' }}</span>
            </GlowButton>
            <!-- Spins counter — same style as APYDetails badge -->
            <span class="text-sm text-purple-gray leading-3 text-center font-semibold h-10 flex items-center justify-center bg-dark3 rounded-full px-4">
              8 Spins Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import GlowButton from '@/components/ui/button/GlowButton.vue'
import { EButtonColor } from '@/types/shared/button'

const prizes = ['$25 LINGO', 'Powermiles', '$50 USDC', 'Raffle Entry', '$25 LINGO', 'Powermiles']
const rewardTypes = ['USDC', 'Powermiles', 'Raffle Entries', 'LINGO Tokens', 'Premium Prizes']

const segmentColors = [
  { from: '#2a1540', to: '#1a0e2e' },
  { from: '#1a2a4a', to: '#0e1a3a' },
  { from: '#2a2a1e', to: '#1a1a0e' },
  { from: '#1a3a2a', to: '#0e2a1a' },
  { from: '#3a1a2a', to: '#2a0e1a' },
  { from: '#1a1a4a', to: '#0e0e3a' },
]

const wheelRotation = ref(0)
const isSpinning = ref(false)

function handleSpin() {
  if (isSpinning.value) return
  isSpinning.value = true
  wheelRotation.value += 360 * 6 + Math.floor(Math.random() * 360)
  setTimeout(() => {
    isSpinning.value = false
  }, 4200)
}

function getSectionPath(index: number, total: number, radius: number): string {
  const angle = (2 * Math.PI) / total
  const startAngle = angle * index - Math.PI / 2
  const endAngle = startAngle + angle
  const cx = 200
  const cy = 200
  const x1 = cx + radius * Math.cos(startAngle)
  const y1 = cy + radius * Math.sin(startAngle)
  const x2 = cx + radius * Math.cos(endAngle)
  const y2 = cy + radius * Math.sin(endAngle)
  const largeArc = angle > Math.PI ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`
}

function getTextTransform(index: number, total: number, radius: number): string {
  const angle = (2 * Math.PI) / total
  const midAngle = angle * index + angle / 2 - Math.PI / 2
  const cx = 200
  const cy = 200
  const textR = radius * 0.65
  const x = cx + textR * Math.cos(midAngle)
  const y = cy + textR * Math.sin(midAngle)
  const rotation = (midAngle * 180) / Math.PI + 90
  return `translate(${x}, ${y}) rotate(${rotation})`
}
</script>
