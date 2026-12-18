import { deepEqual, isChain, type TChain } from '@paraspell/sdk-common'

import { MAX_ASSET_DECIMALS } from '../consts'
import { CustomAssetConflictError, CustomAssetInvalidError } from '../errors'
import assetsMapJson from '../maps/assets.json' with { type: 'json' }
import type {
  TAssetInfo,
  TAssetJsonMap,
  TCustomAssetsMap,
  TCustomAssetsMapNormalized,
  TCustomCtx
} from '../types'
import { canonicalizeLocation } from './normalizeLocation'

const baseAssetsMap = assetsMapJson as TAssetJsonMap

export const isValidDecimals = (decimals: number): boolean =>
  Number.isInteger(decimals) && decimals >= 0 && decimals <= MAX_ASSET_DECIMALS

export const normalizeCustomAssets = (
  map: TCustomAssetsMap | undefined
): TCustomAssetsMapNormalized => {
  if (!map) return {}
  const result: TCustomAssetsMapNormalized = {}
  for (const [chain, entries] of Object.entries(map)) {
    if (!isChain(chain) || !entries || entries.length === 0) continue
    const base = baseAssetsMap[chain]?.assets ?? []
    const normalized = entries.map(entry => ({
      ...entry,
      location: canonicalizeLocation(entry.location)
    }))
    for (const entry of normalized) {
      if (!isValidDecimals(entry.decimals)) {
        throw new CustomAssetInvalidError(
          `Custom asset '${entry.symbol}' on chain '${chain}' has invalid decimals: ${String(entry.decimals)}. Expected an integer between 0 and ${MAX_ASSET_DECIMALS}.`
        )
      }
      if (entry.forceOverride) continue
      const clash = base.find(a => deepEqual(canonicalizeLocation(a.location), entry.location))
      if (clash) {
        throw new CustomAssetConflictError(
          `Custom asset '${entry.symbol}' on chain '${chain}' collides on location with registry asset '${clash.symbol}'. Set 'forceOverride: true' to replace it.`
        )
      }
    }
    result[chain] = normalized
  }
  return result
}

export const mergeCustomAssets = (
  base: readonly TAssetInfo[],
  overlay: readonly TAssetInfo[] | undefined
): TAssetInfo[] => {
  if (!overlay || overlay.length === 0) return [...base]
  const kept = base.filter(b => !overlay.some(o => deepEqual(o.location, b.location)))
  return [...kept, ...overlay]
}

export const isCustomAsset = (
  chain: TChain,
  asset: TAssetInfo,
  ctx?: Pick<TCustomCtx, 'customAssets'>
): boolean => {
  const overlay = ctx?.customAssets?.[chain]
  if (!overlay || overlay.length === 0) return false
  return overlay.some(a => deepEqual(a.location, asset.location))
}
