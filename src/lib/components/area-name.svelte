<script lang="ts">
  import { _ } from 'svelte-i18n'

  interface Props {
    /** Position of the area in the garden, from 0 */
    area: number
  }
  let { area }: Props = $props()

  const names = $derived([
    $_('area.garden'),
    $_('area.kitchen'),
    $_('area.animals'),
    $_('area.home'),
    $_('area.forest'),
    $_('area.weather'),
    $_('area.family'),
    $_('area.travel'),
    $_('area.herbs'),
    $_('area.produce'),
    $_('area.fairy-tales'),
    $_('area.music'),
    $_('area.crafts'),
    $_('area.sewing'),
    $_('area.farm'),
    $_('area.old-times'),
  ])
</script>

{names[area]}
