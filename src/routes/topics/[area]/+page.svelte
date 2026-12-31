<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import FlowerText from '#lib/components/flower-text.svelte'
  import FlowerWindow from '#lib/components/flower-window.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import Stars from '#lib/components/stars.svelte'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { currentLevel, getLevel, isUnlocked, levelsOf, placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { tintOf } from '#lib/utils.ts'

  import type { PageProps } from './$types'

  let { params }: PageProps = $props()

  const area = $derived(Number(params.area) - 1)
  const progress = $derived(progressStore.progress)
  const current = $derived(currentLevel(progress, progressStore.levels))
  const levels = $derived(
    levelsOf(progressStore.levels, area).map((level) => {
      const { stars, found } = getLevel(progress, level)
      return { level, stars, started: found.length > 0, unlocked: isUnlocked(progress, level) }
    }),
  )
</script>

{#snippet title()}<AreaName {area} />{/snippet}

<main class={['bg-tint min-h-dvh', tintOf(area)]}>
  <div
    class="mx-auto flex max-w-xl flex-col gap-3 px-4 pt-2 pb-8 short:pt-0 wide:max-w-6xl wide:gap-6 wide:p-8"
  >
    <PageHeader back={resolve('/topics')} {title} />
    <ol class="flex flex-col gap-3 wide:grid wide:grid-cols-2 wide:gap-5">
      {#each levels as { level, stars, started, unlocked } (level)}
        <li>
          <svelte:element
            this={unlocked ? 'a' : 'div'}
            href={unlocked ? resolve('/play/[level]', { level: String(level) }) : undefined}
            class={[
              'focus-visible:outline-ring flex min-h-32 items-center gap-4 rounded-3xl p-2.5 pr-4 text-lg focus-visible:outline-4',
              !unlocked
                ? 'bg-card/50'
                : level === current
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card',
            ]}
          >
            <FlowerWindow {stars} {level} locked={!unlocked} class="h-27 w-24 shrink-0" />
            <div class="flex min-w-0 flex-1 flex-col items-start gap-1">
              <h2 class="font-display text-2xl leading-tight font-extrabold">
                <!-- A flower tells its name and message only in full bloom -->
                {#if stars === MAX_STARS}
                  {placeOf(level).position}. <FlowerText {level} show="name" />
                {:else}
                  {$_('topic.flower', { values: { position: placeOf(level).position } })}
                {/if}
              </h2>
              <p class="leading-tight">
                {#if stars === MAX_STARS}
                  <FlowerText {level} show="message" />
                {:else if !unlocked}
                  {$_('topic.locked')}
                {:else if started}
                  {$_('topic.growing')}
                {:else}
                  {$_('topic.ready')}
                {/if}
              </p>
              {#if unlocked}<Stars count={stars} />{/if}
            </div>
          </svelte:element>
        </li>
      {/each}
    </ol>
  </div>
</main>
