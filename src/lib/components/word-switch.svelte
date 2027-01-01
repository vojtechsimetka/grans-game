<!-- Chooses the language of the words, and with it the progress shown -->
<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Check from '@lucide/svelte/icons/check'
  import ChevronDown from '@lucide/svelte/icons/chevron-down'

  import Button from '#lib/components/button.svelte'
  import { bloomedLevels } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import type { DictionaryId } from '#lib/types.ts'
  import { openDialog } from '#lib/utils.ts'

  let dialog = $state<HTMLDialogElement>()

  const labels = $derived<Record<DictionaryId, string>>({
    cs: $_('words.czech'),
    de: $_('words.german'),
    en: $_('words.english'),
  })
  const rows = $derived(
    (Object.keys(labels) as DictionaryId[]).map((id) => ({
      id,
      label: labels[id],
      chosen: progressStore.dictionary === id,
      blooms: bloomedLevels(progressStore.progressIn(id), progressStore.levels).length,
    })),
  )

  function choose(id: DictionaryId) {
    progressStore.dictionary = id
    dialog?.close()
  }
</script>

<Button
  variant="outline"
  class="justify-between wide:min-h-17 wide:text-2xl"
  aria-haspopup="dialog"
  onclick={() => openDialog(dialog)}
>
  {labels[progressStore.dictionary]}
  <span class="flex items-center gap-1.5 font-semibold">{$_('words.change')}<ChevronDown /></span>
</Button>

<dialog
  bind:this={dialog}
  tabindex="-1"
  class="bg-background text-foreground mx-auto mt-auto mb-0 max-h-[90dvh] w-full max-w-xl flex-col gap-3 overflow-y-auto rounded-t-3xl p-5 backdrop:bg-black/60 open:flex wide:my-auto wide:rounded-3xl wide:p-8"
  aria-labelledby="words-title"
>
  <h2 id="words-title" class="font-display text-3xl leading-tight font-extrabold">
    {$_('words.title')}
  </h2>
  <p class="text-lg">{$_('words.hint')}</p>
  {#each rows as { id, label, chosen, blooms } (id)}
    <Button
      variant={chosen ? 'default' : 'outline'}
      class="min-h-20 justify-between text-left"
      aria-pressed={chosen}
      onclick={() => choose(id)}
    >
      <span class="flex flex-col leading-snug">
        {label}
        <span class="text-lg font-normal">{$_('words.blooms', { values: { count: blooms } })}</span>
      </span>
      {#if chosen}<Check class="size-8" strokeWidth={3} />{/if}
    </Button>
  {/each}
  <Button variant="link" onclick={() => dialog?.close()}>{$_('words.close')}</Button>
</dialog>
