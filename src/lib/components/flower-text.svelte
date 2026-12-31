<script lang="ts">
  import { flowerOf } from '#lib/data/flowers.ts'
  import { language } from '#lib/locales/index.ts'

  interface Props {
    /** The number of the level the flower belongs to */
    level: number
    /** What to show: its name, or what it says in full bloom */
    show: 'name' | 'message'
  }
  let { level, show }: Props = $props()
</script>

{flowerOf(level).text[$language][show]}
