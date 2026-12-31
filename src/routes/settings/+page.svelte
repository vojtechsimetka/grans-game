<script lang="ts">
  import { _, locale } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import Choice from '#lib/components/choice.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import { type SupportedLocale, supportedLocales } from '#lib/locales/index.ts'
  import storageKeys from '#lib/storage-keys.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import { themeStore } from '#lib/stores/theme.svelte.ts'

  const language = $derived(supportedLocales.find((item) => item === $locale) ?? 'cs')

  function setSound(next: 'on' | 'off') {
    soundStore.on = next === 'on'
    soundStore.play('word')
  }

  function setLanguage(next: SupportedLocale) {
    locale.set(next)
    localStorage.setItem(storageKeys.LOCALE, next)
  }
</script>

{#snippet title()}{$_('home.settings')}{/snippet}

<main class="mx-auto flex max-w-xl flex-col gap-8 p-3 pb-10">
  <PageHeader back={resolve('/')} {title} />
  <Choice
    label={$_('settings.dictionary')}
    hint={$_('settings.dictionary-hint')}
    items={[
      { value: 'cs', label: $_('settings.czech') },
      { value: 'de', label: $_('settings.german') },
      { value: 'en', label: $_('settings.english') },
    ]}
    value={progressStore.dictionary}
    onchange={(next) => (progressStore.dictionary = next)}
  />
  <!-- Languages go by their own name, so that everyone can find theirs -->
  <Choice
    label={$_('settings.language')}
    items={[
      { value: 'cs', label: 'čeština' },
      { value: 'de', label: 'Deutsch' },
      { value: 'en', label: 'English' },
    ]}
    value={language}
    onchange={setLanguage}
  />
  <Choice
    label={$_('settings.sound')}
    items={[
      { value: 'on', label: $_('settings.sound-on') },
      { value: 'off', label: $_('settings.sound-off') },
    ]}
    value={soundStore.on ? 'on' : 'off'}
    onchange={setSound}
  />
  <Choice
    label={$_('settings.theme')}
    items={[
      { value: 'light', label: $_('settings.light') },
      { value: 'dark', label: $_('settings.dark') },
      { value: 'system', label: $_('settings.system') },
    ]}
    value={themeStore.mode}
    onchange={(next) => (themeStore.mode = next)}
  />
</main>
