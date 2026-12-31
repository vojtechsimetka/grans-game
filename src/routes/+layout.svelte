<script lang="ts">
  import { onMount } from 'svelte'
  import { _, locale } from 'svelte-i18n'

  import { unlockSound } from '$lib/sounds'
  import { themeStore } from '$lib/stores/theme.svelte'

  import '../app.css'

  let { children } = $props()

  $effect(() => {
    document.documentElement.lang = $locale ?? 'cs'
  })

  onMount(() => themeStore.init())
</script>

<svelte:window onpointerup={unlockSound} onkeydown={unlockSound} />

<svelte:head>
  <title>{$_('common.title')}</title>
</svelte:head>

{@render children()}
