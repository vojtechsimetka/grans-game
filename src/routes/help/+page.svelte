<script lang="ts">
  import { _ } from 'svelte-i18n'

  import GraduationCap from '@lucide/svelte/icons/graduation-cap'

  import { resolve } from '$app/paths'

  import PageHeader from '#lib/components/page-header.svelte'
  import { Button } from '#lib/components/ui/button/index.ts'

  const steps = $derived([
    $_('help.goal'),
    $_('help.tap'),
    $_('help.drag'),
    $_('help.hidden'),
    $_('help.stars'),
    $_('help.hints'),
    $_('help.time'),
  ])
</script>

{#snippet title()}{$_('home.help')}{/snippet}

<main class="mx-auto flex max-w-xl flex-col gap-5 p-3 pb-10">
  <PageHeader back={resolve('/')} {title} />
  <Button size="xl" href={resolve('/tutorial')}><GraduationCap />{$_('tutorial.try')}</Button>
  <ol class="flex flex-col gap-3">
    {#each steps as step, i (i)}
      <li class="bg-card flex gap-4 rounded-lg p-4 text-lg">
        <span class="text-primary text-2xl font-bold">{i + 1}</span>
        <p>{step}</p>
      </li>
    {/each}
  </ol>
</main>
