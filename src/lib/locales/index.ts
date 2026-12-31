import { init, locale, register } from 'svelte-i18n'
import { derived } from 'svelte/store'

import { browser } from '$app/env'

import storageKeys from '#lib/storage-keys.ts'

const defaultLocale = 'cs'
export const supportedLocales = ['cs', 'de', 'en'] as const
export type SupportedLocale = (typeof supportedLocales)[number]

register('cs', () => import('#lib/locales/cs.json'))
register('de', () => import('#lib/locales/de.json'))
register('en', () => import('#lib/locales/en.json'))

function toSupported(id: string | null | undefined): SupportedLocale {
  return supportedLocales.find((item) => item === id) ?? defaultLocale
}

/** The language of the interface, as one of those the game speaks */
export const language = derived(locale, toSupported)

/** Czech unless another language was chosen in the settings, whatever the browser speaks */
function resolveLocale(): SupportedLocale {
  return toSupported(browser ? localStorage.getItem(storageKeys.LOCALE) : undefined)
}

init({ fallbackLocale: defaultLocale, initialLocale: resolveLocale() })
