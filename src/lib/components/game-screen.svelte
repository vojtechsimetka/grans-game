<script lang="ts">
  import { untrack } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import Lightbulb from '@lucide/svelte/icons/lightbulb'
  import Star from '@lucide/svelte/icons/star'

  import { Button } from '$lib/components/ui/button'
  import { withBoardStore } from '$lib/engine/game-board.svelte'
  import { MAX_STARS, starTargets, starsFor } from '$lib/engine/scoring'
  import { getLevel, hintReward } from '$lib/progress'
  import { progressStore } from '$lib/stores/progress.svelte'
  import type { Board } from '$lib/types'
  import { displayWord } from '$lib/utils'

  import AreaName from './area-name.svelte'
  import Flower from './flower.svelte'
  import GameBoard from './game-board.svelte'
  import PageHeader from './page-header.svelte'
  import Stars from './stars.svelte'

  interface Props {
    board: Board
    /** The garden level being played, from 1; free play has none */
    level?: number
    area?: number
    back: string
    /** Where to go when finished: the next level or another board */
    next: string
  }
  let props: Props = $props()

  // One screen is one game: the routes remount it for another board
  const { board, level } = untrack(() => props)
  const saved = untrack(() =>
    level === undefined ? undefined : getLevel(progressStore.progress, level),
  )

  const game = withBoardStore(board.board, board.words, {
    theme: board.theme,
    // Skip words that a newer version of the board no longer has
    foundWords: saved?.found.filter((word) => board.words.includes(word)),
  })
  const targets = starTargets(board.theme)
  const revealed = $state<Record<string, number>>({ ...saved?.revealed })
  const stars = $derived(Math.max(starsFor(game.score, targets), saved?.stars ?? 0))
  const percent = $derived(Math.min(100, (game.score / targets[MAX_STARS - 1]) * 100))
  const word = $derived(game.selectedCells.map((cell) => cell.value).join(''))
  const hintable = $derived(
    board.theme.find(
      (item) => !game.foundWords.includes(item) && (revealed[item] ?? 0) < item.length,
    ),
  )

  let celebrated = untrack(() => stars)
  let earnedHints = $state(0)
  let dialog = $state<HTMLDialogElement>()

  progressStore.topUpHints()

  function onword() {
    if (game.result?.kind !== 'new') return
    progressStore.recordWord(level, game.result.word, stars)
    const before = celebrated
    celebrated = stars
    // The first star opens the next level and the third finishes this one
    if ((before === 0 && stars > 0) || (before < MAX_STARS && stars === MAX_STARS)) {
      earnedHints = level === undefined ? 0 : hintReward(before, stars)
      dialog?.showModal()
    }
  }

  function submit() {
    game.finalizeSelection()
    onword()
  }

  function hint() {
    if (!hintable || progressStore.progress.hints === 0) return
    revealed[hintable] = (revealed[hintable] ?? 0) + 1
    progressStore.recordHint(level, hintable)
  }
</script>

{#snippet title()}
  {#if level !== undefined && props.area !== undefined}
    <AreaName area={props.area} /> · {level}
  {:else}
    {$_('home.free-play')}
  {/if}
{/snippet}

<div class="mx-auto flex h-dvh max-w-xl flex-col gap-2 p-3">
  <PageHeader back={props.back} {title}>
    <Button
      variant="secondary"
      size="xl"
      onclick={hint}
      disabled={!hintable || progressStore.progress.hints === 0}
    >
      <Lightbulb />
      {$_('game.hint')}
      {progressStore.progress.hints}
    </Button>
  </PageHeader>

  <div class="relative mx-3 my-2 h-4" data-testid="progress">
    <div class="bg-muted border-border h-full overflow-hidden rounded-full border">
      <div class="bg-star h-full transition-[width] duration-500" style:width={`${percent}%`}></div>
    </div>
    {#each targets as target, i (i)}
      <Star
        class={[
          'absolute top-1/2 size-8 -translate-1/2',
          stars > i ? 'fill-star text-foreground' : 'fill-background text-muted-foreground',
        ]}
        style={`left: ${(target / targets[MAX_STARS - 1]) * 100}%`}
        strokeWidth={1.5}
      />
    {/each}
  </div>

  <section
    aria-label={$_('game.hidden-words')}
    class="flex flex-wrap justify-center gap-x-4 gap-y-1.5"
  >
    {#each board.theme as item (item)}
      {@const found = game.foundWords.includes(item)}
      <div class="flex gap-0.5" data-testid="hidden-word">
        {#each item as letter, i (i)}
          <span
            class={[
              'flex h-7 w-5 items-center justify-center rounded-sm text-lg font-bold',
              found ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground',
            ]}>{found || i < (revealed[item] ?? 0) ? displayWord(letter) : ''}</span
          >
        {/each}
      </div>
    {/each}
  </section>

  <p
    class="flex h-12 shrink-0 items-center justify-center text-center text-lg leading-tight font-bold"
    aria-live="polite"
    data-testid="message"
  >
    {#if game.result?.kind === 'apart'}
      {$_('game.apart')}
    {:else if word}
      <span class="text-3xl tracking-wider">{displayWord(word)}</span>
    {:else if game.result?.kind === 'new'}
      {#if game.result.hidden}
        {$_('game.hidden-found', { values: { points: game.result.points } })}
      {:else}
        {$_('game.new-word', {
          values: { word: displayWord(game.result.word), points: game.result.points },
        })}
      {/if}
    {:else if game.result?.kind === 'found'}
      {$_('game.already-found', { values: { word: displayWord(game.result.word) } })}
    {:else if game.result?.kind === 'unknown'}
      {$_('game.unknown', { values: { word: displayWord(game.result.word) } })}
    {:else if game.result?.kind === 'short'}
      {$_('game.short')}
    {:else if game.foundWords.length === 0}
      <span class="text-muted-foreground font-normal">{$_('game.start')}</span>
    {/if}
  </p>

  <div class="min-h-0 flex-1">
    <GameBoard {game} onrelease={onword} />
  </div>

  <div class="flex min-h-14 items-center gap-2">
    {#if word}
      <Button variant="outline" size="xl" class="flex-1" onclick={game.clearSelection}>
        {$_('game.clear')}
      </Button>
      <Button size="xl" class="flex-1" onclick={submit}>{$_('game.submit')}</Button>
    {:else}
      <ul class="flex flex-1 gap-2 overflow-x-auto text-lg" aria-label={$_('game.found-words')}>
        {#each game.foundWords.toReversed() as item (item)}
          <li class="bg-card rounded-md px-2 py-1 whitespace-nowrap">{displayWord(item)}</li>
        {/each}
      </ul>
      {#if stars > 0}
        <Button size="xl" href={props.next}>{$_('game.next')}<ArrowRight /></Button>
      {/if}
    {/if}
  </div>
</div>

<dialog
  bind:this={dialog}
  class="bg-card text-card-foreground m-auto w-[min(92vw,26rem)] rounded-xl p-6 text-center backdrop:bg-black/50"
  aria-labelledby="celebration-title"
>
  <div class="flex flex-col items-center gap-4">
    {#key stars}
      <Flower {stars} variety={level ?? board.words.length} class="grow size-40" />
    {/key}
    <Stars count={stars} class="size-10" />
    <h2 id="celebration-title" class="text-2xl font-bold">
      {#if stars === MAX_STARS}{$_('game.all-stars')}{:else}{$_('game.level-done')}{/if}
    </h2>
    <p class="text-lg">
      {#if level === undefined}
        {$_('game.free-done')}
      {:else if stars === MAX_STARS}
        {$_('game.full-bloom')}
      {:else}
        {$_('game.can-continue')}
      {/if}
      {#if earnedHints > 0}
        {$_('game.earned-hints', { values: { count: earnedHints } })}
      {/if}
    </p>
    <Button size="xl" class="w-full" href={props.next}>{$_('game.next')}<ArrowRight /></Button>
    <Button size="xl" variant="secondary" class="w-full" onclick={() => dialog?.close()}>
      {$_('game.keep-playing')}
    </Button>
  </div>
</dialog>
