<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements'

  import { cn } from '#lib/utils.ts'

  const BASE =
    "focus-visible:outline-ring inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-transparent px-4 py-2 text-xl font-bold transition-transform select-none focus-visible:outline-4 focus-visible:outline-offset-2 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6"
  const VARIANTS = {
    default: 'bg-primary text-primary-foreground',
    outline: 'border-foreground bg-card text-foreground',
    link: 'text-lg underline underline-offset-4',
  }

  /** A link when it has an `href`, otherwise a button */
  type Props = HTMLButtonAttributes &
    HTMLAnchorAttributes & {
      variant?: keyof typeof VARIANTS
    }
  let {
    class: className,
    variant = 'default',
    href,
    type = 'button',
    children,
    ...restProps
  }: Props = $props()

  const classes = $derived(cn(BASE, VARIANTS[variant], className))
</script>

{#if href}
  <a class={classes} {href} {...restProps}>
    {@render children?.()}
  </a>
{:else}
  <button class={classes} {type} {...restProps}>
    {@render children?.()}
  </button>
{/if}
