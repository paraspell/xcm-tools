import { describe, expect, it } from 'vitest'

import { DuplicateAssetIdError } from '../../errors'
import type { TAssetInfo } from '../../types'
import { findAssetInfoById } from './findAssetInfoById'

describe('findAssetInfoById', () => {
  it('returns matching asset when a single match exists', () => {
    const assets = [{ assetId: '1', symbol: 'DOT' } as TAssetInfo]

    const result = findAssetInfoById(assets, 1)

    expect(result).toEqual(assets[0])
  })

  it('returns undefined when no match exists', () => {
    const assets = [{ assetId: '2' } as TAssetInfo]

    const result = findAssetInfoById(assets, '1')

    expect(result).toBeUndefined()
  })

  it('throws when multiple assets share the same id', () => {
    const assets = [
      { assetId: '1', symbol: 'DOT' } as TAssetInfo,
      { assetId: '1', symbol: 'DOT-duplicate' } as TAssetInfo
    ]

    expect(() => findAssetInfoById(assets, '1')).toThrow(new DuplicateAssetIdError('1'))
  })
  it('matches a 0x address regardless of letter case', () => {
    const weth = {
      assetId: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
      symbol: 'WETH'
    } as TAssetInfo

    expect(findAssetInfoById([weth], '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2')).toEqual(weth)
    expect(findAssetInfoById([weth], '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2')).toEqual(weth)
  })

  it('keeps non-hex ids case-sensitive', () => {
    const assets = [{ assetId: 'vDOT', symbol: 'vDOT' } as TAssetInfo]

    expect(findAssetInfoById(assets, 'VDOT')).toBeUndefined()
  })
})
