import { deepEqual } from '@paraspell/sdk-common'

import type { TAssetInfo } from '../types'
import { canonicalizeLocation } from './normalizeLocation'

export const isAssetEqual = (asset1: TAssetInfo, asset2: TAssetInfo) => {
  const loc1 = canonicalizeLocation(asset1.location)
  const loc2 = canonicalizeLocation(asset2.location)
  return deepEqual(loc1, loc2)
}
