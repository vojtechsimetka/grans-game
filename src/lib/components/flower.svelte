<script lang="ts">
  import { flowerOf } from '#lib/data/flowers.ts'
  import { cn } from '#lib/utils.ts'

  import FlowerHead from './flower-head.svelte'

  interface Props {
    /** 0 is a seedling, 1 a bud, 2 a flower and 3 a full bloom */
    stars: number
    /** The level the flower belongs to, from 1 */
    level: number
    locked?: boolean
    class?: string
  }
  let { stars, level, locked = false, class: className }: Props = $props()

  const kind = $derived(flowerOf(level))

  const LEAF = 'oklch(0.6 0.13 145)'
  const STEM = 'oklch(0.5 0.11 145)'
  const SOIL = 'oklch(0.52 0.05 60)'
</script>

<svg
  viewBox="0 0 100 100"
  class={cn('size-full', locked && 'opacity-40', className)}
  aria-hidden="true"
>
  {#if !locked}
    {#if stars === 3}
      <path
        d="M50 90 Q36 80 24 58 M50 90 Q64 80 76 58"
        stroke={STEM}
        stroke-width="3"
        stroke-linecap="round"
        fill="none"
      />
    {/if}
    <path
      d={stars === 0 ? 'M50 92 V70' : 'M50 92 V42'}
      stroke={STEM}
      stroke-width="4"
      stroke-linecap="round"
      fill="none"
    />
    {#if stars === 0}
      <ellipse cx="40" cy="66" rx="12" ry="6" transform="rotate(25 40 66)" fill={LEAF} />
      <ellipse cx="60" cy="66" rx="12" ry="6" transform="rotate(-25 60 66)" fill={LEAF} />
    {:else}
      <ellipse cx="37" cy="80" rx="13" ry="5" transform="rotate(25 37 80)" fill={LEAF} />
      <ellipse cx="63" cy="76" rx="13" ry="5" transform="rotate(-25 63 76)" fill={LEAF} />
    {/if}
    {#if stars === 1}
      <ellipse cx="50" cy="34" rx="10" ry="15" fill={kind.petal} />
      <path d="M39 38 Q50 58 61 38 Q55 44 50 37 Q45 44 39 38 z" fill={LEAF} />
    {:else if stars > 1}
      {#if stars === 3}
        <g transform="translate(22 52) rotate(-15) scale(0.5)"><FlowerHead {kind} /></g>
        <g transform="translate(78 52) rotate(15) scale(0.5)"><FlowerHead {kind} /></g>
      {/if}
      <g transform={`translate(50 32) scale(${stars === 3 ? 1.08 : 0.9})`}>
        <FlowerHead {kind} />
      </g>
    {/if}
  {/if}
  <path d="M22 96 Q50 80 78 96 z" fill={SOIL} />
</svg>
