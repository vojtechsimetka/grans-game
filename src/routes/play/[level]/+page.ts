import { redirect } from '@sveltejs/kit'

import { resolve } from '$app/paths'

import { isUnlocked } from '$lib/progress'
import { progressStore } from '$lib/stores/progress.svelte'

import type { PageLoad } from './$types'

export const load: PageLoad = ({ params }) => {
  const level = Number(params.level)
  const exists = progressStore.boards.levels[level - 1] !== undefined
  if (!exists || !isUnlocked(progressStore.progress, level)) redirect(307, resolve('/topics'))
}
