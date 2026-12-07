import type { TLocation } from '@paraspell/sdk-common'

const HEX_RE = /^0x[0-9a-fA-F]+$/

/**
 * Lowercases a `0x`-prefixed hex string and returns any other value unchanged.
 *
 * Ethereum addresses are case-insensitive, but wallets and explorers return the
 * EIP-55 checksummed (mixed-case) form while the registry stores lowercase.
 */
export const normalizeHexCase = <T>(value: T): T =>
  typeof value === 'string' && HEX_RE.test(value) ? (value.toLowerCase() as T) : value

const normalizeJunctionKeys = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalizeJunctionKeys)
  if (value === null || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [
      k,
      k === 'AccountKey20' && v !== null && typeof v === 'object'
        ? { ...v, key: normalizeHexCase((v as { key?: unknown }).key) }
        : normalizeJunctionKeys(v)
    ])
  )
}

/**
 * Returns a copy of the location with every `AccountKey20.key` lowercased, so
 * a checksummed address matches the lowercase one stored in the registry.
 * Used for comparison only; stored locations keep their original form.
 */
export const normalizeAccountKey20Case = (location: TLocation): TLocation =>
  normalizeJunctionKeys(location) as TLocation
