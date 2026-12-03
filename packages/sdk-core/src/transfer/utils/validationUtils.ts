import {
  InvalidCurrencyError,
  isSymbolSpecifier,
  type TAssetInfo,
  type TAssetWithFee,
  type TCurrencyInput
} from '@paraspell/assets'
import {
  ETHEREUM_BRIDGE_ORIGINS,
  isBridge,
  isExternalChain,
  isRelayChain,
  isTLocation,
  type TSubstrateChain
} from '@paraspell/sdk-common'
import { isHex } from 'viem'

import type { PolkadotApi } from '../../api'
import { ScenarioNotSupportedError, UnsupportedOperationError, ValidationError } from '../../errors'
import type { TDestination, TSubstrateTransferOptions } from '../../types'
import { compareAddresses, getChain } from '../../utils'
import { getFeeAssetInfo } from '../../utils/transfer/getFeeAssetInfo'

export const validateCurrency = (currency: TCurrencyInput, feeAsset?: TCurrencyInput) => {
  if (currency === null || typeof currency !== 'object') {
    throw new InvalidCurrencyError(
      'Currency must be an object or an array of assets. Currency cannot be undefined or a primitive value.'
    )
  }

  if (Array.isArray(currency)) {
    if (currency.length === 0) {
      throw new InvalidCurrencyError('Overridden assets cannot be empty')
    }

    if (currency.length === 1) {
      throw new InvalidCurrencyError('Please provide more than one asset')
    }

    if (!feeAsset) {
      throw new InvalidCurrencyError(
        'Overridden assets cannot be used without specifying fee asset'
      )
    }
  }
}

export const validateFeeAssetSupport = (
  assetInfo: TAssetInfo,
  feeAsset: TAssetInfo | undefined,
  overriddenAsset: TAssetWithFee[] | undefined,
  method: string
) => {
  if (getFeeAssetInfo(assetInfo, feeAsset) && !overriddenAsset) {
    throw new ScenarioNotSupportedError(`Fee asset cannot be used with ${method}`)
  }
}

export const validateDestination = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  origin: TSubstrateChain | TCustomChain,
  destination: TDestination,
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>
) => {
  if (
    isRelayChain(origin) &&
    !isTLocation(destination) &&
    isRelayChain(destination) &&
    origin !== destination
  ) {
    throw new ScenarioNotSupportedError(
      'Direct relay chain to relay chain transfers are not supported. Please use Polkadot <-> Kusama bridge through AssetHub.'
    )
  }

  if (
    typeof destination === 'string' &&
    isExternalChain(destination) &&
    !ETHEREUM_BRIDGE_ORIGINS.some(o => o === origin)
  ) {
    throw new ScenarioNotSupportedError(
      `Transfers to Ethereum are only supported from: ${ETHEREUM_BRIDGE_ORIGINS.join(', ')}`
    )
  }

  const isLocationDestination = typeof destination === 'object'
  const isBridgeTransfer = !isTLocation(destination) && isBridge(origin, destination)

  if (!isLocationDestination) {
    const originRelayChainSymbol = api.getRelayChainSymbol(origin)
    const destinationRelayChainSymbol = api.getRelayChainSymbol(destination)
    if (!isBridgeTransfer && originRelayChainSymbol !== destinationRelayChainSymbol) {
      throw new ScenarioNotSupportedError(
        'Origin and destination must share the same relay chain unless using a bridge.'
      )
    }
  }

  if (isRelayChain(origin) && typeof destination === 'string' && !isExternalChain(destination)) {
    const chain = getChain(destination)
    if (!chain.isRelayToParaEnabled()) {
      throw new ScenarioNotSupportedError({ chain: destination, scenario: 'RelayToPara' })
    }
  }
}

export const validateAssetSpecifiers = (assetCheckEnabled: boolean, currency: TCurrencyInput) => {
  if (!assetCheckEnabled && 'symbol' in currency && isSymbolSpecifier(currency.symbol)) {
    throw new InvalidCurrencyError(
      'Symbol specifier is not supported when asset check is disabled. Please use normal symbol instead.'
    )
  }

  if (!assetCheckEnabled && 'id' in currency) {
    throw new InvalidCurrencyError(
      'Asset ID is not supported when asset check is disabled. Please use normal symbol instead'
    )
  }
}

export const validateTransact = <TApi, TRes, TSigner, TCustomChain extends string = never>({
  api,
  from,
  to,
  sender,
  recipient: address,
  currency,
  transactOptions
}: TSubstrateTransferOptions<TApi, TRes, TSigner, TCustomChain>) => {
  const call = transactOptions?.call

  if (!call) return

  if (from === to) {
    throw new UnsupportedOperationError('Cannot use transact options with local transfers.')
  }

  if (Array.isArray(currency)) {
    throw new UnsupportedOperationError('Cannot use transact options with multiple currencies.')
  }

  if (typeof call === 'string' && !isHex(call)) {
    throw new ValidationError('Transact call hex must be a valid hex string.')
  }

  if (api.isChainEvm(from) || (typeof to === 'string' && api.isChainEvm(to))) {
    throw new UnsupportedOperationError(
      'Transact option is only supported for Substrate to Substrate scenarios.'
    )
  }

  if (typeof address === 'string' && sender && !compareAddresses(api, address, sender)) {
    throw new ValidationError(
      'Sender address must match the destination address for transact to work.'
    )
  }
}
