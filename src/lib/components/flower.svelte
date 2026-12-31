<script lang="ts">
  import { cn } from '$lib/utils'

  interface Props {
    /** 0 is a seedling, 1 a bud, 2 a flower and 3 a full bloom */
    stars: number
    /** Any number; picks the colour */
    variety: number
    locked?: boolean
    class?: string
  }
  let { stars, variety, locked = false, class: className }: Props = $props()

  const HUES = [5, 45, 330, 85, 290, 20, 260, 350]

  const hue = $derived(HUES[variety % HUES.length])
  const petal = $derived(`oklch(0.72 0.17 ${hue})`)
  const inner = $derived(`oklch(0.84 0.11 ${hue})`)
  const petals = $derived(stars === 3 ? 8 : 5)
  const angles = $derived(Array.from({ length: petals }, (_, i) => (360 / petals) * i))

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
    <path
      d={stars === 0 ? 'M50 92 V70' : 'M50 92 V42'}
      stroke={STEM}
      stroke-width="5"
      stroke-linecap="round"
      fill="none"
    />
    {#if stars === 0}
      <ellipse cx="40" cy="66" rx="12" ry="6" transform="rotate(25 40 66)" fill={LEAF} />
      <ellipse cx="60" cy="66" rx="12" ry="6" transform="rotate(-25 60 66)" fill={LEAF} />
    {:else}
      <ellipse cx="36" cy="76" rx="14" ry="6" transform="rotate(25 36 76)" fill={LEAF} />
      <ellipse cx="64" cy="70" rx="14" ry="6" transform="rotate(-25 64 70)" fill={LEAF} />
    {/if}
    {#if stars === 1}
      <ellipse cx="50" cy="32" rx="12" ry="17" fill={petal} />
      <path d="M37 38 Q50 58 63 38 Q56 44 50 36 Q44 44 37 38 z" fill={LEAF} />
    {:else if stars > 1}
      {#each angles as angle (angle)}
        <ellipse
          cx="50"
          cy="18"
          rx={stars === 3 ? 10 : 12}
          ry="16"
          transform={`rotate(${angle} 50 34)`}
          fill={petal}
        />
      {/each}
      {#if stars === 3}
        {#each angles as angle (angle)}
          <ellipse
            cx="50"
            cy="24"
            rx="6"
            ry="10"
            transform={`rotate(${angle + 22.5} 50 34)`}
            fill={inner}
          />
        {/each}
      {/if}
      <circle cx="50" cy="34" r="8" fill="oklch(0.85 0.16 90)" />
    {/if}
  {/if}
  <path d="M22 96 Q50 80 78 96 z" fill={SOIL} />
</svg>
