import { redirect } from '@sveltejs/kit'

import { resolve } from '$app/paths'

import { levelsOf } from '#lib/progress.ts'
import { progressStore } from '#lib/stores/progress.svelte.ts'

import type { PageLoad } from './$types'

/** Areas are addressed by their number, from 1 */
export const load: PageLoad = ({ params }) => {
  const [first] = levelsOf(Number(params.area) - 1)
  if (progressStore.boards.levels[first - 1] === undefined) redirect(307, resolve('/topics'))
}
