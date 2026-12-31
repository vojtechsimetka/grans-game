<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Award from '@lucide/svelte/icons/award'
  import CircleHelp from '@lucide/svelte/icons/circle-question-mark'
  import GraduationCap from '@lucide/svelte/icons/graduation-cap'
  import LayoutGrid from '@lucide/svelte/icons/layout-grid'
  import Play from '@lucide/svelte/icons/play'
  import Settings from '@lucide/svelte/icons/settings'
  import Shuffle from '@lucide/svelte/icons/shuffle'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import Flower from '#lib/components/flower.svelte'
  import { Button } from '#lib/components/ui/button/index.ts'
  import WordSwitch from '#lib/components/word-switch.svelte'
  import { nextLevel, placeOf } from '#lib/progress.ts'
  import { randomSeed } from '#lib/random-seed.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { isTutorialOver } from '#lib/tutorial.ts'

  const level = $derived(nextLevel(progressStore.progress, progressStore.boards.levels.length))
  // Players who have found a word already know how
  const isNew = $derived(!progressStore.hasPlayed && !isTutorialOver())
  const freePlay = resolve('/game/[[seed]]', { seed: randomSeed() })
</script>

<main class="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-3 p-5">
  <div class="mx-auto flex h-28 w-64">
    <Flower stars={2} level={2} />
    <Flower stars={3} level={35} />
    <Flower stars={2} level={9} />
  </div>
  <h1 class="text-center text-4xl font-bold">{$_('common.title')}</h1>
  <p class="text-muted-foreground mb-3 text-center text-lg">{$_('home.subtitle')}</p>

  <WordSwitch />
  {#if isNew}
    <Button size="xl" class="min-h-20 text-2xl" href={resolve('/tutorial')}>
      <GraduationCap class="size-7" />
      <span class="flex flex-col items-start leading-tight">
        {$_('tutorial.offer')}
        <span class="text-lg font-normal">{$_('tutorial.offer-detail')}</span>
      </span>
    </Button>
  {/if}
  {#if level !== undefined}
    {const { area, position } = $derived(placeOf(level))}
    <Button
      size="xl"
      variant={isNew ? 'secondary' : 'default'}
      class="min-h-20 text-2xl"
      href={resolve('/play/[level]', { level: String(level) })}
    >
      <Play class="size-7" />
      <span class="flex flex-col items-start leading-tight">
        {$_('home.play')}
        <span class="text-lg font-normal"><AreaName {area} /> {position}</span>
      </span>
    </Button>
  {/if}
  <Button size="xl" variant="secondary" href={resolve('/topics')}>
    <LayoutGrid />{$_('home.topics')}
  </Button>
  <Button size="xl" variant="secondary" href={freePlay}><Shuffle />{$_('home.free-play')}</Button>
  <Button size="xl" variant="secondary" href={resolve('/awards')}>
    <Award />{$_('home.awards')}
  </Button>
  <Button size="xl" variant="ghost" href={resolve('/help')}><CircleHelp />{$_('home.help')}</Button>
  <Button size="xl" variant="ghost" href={resolve('/settings')}>
    <Settings />{$_('home.settings')}
  </Button>
</main>
