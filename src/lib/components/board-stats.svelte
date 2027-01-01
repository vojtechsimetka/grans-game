<!-- How much of the board was found. It is no hint: words not found yet are never shown. -->
<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Button from '#lib/components/button.svelte'
  import type { BoardStats } from '#lib/engine/stats.ts'
  import { displayWord, openDialog } from '#lib/utils.ts'

  interface Props {
    stats: BoardStats
  }
  let { stats }: Props = $props()

  let dialog = $state<HTMLDialogElement>()

  export function open() {
    openDialog(dialog)
  }
</script>

<dialog
  bind:this={dialog}
  tabindex="-1"
  class="bg-background text-foreground mx-auto mt-auto mb-0 max-h-[90dvh] w-full max-w-xl flex-col gap-4 overflow-y-auto rounded-t-3xl p-5 text-lg backdrop:bg-black/60 open:flex wide:my-auto wide:rounded-3xl wide:p-8"
  aria-labelledby="stats-title"
>
  <h2 id="stats-title" class="font-display text-3xl leading-tight font-extrabold">
    {$_('stats.title')}
  </h2>
  <dl class="flex flex-col gap-4">
    <div>
      <dt>{$_('game.found-words')}</dt>
      <dd class="font-display text-3xl font-extrabold">
        {$_('stats.count', { values: { count: stats.found, total: stats.total } })}
      </dd>
    </div>
    <div>
      <dt>{$_('stats.longest')}</dt>
      <dd>
        <span class="font-display block text-3xl font-extrabold break-all">
          {displayWord(stats.longest) || '–'}
        </span>
        {#if stats.longestFound}
          <strong>{$_('stats.longest-found')}</strong>
        {:else}
          {$_('stats.letters', {
            values: { count: stats.longest.length, total: stats.longestLength },
          })}
        {/if}
      </dd>
    </div>
    {#each stats.lengths as { length, orMore, found, total } (length)}
      <div class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
        <dt>
          {orMore
            ? $_('stats.or-more', { values: { count: length } })
            : $_('stats.length', { values: { count: length } })}
        </dt>
        <dd class="font-bold">{$_('stats.count', { values: { count: found, total } })}</dd>
        <dd class="bg-secondary col-span-2 h-3 overflow-hidden rounded-full" aria-hidden="true">
          <div
            class="bg-primary h-full rounded-full"
            style:width={`${(found / total) * 100}%`}
          ></div>
        </dd>
      </div>
    {/each}
  </dl>
  <Button onclick={() => dialog?.close()}>{$_('words.close')}</Button>
</dialog>
