import { expect, it } from 'vitest'

import { expandDictionary } from './hunspell'

const AFF = `SET UTF-8
FORBIDDENWORD d
NEEDAFFIX h
PFX N Y 1
PFX N 0 ne .
SFX Z Y 2
SFX Z ka ky ka
SFX Z a e [^k]a
SFX P Y 1
SFX P 0 ův/Y .
SFX Y Y 1
SFX Y ův ova ův`

function expand(entries: string[], capitalised = false) {
  const dic = [String(entries.length), ...entries].join('\n')
  return [...expandDictionary(AFF, dic, { capitalised, minLength: 3, maxLength: 9 })].sort()
}

it('inflects words whose ending matches the rule', () => {
  expect(expand(['kočka/Z', 'husa/Z'])).toEqual(['husa', 'huse', 'kočka', 'kočky'])
})

it('combines prefixes with suffixes and follows a suffix of a suffix', () => {
  expect(expand(['vlka/NZ'])).toEqual(['nevlka', 'nevlky', 'vlka', 'vlky'])
  expect(expand(['pes/P'])).toEqual(['pes', 'pesova', 'pesův'])
})

it('skips forbidden stems, bare stems that need an ending, and names', () => {
  expect(expand(['fuj/d', 'koka/hZ', 'Praha', 'USA'])).toEqual(['koky'])
})

it('keeps capitalised words when asked to, as German nouns are', () => {
  expect(expand(['Haus', 'USA'], true)).toEqual(['haus'])
})
