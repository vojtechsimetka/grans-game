import { describe, expect, it } from 'vitest'

import { DEFAULT_VOLUME, gainOf, readVolume } from './audio'

describe('volume', () => {
  it('is silent at zero and as written by default', () => {
    expect([gainOf(0), gainOf(DEFAULT_VOLUME)]).toEqual([0, 1])
  })

  it('reads what is saved, also from before the sliders', () => {
    expect(['0', '40', '100', 'off'].map(readVolume)).toEqual([0, 40, 100, 0])
    for (const stored of [null, '', 'on', 'nonsense', '-5', '500']) {
      expect(readVolume(stored)).toBe(DEFAULT_VOLUME)
    }
  })
})
