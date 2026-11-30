import { isAssetEqual, type TAssetInfo } from '@paraspell/assets'

import { ScenarioNotSupportedError } from '../../errors'
import type {
  TGetXcmFeeResult,
  TTxFactory,
  TTypeAndThenCallContext,
  TTypeAndThenFees
} from '../../types'
import { assertAddressIsString, assertSender, padValueBy } from '../../utils'
import { getXcmFeeInternal } from '../fees'

export const FEE_PADDING = 30

const resolveFeeAsset = <TApi, TRes, TSigner, TCustomChain extends string = never>({
  assetInfo,
  feeAssetInfo,
  isRelayAsset,
  systemAsset,
  options: { overriddenAsset }
}: TTypeAndThenCallContext<TApi, TRes, TSigner, TCustomChain>) =>
  isRelayAsset || overriddenAsset ? assetInfo : (feeAssetInfo ?? systemAsset)

const sumHopFees = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  result: TGetXcmFeeResult<false, TCustomChain>,
  feeAsset: TAssetInfo
): bigint =>
  result.hops.reduce((acc, hop) => {
    // only add if asset is equal
    return isAssetEqual(hop.result.asset, feeAsset) ? acc + hop.result.fee : acc
  }, 0n)

export const computeAllFees = async <TApi, TRes, TSigner, TCustomChain extends string = never>(
  context: TTypeAndThenCallContext<TApi, TRes, TSigner, TCustomChain>,
  buildTx: TTxFactory<TRes>
): Promise<TTypeAndThenFees | null> => {
  const {
    origin,
    dest,
    feeAssetInfo,
    edDeposit,
    options: { sender, recipient, currency, feeCurrency, version, overriddenAsset }
  } = context

  assertSender(sender)
  assertAddressIsString(recipient)

  if (!origin.api.hasDryRunSupport(context.origin.chain)) {
    if (feeAssetInfo || overriddenAsset) {
      throw new ScenarioNotSupportedError(
        `Fee asset cannot be used on ${origin.chain} because it does not support dry run.`
      )
    }
    return null
  }

  const result = await getXcmFeeInternal({
    api: origin.api,
    buildTx,
    origin: origin.chain,
    destination: dest.chain,
    sender,
    recipient,
    version,
    currency,
    feeAsset: feeCurrency,
    disableFallback: false,
    skipReverseFeeCalculation: true,
    skipEdDeposit: true
  })

  const feeAsset = resolveFeeAsset(context)
  const hopFees = sumHopFees(result, feeAsset)

  // The destination fee is not guaranteed to be denominated in the fee asset:
  // the getXcmFee fallback branches force it to the destination native asset.
  // Adding it to hopFees would spend mixed-denomination units as fee-asset units.
  const destFee = isAssetEqual(result.destination.asset, feeAsset) ? result.destination.fee : 0n

  return {
    hopFees: padValueBy(hopFees, FEE_PADDING),
    destFee: padValueBy(destFee, FEE_PADDING) + (edDeposit ?? 0n)
  }
}
