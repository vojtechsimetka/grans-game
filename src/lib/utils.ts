import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Upper case for the board; JavaScript would turn the German "ß" into "SS" */
export function displayWord(word: string): string {
  return word.replaceAll('ß', 'ẞ').toUpperCase()
}

const TINT_COUNT = 6

/** The class with the colours of an area, from 0; areas take turns in them */
export function tintOf(area: number): string {
  return `tint-${area % TINT_COUNT}`
}

/**
 * Opens a dialog with the focus on the dialog itself. By default the browser focuses the first
 * control inside, which iOS then highlights as if it was chosen.
 */
export function openDialog(dialog: HTMLDialogElement | undefined) {
  dialog?.showModal()
  dialog?.focus()
}
