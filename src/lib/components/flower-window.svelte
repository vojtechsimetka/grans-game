<!-- The arched window of a seed packet, with the flower growing in it -->
<script lang="ts">
  import { cn } from '#lib/utils.ts'

  import Flower from './flower.svelte'

  interface Props {
    stars: number
    /** The number of the level the flower belongs to */
    level: number
    locked?: boolean
    class?: string
  }
  let { stars, level, locked, class: className }: Props = $props()
</script>

<div class={cn('relative overflow-hidden rounded-xl', className)}>
  <div class="bg-tint-pale absolute inset-0 rounded-t-full"></div>
  <div class="absolute inset-x-[5%] top-[8%] bottom-[7%]"><Flower {stars} {level} {locked} /></div>
  <div class="bg-soil absolute inset-x-0 bottom-0 h-[8%]"></div>
</div>
