// Contains detailed structure of XCM call construction for AssetHubKusama Parachain

import type { TAssetInfo } from '@paraspell/assets'
import { isSymbolMatch } from '@paraspell/assets'
import { Version } from '@paraspell/sdk-common'

import type { PolkadotApi } from '../../api'
import { ScenarioNotSupportedError } from '../../errors'
import { transferPolkadotXcm } from '../../pallets/polkadotXcm'
import type { TTransferLocalOptions } from '../../types'
import { type IPolkadotXCMTransfer, type TPolkadotXCMTransferOptions } from '../../types'
import { handleExecuteTransfer } from '../../utils/transfer'
import { getSubstrateChainImpl } from '../getChainInstance'
import AssetHubPolkadot from './AssetHubPolkadot'

class AssetHubKusama<TApi, TRes, TSigner, TCustomChain extends string = never>
  extends AssetHubPolkadot<TApi, TRes, TSigner, TCustomChain>
  implements IPolkadotXCMTransfer<TApi, TRes, TSigner, TCustomChain>
{
  constructor() {
    super('AssetHubKusama', 'KusamaAssetHub', 'Kusama', Version.V5)
  }

  shouldUseExecuteTransfer(
    options: TPolkadotXCMTransferOptions<TApi, TRes, TSigner, TCustomChain>
  ): boolean {
    const { assetInfo, feeAssetInfo } = options

    // Mirror AssetHubPolkadot: use execute transfer when a fee asset is provided
    // and the asset is not the native KSM. This routes through handleExecuteTransfer
    // so that assertFeeAssetTeleportable rejects non-teleportable fee assets
    // (e.g. USDt on Kusama) instead of silently building an invalid Teleport.
    if (!feeAssetInfo) return false
    if (isSymbolMatch(assetInfo.symbol, 'KSM')) return false

    return super.shouldUseExecuteTransfer(options)
  }

  transferPolkadotXCM(
    input: TPolkadotXCMTransferOptions<TApi, TRes, TSigner, TCustomChain>
  ): Promise<TRes> {
    const { assetInfo: asset, scenario, destination } = input

    if (
      scenario === 'ParaToPara' &&
      asset.symbol === 'DOT' &&
      asset.assetId === undefined &&
      destination !== 'Curio'
    ) {
      throw new ScenarioNotSupportedError(
        'Bridged DOT cannot currently be transfered from AssetHubKusama, if you are sending different DOT asset, please specify {id: <DOTID>}.'
      )
    }

    if (this.shouldUseExecuteTransfer(input)) {
      return this.api.deserializeExtrinsics(handleExecuteTransfer(input))
    }

    return transferPolkadotXcm(input)
  }

  transferLocalNonNativeAsset(
    options: TTransferLocalOptions<TApi, TRes, TSigner, TCustomChain>
  ): TRes {
    return getSubstrateChainImpl<TApi, TRes, TSigner, TCustomChain>(
      'AssetHubPolkadot'
    ).transferLocalNonNativeAsset(options)
  }

  getBalanceForeign(
    api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
    address: string,
    asset: TAssetInfo
  ): Promise<bigint> {
    return getSubstrateChainImpl<TApi, TRes, TSigner, TCustomChain>(
      'AssetHubPolkadot'
    ).getBalanceForeign(api, address, asset)
  }
}

export default AssetHubKusama
