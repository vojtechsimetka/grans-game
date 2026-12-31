<script lang="ts">
  import type { Snippet } from 'svelte'
  import { _ } from 'svelte-i18n'

  import ArrowRight from '@lucide/svelte/icons/arrow-right'

  import { resolve } from '$app/paths'

  import Button from '#lib/components/button.svelte'
  import Flower from '#lib/components/flower.svelte'
  import HiddenWords from '#lib/components/hidden-words.svelte'
  import PageHeader from '#lib/components/page-header.svelte'
  import { MAX_STARS } from '#lib/engine/scoring.ts'
  import { language } from '#lib/locales/index.ts'
  import { tutorials } from '#lib/tutorial.ts'
  import { displayWord, tintOf } from '#lib/utils.ts'

  const word = $derived(displayWord(tutorials[$language].first.word))
  const hidden = $derived(tutorials[$language].hidden.word)
  /** The level whose flower is in the pictures, a rose */
  const ROSE = 103
</script>

{#snippet title()}{$_('home.help')}{/snippet}

{#snippet letters(chosen: boolean, line = false)}
  <div class="relative flex w-fit gap-1">
    {#each word as letter, i (i)}
      <span
        class={[
          'hexagon flex h-17 w-15 items-center justify-center text-3xl font-bold',
          chosen ? 'bg-cell-checked text-cell-checked-foreground' : 'bg-cell text-ink',
        ]}
      >
        {letter}
      </span>
    {/each}
    {#if line}
      <span class="absolute inset-x-7 bottom-2.5 h-1.5 rounded-full bg-[#f0809e]"></span>
      <span class="absolute right-5 bottom-1 size-5 rounded-full bg-[#f0809e]"></span>
    {/if}
  </div>
{/snippet}

{#snippet plain()}{@render letters(false)}{/snippet}
{#snippet tapped()}
  <div class="flex items-center gap-3">
    {@render letters(true)}
    <span class="bg-primary text-primary-foreground rounded-xl px-3.5 py-2 font-bold">
      {$_('game.submit')}
    </span>
  </div>
{/snippet}
{#snippet dragged()}{@render letters(true, true)}{/snippet}
{#snippet empty()}<HiddenWords words={[hidden]} found={[]} revealed={{}} bare />{/snippet}
{#snippet hinted()}<HiddenWords
    words={[hidden]}
    found={[]}
    revealed={{ [hidden]: 1 }}
    bare
  />{/snippet}
{#snippet growing()}
  <div class="bg-tint-pale border-soil flex w-full rounded-xl border-b-10 px-1.5 pt-2">
    {#each { length: MAX_STARS + 1 }, stars}
      <Flower {stars} level={ROSE} class="h-20 min-w-0 flex-1" />
    {/each}
  </div>
{/snippet}

{#snippet step(heading: string, text: string, picture?: Snippet)}
  <li class="bg-card flex flex-col items-start gap-3 rounded-3xl p-4.5">
    <h2 class="font-display text-2xl leading-tight font-extrabold">{heading}</h2>
    {#if picture}<div class="w-full" aria-hidden="true">{@render picture()}</div>{/if}
    <p>{text}</p>
  </li>
{/snippet}

<main
  class={[
    'mx-auto flex max-w-xl flex-col gap-3.5 px-4 pt-2 pb-10 text-lg short:pt-0 wide:max-w-6xl wide:p-8',
    tintOf(0),
  ]}
>
  <PageHeader back={resolve('/')} {title} />
  <Button class="min-h-17 text-2xl" href={resolve('/tutorial')}>
    {$_('tutorial.try')}<ArrowRight class="size-7" />
  </Button>
  <ol class="grid gap-3.5 wide:grid-cols-2">
    {@render step($_('help.goal-title'), $_('help.goal'), plain)}
    {@render step($_('help.tap-title'), $_('help.tap'), tapped)}
    {@render step($_('help.drag-title'), $_('help.drag'), dragged)}
    {@render step($_('game.hidden-words'), $_('help.hidden'), empty)}
    {@render step($_('help.stars-title'), $_('help.stars'), growing)}
    {@render step($_('game.hint'), $_('help.hints'), hinted)}
    {@render step($_('help.time-title'), $_('help.time'))}
  </ol>
</main>

<style>
  .hexagon {
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
  }
</style>
