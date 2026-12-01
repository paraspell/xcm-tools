import { type TSubstrateChain } from '@paraspell/sdk-common'

import type { PolkadotApi } from '../../../api'
import type { TSerializedExtrinsics, TWeight, TXcmVersioned } from '../../../types'

export const createExecuteCall = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
  chain: TSubstrateChain | TCustomChain,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  xcm: TXcmVersioned<any>,
  maxWeight: TWeight
): TSerializedExtrinsics => {
  return {
    module: api.getXcmPallet(chain),
    method: 'execute',
    params: {
      message: xcm,
      max_weight: {
        ref_time: maxWeight.refTime,
        proof_size: maxWeight.proofSize
      }
    }
  }
}
