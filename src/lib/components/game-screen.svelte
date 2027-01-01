<script lang="ts">
  import { untrack } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import ChartBar from '@lucide/svelte/icons/chart-bar'
  import Lightbulb from '@lucide/svelte/icons/lightbulb'

  import { resolve } from '$app/paths'

  import Button from '#lib/components/button.svelte'
  import { withBoardStore } from '#lib/engine/game-board.svelte.ts'
  import { rotateBoard } from '#lib/engine/grid.ts'
  import { MAX_STARS, STAR_TARGETS, starsFor } from '#lib/engine/scoring.ts'
  import { boardStats } from '#lib/engine/stats.ts'
  import { getLevel, hintReward, placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import type { Board } from '#lib/types.ts'
  import { displayWord, openDialog, tintOf } from '#lib/utils.ts'

  import AreaName from './area-name.svelte'
  import BoardStats from './board-stats.svelte'
  import FlowerText from './flower-text.svelte'
  import FlowerWindow from './flower-window.svelte'
  import Flower from './flower.svelte'
  import GameBoard from './game-board.svelte'
  import HiddenWords from './hidden-words.svelte'
  import PageHeader from './page-header.svelte'
  import Stars from './stars.svelte'
  import WordActions from './word-actions.svelte'

  interface Props {
    board: Board
    /** The level being played, from 1; free play has none */
    level?: number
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

  const place = level === undefined ? undefined : placeOf(level)
  const tint = tintOf(place?.area ?? 0)
  // Free play grows a flower too, the same one whenever the board comes up
  const flower = untrack(
    () => level ?? progressStore.levels[board.words.length % progressStore.levels.length],
  )

  // Every visit shows the board turned another way, so a known one looks fresh
  const letters = rotateBoard(board.board, Math.floor(Math.random() * 6))
  const game = withBoardStore(letters, board.words, {
    theme: board.theme,
    // Skip words that a newer version of the board no longer has
    foundWords: saved?.found.filter((word) => board.words.includes(word)),
  })
  const revealed = $state<Record<string, number>>({ ...saved?.revealed })
  const stars = $derived(Math.max(starsFor(game.score), saved?.stars ?? 0))
  const percent = $derived(Math.min(100, (game.score / STAR_TARGETS[MAX_STARS - 1]) * 100))
  const stats = $derived(boardStats(board.words, game.foundWords))
  const hintable = $derived(
    board.theme.find(
      (item) => !game.foundWords.includes(item) && (revealed[item] ?? 0) < item.length,
    ),
  )

  /** A round frill behind the flower in full bloom */
  const SCALLOP = `M338 180 ${Array.from({ length: 18 }, (_, i) => {
    const angle = (Math.PI / 9) * (i + 1)
    return `A28 28 0 0 1 ${180 + 158 * Math.cos(angle)} ${180 + 158 * Math.sin(angle)}`
  }).join(' ')}z`

  let celebrated = untrack(() => stars)
  let earnedHints = $state(0)
  /** The last word earned a star, announced above the board until the next word */
  let newStar = $state(false)
  let hadLongest = untrack(() => stats.longestFound)
  /** The last word is the first of the longest ones on the board */
  let newLongest = $state(false)
  let dialog = $state<HTMLDialogElement>()
  let statsDialog = $state<BoardStats>()

  progressStore.topUpHints()

  function onword() {
    if (!game.result) return
    if (game.result.kind !== 'new') {
      soundStore.play('miss')
      return
    }
    progressStore.recordWord(level, game.result.word, stars)
    const before = celebrated
    celebrated = stars
    newStar = stars > before
    newLongest = stats.longestFound && !hadLongest
    hadLongest = stats.longestFound
    earnedHints = level === undefined ? 0 : hintReward(before, stars)
    if (!newStar) {
      soundStore.play(game.result.hidden || newLongest ? 'hidden' : 'word')
    } else if (stars < MAX_STARS) {
      soundStore.play('star')
    } else {
      // Only the last star interrupts the game, as it finishes the level
      soundStore.play('bloom')
      openDialog(dialog)
    }
  }

  function hint() {
    if (!hintable || progressStore.progress.hints === 0) return
    revealed[hintable] = (revealed[hintable] ?? 0) + 1
    progressStore.recordHint(level, hintable)
    soundStore.play('hint')
  }
</script>

{#snippet title()}
  {#if place}
    <AreaName area={place.area} /> · {place.position}
  {:else}
    {$_('home.free-play')}
  {/if}
{/snippet}

<div class={['mx-auto flex h-dvh max-w-xl flex-col text-lg wide:max-w-none wide:flex-row', tint]}>
  <div
    class="bg-tint flex flex-col gap-2 px-4 pt-2 pb-3 short:pt-0 short:pb-2 wide:w-[22rem] wide:gap-4 wide:px-6 wide:pb-6"
  >
    <div class="flex items-center gap-2">
      <div class="min-w-0 flex-1"><PageHeader back={props.back} {title} /></div>
      <Stars count={stars} class="mt-(--status-blur) hidden short:block" />
    </div>
    <div class="flex items-stretch gap-4 wide:min-h-0 wide:flex-1 wide:flex-col">
      <FlowerWindow
        {stars}
        level={flower}
        class="min-h-30 w-28 shrink-0 short:min-h-22 short:w-20 wide:min-h-0 wide:w-full wide:flex-1"
      />
      <HiddenWords words={board.theme} found={game.foundWords} {revealed} />
    </div>
    <div class="flex items-center gap-3" data-testid="progress">
      <div class="dark:bg-ink bg-tint-pale h-3.5 flex-1 overflow-hidden rounded-full short:h-2.5">
        <div
          class="bg-primary h-full rounded-full transition-[width] duration-500"
          style:width={`${percent}%`}
        ></div>
      </div>
      <Stars count={stars} class="short:hidden" />
    </div>
  </div>
  <div class="saw-bottom wide:hidden" aria-hidden="true"></div>
  <div class="saw-right hidden wide:block" aria-hidden="true"></div>

  <main
    class="flex min-h-0 min-w-0 flex-1 flex-col gap-2 px-4 pb-4 short:gap-1 short:pb-2 wide:mx-auto wide:max-w-2xl wide:pb-6"
  >
    <p
      class="flex h-13 shrink-0 items-center justify-center text-center text-xl leading-tight font-bold short:h-10 wide:h-18 wide:text-2xl"
      aria-live="polite"
      data-testid="message"
    >
      {#if game.result?.kind === 'apart'}
        {$_('game.apart')}
      {:else if game.word}
        <span class="text-4xl tracking-wider wide:text-5xl">{displayWord(game.word)}</span>
      {:else if game.result?.kind === 'new' && newStar}
        {$_('game.new-star')}
        {#if newLongest}{$_('game.longest-word')}{/if}
        {#if earnedHints > 0}
          {$_('game.earned-hints', { values: { count: earnedHints } })}
        {/if}
      {:else if game.result?.kind === 'new'}
        {#if game.result.hidden}
          {$_('game.hidden-found', { values: { points: game.result.points } })}
        {:else}
          {$_('game.new-word', {
            values: { word: displayWord(game.result.word), points: game.result.points },
          })}
        {/if}
        {#if newLongest}{$_('game.longest-word')}{/if}
      {:else if game.result?.kind === 'found'}
        {$_('game.already-found', { values: { word: displayWord(game.result.word) } })}
      {:else if game.result?.kind === 'unknown'}
        {$_('game.unknown', { values: { word: displayWord(game.result.word) } })}
      {:else if game.result?.kind === 'short'}
        {$_('game.short')}
      {/if}
    </p>

    <div class="min-h-0 flex-1">
      <GameBoard {game} onrelease={onword} />
    </div>

    <div class="flex h-12 shrink-0 items-center gap-2 short:h-11">
      <button
        type="button"
        class="focus-visible:outline-ring flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-lg font-bold whitespace-nowrap underline underline-offset-4 focus-visible:outline-4"
        aria-haspopup="dialog"
        onclick={() => statsDialog?.open()}
      >
        <ChartBar class="size-6" aria-hidden="true" />
        {$_('game.word-count')}: {game.foundWords.length}
      </button>
      <ul
        class="flex flex-1 [scrollbar-width:none] gap-2 overflow-x-auto"
        aria-label={$_('game.found-words')}
      >
        {#each game.foundWords.toReversed() as item (item)}
          <li class="bg-secondary rounded-lg px-2.5 py-1 whitespace-nowrap">{displayWord(item)}</li>
        {/each}
      </ul>
    </div>

    <WordActions {game} {onword}>
      <Button
        variant="outline"
        class="flex-auto gap-2 px-2 whitespace-nowrap"
        onclick={hint}
        disabled={!hintable || progressStore.progress.hints === 0}
      >
        <Lightbulb />
        <span>{$_('game.hint')} ({progressStore.progress.hints})</span>
      </Button>
      {#if stars > 0}
        <Button
          variant={stars === MAX_STARS ? 'default' : 'outline'}
          class="flex-auto gap-2 px-2"
          href={props.next}
        >
          {$_('game.next')}<ArrowRight />
        </Button>
      {/if}
    </WordActions>
  </main>
</div>

<!-- The full bloom takes the whole screen -->
<dialog
  bind:this={dialog}
  tabindex="-1"
  class={[
    'bg-tint text-foreground m-0 h-dvh max-h-none w-dvw max-w-none overflow-y-auto p-5 backdrop:bg-transparent',
    tint,
  ]}
  aria-labelledby="celebration-title"
>
  <div
    class="mx-auto flex min-h-full max-w-md flex-col items-center justify-between gap-3 text-center text-lg short:gap-2 wide:max-w-5xl wide:flex-row wide:gap-12 wide:text-left"
  >
    <div
      class="relative flex aspect-square w-[min(100%,32dvh)] short:w-[28dvh] items-end justify-center wide:w-1/2"
    >
      <svg viewBox="0 0 360 360" class="fill-tint-pale absolute inset-0" aria-hidden="true">
        <path d={SCALLOP} />
      </svg>
      {#key stars}
        <Flower {stars} level={flower} class="blossom relative mb-[14%] size-[74%]" />
      {/key}
    </div>
    <div class="flex w-full flex-col items-center gap-3 short:gap-2 wide:w-1/2 wide:items-start">
      <Stars count={stars} class="size-9" />
      {#if level !== undefined}
        <p class="text-xl font-bold"><FlowerText {level} show="name" /></p>
      {/if}
      <h2
        id="celebration-title"
        class="font-display text-[2.6rem] leading-none font-extrabold tracking-tight text-balance wide:text-6xl"
      >
        {#if level === undefined}
          {$_('game.all-stars')}
        {:else}
          <FlowerText {level} show="message" />
        {/if}
      </h2>
      <p>
        {#if level === undefined}{$_('game.free-done')}{/if}
        {#if earnedHints > 0}
          {$_('game.earned-hints', { values: { count: earnedHints } })}
        {/if}
      </p>
      <button
        type="button"
        class="cursor-pointer leading-snug font-bold underline underline-offset-4 wide:text-left"
        aria-haspopup="dialog"
        onclick={() => statsDialog?.open()}
      >
        {$_('game.found-summary', {
          values: { count: stats.found, word: displayWord(stats.longest) },
        })}
      </button>
      {#if level !== undefined}
        <a class="font-bold underline underline-offset-4" href={resolve('/awards')}>
          {$_('game.saved')}
        </a>
      {/if}
      <Button class="min-h-17 w-full text-2xl" href={props.next}>
        {$_('game.next')}<ArrowRight class="size-7" />
      </Button>
      <Button variant="outline" class="w-full" onclick={() => dialog?.close()}>
        {$_('game.keep-playing')}
      </Button>
    </div>
  </div>
</dialog>

<BoardStats bind:this={statsDialog} {stats} />
