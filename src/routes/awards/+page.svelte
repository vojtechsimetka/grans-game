<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Award from '@lucide/svelte/icons/award'

  import { resolve } from '$app/paths'

  import AreaName from '$lib/components/area-name.svelte'
  import Flower from '$lib/components/flower.svelte'
  import PageHeader from '$lib/components/page-header.svelte'
  import { MAX_STARS } from '$lib/engine/scoring'
  import { LEVELS_PER_AREA, isAreaDone } from '$lib/progress'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { displayWord } from '$lib/utils'

  const WORD_GOALS = [10, 100, 500, 1000]
  const LONG_WORD = 7
  const BLOOM_GOAL = 10

  const progress = $derived(progressStore.progress)
  const levelCount = $derived(progressStore.boards.levels.length)
  const levels = $derived(Object.values(progress.levels))
  const stars = $derived(levels.reduce((sum, level) => sum + level.stars, 0))
  const blooms = $derived(levels.filter((level) => level.stars === MAX_STARS).length)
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

  <dl class="grid grid-cols-2 gap-2 text-center">
    <div class="bg-card flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.words-found')}</dt>
      <dd class="text-3xl font-bold">{progress.wordCount}</dd>
    </div>
    <div class="bg-card flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.stars')}</dt>
      <dd class="text-3xl font-bold">{stars} / {levelCount * MAX_STARS}</dd>
    </div>
    <div class="bg-card col-span-2 flex flex-col-reverse rounded-lg p-3">
      <dt>{$_('awards.longest-word')}</dt>
      <dd class="text-3xl font-bold break-all">{displayWord(progress.longestWord) || '–'}</dd>
    </div>
  </dl>

  <section>
    <h2 class="mb-2 px-1 text-lg font-bold">{$_('awards.bouquets')}</h2>
    <ul class="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {#each { length: levelCount / LEVELS_PER_AREA }, area}
        {@const done = isAreaDone(progress, area)}
        <li class="bg-card flex flex-col items-center gap-1 rounded-lg p-3 text-center">
          <div class={['flex h-16 w-24 justify-center', !done && 'opacity-25 grayscale']}>
            <Flower stars={2} variety={area} class="-mr-6" />
            <Flower stars={3} variety={area + 3} />
            <Flower stars={2} variety={area + 5} class="-ml-6" />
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
