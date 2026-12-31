<script lang="ts">
  import { locale } from 'svelte-i18n'

  import { flowerOf } from '#lib/data/flowers.ts'
  import { supportedLocales } from '#lib/locales/index.ts'

  interface Props {
    /** The level the flower belongs to, from 1 */
    level: number
    /** What to show: its name, or what it says in full bloom */
    show: 'name' | 'message'
  }
  let { level, show }: Props = $props()

  const language = $derived(supportedLocales.find((item) => item === $locale) ?? 'cs')
</script>

{flowerOf(level).text[language][show]}
