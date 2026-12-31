import { redirect } from '@sveltejs/kit'

import { resolve } from '$app/paths'

import { progressStore } from '#lib/stores/progress.svelte.ts'

import type { PageLoad } from './$types'

/** Areas are addressed by their number, from 1 */
export const load: PageLoad = ({ params }) => {
  if (progressStore.boards.levels[Number(params.area) - 1] === undefined)
    redirect(307, resolve('/topics'))
}
