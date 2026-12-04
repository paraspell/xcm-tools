import type { TChain, TRelaychain, TSubstrateChain } from '@paraspell/sdk-common'
import {
  deepEqual,
  flattenJunctions,
  getJunctionValue,
  hasJunction,
  isExternalChain,
  isRelayChain,
  Parents,
  RELAYCHAINS,
  type TJunctions,
  type TLocation
} from '@paraspell/sdk-common'

import type { PolkadotApi } from '../../api'
import { getParaId, getParaIdImpl } from '../../chains/config'
import { ETH_MAINNET_CHAIN_ID, ETH_TESTNET_CHAIN_ID, RELAY_LOCATION } from '../../constants'
import { getRelayChainOf, getRelayChainOfImpl } from '../chain'

/**
 * Consensus key and `chainId` an external chain expects inside a
 * `GlobalConsensus` junction. Both Ethereum networks share the `Ethereum`
 * consensus key, so the `chainId` is what tells mainnet and Sepolia apart.
 */
const getExternalConsensus = (chain: TChain): { consensus: string; chainId: bigint } | undefined => {
  if (chain === 'Ethereum') return { consensus: 'ethereum', chainId: ETH_MAINNET_CHAIN_ID }
  if (chain === 'EthereumTestnet') {
    return { consensus: 'ethereum', chainId: ETH_TESTNET_CHAIN_ID }
  }
  return undefined
}

/**
 * Reads the `chainId` carried by a `GlobalConsensus` entry, if the entry
 * describes a chain rather than a bare consensus system.
 */
const getConsensusChainId = (consensus: Record<string, unknown> | undefined): bigint | undefined => {
  const entry = consensus ? Object.values(consensus)[0] : undefined
  if (!entry || typeof entry !== 'object') return undefined
  const chainId = (entry as { chainId?: unknown }).chainId
  if (typeof chainId === 'number') return BigInt(chainId)
  if (typeof chainId === 'bigint') return chainId
  if (typeof chainId === 'string' && chainId !== '') {
    try {
      return BigInt(chainId)
    } catch {
      return undefined
    }
  }
  return undefined
}

/**
 * This function localizes a location by removing the `Parachain` junction
 * if it exists. The `parents` field is set to `0` either if a `Parachain` was removed
 * or if the resulting interior is `'Here'` and the chain is a relay chain.
 *
 * @param chain - The current chain
 * @param location - The location to localize
 * @returns The localized location
 */
const localizeLocationInner = <TCustomChain extends string = never>(
  chain: TChain | TCustomChain,
  location: TLocation,
  origin: TChain | TCustomChain | undefined,
  resolveRelay: (chain: TSubstrateChain | TCustomChain) => TRelaychain,
  resolveParaId: (chain: TChain | TCustomChain) => number
): TLocation => {
  const targetRelay = isExternalChain(chain) ? undefined : resolveRelay(chain).toLowerCase()

  const originRelay =
    origin && !isExternalChain(origin) ? resolveRelay(origin).toLowerCase() : undefined

  const locationConsensus = getJunctionValue<Record<string, unknown> | undefined>(
    location,
    'GlobalConsensus'
  )
  const locationRelay = locationConsensus
    ? Object.keys(locationConsensus)[0]?.toLowerCase()
    : undefined

  const ecosystemDiffers = targetRelay && originRelay && originRelay !== targetRelay

  const junctions = location.interior === 'Here' ? [] : flattenJunctions(location.interior)
  const junctionCount = junctions.length

  const isLocationOnTargetRelay = targetRelay !== undefined && locationRelay === targetRelay

  // Check if target is an external chain and location's GlobalConsensus matches it.
  // Chains that share one consensus key (Ethereum mainnet and Sepolia) are told
  // apart by the `chainId` the junction carries.
  const externalConsensus = isExternalChain(chain) ? getExternalConsensus(chain) : undefined
  const locationConsensusChainId = getConsensusChainId(locationConsensus)
  const isLocationOnTargetExternal =
    externalConsensus !== undefined &&
    locationRelay === externalConsensus.consensus &&
    (locationConsensusChainId === undefined ||
      locationConsensusChainId === externalConsensus.chainId)

  const isConsensusAnchored = junctions.findIndex(junction => 'GlobalConsensus' in junction) === 0

  if (
    locationRelay &&
    targetRelay &&
    locationRelay !== targetRelay &&
    (!origin || (!ecosystemDiffers && isConsensusAnchored))
  ) {
    return location
  }

  if (
    origin &&
    ecosystemDiffers &&
    location.parents === Parents.TWO &&
    deepEqual(getJunctionValue(location, 'GlobalConsensus'), { [targetRelay]: null }) &&
    junctionCount === 1
  ) {
    return RELAY_LOCATION
  }

  let newInterior: TJunctions = location.interior === 'Here' ? { Here: null } : location.interior
  let parachainRemoved = false

  if (location.interior !== 'Here') {
    const paraId = resolveParaId(chain)

    const filteredJunctions = junctions.filter(junction => {
      if (
        'GlobalConsensus' in junction &&
        (isLocationOnTargetRelay || isLocationOnTargetExternal)
      ) {
        return false
      }

      if ('Parachain' in junction && (!ecosystemDiffers || isLocationOnTargetRelay)) {
        const paraJunctionId = getJunctionValue<number>(location, 'Parachain')
        if (paraJunctionId === paraId) {
          parachainRemoved = true
          return false
        }
      }
      return true
    })

    if (filteredJunctions.length === 0) {
      newInterior = { Here: null }
    } else {
      newInterior = { [`X${filteredJunctions.length}`]: filteredJunctions }
    }
  }

  const isOriginRelayHere = deepEqual(location, RELAY_LOCATION)

  const hasGlobalConsensus = hasJunction(location, 'GlobalConsensus')

  if (
    origin &&
    isExternalChain(chain) &&
    originRelay !== undefined &&
    isOriginRelayHere &&
    !hasGlobalConsensus
  ) {
    return {
      parents: Parents.ONE,
      interior: {
        X1: [{ GlobalConsensus: { [originRelay]: null } }]
      }
    }
  }

  if (
    isExternalChain(chain) &&
    location.parents === Parents.TWO &&
    RELAYCHAINS.some(relay =>
      deepEqual(getJunctionValue(location, 'GlobalConsensus'), { [relay.toLowerCase()]: null })
    )
  ) {
    return {
      ...location,
      parents: Parents.ONE
    }
  }

  if (origin && ecosystemDiffers && isOriginRelayHere && !hasGlobalConsensus) {
    return {
      parents: Parents.TWO,
      interior: {
        X1: [{ GlobalConsensus: { [originRelay]: null } }]
      }
    }
  }

  if (origin && ecosystemDiffers && newInterior.Here === undefined && !hasGlobalConsensus) {
    const junctions = flattenJunctions(newInterior)

    const updatedJunctions = [{ GlobalConsensus: { [originRelay]: null } }, ...junctions]

    return {
      parents: Parents.TWO,
      interior: {
        [`X${updatedJunctions.length}`]: updatedJunctions
      }
    }
  }

  const shouldSetParentsToZero =
    parachainRemoved ||
    (newInterior.Here !== undefined && isRelayChain(chain)) ||
    isLocationOnTargetExternal

  return {
    parents: shouldSetParentsToZero ? Parents.ZERO : location.parents,
    interior: newInterior
  }
}

export const localizeLocation = (chain: TChain, location: TLocation, origin?: TChain): TLocation =>
  localizeLocationInner<never>(
    chain,
    location,
    origin,
    c => getRelayChainOf(c),
    c => getParaId(c)
  )

export const localizeLocationImpl = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
  chain: TChain | TCustomChain,
  location: TLocation,
  origin?: TChain | TCustomChain
): TLocation =>
  localizeLocationInner(
    chain,
    location,
    origin,
    c => getRelayChainOfImpl(api, c),
    c => getParaIdImpl(c, api._customCtx)
  )
