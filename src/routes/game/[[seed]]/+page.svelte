<script lang="ts">
  import { resolve } from '$app/paths'

  import GameScreen from '#lib/components/game-screen.svelte'
  import { Random } from '#lib/engine/utils.ts'
  import { randomSeed } from '#lib/random-seed.ts'
  import { progressStore } from '#lib/stores/progress.svelte.ts'

  import type { PageProps } from './$types'

  let { params }: PageProps = $props()

  const board = $derived.by(() => {
    const { free } = progressStore.boards
    const random = new Random(Number(params.seed ?? randomSeed()) || 0)
    return free[Math.floor(random.next() * free.length)]
  })
  const next = $derived.by(() => {
    // Read the address so that every board links to a fresh one
    void params.seed
    return resolve('/game/[[seed]]', { seed: randomSeed() })
  })
</script>

{#key params.seed}
  <GameScreen {board} back={resolve('/')} {next} />
{/key}
