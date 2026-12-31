<script lang="ts">
  import { _, locale } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import TutorialScreen from '#lib/components/tutorial-screen.svelte'
  import { supportedLocales } from '#lib/locales/index.ts'
  import { tutorials } from '#lib/tutorial.ts'

  const language = $derived(supportedLocales.find((item) => item === $locale) ?? 'cs')
</script>

<svelte:head><title>{$_('tutorial.title')} · {$_('common.title')}</title></svelte:head>

{#key language}
  <TutorialScreen tutorial={tutorials[language]} back={resolve('/')} />
{/key}
