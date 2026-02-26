import { ref } from 'vue'

/**
 * Global demo mode toggle — when enabled, all auth-gated components
 * render as if the user is connected with mock data.
 *
 * Usage: `const { isDemoMode, toggleDemo } = useDemoMode()`
 * Then replace `v-if="isConnected"` with `v-if="isConnected || isDemoMode"`
 */
const isDemoMode = ref(false)

export function useDemoMode() {
  function toggleDemo() {
    isDemoMode.value = !isDemoMode.value
  }

  return {
    isDemoMode,
    toggleDemo,
  }
}
