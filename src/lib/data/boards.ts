import type { Boards, DictionaryId } from '$lib/types'

import cs from './boards.cs.json'
import de from './boards.de.json'
import en from './boards.en.json'

export const boards: Record<DictionaryId, Boards> = { cs, de, en }
