<!-- Switches the language of the words, and with it the progress shown -->
<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { Button } from '#lib/components/ui/button/index.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'

  const dictionaries = $derived([
    { id: 'cs' as const, label: $_('words.czech') },
    { id: 'de' as const, label: $_('words.german') },
    // English is chosen in the settings, but once it is, it must not look as if nothing was
    ...(progressStore.dictionary === 'en'
      ? [{ id: 'en' as const, label: $_('words.english') }]
      : []),
  ])
</script>

<div role="group" aria-label={$_('settings.dictionary')} class="grid grid-cols-2 gap-2">
  {#each dictionaries as { id, label } (id)}
    {const chosen = $derived(progressStore.dictionary === id)}
    <Button
      size="xl"
      variant={chosen ? 'secondary' : 'outline'}
      class={['border-2 px-2 last:odd:col-span-2', chosen && 'border-primary']}
      aria-pressed={chosen}
      onclick={() => (progressStore.dictionary = id)}
    >
      {label}
    </Button>
  {/each}
</div>
