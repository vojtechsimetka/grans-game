<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { displayWord } from '#lib/utils.ts'

  interface Props {
    words: string[]
    found: string[]
    /** How many leading letters of a word hints have uncovered */
    revealed: Record<string, number>
    /** Without the heading, for the tutorial */
    bare?: boolean
  }
  let { words, found, revealed, bare = false }: Props = $props()
</script>

<section
  aria-label={$_('game.hidden-words')}
  class="flex min-w-0 flex-col justify-center gap-1.5 wide:gap-2"
>
  {#if !bare}
    <h2 class="text-lg leading-tight font-bold short:sr-only wide:text-xl">
      {$_('game.hidden-words')}
    </h2>
  {/if}
  {#each words as word (word)}
    {const done = $derived(found.includes(word))}
    <div class="flex gap-[3px]" data-testid="hidden-word">
      <!-- Letters of long words get narrower, so that every word keeps to its row -->
      {#each word as letter, i (i)}
        <span
          class={[
            'flex h-[1.65rem] w-[1.65rem] min-w-0 shrink items-center justify-center rounded-md text-xl font-bold wide:h-10 wide:w-10 wide:text-[1.7rem]',
            done ? 'bg-primary text-primary-foreground' : 'text-ink bg-white',
            bare && 'border-ink h-10 w-9 border-2',
          ]}
        >
          {done || i < (revealed[word] ?? 0) ? displayWord(letter) : ''}
        </span>
      {/each}
    </div>
  {/each}
</section>
