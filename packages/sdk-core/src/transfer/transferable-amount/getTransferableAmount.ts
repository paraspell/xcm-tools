import type {
  TAssetInfo,
  TCurrencyCore,
  TCurrencyInputWithAmount,
  TSingleCurrencyInputWithAmount,
  WithComplexAmount,
  WithOptionalAmount
} from '@paraspell/assets'
import { isAssetEqual } from '@paraspell/assets'
import { replaceBigInt } from '@paraspell/sdk-common'

import { getAssetBalanceInternal } from '../../balance'
import { UnableToComputeError } from '../../errors'
import type { TGetTransferableAmountOptions, TPerAssetResult, TTxFactory } from '../../types'
import { abstractDecimals, formatUnits, validateAddress } from '../../utils'
import { getOriginXcmFee } from '../fees'
import { resolveCurrency, resolveFeeAsset } from '../utils'

const getOriginFeeOrThrow = async <TApi, TRes, TSigner, TCustomChain extends string = never>(
  {
    api,
    buildTx,
    origin: chain,
    sender,
    feeAsset,
    version,
    currency
  }: TGetTransferableAmountOptions<TApi, TRes, TSigner, TCustomChain, TCurrencyInputWithAmount>,
  feeCurrency: TCurrencyInputWithAmount
) => {
  const result = await getOriginXcmFee({
    api,
    buildTx,
    origin: chain,
    destination: chain,
    sender,
    feeAsset,
    version,
    currency: feeCurrency,
    disableFallback: false
  })

  if (result.fee === undefined) {
    throw new UnableToComputeError(
      `Cannot get origin xcm fee for currency ${JSON.stringify(currency, replaceBigInt)} on chain ${chain}.`
    )
  }

  return result
}

const overrideBuildTxAmount =
  <TRes>(buildTx: TTxFactory<TRes>, amount: bigint, decimals: number): TTxFactory<TRes> =>
  (overrideAmount, relative, isDryRunBypass) =>
    overrideAmount === undefined
      ? buildTx(formatUnits(amount, decimals), false, isDryRunBypass)
      : buildTx(overrideAmount, relative, isDryRunBypass)

const computeTransferableAmount = (
  balance: bigint,
  asset: TAssetInfo,
  fee: bigint,
  reserveEd = true
): bigint => {
  const ed = reserveEd ? BigInt(asset.existentialDeposit) : 0n
  const transferable = balance - ed - fee

  return transferable > 0n ? transferable : 0n
}

const getTransferableAmountForAsset = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never
>(
  options: TGetTransferableAmountOptions<
    TApi,
    TRes,
    TSigner,
    TCustomChain,
    TSingleCurrencyInputWithAmount
  >,
  resolvedFeeAsset: WithOptionalAmount<TAssetInfo> | undefined
): Promise<bigint> => {
  const { api, sender, origin: chain, currency, buildTx } = options

  const asset = api.findAssetInfoOrThrow(chain, currency)

  const amount = abstractDecimals(currency.amount, asset.decimals, api)

  const nativeAssetInfo = api.findNativeAssetInfoOrThrow(chain)
  const isNativeAsset = isAssetEqual(nativeAssetInfo, asset)

  const mayPayOriginInSendingAsset =
    isNativeAsset || (resolvedFeeAsset && isAssetEqual(resolvedFeeAsset, asset))

  const balance = await getAssetBalanceInternal({ api, address: sender, chain, asset })
  const estimateWithBalance = isNativeAsset && balance > amount

  const originFee = mayPayOriginInSendingAsset
    ? await getOriginFeeOrThrow(
        estimateWithBalance
          ? { ...options, buildTx: overrideBuildTxAmount(buildTx, balance, asset.decimals) }
          : options,
        { ...currency, amount: estimateWithBalance ? balance : amount }
      )
    : undefined

  const isFeePaidInAsset = originFee !== undefined && isAssetEqual(originFee.asset, asset)
  const fee = isFeePaidInAsset ? originFee.fee : 0n

  // Native balances come from SystemPallet.getBalance, which already returns the
  // spendable balance (free - max(frozen - reserved, ED)), so the ED must never be
  // subtracted again for native assets, regardless of which asset pays the fee.
  return computeTransferableAmount(balance, asset, fee, !isNativeAsset)
}

const getTransferableAmountForAssets = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never
>(
  options: TGetTransferableAmountOptions<
    TApi,
    TRes,
    TSigner,
    TCustomChain,
    WithComplexAmount<TCurrencyCore>[]
  >,
  resolvedFeeAsset: WithOptionalAmount<TAssetInfo> | undefined
): Promise<bigint[]> => {
  const { api, sender, origin: chain, destination, currency } = options

  const { assets } = resolveCurrency(api, currency, resolvedFeeAsset, chain, destination)

  const originFee = await getOriginFeeOrThrow(options, currency)

  const nativeAssetInfo = api.findNativeAssetInfoOrThrow(chain)

  return Promise.all(
    assets.map(async asset =>
      computeTransferableAmount(
        await getAssetBalanceInternal({ api, address: sender, chain, asset }),
        asset,
        isAssetEqual(originFee.asset, asset) ? originFee.fee : 0n,
        // Native balances are already spendable (ED reserved by getBalance), so
        // never subtract the ED again for the native asset. See single-asset path.
        !isAssetEqual(nativeAssetInfo, asset)
      )
    )
  )
}

export const getTransferableAmountInternal = async <
  TApi,
  TRes,
  TSigner,
  TCurrency extends TCurrencyInputWithAmount,
  TCustomChain extends string = never
>(
  options: TGetTransferableAmountOptions<TApi, TRes, TSigner, TCustomChain, TCurrency>
): Promise<TPerAssetResult<TCurrency, bigint>> => {
  const { api, sender, origin: chain, destination, currency, feeAsset } = options

  validateAddress(api, sender, chain, false)

  const resolvedFeeAsset = feeAsset
    ? resolveFeeAsset(api, feeAsset, chain, destination, currency)
    : undefined

  return (
    Array.isArray(currency)
      ? getTransferableAmountForAssets({ ...options, currency }, resolvedFeeAsset)
      : getTransferableAmountForAsset({ ...options, currency }, resolvedFeeAsset)
  ) as Promise<TPerAssetResult<TCurrency, bigint>>
}

export const getTransferableAmount = async <
  TApi,
  TRes,
  TSigner,
  TCurrency extends TCurrencyInputWithAmount,
  TCustomChain extends string = never
>(
  options: TGetTransferableAmountOptions<TApi, TRes, TSigner, TCustomChain, TCurrency>
): Promise<TPerAssetResult<TCurrency, bigint>> => {
  const { api } = options
  api.disconnectAllowed = false
  try {
    return await getTransferableAmountInternal(options)
  } finally {
    api.disconnectAllowed = true
    await api.disconnect()
  }
}
