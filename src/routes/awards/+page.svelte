<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Award from '@lucide/svelte/icons/award'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import FlowerText from '#lib/components/flower-text.svelte'
  import Flower from '#lib/components/flower.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import WordSwitch from '#lib/components/word-switch.svelte'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { LEVELS_PER_AREA, getLevel, isAreaDone } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { displayWord } from '#lib/utils.ts'

  const WORD_GOALS = [10, 100, 500, 1000]
  const LONG_WORD = 7
  const BLOOM_GOAL = 10

  const progress = $derived(progressStore.progress)
  const levelCount = $derived(progressStore.boards.levels.length)
  const levels = $derived(Object.values(progress.levels))
  const stars = $derived(levels.reduce((sum, level) => sum + level.stars, 0))
  const bloomed = $derived(
    Array.from({ length: levelCount }, (_, i) => i + 1).filter(
      (level) => getLevel(progress, level).stars === MAX_STARS,
    ),
  )
  const blooms = $derived(bloomed.length)
  const awards = $derived([
    ...WORD_GOALS.map((count) => ({
      label: $_('awards.words', { values: { count } }),
      done: progress.wordCount >= count,
    })),
    {
      label: $_('awards.long-word', { values: { count: LONG_WORD } }),
      done: progress.longestWord.length >= LONG_WORD,
    },
    {
      label: $_('awards.blooms', { values: { count: BLOOM_GOAL } }),
      done: blooms >= BLOOM_GOAL,
    },
    { label: $_('awards.all-blooms'), done: blooms === levelCount },
  ])
</script>

{#snippet title()}{$_('home.awards')}{/snippet}

{#snippet award(done: boolean)}
  <Award
    class={['size-9 shrink-0', done ? 'fill-star/40 text-star' : 'text-muted-foreground/50']}
  />
{/snippet}

<main class="mx-auto flex max-w-xl flex-col gap-5 p-3 pb-10">
  <PageHeader back={resolve('/')} {title} />
  <WordSwitch />

  <dl class="grid grid-cols-2 gap-2 text-center">
    <div class="bg-card flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.words-found')}</dt>
      <dd class="text-3xl font-bold">{progress.wordCount}</dd>
    </div>
    <div class="bg-card flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.stars')}</dt>
      <dd class="text-3xl font-bold whitespace-nowrap">
        {stars}<span class="text-xl"> / {levelCount * MAX_STARS}</span>
      </dd>
    </div>
    <div class="bg-card col-span-2 flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.longest-word')}</dt>
      <dd class="text-3xl font-bold break-all">{displayWord(progress.longestWord) || '–'}</dd>
    </div>
  </dl>

  <section>
    <h2 class="mb-2 px-1 text-lg font-bold">{$_('awards.messages')} · {blooms} / {levelCount}</h2>
    {#if blooms === 0}
      <p class="bg-card rounded-lg p-4 text-lg">{$_('awards.no-messages')}</p>
    {/if}
    <ul class="grid gap-2 sm:grid-cols-2">
      {#each bloomed as level (level)}
        <li class="bg-card flex items-center gap-3 rounded-lg p-3">
          <Flower stars={3} {level} class="size-16 shrink-0" />
          <div>
            <p class="font-bold"><FlowerText {level} show="name" /></p>
            <p class="text-lg italic"><FlowerText {level} show="message" /></p>
          </div>
        </li>
      {/each}
    </ul>
  </section>

  <section>
    <h2 class="mb-2 px-1 text-lg font-bold">{$_('awards.bouquets')}</h2>
    <ul class="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {#each { length: levelCount / LEVELS_PER_AREA }, area}
        {const done = $derived(isAreaDone(progress, area))}
        <li class="bg-card flex flex-col items-center gap-1 rounded-lg p-3 text-center">
          <div class={['flex h-16 w-24 justify-center', !done && 'opacity-25 grayscale']}>
            <Flower stars={2} level={area * LEVELS_PER_AREA + 1} class="-mr-6" />
            <Flower stars={3} level={area * LEVELS_PER_AREA + 3} />
            <Flower stars={2} level={area * LEVELS_PER_AREA + 5} class="-ml-6" />
          </div>
          <span class={['font-bold', !done && 'text-muted-foreground']}><AreaName {area} /></span>
        </li>
      {/each}
    </ul>
  </section>

  <section>
    <h2 class="mb-2 px-1 text-lg font-bold">{$_('awards.medals')}</h2>
    <ul class="flex flex-col gap-2">
      {#each awards as { label, done } (label)}
        <li class="bg-card flex items-center gap-3 rounded-lg p-3">
          {@render award(done)}
          <span class={['flex-1', done ? 'font-bold' : 'text-muted-foreground']}>{label}</span>
          {#if done}<span class="text-primary font-bold">{$_('awards.earned')}</span>{/if}
        </li>
      {/each}
    </ul>
  </section>
</main>
