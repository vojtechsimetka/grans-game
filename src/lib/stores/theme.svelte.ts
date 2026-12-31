import { browser } from '$app/env'

import storageKeys from '#lib/storage-keys.ts'

export const themeModes = ['light', 'dark', 'system'] as const
export type ThemeMode = (typeof themeModes)[number]

function withThemeStore() {
  const stored = browser ? localStorage.getItem(storageKeys.THEME) : undefined
  let mode = $state<ThemeMode>(themeModes.find((item) => item === stored) ?? 'light')

  function apply() {
    const dark =
      mode === 'dark' ||
      (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.classList.toggle('dark', dark)
  }

  return {
    get mode() {
      return mode
    },
    set mode(next: ThemeMode) {
      mode = next
      localStorage.setItem(storageKeys.THEME, next)
      apply()
    },
    /** Applies the theme and follows the system one; returns the cleanup */
    init() {
      const query = window.matchMedia('(prefers-color-scheme: dark)')
      apply()
      query.addEventListener('change', apply)
      return () => query.removeEventListener('change', apply)
    },
  }
}

export const themeStore = withThemeStore()
