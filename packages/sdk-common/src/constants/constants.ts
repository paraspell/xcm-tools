/**
 * Supported Polkadot / Kusama / Westend / Paseo parachains.
 */
export const PARACHAINS = [
  // Polkadot chains
  'AssetHubPolkadot',
  'Acala',
  'Ajuna',
  'Astar',
  'BifrostPolkadot',
  'BridgeHubPolkadot',
  'Darwinia',
  'EnergyWebX',
  'Hydration',
  'Heima',
  'Jamton',
  'CoretimePolkadot',
  'Collectives',
  'NeuroWeb',
  'Pendulum',
  'Mythos',
  'Peaq',
  'PeoplePolkadot',
  'Unique',
  'Xode',
  // Kusama chains
  'AssetHubKusama',
  'BridgeHubKusama',
  'Karura',
  'CoretimeKusama',
  'Encointer',
  'Basilisk',
  'BifrostKusama',
  'Curio',
  'RobonomicsPolkadot',
  'PeopleKusama',
  'Shiden',
  // Westend testnet chains
  'AssetHubWestend',
  'BridgeHubWestend',
  'CollectivesWestend',
  'CoretimeWestend',
  'Penpal',
  'PeopleWestend',
  // Paseo testnet chains
  'AssetHubPaseo',
  'EnergyWebXPaseo',
  'HeimaPaseo',
  'HydrationPaseo',
  'PeoplePaseo',
  'Shibuya'
] as const

/**
 * Relaychains.
 */
export const RELAYCHAINS = ['Polkadot', 'Kusama', 'Westend', 'Paseo'] as const

/**
 * All Substrate chains (parachains + relaychains).
 */
export const SUBSTRATE_CHAINS = [...PARACHAINS, ...RELAYCHAINS] as const

/**
 * External chains (non-Substrate/Polkadot ecosystem chains).
 */
export const EXTERNAL_CHAINS = ['Ethereum', 'EthereumTestnet'] as const

export const ETH_MAINNET_PARA_ID = 1
export const ETH_MAINNET_CHAIN_ID = BigInt(ETH_MAINNET_PARA_ID)

export const ETH_TESTNET_PARA_ID = 11155111
export const ETH_TESTNET_CHAIN_ID = BigInt(ETH_TESTNET_PARA_ID)

/**
 * Default SS58 address prefix.
 */
export const DEFAULT_SS58_PREFIX = 42

/**
 * All supported chains.
 */
export const CHAINS = [...PARACHAINS, ...RELAYCHAINS, ...EXTERNAL_CHAINS] as const
