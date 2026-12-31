<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements'

  import { cn } from '#lib/utils.ts'

  const BASE =
    "focus-visible:border-ring focus-visible:ring-ring/50 inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-lg border border-transparent bg-clip-padding px-5 py-2 text-lg font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6"
  const VARIANTS = {
    default: 'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
    outline:
      'border-border bg-background hover:bg-muted hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    ghost: 'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50',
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
    disabled,
    children,
    ...restProps
  }: Props = $props()

  const classes = $derived(cn(BASE, VARIANTS[variant], className))
</script>

{#if href}
  <a
    class={classes}
    href={disabled ? undefined : href}
    aria-disabled={disabled}
    role={disabled ? 'link' : undefined}
    tabindex={disabled ? -1 : undefined}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button class={classes} {type} {disabled} {...restProps}>
    {@render children?.()}
  </button>
{/if}
