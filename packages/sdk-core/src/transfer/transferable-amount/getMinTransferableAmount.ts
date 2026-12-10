import type { TCurrencyInputWithAmount, TSingleCurrencyInputWithAmount } from '@paraspell/assets'
import { isAssetEqual } from '@paraspell/assets'

import { getAssetBalanceInternal } from '../../balance'
import { EXECUTE_FEE_PADDING, MIN_FEE } from '../../constants'
import { AmountTooLowError } from '../../errors'
import type { TGetMinTransferableAmountOptions, TPerAssetResult } from '../../types'
import { padValueBy, validateAddress } from '../../utils'
import { dryRunInternal } from '../dry-run'
import { getXcmFee as getXcmFeeInternal } from '../fees'
import { FEE_PADDING } from '../type-and-then/computeFees'
import {
  resolveCurrency,
  resolveFeeAsset,
  supportsFeeAssetPayment,
  usesOriginFeeAsset
} from '../utils'

const toSelectors = (currency: TCurrencyInputWithAmount): TSingleCurrencyInputWithAmount[] =>
  Array.isArray(currency) ? currency : [currency]

export const getMinTransferableAmountInternal = async <
  TApi,
  TRes,
  TSigner,
  TCurrency extends TCurrencyInputWithAmount,
  TCustomChain extends string = never
>({
  api,
  origin,
  sender,
  recipient,
  destination,
  currency,
  feeAsset,
  buildTx,
  builder,
  version
}: TGetMinTransferableAmountOptions<TApi, TRes, TSigner, TCustomChain, TCurrency>): Promise<
  TPerAssetResult<TCurrency, bigint>
> => {
  validateAddress(api, sender, origin, false)

  const resolvedFeeAsset = feeAsset
    ? resolveFeeAsset(api, feeAsset, origin, destination, currency)
    : undefined

  const { assets } = resolveCurrency(api, currency, resolvedFeeAsset, origin, destination)

  const isMulti = Array.isArray(currency)
  const selectors = toSelectors(currency)

  const toResult = (values: bigint[]) =>
    (isMulti ? values : values[0]) as TPerAssetResult<TCurrency, bigint>

  const destApi = api.clone()
  await destApi.init(destination)

  const result = await getXcmFeeInternal({
    api,
    origin,
    destination,
    buildTx,
    sender,
    recipient,
    currency: isMulti ? selectors : { ...selectors[0], amount: assets[0].amount },
    feeAsset,
    version,
    disableFallback: false
  })

  const minAmounts = await Promise.all(
    assets.map(async (asset, index) => {
      const destAsset = api.findAssetOnDestOrThrow(origin, destination, selectors[index])

      const destBalance = await getAssetBalanceInternal({
        api: destApi,
        address: recipient,
        chain: destination,
        asset: destAsset
      })

      const destEd = BigInt(destAsset.existentialDeposit)

      const isOriginFeeAsset = usesOriginFeeAsset(
        api,
        origin,
        currency,
        asset,
        resolvedFeeAsset,
        result.origin.asset
      )

      const originFee = isOriginFeeAsset ? result.origin.fee : 0n

      const originChainAsset = { chain: origin, asset }

      const hopFeeTotal = result.hops.reduce(
        (acc, { chain, result: { asset: hopAsset, fee } }) =>
          api.isAssetXcEqual(originChainAsset, { chain, asset: hopAsset }) ? acc + fee : acc,
        0n
      )

      const destinationFee =
        result.destination &&
        api.isAssetXcEqual(originChainAsset, {
          chain: destination,
          asset: result.destination.asset
        })
          ? result.destination.fee
          : 0n

      const edComponent = destBalance === 0n ? destEd : 0n

      // Paying the fee with the very asset that is being transferred makes the transfer use
      // the `execute` builder. That builder pads every fee it resolves by EXECUTE_FEE_PADDING
      // and then subtracts the padded origin and reserve fees from the transferred amount, so
      // the minimum has to cover the padded fees instead of the raw ones. Adding the raw fees
      // produces an amount the builder cannot build - the amount inside the XCM turns negative
      // and the codec rejects it.
      const paysFeeWithTransferredAsset =
        !isMulti &&
        !!resolvedFeeAsset &&
        supportsFeeAssetPayment(origin) &&
        isAssetEqual(asset, resolvedFeeAsset) &&
        !isAssetEqual(asset, api.findNativeAssetInfoOrThrow(origin))

      if (paysFeeWithTransferredAsset) {
        const reserveFee = result.hops.at(0)?.result.fee ?? MIN_FEE
        return (
          padValueBy(result.origin.fee, EXECUTE_FEE_PADDING) +
          padValueBy(reserveFee, EXECUTE_FEE_PADDING) +
          destinationFee +
          edComponent +
          1n
        )
      }

      return hopFeeTotal + destinationFee + originFee + edComponent + 1n
    })
  )

  const buildMinCurrency = (amounts: bigint[]): TCurrencyInputWithAmount =>
    isMulti
      ? selectors.map((item, index) => ({ ...item, amount: amounts[index] }))
      : { ...selectors[0], amount: amounts[0] }

  const createTx = async (amounts: bigint[]) => {
    const { tx } = await builder.currency(buildMinCurrency(amounts))['buildInternal']()
    return tx
  }

  let amounts = minAmounts

  let tx
  try {
    tx = await createTx(amounts)
  } catch (e) {
    if (!(e instanceof AmountTooLowError)) throw e
    amounts = amounts.map(amount => padValueBy(amount, FEE_PADDING))
    try {
      tx = await createTx(amounts)
    } catch {
      return toResult(amounts.map(() => 0n))
    }
  }

  const dryRunResult = await dryRunInternal({
    api,
    tx,
    origin,
    destination,
    sender,
    version,
    currency: buildMinCurrency(amounts),
    feeAsset
  })

  if (!dryRunResult.success) {
    return toResult(amounts.map(() => 0n))
  }

  return toResult(amounts)
}

export const getMinTransferableAmount = async <
  TApi,
  TRes,
  TSigner,
  TCurrency extends TCurrencyInputWithAmount,
  TCustomChain extends string = never
>(
  options: TGetMinTransferableAmountOptions<TApi, TRes, TSigner, TCustomChain, TCurrency>
): Promise<TPerAssetResult<TCurrency, bigint>> => {
  const { api } = options
  api.disconnectAllowed = false
  try {
    return await getMinTransferableAmountInternal(options)
  } finally {
    api.disconnectAllowed = true
    await api.disconnect()
  }
}
