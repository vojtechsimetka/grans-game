<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { displayWord } from '#lib/utils.ts'

  interface Props {
    words: string[]
    found: string[]
    /** How many leading letters of a word hints have uncovered */
    revealed: Record<string, number>
  }
  let { words, found, revealed }: Props = $props()
</script>

<section
  aria-label={$_('game.hidden-words')}
  class="flex flex-wrap justify-center gap-x-4 gap-y-1.5"
>
  {#each words as word (word)}
    {const done = $derived(found.includes(word))}
    <div class="flex gap-0.5" data-testid="hidden-word">
      {#each word as letter, i (i)}
        <span
          class={[
            'flex h-7 w-5 items-center justify-center rounded-sm text-lg font-bold',
            done ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground',
          ]}
        >
          {done || i < (revealed[word] ?? 0) ? displayWord(letter) : ''}
        </span>
      {/each}
    </div>
  {/each}
</section>
