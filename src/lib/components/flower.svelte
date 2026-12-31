<script lang="ts">
  import { flowerOf } from '#lib/data/flowers.ts'
  import { cn } from '#lib/utils.ts'

  import FlowerHead from './flower-head.svelte'

  interface Props {
    /** 0 is a seedling, 1 a bud, 2 a flower and 3 a full bloom */
    stars: number
    /** The number of the level the flower belongs to */
    level: number
    /** Still a seed */
    locked?: boolean
    class?: string
  }
  let { stars, level, locked = false, class: className }: Props = $props()

  const kind = $derived(flowerOf(level))

  const LEAF = '#4fa863'
  const STEM = '#2f7d46'
</script>

<!-- Stands on the bottom edge, in a pot or a window of any shape -->
<svg
  viewBox="0 0 100 100"
  preserveAspectRatio="xMidYMax meet"
  class={cn('size-full overflow-visible', className)}
  aria-hidden="true"
>
  {#if locked}
    <path d="M50 78 Q62 90 56 97 Q50 102 44 97 Q38 90 50 78z" class="fill-soil" />
  {:else}
    {#if stars === 3}
      <path
        d="M50 96 Q32 86 23 58 M50 96 Q68 86 77 58"
        stroke={STEM}
        stroke-width="4"
        stroke-linecap="round"
        fill="none"
      />
    {/if}
    <path
      d={stars === 0 ? 'M50 100 V76' : 'M50 100 V42'}
      stroke={STEM}
      stroke-width="4"
      fill="none"
    />
    <path
      d={stars === 0
        ? 'M50 78 Q34 60 24 70 Q34 84 50 78z M50 78 Q66 60 76 70 Q66 84 50 78z'
        : 'M50 92 Q34 74 24 82 Q34 96 50 92z M50 88 Q66 70 76 78 Q66 92 50 88z'}
      fill={LEAF}
    />
    {#if stars === 1}
      <ellipse cx="50" cy="34" rx="10" ry="15" fill={kind.petal} />
      <path d="M39 38 Q50 58 61 38 Q55 44 50 37 Q45 44 39 38 z" fill={LEAF} />
    {:else if stars > 1}
      {#if stars === 3}
        <g transform="translate(22 52) rotate(-15) scale(0.52)"><FlowerHead {kind} /></g>
        <g transform="translate(78 52) rotate(15) scale(0.52)"><FlowerHead {kind} /></g>
      {/if}
      <g transform={`translate(50 32) scale(${stars === 3 ? 1.08 : 0.9})`}>
        <FlowerHead {kind} />
      </g>
    {/if}
  {/if}
</svg>
