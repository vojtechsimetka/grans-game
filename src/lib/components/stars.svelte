<script lang="ts">
  import Star from '@lucide/svelte/icons/star'

  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { cn } from '#lib/utils.ts'

  interface Props {
    count: number
    class?: string
  }
  let { count, class: className }: Props = $props()
</script>

<span class="inline-flex">
  {#each { length: MAX_STARS }, i}
    <Star
      class={cn(
        'size-5',
        i < count ? 'fill-star text-star' : 'text-muted-foreground/60',
        className,
      )}
    />
  {/each}
</span>
