import { isAssetEqual, type TAssetInfo, type TAssetWithFee } from '@paraspell/assets'
import { Version } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import { RELAY_LOCATION } from '../../constants'
import { ScenarioNotSupportedError } from '../../errors'
import type { TTxFactory, TTypeAndThenCallContext, TXcmFeeDetail } from '../../types'
import { assertAddressIsString, assertSender, padValueBy } from '../../utils'
import { getXcmFeeInternal } from '../fees'
import { computeAllFees, FEE_PADDING } from './computeFees'

vi.mock('@paraspell/assets')

vi.mock('../../utils')
vi.mock('../fees')

describe('computeAllFees', () => {
  let buildTx: TTxFactory<unknown>

  const hasDryRunSupportMock = vi.fn().mockReturnValue(true)
  const api = {
    hasDryRunSupport: hasDryRunSupportMock
  } as unknown as PolkadotApi<unknown, unknown, unknown>

  const context = {
    origin: { api, chain: 'Polkadot' },
    dest: { api, chain: 'Acala' },
    reserve: { api, chain: 'Polkadot' },
    isSubBridge: false,
    assetInfo: {
      amount: 1_000_000_000n,
      symbol: 'DOT',
      decimals: 10,
      location: RELAY_LOCATION
    },
    isRelayAsset: false,
    options: {
      sender: 'sender',
      recipient: 'dest',
      version: Version.V5,
      currency: { amount: '1', location: RELAY_LOCATION },
      feeCurrency: undefined
    }
  } as TTypeAndThenCallContext<unknown, unknown, unknown>

  beforeEach(() => {
    vi.resetAllMocks()

    buildTx = vi.fn(() => Promise.resolve('tx'))

    vi.mocked(assertSender).mockImplementation(() => {})
    vi.mocked(assertAddressIsString).mockImplementation(() => {})
    hasDryRunSupportMock.mockReturnValue(true)
    vi.mocked(isAssetEqual).mockReturnValue(true)
    vi.mocked(padValueBy).mockImplementation(value => value)
  })

  it('returns null fees when dry run is not supported', async () => {
    hasDryRunSupportMock.mockReturnValue(false)

    const result = await computeAllFees(context, buildTx)

    expect(result).toEqual(null)

    expect(assertSender).toHaveBeenCalled()
    expect(assertAddressIsString).toHaveBeenCalled()
    expect(getXcmFeeInternal).not.toHaveBeenCalled()
    expect(padValueBy).not.toHaveBeenCalled()
  })

  it('throws when fee asset is used and dry run is not supported', async () => {
    hasDryRunSupportMock.mockReturnValue(false)

    const feeAssetInfo = {
      symbol: 'USDT',
      decimals: 6,
      existentialDeposit: '1000',
      location: { parents: 1, interior: { X1: { Parachain: 1000 } } }
    }

    await expect(computeAllFees({ ...context, feeAssetInfo }, buildTx)).rejects.toThrow(
      ScenarioNotSupportedError
    )
    expect(getXcmFeeInternal).not.toHaveBeenCalled()
  })

  it('throws when overridden assets are used and dry run is not supported', async () => {
    hasDryRunSupportMock.mockReturnValue(false)

    const overriddenAsset: TAssetWithFee[] = [
      { id: RELAY_LOCATION, fun: { Fungible: 1n }, isFeeAsset: true }
    ]

    await expect(
      computeAllFees({ ...context, options: { ...context.options, overriddenAsset } }, buildTx)
    ).rejects.toThrow(ScenarioNotSupportedError)
    expect(getXcmFeeInternal).not.toHaveBeenCalled()
  })

  it('returns computed fees when dry run is supported', async () => {
    const feeDetail: TXcmFeeDetail = {
      fee: 0n,
      feeType: 'dryRun',
      asset: context.assetInfo
    }

    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      success: true,
      origin: feeDetail,
      destination: { ...feeDetail, fee: 30n },
      hops: [
        { chain: 'AssetHubPolkadot', result: { ...feeDetail, fee: 10n } },
        { chain: 'Acala', result: { ...feeDetail, fee: 20n } }
      ]
    })

    const result = await computeAllFees(context, buildTx)

    expect(result).toEqual({ hopFees: 30n, destFee: 30n })

    expect(getXcmFeeInternal).toHaveBeenCalledWith(
      expect.objectContaining({
        api,
        buildTx,
        origin: context.origin.chain,
        destination: context.dest.chain,
        sender: context.options.sender,
        recipient: context.options.recipient,
        currency: context.options.currency,
        feeAsset: context.options.feeCurrency,
        disableFallback: false,
        skipReverseFeeCalculation: true
      })
    )
    expect(padValueBy).toHaveBeenNthCalledWith(1, 30n, FEE_PADDING)
    expect(padValueBy).toHaveBeenNthCalledWith(2, 30n, FEE_PADDING)
  })

  it('skips fees for hops with non matching assets', async () => {
    const feeDetail: TXcmFeeDetail = {
      fee: 0n,
      feeType: 'dryRun',
      asset: context.assetInfo
    }

    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      success: true,
      origin: feeDetail,
      destination: { ...feeDetail, fee: 5n },
      hops: [
        { chain: 'AssetHubPolkadot', result: { ...feeDetail, fee: 10n } },
        { chain: 'Acala', result: { ...feeDetail, fee: 25n } }
      ]
    })

    vi.mocked(isAssetEqual).mockReturnValueOnce(false).mockReturnValueOnce(true)

    const result = await computeAllFees(context, buildTx)

    expect(result).toEqual({ hopFees: 25n, destFee: 5n })
    expect(padValueBy).toHaveBeenNthCalledWith(1, 25n, FEE_PADDING)
    expect(padValueBy).toHaveBeenNthCalledWith(2, 5n, FEE_PADDING)
  })

  it('sums hop fees by the overridden fee asset for currency arrays', async () => {
    const feeDetail: TXcmFeeDetail = { fee: 0n, feeType: 'dryRun', asset: context.assetInfo }

    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      success: true,
      origin: feeDetail,
      destination: { ...feeDetail, fee: 5n },
      hops: [{ chain: 'AssetHubPolkadot', result: { ...feeDetail, fee: 10n } }]
    })

    const overriddenAsset: TAssetWithFee[] = [
      { id: RELAY_LOCATION, fun: { Fungible: 1n }, isFeeAsset: true }
    ]

    await computeAllFees({ ...context, options: { ...context.options, overriddenAsset } }, buildTx)

    expect(isAssetEqual).toHaveBeenCalledWith(context.assetInfo, context.assetInfo)
  })

  it('sums hop fees by the user-defined fee asset when provided', async () => {
    const feeAssetInfo = {
      symbol: 'USDT',
      decimals: 6,
      existentialDeposit: '1000',
      location: { parents: 1, interior: { X1: { Parachain: 1000 } } }
    }
    const feeDetail: TXcmFeeDetail = { fee: 0n, feeType: 'dryRun', asset: feeAssetInfo }

    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      success: true,
      origin: feeDetail,
      destination: { ...feeDetail, fee: 5n },
      hops: [{ chain: 'AssetHubPolkadot', result: { ...feeDetail, fee: 10n } }]
    })

    const result = await computeAllFees({ ...context, feeAssetInfo }, buildTx)

    expect(isAssetEqual).toHaveBeenCalledWith(feeAssetInfo, feeAssetInfo)
    expect(result).toEqual({ hopFees: 10n, destFee: 5n })
  })

  it('ignores the destination fee when it is denominated in a different asset', async () => {
    const nativeAssetInfo = {
      symbol: 'ACA',
      decimals: 12,
      existentialDeposit: '10000000000',
      location: { parents: 1, interior: { X1: { Parachain: 2000 } } } as TAssetInfo['location']
    }

    const feeDetail: TXcmFeeDetail = { fee: 0n, feeType: 'dryRun', asset: context.assetInfo }

    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      success: true,
      origin: feeDetail,
      destination: { ...feeDetail, fee: 5n, asset: nativeAssetInfo },
      hops: [{ chain: 'AssetHubPolkadot', result: { ...feeDetail, fee: 10n } }]
    })

    // hop fee matches the fee asset, destination fee is native-denominated
    vi.mocked(isAssetEqual).mockReturnValueOnce(true).mockReturnValueOnce(false)

    const result = await computeAllFees({ ...context, systemAsset: context.assetInfo }, buildTx)

    expect(result).toEqual({ hopFees: 10n, destFee: 0n })
    expect(isAssetEqual).toHaveBeenLastCalledWith(nativeAssetInfo, context.assetInfo)
  })
})
