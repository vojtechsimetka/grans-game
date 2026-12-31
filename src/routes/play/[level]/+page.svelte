<script lang="ts">
  import { resolve } from '$app/paths'

  import GameScreen from '#lib/components/game-screen.svelte'
  import { placeOf } from '#lib/progress.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'

  import type { PageProps } from './$types'

  let { params }: PageProps = $props()

  const level = $derived(Number(params.level))
  const board = $derived(progressStore.boards.levels[level - 1])
  const back = $derived(resolve('/topics/[area]', { area: String(placeOf(level).area + 1) }))
  const next = $derived(
    level < progressStore.boards.levels.length
      ? resolve('/play/[level]', { level: String(level + 1) })
      : resolve('/topics'),
  )
</script>

{#key params.level}
  <GameScreen {board} {level} {back} {next} />
{/key}
