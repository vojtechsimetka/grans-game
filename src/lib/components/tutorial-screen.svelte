<script lang="ts">
  import { untrack } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import Lightbulb from '@lucide/svelte/icons/lightbulb'

  import { resolve } from '$app/paths'

  import Button from '#lib/components/button.svelte'
  import { withBoardStore } from '#lib/engine/game-board.svelte.ts'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { nextLevel } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import { type Tutorial, endTutorial } from '#lib/tutorial.ts'
  import { displayWord, tintOf } from '#lib/utils.ts'

  import Flower from './flower.svelte'
  import GameBoard from './game-board.svelte'
  import HiddenWords from './hidden-words.svelte'
  import PageHeader from './page-header.svelte'
  import Stars from './stars.svelte'
  import WordActions from './word-actions.svelte'

  interface Props {
    tutorial: Tutorial
    back: string
  }
  let props: Props = $props()

  // Nothing here counts towards the player's progress, and hints are free
  const { board, first, second, hidden } = untrack(() => props.tutorial)
  const game = withBoardStore(board, [first.word, second.word, hidden.word], {
    theme: [hidden.word],
  })
  let revealed = $state(0)

  const step = $derived.by(() => {
    if (!game.foundWords.includes(first.word)) return 'first'
    if (!game.foundWords.includes(second.word)) return 'second'
    if (game.foundWords.includes(hidden.word)) return 'stars'
    return revealed === 0 ? 'hint' : 'hidden'
  })
  /** Cells to mark on the board; of the hidden word only those that hints uncovered */
  const guide = $derived.by(() => {
    if (step === 'first') return first.cells
    if (step === 'second') return second.cells
    return step === 'hidden' ? hidden.cells.slice(0, revealed) : []
  })
  const level = $derived(nextLevel(progressStore.progress, progressStore.boards.levels.length))
  const start = $derived(
    level === undefined ? resolve('/topics') : resolve('/play/[level]', { level: String(level) }),
  )

  function onword() {
    if (!game.result) return
    if (game.result.kind !== 'new') {
      soundStore.play('miss')
    } else if (step === 'stars') {
      soundStore.play('bloom')
      endTutorial()
    } else {
      soundStore.play(game.result.hidden ? 'hidden' : 'word')
    }
  }

  function hint() {
    revealed++
    soundStore.play('hint')
  }
</script>

{#snippet title()}{$_('tutorial.title')}{/snippet}

<div class={['mx-auto flex h-dvh max-w-xl flex-col text-lg', tintOf(0)]}>
  <div class="bg-tint px-4 pt-2 pb-3">
    <PageHeader back={props.back} {title} />
    <p
      class="min-h-32 text-xl leading-snug short:min-h-26 short:text-lg"
      aria-live="polite"
      data-testid="instruction"
    >
      {#if step === 'first'}
        {$_('tutorial.first', { values: { word: displayWord(first.word) } })}
      {:else if step === 'second'}
        {$_('tutorial.second', { values: { word: displayWord(second.word) } })}
      {:else if step === 'hint'}
        {$_('tutorial.hint')}
      {:else if step === 'hidden'}
        {$_('tutorial.hidden')}
      {:else}
        {$_('tutorial.stars')}
      {/if}
    </p>
  </div>
  <div class="saw-bottom" aria-hidden="true"></div>

  {#if step === 'stars'}
    <main
      class="flex min-h-0 flex-1 flex-col items-center justify-between gap-3 p-4 pt-6 text-center"
    >
      <Flower stars={MAX_STARS} level={1} class="blossom min-h-0 flex-1" />
      <Stars count={MAX_STARS} class="size-9" />
      <h2 class="font-display text-[2.6rem] leading-none font-extrabold">{$_('tutorial.done')}</h2>
      <p>{$_('tutorial.time')}</p>
      <Button class="min-h-17 w-full text-2xl" href={start}>
        {$_('tutorial.start')}<ArrowRight class="size-7" />
      </Button>
    </main>
  {:else}
    <main class="flex min-h-0 flex-1 flex-col gap-2 px-4 pb-4">
      <div class="flex min-h-12 items-end justify-center">
        {#if step === 'hint' || step === 'hidden'}
          <HiddenWords
            words={[hidden.word]}
            found={game.foundWords}
            revealed={{ [hidden.word]: revealed }}
            bare
          />
        {/if}
      </div>

      <p
        class="flex h-12 shrink-0 items-center justify-center text-center text-xl font-bold"
        aria-live="polite"
        data-testid="message"
      >
        {#if game.result?.kind === 'apart'}
          {$_('game.apart')}
        {:else if game.word}
          <span class="text-4xl tracking-wider">{displayWord(game.word)}</span>
        {:else if game.result && game.result.kind !== 'new'}
          {$_('tutorial.try-again')}
        {/if}
      </p>

      <div class="min-h-0 flex-1">
        <GameBoard {game} {guide} onrelease={onword} />
      </div>

      <WordActions {game} {onword}>
        {#if step === 'hint' || step === 'hidden'}
          <Button class="flex-1" onclick={hint} disabled={revealed === hidden.word.length}>
            <Lightbulb />
            {$_('game.hint')}
          </Button>
        {/if}
        <Button variant="link" class="flex-1 px-1" href={start} onclick={endTutorial}>
          {$_('tutorial.skip')}
        </Button>
      </WordActions>
    </main>
  {/if}
</div>
