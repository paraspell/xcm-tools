import { describe, expect, it } from 'vitest'

import type { TAssetInfo } from '../types'
import { isAssetEqual } from './isAssetEqual'

describe('isAssetEqual', () => {
  it('returns true for equivalent Here and { Here: null } locations', () => {
    const a1 = { symbol: 'DOT', location: { parents: 1, interior: 'Here' } } as TAssetInfo
    const a2 = { symbol: 'DOT', location: { parents: 1, interior: { Here: null } } } as TAssetInfo
    expect(isAssetEqual(a1, a2)).toBe(true)
  })

  it('returns true for equivalent XCM V3 and V4/V5 X1 locations', () => {
    const a1 = {
      symbol: 'USDT',
      location: { parents: 1, interior: { X1: { Parachain: 1000 } } }
    } as unknown as TAssetInfo
    const a2 = {
      symbol: 'USDT',
      location: { parents: 1, interior: { X1: [{ Parachain: 1000 }] } }
    } as TAssetInfo
    expect(isAssetEqual(a1, a2)).toBe(true)
  })

  it('returns false for different locations', () => {
    const a1 = { symbol: 'DOT', location: { parents: 1, interior: 'Here' } } as TAssetInfo
    const a2 = { symbol: 'KSM', location: { parents: 2, interior: 'Here' } } as TAssetInfo
    expect(isAssetEqual(a1, a2)).toBe(false)
  })
})
