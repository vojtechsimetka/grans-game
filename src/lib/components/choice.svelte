<script lang="ts" generics="T extends string">
  import Check from '@lucide/svelte/icons/check'

  import { Button } from '#lib/components/ui/button/index.ts'

  interface Props {
    label: string
    hint?: string
    items: { value: T; label: string }[]
    value: T
    onchange: (value: T) => void
  }
  let { label, hint, items, value, onchange }: Props = $props()
</script>

<fieldset class="flex flex-col gap-2">
  <legend class="mb-2 text-lg font-bold">{label}</legend>
  {#if hint}<p class="text-muted-foreground">{hint}</p>{/if}
  <div class="grid gap-2 sm:grid-cols-3">
    {#each items as item (item.value)}
      <Button
        size="xl"
        variant={item.value === value ? 'default' : 'secondary'}
        aria-pressed={item.value === value}
        onclick={() => onchange(item.value)}
      >
        {#if item.value === value}<Check />{/if}
        {item.label}
      </Button>
    {/each}
  </div>
</fieldset>
