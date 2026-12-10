import type { TSubstrateChain } from '@paraspell/sdk-common'
import { Parents, type TLocation } from '@paraspell/sdk-common'

import type { TWeight } from '../types'

export const MIN_FEE = 1000n

// Percentage by which the `execute` transfer builder pads every fee it resolves
export const EXECUTE_FEE_PADDING = 40

export const DEFAULT_FEE_ASSET = 0

export const ETH_MAINNET_PARA_ID = 1
export const ETH_MAINNET_CHAIN_ID = BigInt(ETH_MAINNET_PARA_ID)

export const ETH_TESTNET_PARA_ID = 11155111
export const ETH_TESTNET_CHAIN_ID = BigInt(ETH_TESTNET_PARA_ID)

export const DEFAULT_FEE = 'Unlimited'

export const DOT_LOCATION: TLocation = {
  parents: Parents.ONE,
  interior: 'Here'
}

export const RELAY_LOCATION: TLocation = {
  parents: Parents.ONE,
  interior: { Here: null }
}

export const ASSET_HUB_EXECUTION_FEE = 2200000000n // 0.22 DOT

export const TX_CLIENT_TIMEOUT_MS = 20 * 60 * 1000 // 20 minutes
export const DRY_RUN_CLIENT_TIMEOUT_MS = 5 * 60 * 1000 // 5 minutes

// Client cache settings
export const DEFAULT_TTL_MS = 60_000 // 1 minute
export const MAX_CLIENTS = 100
export const EXTENSION_MS = 5 * 60_000 // 5 minutes

export const MAX_U64 = (1n << 64n) - 1n

export const MIN_WEIGHT: TWeight = { proofSize: 1n, refTime: 1n }
export const MAX_WEIGHT: TWeight = { proofSize: MAX_U64, refTime: MAX_U64 }

export const BYPASS_MINT_AMOUNT = '1000'
export const HIGH_BYPASS_MINT_AMOUNT = '10000'
export const HIGH_BYPASS_MINT_CHAINS: TSubstrateChain[] = ['Mythos']

export const MIN_AMOUNT = 2n
export const AMOUNT_ALL = 'ALL'

export const TRANSACT_ORIGINS = ['Native', 'SovereignAccount', 'Superuser', 'Xcm'] as const

export const ERR_LOCATION_DEST_NOT_SUPPORTED =
  'XCM Location destinations are not supported for specific transfer you are trying to create. In special cases such as xTokens pallet, try using address location instead (for both destination and address in same location set (eg. X2 - Parachain, Address). For further assistance please open issue in our repository.'

/**
 * Supported exchange chains
 */
export const EXCHANGE_CHAINS = [
  'AssetHubPolkadot',
  'AssetHubKusama',
  'AssetHubPaseo',
  'AssetHubWestend',
  'Hydration',
  'Karura',
  'Acala',
  'BifrostKusama',
  'BifrostPolkadot'
] as const satisfies readonly TSubstrateChain[]

export const DEFAULT_SWAP_SLIPPAGE = 1
