<script lang="ts" generics="T extends string">
  import Button from '#lib/components/button.svelte'
  import { cn } from '#lib/utils.ts'

  interface Props {
    label: string
    items: { value: T; label: string }[]
    value: T
    onchange: (value: T) => void
  }
  let { label, items, value, onchange }: Props = $props()
</script>

<fieldset>
  <legend class="font-display mb-2.5 text-2xl font-extrabold">{label}</legend>
  <!-- More than three would be too narrow in one row on a phone. An odd one out
    goes first, over the whole row. -->
  <div
    class={cn(
      'flex gap-2',
      items.length > 3 && 'grid grid-cols-2',
      items.length > 3 && items.length % 2 === 1 && '[&>:first-child]:col-span-full',
    )}
  >
    {#each items as item (item.value)}
      <Button
        variant={item.value === value ? 'default' : 'outline'}
        class="min-h-17 min-w-0 flex-1 shrink px-1 text-lg leading-tight"
        aria-pressed={item.value === value}
        onclick={() => onchange(item.value)}
      >
        {item.label}
      </Button>
    {/each}
  </div>
</fieldset>
