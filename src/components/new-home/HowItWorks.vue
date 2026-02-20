<template>
  <section class="px-6 md:px-16 lg:px-24 py-20">
    <div class="max-w-5xl mx-auto">
      <!-- Section header -->
      <h2 class="text-3xl md:text-4xl font-medium text-lavender text-center mb-4">
        How It Works
      </h2>
      <p class="text-lavender/70 text-center text-lg mb-14 max-w-xl mx-auto">
        Three simple steps to start winning real prizes
      </p>

      <!-- Steps — rich glassmorphic cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="relative group border border-[color-mix(in_srgb,var(--color-purple-gray)_25%,transparent)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--color-purple-gray)_35%,transparent)_0%,color-mix(in_srgb,var(--color-dark2)_90%,transparent)_55%,color-mix(in_srgb,var(--color-dark1)_90%,transparent)_100%)] shadow-[inset_0_0_40px_color-mix(in_srgb,var(--color-purple-gray)_15%,transparent)] rounded-2xl p-6 md:p-8 overflow-hidden transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--color-lavender)_50%,transparent)] hover:shadow-[inset_0_0_48px_color-mix(in_srgb,var(--color-lavender)_20%,transparent),0_12px_30px_color-mix(in_srgb,var(--color-dark1)_40%,transparent)]"
        >
          <!-- Background glow per card -->
          <div
            class="absolute pointer-events-none"
            :class="step.glowClass"
          />

          <!-- Step number badge -->
          <div class="relative flex items-center gap-3 mb-5">
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center text-base font-bold"
              :class="step.badgeClass"
            >
              {{ i + 1 }}
            </div>
            <span class="text-xs font-bold uppercase tracking-widest" :class="step.accentClass">
              {{ step.label }}
            </span>
          </div>

          <!-- Icon area with glow background -->
          <div class="relative w-full h-[120px] flex items-center justify-center mb-5 rounded-xl overflow-hidden">
            <div class="absolute inset-0" :class="step.iconBgClass" />
            <div class="relative z-10" v-html="step.icon" />
          </div>

          <!-- Title & description -->
          <h3 class="text-xl font-medium text-lavender mb-2">{{ step.title }}</h3>
          <p class="text-lavender/70 text-sm leading-relaxed">
            {{ step.description }}
          </p>

          <!-- Connector arrow (hidden on mobile, last card) -->
          <div
            v-if="i < steps.length - 1"
            class="hidden md:flex absolute top-1/2 -right-3 translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-dark2 border border-[color-mix(in_srgb,var(--color-dark3)_80%,transparent)] items-center justify-center z-20"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="#FF7847" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    label: 'Stake',
    title: 'Stake LINGO',
    description: 'Stake as little as $500 worth of LINGO tokens. Choose your tier for bigger multipliers and more rewards.',
    badgeClass: 'bg-[#FF7847]/15 text-[#FF7847] border border-[#FF7847]/20',
    accentClass: 'text-[#FF7847]',
    glowClass: 'top-0 right-0 w-[200px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,120,71,0.08)_0%,transparent_70%)]',
    iconBgClass: 'bg-[radial-gradient(ellipse_at_center,rgba(255,120,71,0.1)_0%,rgba(14,14,26,0.4)_70%)]',
    icon: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <ellipse cx="28" cy="40" rx="16" ry="5.5" stroke="#FF7847" stroke-width="2.5" fill="none" />
      <ellipse cx="28" cy="31" rx="16" ry="5.5" stroke="#FF7847" stroke-width="2.5" fill="none" />
      <ellipse cx="28" cy="22" rx="16" ry="5.5" stroke="#FF7847" stroke-width="2.5" fill="#FF7847" opacity="0.2" />
      <line x1="12" y1="22" x2="12" y2="40" stroke="#FF7847" stroke-width="2.5" />
      <line x1="44" y1="22" x2="44" y2="40" stroke="#FF7847" stroke-width="2.5" />
      <circle cx="28" cy="14" r="6" fill="#FF7847" opacity="0.15" stroke="#FF7847" stroke-width="1.5" />
      <text x="28" y="17" fill="#FF7847" font-size="8" font-weight="bold" text-anchor="middle">$</text>
    </svg>`,
  },
  {
    label: 'Spin',
    title: 'Earn Spins & Entries',
    description: 'Get daily wheel spins and raffle entries automatically. Higher tiers earn more entries and bigger prizes.',
    badgeClass: 'bg-[#C95CFF]/15 text-[#C95CFF] border border-[#C95CFF]/20',
    accentClass: 'text-[#C95CFF]',
    glowClass: 'top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,92,255,0.08)_0%,transparent_70%)]',
    iconBgClass: 'bg-[radial-gradient(ellipse_at_center,rgba(201,92,255,0.1)_0%,rgba(14,14,26,0.4)_70%)]',
    icon: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="28" r="22" stroke="#C95CFF" stroke-width="2" fill="none" opacity="0.3" />
      <circle cx="28" cy="28" r="16" stroke="#C95CFF" stroke-width="2.5" fill="#C95CFF" opacity="0.08" />
      <path d="M42 22A16 16 0 0 0 14 19" stroke="#C95CFF" stroke-width="2.5" stroke-linecap="round" />
      <path d="M14 34A16 16 0 0 0 42 37" stroke="#C95CFF" stroke-width="2.5" stroke-linecap="round" />
      <polyline points="42,14 42,22 34,22" stroke="#C95CFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <polyline points="14,42 14,34 22,34" stroke="#C95CFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="28" cy="28" r="4" fill="#C95CFF" opacity="0.4" />
    </svg>`,
  },
  {
    label: 'Win',
    title: 'Win Real Prizes',
    description: 'Win iPhones, Rolexes, gaming PCs, and more. Prizes ship worldwide directly to your door.',
    badgeClass: 'bg-[#FFBC70]/15 text-[#FFBC70] border border-[#FFBC70]/20',
    accentClass: 'text-[#FFBC70]',
    glowClass: 'top-0 left-0 w-[200px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,188,112,0.08)_0%,transparent_70%)]',
    iconBgClass: 'bg-[radial-gradient(ellipse_at_center,rgba(255,188,112,0.1)_0%,rgba(14,14,26,0.4)_70%)]',
    icon: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <path d="M19 12H37V28C37 33 33 37 28 37C23 37 19 33 19 28V12Z" stroke="#FFBC70" stroke-width="2.5" fill="#FFBC70" opacity="0.15" />
      <path d="M19 18H13C13 18 11.5 18 11.5 21C11.5 24 13 25.5 16 25.5H19" stroke="#FFBC70" stroke-width="2.5" stroke-linecap="round" fill="none" />
      <path d="M37 18H43C43 18 44.5 18 44.5 21C44.5 24 43 25.5 40 25.5H37" stroke="#FFBC70" stroke-width="2.5" stroke-linecap="round" fill="none" />
      <line x1="28" y1="37" x2="28" y2="43" stroke="#FFBC70" stroke-width="2.5" stroke-linecap="round" />
      <line x1="22" y1="43" x2="34" y2="43" stroke="#FFBC70" stroke-width="2.5" stroke-linecap="round" />
      <path d="M25 20L28 14L31 20" stroke="#FFBC70" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#FFBC70" opacity="0.3" />
    </svg>`,
  },
]
</script>
