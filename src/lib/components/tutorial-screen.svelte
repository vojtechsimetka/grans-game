<script lang="ts">
  import { untrack } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import Lightbulb from '@lucide/svelte/icons/lightbulb'

  import { resolve } from '$app/paths'

  import { Button } from '#lib/components/ui/button/index.ts'
  import { withBoardStore } from '#lib/engine/game-board.svelte.ts'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { nextLevel } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import { type Tutorial, endTutorial } from '#lib/tutorial.ts'
  import { displayWord } from '#lib/utils.ts'

  import Flower from './flower.svelte'
  import GameBoard from './game-board.svelte'
  import HiddenWords from './hidden-words.svelte'
  import PageHeader from './page-header.svelte'
  import Stars from './stars.svelte'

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
  const word = $derived(game.selectedCells.map((cell) => cell.value).join(''))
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

  function submit() {
    game.finalizeSelection()
    onword()
  }

  function hint() {
    revealed++
    soundStore.play('hint')
  }
</script>

{#snippet title()}{$_('tutorial.title')}{/snippet}

<div class="mx-auto flex h-dvh max-w-xl flex-col gap-2 p-3">
  <PageHeader back={props.back} {title}>
    {#if step === 'hint' || step === 'hidden'}
      <Button
        variant={step === 'hint' ? 'default' : 'secondary'}
        size="xl"
        class={step === 'hint' ? 'motion-safe:animate-pulse' : ''}
        onclick={hint}
        disabled={revealed === hidden.word.length}
      >
        <Lightbulb />
        {$_('game.hint')}
      </Button>
    {/if}
  </PageHeader>

  {#if step === 'stars'}
    <main class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
      <Flower stars={MAX_STARS} level={1} class="grow size-28" />
      <Stars count={MAX_STARS} class="size-10" />
      <h2 class="text-2xl font-bold">{$_('tutorial.done')}</h2>
      <p class="text-lg">{$_('tutorial.stars')}</p>
      <p class="text-lg">{$_('tutorial.time')}</p>
      <Button size="xl" class="w-full" href={start}>{$_('tutorial.start')}<ArrowRight /></Button>
    </main>
  {:else}
    <p
      class="bg-card flex min-h-34 items-center justify-center rounded-lg p-3 text-center text-lg"
      aria-live="polite"
      data-testid="instruction"
    >
      {#if step === 'first'}
        {$_('tutorial.first', { values: { word: displayWord(first.word) } })}
      {:else if step === 'second'}
        {$_('tutorial.second', { values: { word: displayWord(second.word) } })}
      {:else if step === 'hint'}
        {$_('tutorial.hint')}
      {:else}
        {$_('tutorial.hidden')}
      {/if}
    </p>

    <div class="min-h-7">
      {#if step === 'hint' || step === 'hidden'}
        <HiddenWords
          words={[hidden.word]}
          found={game.foundWords}
          revealed={{ [hidden.word]: revealed }}
        />
      {/if}
    </div>

    <p
      class="flex h-10 shrink-0 items-center justify-center text-center text-lg font-bold"
      aria-live="polite"
      data-testid="message"
    >
      {#if game.result?.kind === 'apart'}
        {$_('game.apart')}
      {:else if word}
        <span class="text-3xl tracking-wider">{displayWord(word)}</span>
      {:else if game.result && game.result.kind !== 'new'}
        {$_('tutorial.try-again')}
      {/if}
    </p>

    <div class="min-h-0 flex-1">
      <GameBoard {game} {guide} onrelease={onword} />
    </div>

    <div class="flex min-h-14 items-center gap-2">
      {#if word}
        <Button variant="outline" size="xl" class="flex-1" onclick={game.clearSelection}>
          {$_('game.clear')}
        </Button>
        <Button size="xl" class="flex-1" onclick={submit}>{$_('game.submit')}</Button>
      {:else}
        <Button variant="ghost" size="xl" class="flex-1" href={start} onclick={endTutorial}>
          {$_('tutorial.skip')}
        </Button>
      {/if}
    </div>
  {/if}
</div>
