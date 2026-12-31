<script lang="ts">
  import type { Snippet } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowLeft from '@lucide/svelte/icons/arrow-left'

  import { Button } from '#lib/components/ui/button/index.ts'

  interface Props {
    back: string
    title: Snippet
    /** Shown on the right */
    children?: Snippet
  }
  let { back, title, children }: Props = $props()
</script>

<header class="flex items-center gap-2">
  <Button href={back} variant="ghost" size="xl" class="px-3" aria-label={$_('common.back')}>
    <ArrowLeft class="size-7" />
  </Button>
  <h1 class="min-w-0 flex-1 text-xl font-bold">{@render title()}</h1>
  {@render children?.()}
</header>
