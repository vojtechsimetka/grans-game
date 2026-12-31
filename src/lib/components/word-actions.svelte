<!-- The row under the board: buttons for the word being entered, or `children` when there is none -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { _ } from 'svelte-i18n'

  import type { BoardStore } from '#lib/engine/game-board.svelte.ts'

  import Button from './button.svelte'

  interface Props {
    game: BoardStore
    /** Called after a word is submitted */
    onword: () => void
    children: Snippet
  }
  let { game, onword, children }: Props = $props()

  function submit() {
    game.finalizeSelection()
    onword()
  }
</script>

<div class="flex min-h-16 short:min-h-14 items-stretch gap-3 wide:min-h-18">
  {#if game.word}
    <Button variant="outline" class="flex-1 text-[1.35rem]" onclick={game.clearSelection}>
      {$_('game.clear')}
    </Button>
    <Button class="flex-1 text-[1.35rem]" onclick={submit}>{$_('game.submit')}</Button>
  {:else}
    {@render children()}
  {/if}
</div>
