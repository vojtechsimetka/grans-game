<script lang="ts">
  import type { Snippet } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowLeft from '@lucide/svelte/icons/arrow-left'

  import Button from '#lib/components/button.svelte'

  interface Props {
    back: string
    title: Snippet
  }
  let { back, title }: Props = $props()
</script>

<header class="flex items-center gap-3 pt-[calc(0.25rem+var(--status-blur))] pb-1">
  <Button
    href={back}
    variant="outline"
    class="w-14 px-0 short:min-h-12 short:w-12"
    aria-label={$_('common.back')}
  >
    <ArrowLeft class="size-8" />
  </Button>
  <h1 class="font-display min-w-0 flex-1 text-[1.7rem] leading-tight font-extrabold short:text-2xl">
    {@render title()}
  </h1>
</header>
