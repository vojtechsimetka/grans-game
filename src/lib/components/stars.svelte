<script lang="ts">
  import { _ } from 'svelte-i18n'

  import Star from '@lucide/svelte/icons/star'

  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { cn } from '#lib/utils.ts'

  interface Props {
    count: number
    class?: string
  }
  let { count, class: className }: Props = $props()
</script>

<span
  class="inline-flex gap-0.5"
  role="img"
  aria-label={$_('common.stars', { values: { count, total: MAX_STARS } })}
>
  {#each { length: MAX_STARS }, i}
    <Star class={cn('size-6', i < count && 'fill-current', className)} />
  {/each}
</span>
