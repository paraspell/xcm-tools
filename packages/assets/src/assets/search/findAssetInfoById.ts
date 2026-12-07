import { DuplicateAssetIdError } from '../../errors'
import type { TAssetInfo, TCurrency } from '../../types'
import { normalizeHexCase } from '../normalizeHexCase'

export const findAssetInfoById = (assets: TAssetInfo[], assetId: TCurrency) => {
  const id = normalizeHexCase(assetId.toString())

  const matches = assets.filter(a => normalizeHexCase(a.assetId) === id)

  if (matches.length > 1) {
    throw new DuplicateAssetIdError(id)
  }

  return matches[0]
}
