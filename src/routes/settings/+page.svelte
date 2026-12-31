<script lang="ts">
  import { _, locale } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import Choice from '#lib/components/choice.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import Volume from '#lib/components/volume.svelte'
  import { type SupportedLocale, language } from '#lib/locales/index.ts'
  import storageKeys from '#lib/storage-keys.ts'
  import { musicStore } from '#lib/stores/music.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import { themeStore } from '#lib/stores/theme.svelte.ts'

  function setLanguage(next: SupportedLocale) {
    locale.set(next)
    localStorage.setItem(storageKeys.LOCALE, next)
  }
</script>

{#snippet title()}{$_('home.settings')}{/snippet}

<main class="mx-auto flex max-w-xl flex-col gap-8 px-4 pt-2 pb-10 short:pt-0">
  <PageHeader back={resolve('/')} {title} />
  <!-- Languages go by their own name, so that everyone can find theirs -->
  <Choice
    label={$_('settings.language')}
    items={[
      { value: 'cs', label: 'čeština' },
      { value: 'de', label: 'Deutsch' },
      { value: 'en', label: 'English' },
    ]}
    value={$language}
    onchange={setLanguage}
  />
  <Volume
    label={$_('settings.sound')}
    value={soundStore.volume}
    oninput={(next) => (soundStore.volume = next)}
    onchange={() => soundStore.play('word')}
  />
  <Choice
    label={$_('settings.music')}
    items={[
      { value: 'all', label: $_('settings.music-all') },
      { value: 'meadow', label: $_('settings.music-meadow') },
      { value: 'river', label: $_('settings.music-river') },
      { value: 'garden', label: $_('settings.music-garden') },
      { value: 'stars', label: $_('settings.music-stars') },
    ]}
    value={musicStore.choice}
    onchange={(next) => (musicStore.choice = next)}
  />
  <Volume
    label={$_('settings.music-volume')}
    value={musicStore.volume}
    oninput={(next) => (musicStore.volume = next)}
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
