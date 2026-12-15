import {
  createEthereumJunction,
  isExternalChain,
  type TChain,
  type TJunctionGlobalConsensus
} from '@paraspell/sdk-common'

import type { PolkadotApi } from '../../api'

export const getEthereumJunction = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
  chain: TChain | TCustomChain,
  useBigInt = true
): TJunctionGlobalConsensus => {
  const relayChain = isExternalChain(chain) ? undefined : api.getRelayChainOf(chain)
  const isTestnet = relayChain === 'Westend' || relayChain === 'Paseo'
  return createEthereumJunction(isTestnet ? 'EthereumTestnet' : 'Ethereum', useBigInt)
}
