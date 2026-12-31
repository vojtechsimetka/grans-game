<script lang="ts">
  import { _ } from 'svelte-i18n'

  import BookOpen from '@lucide/svelte/icons/book-open'
  import GraduationCap from '@lucide/svelte/icons/graduation-cap'
  import LayoutGrid from '@lucide/svelte/icons/layout-grid'
  import Play from '@lucide/svelte/icons/play'
  import Shuffle from '@lucide/svelte/icons/shuffle'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import Button from '#lib/components/button.svelte'
  import FlowerWindow from '#lib/components/flower-window.svelte'
  import Stars from '#lib/components/stars.svelte'
  import WordSwitch from '#lib/components/word-switch.svelte'
  import { currentLevel, getLevel, levelsOf, placeOf } from '#lib/progress.ts'
  import { randomSeed } from '#lib/random.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { isTutorialOver } from '#lib/tutorial.ts'
  import { tintOf } from '#lib/utils.ts'

  const level = $derived(currentLevel(progressStore.progress, progressStore.levels))
  const place = $derived(placeOf(level))
  const { stars, found } = $derived(getLevel(progressStore.progress, level))
  // Players who have found a word already know how
  const isNew = $derived(!progressStore.hasPlayed && !isTutorialOver())
  const freePlay = resolve('/game/[[seed]]', { seed: randomSeed() })

  const TILE =
    'min-h-23 min-w-0 flex-1 shrink flex-col gap-1 px-1 text-center text-lg leading-tight wide:flex-none wide:flex-row wide:justify-start wide:gap-5 wide:px-7 wide:text-2xl'
</script>

<main
  class="mx-auto flex h-dvh min-h-170 short:min-h-148 max-w-xl flex-col gap-3 p-4 pt-[calc(1rem+var(--status-blur))] text-lg wide:grid wide:max-w-6xl wide:grid-cols-2 wide:grid-rows-[auto_auto_1fr_auto] wide:gap-x-12 wide:gap-y-6 wide:p-10"
>
  <h1
    class="font-display text-center text-5xl font-extrabold tracking-tight wide:col-start-2 wide:text-left wide:text-8xl"
  >
    {$_('common.title')}
  </h1>
  <WordSwitch />

  <section
    class={[
      'flex min-h-0 flex-1 flex-col wide:col-start-1 wide:row-span-4 wide:row-start-1',
      tintOf(place.area),
    ]}
  >
    <div class="saw-top" aria-hidden="true"></div>
    <div class="bg-tint flex min-h-0 flex-1 flex-col items-center gap-3 rounded-b-3xl p-4 wide:p-8">
      <div class="flex w-full items-end justify-between gap-3">
        <div>
          <h2 class="font-display text-4xl leading-none font-extrabold wide:text-6xl">
            <AreaName area={place.area} />
          </h2>
          <p class="mt-1.5 wide:text-2xl">
            {$_('home.position', {
              values: {
                position: place.position,
                count: levelsOf(progressStore.levels, place.area).length,
              },
            })}
          </p>
        </div>
        <Stars count={stars} class="wide:size-9" />
      </div>
      <FlowerWindow {stars} {level} class="min-h-0 w-[min(100%,14rem)] flex-1 wide:w-96" />
      {#if isNew}
        <Button class="min-h-17 w-full text-2xl" href={resolve('/tutorial')}>
          <GraduationCap class="size-8" />
          <span class="flex flex-col items-start leading-tight">
            {$_('tutorial.offer')}
            <span class="text-lg font-normal">{$_('tutorial.offer-detail')}</span>
          </span>
        </Button>
      {/if}
      <Button
        variant={isNew ? 'outline' : 'default'}
        class={['w-full text-[1.6rem]', !isNew && 'min-h-18 wide:min-h-22 wide:text-3xl']}
        href={resolve('/play/[level]', { level: String(level) })}
      >
        <Play class="size-7 fill-current" />
        {found.length > 0 ? $_('home.continue') : $_('home.play')}
      </Button>
    </div>
  </section>

  <nav class="flex gap-2.5 wide:col-start-2 wide:flex-col wide:justify-center wide:gap-4">
    <Button variant="outline" class={TILE} href={resolve('/topics')}>
      <LayoutGrid class="size-7" />{$_('home.topics')}
    </Button>
    <Button variant="outline" class={TILE} href={freePlay}>
      <Shuffle class="size-7" />{$_('home.free-play')}
    </Button>
    <Button variant="outline" class={TILE} href={resolve('/awards')}>
      <BookOpen class="size-7" />{$_('home.awards')}
    </Button>
  </nav>
  <div class="-my-1 flex justify-between wide:col-start-2">
    <Button variant="link" class="min-h-12 px-2" href={resolve('/help')}>{$_('home.help')}</Button>
    <Button variant="link" class="min-h-12 px-2" href={resolve('/settings')}>
      {$_('home.settings')}
    </Button>
  </div>
</main>
