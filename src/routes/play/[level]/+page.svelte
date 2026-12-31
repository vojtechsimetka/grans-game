<script lang="ts">
  import { resolve } from '$app/paths'

  import GameScreen from '$lib/components/game-screen.svelte'
  import { LEVELS_PER_AREA } from '$lib/progress'
  import { progressStore } from '$lib/stores/progress.svelte'

  import type { PageProps } from './$types'

  let { params }: PageProps = $props()

  const level = $derived(Number(params.level))
  const board = $derived(progressStore.boards.levels[level - 1])
  const next = $derived(
    level < progressStore.boards.levels.length
      ? resolve('/play/[level]', { level: String(level + 1) })
      : resolve('/garden'),
  )
</script>

{#key params.level}
  <GameScreen
    {board}
    {level}
    area={Math.floor((level - 1) / LEVELS_PER_AREA)}
    back={resolve('/garden')}
    {next}
  />
{/key}
