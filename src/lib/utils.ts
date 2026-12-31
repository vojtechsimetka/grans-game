import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type WithElementRef<T, El extends HTMLElement = HTMLElement> = T & { ref?: El | null }

/** Upper case for the board; JavaScript would turn the German "ß" into "SS" */
export function displayWord(word: string): string {
  return word.replaceAll('ß', 'ẞ').toUpperCase()
}
