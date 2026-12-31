<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Lock from '@lucide/svelte/icons/lock'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import Flower from '#lib/components/flower.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import Stars from '#lib/components/stars.svelte'
  import { Button } from '#lib/components/ui/button/index.ts'
  import WordSwitch from '#lib/components/word-switch.svelte'
  import { LEVELS_PER_AREA, getLevel, isUnlocked, levelAt, placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'

  const progress = $derived(progressStore.progress)
  const areas = $derived(
    Array.from({ length: progressStore.boards.levels.length / LEVELS_PER_AREA }, (_, area) => ({
      area,
      levels: Array.from({ length: LEVELS_PER_AREA }, (_, i) => levelAt(area, i + 1)),
    })),
  )
</script>

{#snippet title()}{$_('home.topics')}{/snippet}

<main class="mx-auto flex max-w-xl flex-col gap-5 p-3 pb-10">
  <PageHeader back={resolve('/')} {title} />
  <WordSwitch />
  {#each areas as { area, levels } (area)}
    <section>
      <h2 class="mb-2 px-1 text-lg font-bold"><AreaName {area} /></h2>
      <div class="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {#each levels as level (level)}
          {const unlocked = $derived(isUnlocked(progress, level))}
          {const { stars } = $derived(getLevel(progress, level))}
          <Button
            variant="outline"
            class="bg-card h-auto flex-col gap-1 py-2 text-lg font-bold disabled:opacity-80"
            href={unlocked ? resolve('/play/[level]', { level: String(level) }) : undefined}
            disabled={!unlocked}
          >
            <Flower {stars} {level} locked={!unlocked} class="size-16" />
            <span class="flex items-center gap-1">
              {#if !unlocked}<Lock class="size-4" />{/if}
              {placeOf(level).position}
            </span>
            <Stars count={stars} />
          </Button>
        {/each}
      </div>
    </section>
  {/each}
</main>
