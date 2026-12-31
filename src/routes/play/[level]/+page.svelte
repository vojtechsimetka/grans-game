<script lang="ts">
  import { resolve } from '$app/paths'

  import GameScreen from '#lib/components/game-screen.svelte'
  import { placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'

  import type { PageProps } from './$types'

  let { params }: PageProps = $props()

  const level = $derived(Number(params.level))
  const board = $derived(progressStore.boardOf(level))
  const back = $derived(resolve('/topics/[area]', { area: String(placeOf(level).area + 1) }))
  const following = $derived(progressStore.levels[progressStore.levels.indexOf(level) + 1])
  const next = $derived(
    following === undefined
      ? resolve('/topics')
      : resolve('/play/[level]', { level: String(following) }),
  )
</script>

{#key params.level}
  {#if board}<GameScreen {board} {level} {back} {next} />{/if}
{/key}
