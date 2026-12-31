<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import TutorialScreen from '#lib/components/tutorial-screen.svelte'
  import { language } from '#lib/locales/index.ts'
  import { tutorials } from '#lib/tutorial.ts'
</script>

<svelte:head><title>{$_('tutorial.title')} · {$_('common.title')}</title></svelte:head>

{#key $language}
  <TutorialScreen tutorial={tutorials[$language]} back={resolve('/')} />
{/key}
