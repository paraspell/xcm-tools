import type { TChain } from '@paraspell/sdk-common'

import type { TAssetInfo, TCurrencyInput, TCustomCtx } from '../../types'
import { getNativeAssetsImpl, getOtherAssetsImpl } from '../assets'
import { findAssetInfoById } from './findAssetInfoById'
import { findAssetInfoByLoc } from './findAssetInfoByLoc'
import { findAssetInfoBySymbol } from './findAssetInfoBySymbol'

export const findAssetInfoImpl = <TCustomChain extends string = never>(
  chain: TChain | TCustomChain,
  currency: TCurrencyInput,
  destination?: TChain | TCustomChain | null,
  ctx?: TCustomCtx
): TAssetInfo | null => {
  if (Array.isArray(currency)) {
    return null
  }

  // Guard the property lookups below: currency reaches this function from untyped
  // callers (JS, `req.body`), and `'location' in null` throws a raw TypeError.
  if (currency === null || typeof currency !== 'object') {
    return null
  }

  const otherAssets = getOtherAssetsImpl(chain, ctx)
  const nativeAssets = getNativeAssetsImpl(chain, ctx)

  const assets = [...nativeAssets, ...otherAssets]

  let asset: TAssetInfo | undefined
  if ('location' in currency) {
    asset = findAssetInfoByLoc(assets, currency.location)
  } else if ('symbol' in currency) {
    asset = findAssetInfoBySymbol(
      otherAssets,
      nativeAssets,
      currency.symbol,
      destination ?? undefined
    )
  } else if ('id' in currency) {
    asset = findAssetInfoById(assets, currency.id)
  }

  return asset ?? null
}

export const findAssetInfo = (
  chain: TChain,
  currency: TCurrencyInput,
  destination?: TChain | null
): TAssetInfo | null => findAssetInfoImpl(chain, currency, destination)
