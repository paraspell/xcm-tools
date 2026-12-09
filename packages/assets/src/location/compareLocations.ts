import type { TAssetInfo } from '../types'

/**
 * Removes quotes around comma‑separated numbers inside a stringified location.
 * This is used to make a best‑effort comparison between a raw location string
 * (which may contain numbers as strings) and the parsed `TAssetInfo.location`.
 */
const sanitizeLocation = (location: string): string =>
  location.replace(/"(\d+),(\d+)"/g, '"$1$2"')

// JSON.stringify throws when it encounters a bigint. The replacer converts any
// bigint values to their string representation so that the location can be
// safely stringified and compared.
const bigintReplacer = (_key: string, value: unknown) =>
  typeof value === 'bigint' ? value.toString() : value

export const compareLocations = (input: string, asset: TAssetInfo): boolean => {
  const sanitizedInput = sanitizeLocation(input)

  // Safely stringify the asset location, handling possible bigint junctions.
  const assetMLStr = JSON.stringify(asset.location, bigintReplacer)

  const sanitizedAssetMLStr = sanitizeLocation(assetMLStr)

  return (
    // Compare sanitized input with sanitized asset values
    sanitizedInput === sanitizedAssetMLStr ||
    // Compare original input with sanitized asset values
    input === sanitizedAssetMLStr ||
    // Compare original input with original asset values
    input === assetMLStr ||
    // Compare sanitized input with original asset values
    sanitizedInput === assetMLStr
  )
}
