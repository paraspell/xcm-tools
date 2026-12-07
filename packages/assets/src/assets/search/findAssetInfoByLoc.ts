import { deepEqual, type TLocation } from '@paraspell/sdk-common'

import { compareLocations } from '../../location'
import type { TAssetInfo } from '../../types'
import { normalizeAccountKey20Case } from '../normalizeHexCase'
import { canonicalizeLocation } from '../normalizeLocation'

const comparable = (location: TLocation) =>
  normalizeAccountKey20Case(canonicalizeLocation(location))

export const findAssetInfoByLoc = (
  foreignAssets: TAssetInfo[],
  location: string | TLocation
): TAssetInfo | undefined => {
  if (typeof location === 'string') {
    return foreignAssets.find(asset => compareLocations(location, asset))
  }

  const normalizedLocation = comparable(location)
  return foreignAssets.find(asset => deepEqual(normalizedLocation, comparable(asset.location)))
}
