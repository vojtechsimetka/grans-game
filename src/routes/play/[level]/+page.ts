import { redirect } from '@sveltejs/kit'

import { resolve } from '$app/paths'

import { isUnlocked } from '#lib/progress.ts'
import { progressStore } from '#lib/stores/progress.svelte.ts'

import type { PageLoad } from './$types'

export const load: PageLoad = ({ params }) => {
  const level = Number(params.level)
  const exists = progressStore.boardOf(level) !== undefined
  if (!exists || !isUnlocked(progressStore.progress, level)) redirect(307, resolve('/topics'))
}
