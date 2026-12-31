<script lang="ts">
  import type { BoardStore } from '#lib/engine/game-board.svelte.ts'
  import { soundStore } from '#lib/stores/sound.svelte.ts'
  import type { Cell } from '#lib/types.ts'
  import { displayWord } from '#lib/utils.ts'

  import { VIEW_HEIGHT, VIEW_WIDTH, cellAt, centers, paths } from './cells'

  interface Props {
    game: BoardStore
    /** Cells to mark in the order to press them, for the tutorial */
    guide?: number[]
    onrelease: () => void
  }
  let { game, guide = [], onrelease }: Props = $props()

  // A press counts nearly anywhere in a cell. A drag has to come closer to the middle, so that
  // passing a corner on the way to the next letter does not pick up a third one.
  const PRESS_REACH = 30
  const DRAG_REACH = 23

  let svg = $state<SVGSVGElement>()
  let pointer: number | undefined
  let picked = 0

  $effect(() => {
    const count = game.selectedCells.length
    if (count > 0 && count !== picked) soundStore.letter(count)
    picked = count
  })

  const trail = $derived(
    game.selectedCells.map(({ index }) => `${centers[index].x},${centers[index].y}`).join(' '),
  )

  function fillOf({ index, checked, correct, wrong, alreadyFound }: Cell): string {
    if (checked) return 'fill-cell-checked'
    if (correct) return 'fill-cell-correct'
    if (wrong) return 'fill-cell-wrong'
    if (alreadyFound) return 'fill-cell-found'
    return guide.length > 0 && !guide.includes(index) ? 'fill-cell-muted' : 'fill-cell'
  }

  function inkOf({ checked, correct, wrong, alreadyFound }: Cell): string {
    if (checked) return 'fill-cell-checked-foreground'
    return correct || wrong || alreadyFound ? 'fill-white' : 'fill-ink'
  }

  /** The marked cell to press now: the first one not in the word yet */
  const wanted = $derived(guide.find((index) => !game.cells[index].checked))

  function cellUnder(event: PointerEvent, reach: number) {
    if (!svg) return
    const box = svg.getBoundingClientRect()
    const scale = Math.min(box.width / VIEW_WIDTH, box.height / VIEW_HEIGHT)
    const index = cellAt(
      {
        x: (event.clientX - box.left - box.width / 2) / scale,
        y: (event.clientY - box.top - box.height / 2) / scale,
      },
      reach,
    )
    return index === undefined ? undefined : game.cells[index]
  }

  function onpointerdown(event: PointerEvent) {
    // A second finger or a resting palm must not disturb the word
    if (pointer !== undefined) return
    const cell = cellUnder(event, PRESS_REACH)
    if (!cell) return
    pointer = event.pointerId
    svg?.setPointerCapture(event.pointerId)
    game.press(cell)
  }

  function onpointermove(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    const cell = cellUnder(event, DRAG_REACH)
    if (cell) game.drag(cell)
  }

  function onpointerup(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    pointer = undefined
    game.release()
    onrelease()
  }

  function onpointercancel(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    pointer = undefined
    game.clearSelection()
  }
</script>

<svg
  bind:this={svg}
  viewBox={`${-VIEW_WIDTH / 2} ${-VIEW_HEIGHT / 2} ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
  role="group"
  class="size-full cursor-pointer touch-none select-none"
  data-testid="board"
  {onpointerdown}
  {onpointermove}
  {onpointerup}
  {onpointercancel}
>
  {#each game.cells as cell (cell.index)}
    <path
      d={paths[cell.index]}
      class={['stroke-background transition-[fill] duration-150', fillOf(cell)]}
      stroke-width="4"
    />
  {/each}
  {#if wanted !== undefined}
    <path
      d={paths[wanted]}
      class="stroke-foreground fill-none motion-safe:animate-pulse"
      stroke-width="5"
    />
  {/if}
  <polyline
    points={trail}
    class="stroke-cell fill-none opacity-60"
    stroke-width="8"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  {#each game.cells as cell (cell.index)}
    <text
      x={centers[cell.index].x}
      y={centers[cell.index].y}
      dy="0.36em"
      text-anchor="middle"
      class={['text-[34px] font-bold', inkOf(cell)]}
    >
      {displayWord(cell.value)}
    </text>
  {/each}
</svg>

<style>
  svg {
    -webkit-touch-callout: none;
  }
</style>
