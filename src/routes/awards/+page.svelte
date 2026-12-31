<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Award from '@lucide/svelte/icons/award'

  import { resolve } from '$app/paths'

  import FlowerText from '#lib/components/flower-text.svelte'
  import Flower from '#lib/components/flower.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { bloomedLevels, placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { displayWord, tintOf } from '#lib/utils.ts'

  const WORD_GOALS = [10, 100, 500, 1000]
  const LONG_WORD = 7
  const BLOOM_GOAL = 10

  const progress = $derived(progressStore.progress)
  const levelCount = $derived(progressStore.boards.levels.length)
  const levels = $derived(Object.values(progress.levels))
  const stars = $derived(levels.reduce((sum, level) => sum + level.stars, 0))
  const bloomed = $derived(bloomedLevels(progress, levelCount))
  const blooms = $derived(bloomed.length)
  const medals = $derived([
    ...WORD_GOALS.map((goal) => ({
      label: $_('awards.words', { values: { count: goal } }),
      count: progress.wordCount,
      goal,
    })),
    {
      label: $_('awards.long-word', { values: { count: LONG_WORD } }),
      count: progress.longestWord.length,
      goal: LONG_WORD,
    },
    {
      label: $_('awards.blooms', { values: { count: BLOOM_GOAL } }),
      count: blooms,
      goal: BLOOM_GOAL,
    },
    { label: $_('awards.all-blooms'), count: blooms, goal: levelCount },
  ])
</script>

{#snippet title()}{$_('home.awards')}{/snippet}

{#snippet stat(count: number, label: string)}
  <div class="flex flex-1 flex-col-reverse justify-end">
    <dt class="leading-tight">{label}</dt>
    <dd class="font-display text-primary text-4xl font-extrabold">{count}</dd>
  </div>
{/snippet}

<!-- An album page: dark in either theme, so that the flowers stand out -->
<main class="dark bg-ink text-foreground min-h-dvh text-lg">
  <div class="mx-auto flex max-w-xl flex-col gap-6 p-3 pb-10 wide:max-w-6xl wide:p-8">
    <PageHeader back={resolve('/')} {title} />

    <dl class="flex flex-wrap gap-x-4 gap-y-3 px-1.5">
      {@render stat(progress.wordCount, $_('awards.words-found'))}
      {@render stat(stars, $_('awards.stars'))}
      {@render stat(blooms, $_('awards.message-count'))}
      <div class="flex w-full flex-wrap gap-x-2">
        <dt>{$_('awards.longest-word')}:</dt>
        <dd class="font-bold break-all">{displayWord(progress.longestWord) || '–'}</dd>
      </div>
    </dl>

    <section>
      <h2 class="font-display mb-3 px-1.5 text-2xl font-extrabold">{$_('awards.messages')}</h2>
      {#if blooms === 0}
        <p class="bg-card rounded-2xl p-4">{$_('awards.no-messages')}</p>
      {/if}
      <ul class="grid grid-cols-2 gap-3 wide:grid-cols-5">
        {#each bloomed as level (level)}
          <li
            class={[
              'text-ink flex flex-col gap-2.5 rounded-md bg-white p-2.5 pb-4 text-center',
              tintOf(placeOf(level).area),
            ]}
          >
            <div class="bg-cell/45 h-32 p-1.5 pb-0"><Flower stars={MAX_STARS} {level} /></div>
            <div>
              <p class="leading-tight font-semibold"><FlowerText {level} show="name" /></p>
              <p class="font-display mt-1 text-xl leading-tight font-extrabold break-words">
                <FlowerText {level} show="message" />
              </p>
            </div>
          </li>
        {/each}
      </ul>
    </section>

    <section class="px-1.5">
      <h2 class="font-display mb-2 text-2xl font-extrabold">{$_('awards.medals')}</h2>
      <ul class="grid gap-x-14 wide:grid-cols-2">
        {#each medals as { label, count, goal } (label)}
          {const done = $derived(count >= goal)}
          <li class="flex min-h-15 items-center gap-3.5">
            <Award
              class={['size-9 shrink-0', done ? 'text-primary fill-current/40' : 'opacity-60']}
            />
            <span class="flex-1 leading-tight">{label}</span>
            <span class={['font-bold whitespace-nowrap', done && 'text-primary']}>
              {done ? $_('awards.earned') : $_('awards.progress', { values: { count, goal } })}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  </div>
</main>
