<script lang="ts">
  import { _ } from 'svelte-i18n'

  import { resolve } from '$app/paths'

  import AreaName from '#lib/components/area-name.svelte'
  import FlowerWindow from '#lib/components/flower-window.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import { getLevel, levelsOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'
  import { tintOf } from '#lib/utils.ts'

  const areas = $derived(
    progressStore.boards.levels.map((_, area) => {
      const levels = levelsOf(progressStore.levels, area).map((level) => ({
        level,
        stars: getLevel(progressStore.progress, level).stars,
      }))
      // The packet shows the best flower grown in it so far
      const best = levels.reduce((a, b) => (b.stars > a.stars ? b : a))
      return {
        area,
        best,
        total: levels.length,
        grown: levels.filter(({ stars }) => stars > 0).length,
      }
    }),
  )
</script>

{#snippet title()}{$_('home.topics')}{/snippet}

<main
  class="mx-auto flex max-w-xl flex-col gap-4 px-4 pt-2 pb-10 short:pt-0 wide:max-w-6xl wide:gap-6 wide:p-8"
>
  <PageHeader back={resolve('/')} {title} />
  <ul class="grid grid-cols-2 gap-x-3.5 gap-y-4 wide:grid-cols-5 wide:gap-5">
    {#each areas as { area, best, total, grown } (area)}
      <li>
        <a
          href={resolve('/topics/[area]', { area: String(area + 1) })}
          class={[
            'focus-visible:outline-ring flex h-full flex-col rounded-b-2xl focus-visible:outline-4',
            tintOf(area),
          ]}
        >
          <div class="saw-top" aria-hidden="true"></div>
          <div
            class="bg-tint flex flex-1 flex-col items-center gap-2.5 rounded-b-2xl px-2 pt-2 pb-3"
          >
            <FlowerWindow stars={best.stars} level={best.level} class="h-28 w-26" />
            <h2
              class="font-display flex min-h-12 flex-1 items-center text-center text-xl leading-none font-extrabold"
            >
              <AreaName {area} />
            </h2>
            <div
              role="img"
              aria-label={$_('topic.grown', { values: { count: grown, total } })}
              class="grid grid-cols-5 gap-1.5"
            >
              {#each { length: total }, i}
                <span class={['size-3.5 rounded-full border-2', i < grown && 'bg-current']}></span>
              {/each}
            </div>
          </div>
        </a>
      </li>
    {/each}
  </ul>
</main>
