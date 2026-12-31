<script lang="ts">
  import type { FlowerKind } from '#lib/data/flowers.ts'

  interface Props {
    kind: FlowerKind
  }
  let { kind }: Props = $props()

  const { form, petal, center } = $derived(kind)

  /** Keeps white petals visible on a white card */
  const EDGE = 'oklch(0.3 0.05 150 / 0.35)'
  const GREEN = 'oklch(0.55 0.12 145)'

  const ring = (count: number, offset = 0) =>
    Array.from({ length: count }, (_, i) => (360 / count) * i + offset)

  const BELLS = [
    { x: -17, y: -8 },
    { x: 17, y: -8 },
    { x: -9, y: 9 },
    { x: 9, y: 9 },
  ]
  // Florets of a spike, from the wide bottom to the tip
  const SPIKE = [
    { x: -8, y: 18, r: 7 },
    { x: 8, y: 18, r: 7 },
    { x: 0, y: 12, r: 7 },
    { x: -8, y: 5, r: 6.5 },
    { x: 8, y: 5, r: 6.5 },
    { x: 0, y: -1, r: 6.5 },
    { x: -6, y: -8, r: 5.5 },
    { x: 6, y: -8, r: 5.5 },
    { x: 0, y: -14, r: 5 },
    { x: -3, y: -20, r: 4 },
    { x: 3, y: -21, r: 3.5 },
    { x: 0, y: -26, r: 3 },
  ]
  const CLUSTER = [
    ...ring(10).map((angle) => ({ angle, distance: 19 })),
    ...ring(6, 20).map((angle) => ({ angle, distance: 10 })),
    { angle: 0, distance: 0 },
  ]
  const TWIG = [
    { x: -13, y: 6, scale: 0.55 },
    { x: 13, y: 1, scale: 0.55 },
    { x: -2, y: -15, scale: 0.6 },
  ]
</script>

<!-- Drawn around 0,0 where the stem ends just below, about 25 in every direction -->
{#snippet petals(count: number, rx: number, ry: number, distance: number, fill: string, offset = 0)}
  {#each ring(count, offset) as angle (angle)}
    <ellipse
      cx="0"
      cy={-distance}
      {rx}
      {ry}
      transform={`rotate(${angle})`}
      {fill}
      stroke={EDGE}
      stroke-width="0.6"
    />
  {/each}
{/snippet}

{#if form === 'daisy'}
  {@render petals(14, 4, 10, 16, petal)}
  <circle r="8.5" fill={center} />
{:else if form === 'round'}
  {@render petals(5, 11, 12, 13, petal)}
  <circle r="6" fill={center} />
{:else if form === 'tulip'}
  <path
    d="M-17 -20 Q-20 18 0 20 Q20 18 17 -20 L8 -8 L0 -24 L-8 -8 z"
    fill={petal}
    stroke={EDGE}
    stroke-width="0.6"
  />
  <path d="M-8 -8 L0 -24 L8 -8 Q9 14 0 20 Q-9 14 -8 -8 z" fill={center} opacity="0.75" />
{:else if form === 'rose'}
  {@render petals(7, 12, 11, 13, petal)}
  {@render petals(5, 9, 8, 7, center, 20)}
  <circle r="7" fill={petal} />
  <path
    d="M-4 1 A4 4 0 1 1 3 3 A6 6 0 0 1 -6 2"
    fill="none"
    stroke={center}
    stroke-width="1.8"
    stroke-linecap="round"
  />
{:else if form === 'bells'}
  <path
    d="M0 14 V-22 M0 -18 Q-17 -24 -17 -14 M0 -18 Q17 -24 17 -14 M0 -4 Q-9 -8 -9 2 M0 -4 Q9 -8 9 2"
    fill="none"
    stroke={GREEN}
    stroke-width="2"
  />
  {#each BELLS as { x, y } (`${x},${y}`)}
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-3 -8 Q0 -11 3 -8 Q7 -2 9 8 L4 5 L0 9 L-4 5 L-9 8 Q-7 -2 -3 -8 z"
        fill={petal}
        stroke={EDGE}
        stroke-width="0.6"
      />
      <circle cy="7" r="2" fill={center} />
    </g>
  {/each}
{:else if form === 'spike'}
  <path d="M0 24 V-20" stroke={GREEN} stroke-width="3" />
  {#each SPIKE as { x, y, r }, i (i)}
    <circle cx={x} cy={y} {r} fill={petal} stroke={EDGE} stroke-width="0.6" />
    <circle cx={x} cy={y} r={r * 0.45} fill={center} />
  {/each}
{:else if form === 'cluster'}
  {#each CLUSTER as { angle, distance } (`${angle},${distance}`)}
    <g transform={`rotate(${angle}) translate(0 ${-distance})`}>
      <circle r="6.5" fill={petal} stroke={EDGE} stroke-width="0.6" />
      <circle r="2.6" fill={center} />
    </g>
  {/each}
{:else if form === 'star'}
  {#each ring(6) as angle (angle)}
    <path
      d="M0 2 Q-10 -12 0 -26 Q10 -12 0 2 z"
      transform={`rotate(${angle})`}
      fill={petal}
      stroke={EDGE}
      stroke-width="0.8"
    />
  {/each}
  <circle r="5" fill={center} />
{:else if form === 'trumpet'}
  {@render petals(6, 7.5, 12, 14, petal)}
  <circle r="10" fill={center} stroke={EDGE} stroke-width="0.8" />
  <circle r="5.5" fill="oklch(0.3 0.05 60 / 0.35)" />
{:else if form === 'pompon'}
  {@render petals(16, 3.6, 8, 18, petal)}
  {@render petals(12, 3.6, 7, 11, center, 12)}
  {@render petals(8, 3.2, 5, 5, petal)}
{:else if form === 'pansy'}
  <g stroke={EDGE} stroke-width="0.6">
    <ellipse cx="-9" cy="-12" rx="12" ry="12" fill={petal} />
    <ellipse cx="9" cy="-12" rx="12" ry="12" fill={petal} />
    <ellipse cx="-13" cy="4" rx="11" ry="10" fill={petal} />
    <ellipse cx="13" cy="4" rx="11" ry="10" fill={petal} />
    <ellipse cx="0" cy="11" rx="13" ry="12" fill={petal} />
  </g>
  <ellipse cx="0" cy="7" rx="7" ry="7" fill={center} />
  <path d="M0 3 V11 M-3 4 L-5 10 M3 4 L5 10" stroke={EDGE} stroke-width="1.4" />
{:else if form === 'twig'}
  <path
    d="M0 24 Q-2 4 -2 -14 M-1 12 L-13 6 M-1 6 L13 1"
    fill="none"
    stroke="oklch(0.45 0.06 55)"
    stroke-width="3"
    stroke-linecap="round"
  />
  {#each TWIG as { x, y, scale } (x)}
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {@render petals(5, 11, 12, 13, petal)}
      <circle r="6" fill={center} />
    </g>
  {/each}
{/if}
