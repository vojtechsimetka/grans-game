<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Award from '@lucide/svelte/icons/award'
  import CircleHelp from '@lucide/svelte/icons/circle-question-mark'
  import Flower2 from '@lucide/svelte/icons/flower-2'
  import Play from '@lucide/svelte/icons/play'
  import Settings from '@lucide/svelte/icons/settings'
  import Shuffle from '@lucide/svelte/icons/shuffle'

  import { resolve } from '$app/paths'

  import Flower from '$lib/components/flower.svelte'
  import { Button } from '$lib/components/ui/button'
  import { nextLevel } from '$lib/progress'
  import { randomSeed } from '$lib/random-seed'
  import { progressStore } from '$lib/stores/progress.svelte'

  const level = $derived(nextLevel(progressStore.progress, progressStore.boards.levels.length))
  const freePlay = resolve('/game/[[seed]]', { seed: randomSeed() })
</script>

<main class="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-3 p-5">
  <div class="mx-auto flex h-28 w-64">
    <Flower stars={2} variety={3} />
    <Flower stars={3} variety={2} />
    <Flower stars={2} variety={6} />
  </div>
  <h1 class="mb-3 text-center text-3xl font-bold">{$_('common.title')}</h1>

  {#if level !== undefined}
    <Button
      size="xl"
      class="min-h-20 text-2xl"
      href={resolve('/play/[level]', { level: String(level) })}
    >
      <Play class="size-7" />
      {$_('home.play', { values: { level } })}
    </Button>
  {/if}
  <Button size="xl" variant="secondary" href={resolve('/garden')}
    ><Flower2 />{$_('home.garden')}</Button
  >
  <Button size="xl" variant="secondary" href={freePlay}><Shuffle />{$_('home.free-play')}</Button>
  <Button size="xl" variant="secondary" href={resolve('/awards')}
    ><Award />{$_('home.awards')}</Button
  >
  <Button size="xl" variant="ghost" href={resolve('/help')}><CircleHelp />{$_('home.help')}</Button>
  <Button size="xl" variant="ghost" href={resolve('/settings')}
    ><Settings />{$_('home.settings')}</Button
  >
</main>
