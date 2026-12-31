<script lang="ts">
  import { _ } from 'svelte-i18n'

  interface Props {
    /** The area, from 0 */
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
    $_('area.waterside'),
    $_('area.school'),
    $_('area.toys'),
    $_('area.town'),
  ])
</script>

{names[area]}
