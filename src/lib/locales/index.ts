import { init, register } from 'svelte-i18n'

import { browser } from '$app/env'

import storageKeys from '#lib/storage-keys.ts'

const defaultLocale = 'cs'
export const supportedLocales = ['cs', 'de', 'en'] as const
export type SupportedLocale = (typeof supportedLocales)[number]

register('cs', () => import('#lib/locales/cs.json'))
register('de', () => import('#lib/locales/de.json'))
register('en', () => import('#lib/locales/en.json'))

/** Czech unless another language was chosen in the settings, whatever the browser speaks */
function resolveLocale(): string {
  const stored = browser ? localStorage.getItem(storageKeys.LOCALE) : undefined
  return supportedLocales.find((item) => item === stored) ?? defaultLocale
}

init({ fallbackLocale: defaultLocale, initialLocale: resolveLocale() })
