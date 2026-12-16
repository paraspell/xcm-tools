import type { TAssetInfo, TCurrencyCore, WithAmount } from '@paraspell/assets'
import { isAssetEqual } from '@paraspell/assets'
import { Version } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import { getAssetBalanceInternal, getBalanceInternal } from '../../balance'
import { DEFAULT_TTL_MS } from '../../constants'
import { MissingParameterError } from '../../errors'
import type {
  TGetTransferInfoOptions,
  TGetXcmFeeResult,
  THopTransferInfo,
  TXcmFeeDetail,
  TXcmFeeHopInfo
} from '../../types'
import { getXcmFee } from '../fees'
import { resolveCurrency, resolveFeeAsset, usesOriginFeeAsset } from '../utils'
import { buildDestInfo } from './buildDestInfo'
import { buildHopInfo } from './buildHopInfo'
import { getTransferInfo } from './getTransferInfo'

vi.mock('@paraspell/assets', { spy: true })

vi.mock('../../errors')
vi.mock('../../utils')
vi.mock('../../balance')
vi.mock('../utils')
vi.mock('../fees')
vi.mock('./buildDestInfo')
vi.mock('./buildHopInfo')

const mkApiSpies = (api: PolkadotApi<unknown, unknown, unknown>) => ({
  findAssetInfoOrThrow: vi.spyOn(api, 'findAssetInfoOrThrow'),
  isChainEvm: vi.spyOn(api, 'isChainEvm'),
  getRelayChainSymbol: vi.spyOn(api, 'getRelayChainSymbol')
})

describe('getTransferInfo', () => {
  let mockApi: PolkadotApi<unknown, unknown, unknown>
  let apiSpies: ReturnType<typeof mkApiSpies>
  let mockTx: unknown
  let baseOptions: Omit<TGetTransferInfoOptions<unknown, unknown, unknown>, 'api' | 'tx'>

  const buildTx = vi.fn(async () => Promise.resolve(mockTx))

  const dotAsset = {
    symbol: 'DOT',
    assetId: '1',
    decimals: 10,
    existentialDeposit: '1000000000'
  } as TAssetInfo

  const mockResolvedAsset = (asset: TAssetInfo) =>
    vi.mocked(resolveCurrency).mockImplementation((_api, currency) => {
      const resolved = {
        ...asset,
        amount: BigInt((currency as WithAmount<TCurrencyCore>).amount)
      }
      return { assets: [resolved], asset: resolved }
    })

  beforeEach(() => {
    mockApi = {
      init: vi.fn().mockResolvedValue(undefined),
      hydrateCustomChain: vi.fn().mockResolvedValue(undefined),
      disconnectAllowed: vi.fn(),
      disconnect: vi.fn().mockResolvedValue(undefined),
      findAssetInfoOrThrow: vi.fn(),
      isChainEvm: vi.fn(),
      getRelayChainSymbol: vi.fn(),
      findNativeAssetInfoOrThrow: vi.fn().mockReturnValue(dotAsset)
    } as unknown as PolkadotApi<unknown, unknown, unknown>
    apiSpies = mkApiSpies(mockApi)
    mockTx = {}

    baseOptions = {
      buildTx,
      origin: 'Polkadot',
      destination: 'AssetHubPolkadot',
      sender: 'senderAlice',
      ahAddress: 'ahBob',
      recipient: 'receiverCharlie',
      version: Version.V5,
      currency: {
        symbol: 'DOT',
        amount: 10000000000n,
        type: 'NATIVE'
      } as WithAmount<TCurrencyCore>,
      feeAsset: { symbol: 'DOT', type: 'NATIVE' } as TCurrencyCore
    }

    apiSpies.isChainEvm.mockReturnValue(false)
    vi.mocked(resolveFeeAsset).mockImplementation((_api, feeAsset) => feeAsset as TAssetInfo)
    mockResolvedAsset(dotAsset)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(200000000000n)
    vi.mocked(getBalanceInternal).mockResolvedValue(200000000000n)
    vi.mocked(getXcmFee).mockResolvedValue({
      origin: { fee: 100000000n, asset: dotAsset },
      hops: [
        {
          chain: 'AssetHubPolkadot',
          result: {
            fee: 50000000n,
            asset: dotAsset
          }
        },
        {
          chain: 'BridgeHubPolkadot',
          result: {
            fee: 60000000n,
            asset: dotAsset
          }
        }
      ],
      destination: { fee: 70000000n, asset: dotAsset }
    } as TGetXcmFeeResult)
    vi.mocked(isAssetEqual).mockReturnValue(false)
    apiSpies.getRelayChainSymbol.mockReturnValue('DOT')
    vi.mocked(buildHopInfo).mockResolvedValue({
      asset: dotAsset,
      xcmFee: {
        fee: 0n,
        asset: dotAsset
      }
    })
    vi.mocked(buildDestInfo).mockResolvedValue({
      receivedCurrency: {
        sufficient: true,
        receivedAmount: 10000000000n,
        balance: 0n,
        balanceAfter: baseOptions.currency.amount,
        asset: dotAsset
      },
      xcmFee: {
        fee: 70000000n,
        balanceAfter: 0n,
        balance: 0n,
        asset: dotAsset
      }
    })
  })

  it('should successfully get transfer info for a Polkadot parachain transfer with all hops', async () => {
    const options = { ...baseOptions, api: mockApi }

    const hydrateSpy = vi.spyOn(mockApi, 'hydrateCustomChain')
    const initSpy = vi.spyOn(mockApi, 'init')
    const disconnectAllowedSpy = vi.spyOn(mockApi, 'disconnectAllowed', 'set')
    const disconnectSpy = vi.spyOn(mockApi, 'disconnect')

    const result = await getTransferInfo(options)

    expect(hydrateSpy).toHaveBeenCalledWith(options.origin)
    expect(initSpy).toHaveBeenCalledWith(options.origin, DEFAULT_TTL_MS, options.destination)
    expect(disconnectAllowedSpy).toHaveBeenCalledWith(false)
    expect(resolveCurrency).toHaveBeenCalledWith(
      mockApi,
      options.currency,
      options.feeAsset,
      options.origin,
      options.destination
    )
    expect(getAssetBalanceInternal).toHaveBeenCalledTimes(2)
    expect(getBalanceInternal).not.toHaveBeenCalled()
    expect(getXcmFee).toHaveBeenCalledWith({
      api: mockApi,
      buildTx,
      origin: options.origin,
      destination: options.destination,
      sender: options.sender,
      recipient: options.recipient,
      currency: options.currency,
      feeAsset: options.feeAsset,
      version: options.version,
      disableFallback: false
    })
    expect(buildDestInfo).toHaveBeenCalled()
    expect(disconnectAllowedSpy).toHaveBeenCalledWith(true)
    expect(disconnectSpy).toHaveBeenCalled()

    expect(result.chain.origin).toBe(options.origin)
    expect(result.chain.destination).toBe(options.destination)
    expect(result.chain.ecosystem).toBe('DOT')
    expect(result.origin.selectedCurrency.asset).toEqual(dotAsset)
    expect(result.origin.selectedCurrency.balance).toBe(200000000000n)
    expect(result.origin.selectedCurrency.balanceAfter).toBe(
      200000000000n - options.currency.amount
    )
    expect(result.origin.selectedCurrency.sufficient).toBe(true) // 190 DOT > 0.1 DOT
    expect(result.origin.xcmFee.asset).toEqual(dotAsset)
    expect(result.origin.xcmFee.fee).toBe(100000000n)
    expect(result.origin.xcmFee.sufficient).toBe(true) // 200 DOT > 0.01 DOT
    expect(result.destination).toBeDefined()
  })

  it('should build hop info for each hop in the hops array from getXcmFee', async () => {
    const mockHopsFromFee = [
      {
        chain: 'Hydration',
        result: { fee: 12345n, asset: { symbol: 'HDX' } }
      },
      {
        chain: 'Pendulum',
        result: { fee: 56789n, asset: { symbol: 'PEN' } }
      }
    ]

    const mockHydraHopInfo = {
      balance: 100n,
      asset: { symbol: 'HDX', assetId: 'HDX', decimals: 12 } as TAssetInfo,
      xcmFee: {
        fee: 12345n,
        balance: 100n,
        asset: { symbol: 'HDX', assetId: 'HDX', decimals: 12 } as TAssetInfo
      }
    }

    const mockPendulumHopInfo = {
      balance: 200n,
      asset: { symbol: 'PEN', assetId: 'PEN', decimals: 12 } as TAssetInfo,
      xcmFee: {
        fee: 56789n,
        balance: 200n,
        asset: { symbol: 'PEN', assetId: 'PEN', decimals: 12 } as TAssetInfo
      }
    }

    vi.mocked(getXcmFee).mockResolvedValue({
      success: true,
      origin: { fee: 100000000n, asset: dotAsset } as TXcmFeeDetail,
      hops: mockHopsFromFee as TXcmFeeHopInfo[],
      destination: { fee: 70000000n, asset: { symbol: 'DOT' } } as TXcmFeeDetail
    })

    vi.mocked(buildHopInfo).mockImplementation(({ chain }) => {
      if (chain === 'Hydration') return Promise.resolve(mockHydraHopInfo)
      if (chain === 'Pendulum') return Promise.resolve(mockPendulumHopInfo)
      return Promise.resolve({} as THopTransferInfo['result'])
    })

    const options = { ...baseOptions, api: mockApi }

    const result = await getTransferInfo(options)

    expect(buildHopInfo).toHaveBeenCalledTimes(2)

    expect(buildHopInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        chain: 'Hydration',
        fee: mockHopsFromFee[0].result.fee
      })
    )
    expect(buildHopInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        chain: 'Pendulum',
        fee: mockHopsFromFee[1].result.fee
      })
    )

    expect(result.hops).toBeDefined()
    expect(result.hops).toHaveLength(2)
    expect(result.hops).toEqual([
      {
        chain: 'Hydration',
        result: mockHydraHopInfo
      },
      {
        chain: 'Pendulum',
        result: mockPendulumHopInfo
      }
    ])
  })

  it('should throw MissingParameterError if origin is EVM and ahAddress is not provided', async () => {
    apiSpies.isChainEvm.mockReturnValue(true)
    const options: TGetTransferInfoOptions<unknown, unknown, unknown> = {
      ...baseOptions,
      api: mockApi,
      ahAddress: undefined,
      origin: 'Darwinia'
    }

    const initSpy = vi.spyOn(mockApi, 'init')

    await expect(getTransferInfo(options)).rejects.toThrow(MissingParameterError)
    expect(initSpy).not.toHaveBeenCalled()
  })

  it('should use getAssetBalanceInternal for fee balance if feeAsset is not provided', async () => {
    const options = { ...baseOptions, api: mockApi, feeAsset: undefined }
    vi.mocked(resolveFeeAsset).mockReturnValue(undefined)

    const feeAssetFromFee = {
      symbol: 'FEE',
      assetId: 'FEE',
      decimals: 12,
      existentialDeposit: '1000'
    } as TAssetInfo

    vi.mocked(getXcmFee).mockResolvedValueOnce({
      success: true,
      origin: { fee: 100000000n, feeType: 'paymentInfo', asset: feeAssetFromFee },
      hops: [],
      destination: { fee: 70000000n, feeType: 'paymentInfo', asset: dotAsset }
    })

    await getTransferInfo(options)

    expect(getAssetBalanceInternal).toHaveBeenCalledTimes(2)
    expect(getAssetBalanceInternal).toHaveBeenNthCalledWith(1, {
      api: mockApi,
      address: options.sender,
      chain: options.origin,
      asset: dotAsset
    })
    expect(getAssetBalanceInternal).toHaveBeenNthCalledWith(2, {
      api: mockApi,
      address: options.sender,
      chain: options.origin,
      asset: feeAssetFromFee
    })
  })

  it('should correctly calculate originBalanceFeeAfter when feeAsset is same as transfer currency on AssetHubPolkadot (isOriginFeeAsset true)', async () => {
    const ahOrigin = 'AssetHubPolkadot'
    const sameCurrency = {
      symbol: 'USDT',
      amount: 50000000n
    } as WithAmount<TCurrencyCore>
    apiSpies.isChainEvm.mockReturnValue(false)
    vi.mocked(isAssetEqual).mockReturnValue(true)
    vi.mocked(usesOriginFeeAsset).mockReturnValueOnce(true)
    mockResolvedAsset({
      symbol: 'USDT',
      assetId: '1984',
      decimals: 6,
      existentialDeposit: '1000',
      location: {
        parents: 1,
        interior: { X1: [{ Parachain: 1000 }] }
      }
    })
    vi.mocked(resolveFeeAsset).mockImplementation((_api, feeAsset) => feeAsset as TAssetInfo)
    vi.mocked(getAssetBalanceInternal)
      .mockResolvedValueOnce(100000000n)
      .mockResolvedValueOnce(100000000n)

    const options: TGetTransferInfoOptions<unknown, unknown, unknown> = {
      ...baseOptions,
      api: mockApi,
      origin: ahOrigin,
      currency: sameCurrency,
      feeAsset: sameCurrency
    }

    const result = await getTransferInfo(options)

    expect(result.origin.xcmFee.balanceAfter).toBe(100000000n - sameCurrency.amount)
    expect(result.origin.xcmFee.balanceAfter).toBe(50000000n)
    expect(usesOriginFeeAsset).toHaveBeenCalledWith(
      mockApi,
      ahOrigin,
      sameCurrency,
      expect.objectContaining({ symbol: 'USDT' }),
      sameCurrency,
      dotAsset
    )
  })

  it('should correctly calculate originBalanceFeeAfter when feeAsset is different (isOriginFeeAsset false)', async () => {
    vi.mocked(isAssetEqual).mockReturnValue(false)
    const originFeeVal = 100000000n
    const originBalanceFeeVal = 200000000000n

    const options = { ...baseOptions, api: mockApi }
    const result = await getTransferInfo(options)

    expect(result.origin.xcmFee.balanceAfter).toBe(originBalanceFeeVal - originFeeVal)
  })

  it.each([
    { isNative: false, amount: 199000000000n, balanceAfter: 900000000n, sufficient: false },
    { isNative: false, amount: 198900000000n, balanceAfter: 1000000000n, sufficient: true },
    { isNative: false, amount: 199900000000n, balanceAfter: 0n, sufficient: true },
    { isNative: false, amount: 200000000000n, balanceAfter: -100000000n, sufficient: false },
    { isNative: true, amount: 199700000000n, balanceAfter: 200000000n, sufficient: true },
    { isNative: true, amount: 199900000000n, balanceAfter: 0n, sufficient: true },
    { isNative: true, amount: 200400000000n, balanceAfter: -500000000n, sufficient: false },
    { isNative: true, amount: 200900000000n, balanceAfter: -1000000000n, sufficient: true },
    { isNative: true, amount: 201000000000n, balanceAfter: -1100000000n, sufficient: false }
  ])(
    'should deduct amount and fee when the transferred asset pays the origin fee (native $isNative, amount $amount)',
    async ({ isNative, amount, balanceAfter, sufficient }) => {
      vi.mocked(isAssetEqual).mockImplementation((a, b) => a.assetId === b.assetId)
      vi.spyOn(mockApi, 'findNativeAssetInfoOrThrow').mockReturnValue(
        isNative ? dotAsset : { ...dotAsset, assetId: '0' }
      )

      const result = await getTransferInfo({
        ...baseOptions,
        api: mockApi,
        currency: { ...baseOptions.currency, amount }
      })

      expect(result.origin.xcmFee.balanceAfter).toBe(balanceAfter)
      expect(result.origin.xcmFee.sufficient).toBe(sufficient)
    }
  )

  it('should correctly determine hop chains if origin is Polkadot based', async () => {
    const options: TGetTransferInfoOptions<unknown, unknown, unknown> = {
      ...baseOptions,
      api: mockApi,
      origin: 'Karura'
    }
    await getTransferInfo(options)

    expect(buildHopInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        chain: 'AssetHubPolkadot'
      })
    )
    expect(buildHopInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        chain: 'BridgeHubPolkadot'
      })
    )
  })

  it('should reflect insufficient balances', async () => {
    vi.mocked(getAssetBalanceInternal)
      .mockResolvedValueOnce(50000000n)
      .mockResolvedValueOnce(50000000n)

    const options = { ...baseOptions, api: mockApi }
    const result = await getTransferInfo(options)

    expect(result.origin.xcmFee.sufficient).toBe(false)
    expect(result.origin.selectedCurrency.sufficient).toBe(false)
  })

  it('should call api.setDisconnectAllowed(true) and api.disconnect() in finally block even on error', async () => {
    vi.mocked(resolveCurrency).mockImplementation(() => {
      throw new Error('Simulated error in findAssetInfoOrThrow')
    })
    const options = { ...baseOptions, api: mockApi }

    const disconnectAllowedSpy = vi.spyOn(mockApi, 'disconnectAllowed', 'set')
    const disconnectSpy = vi.spyOn(mockApi, 'disconnect')

    await expect(getTransferInfo(options)).rejects.toThrow(
      'Simulated error in findAssetInfoOrThrow'
    )

    expect(disconnectAllowedSpy).toHaveBeenCalledTimes(2)
    expect(disconnectAllowedSpy).toHaveBeenCalledWith(false)
    expect(disconnectAllowedSpy).toHaveBeenLastCalledWith(true)
    expect(disconnectSpy).toHaveBeenCalledTimes(1)
  })

  it('should return per-asset selected and received currency arrays for currency arrays', async () => {
    const usdt = {
      symbol: 'USDT',
      assetId: '1984',
      decimals: 6,
      existentialDeposit: '1000'
    } as TAssetInfo
    const usdc = {
      symbol: 'USDC',
      assetId: '1337',
      decimals: 6,
      existentialDeposit: '1000'
    } as TAssetInfo

    const currency = [
      { symbol: 'USDT', amount: 1000n },
      { symbol: 'USDC', amount: 2000n }
    ]

    vi.mocked(resolveCurrency).mockReturnValue({
      assets: [
        { ...usdt, amount: 1000n, isFeeAsset: true },
        { ...usdc, amount: 2000n, isFeeAsset: false }
      ],
      asset: { ...usdt, amount: 1000n, isFeeAsset: true }
    })
    vi.mocked(isAssetEqual).mockImplementation((a, b) => a.symbol === b.symbol)

    const result = await getTransferInfo({
      ...baseOptions,
      api: mockApi,
      feeAsset: { symbol: 'USDT' },
      currency
    })

    expect(result.origin.selectedCurrency).toHaveLength(2)
    expect(result.origin.selectedCurrency[0].asset).toEqual({ ...usdt, isFeeAsset: true })
    expect(result.origin.selectedCurrency[1].asset).toEqual({ ...usdc, isFeeAsset: false })
    expect(Array.isArray(result.destination.receivedCurrency)).toBe(true)
    expect(result.destination.receivedCurrency).toHaveLength(2)
    expect(buildDestInfo).toHaveBeenCalledTimes(2)
    expect(buildDestInfo).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ currency: { symbol: 'USDT', amount: 1000n } })
    )
    expect(buildDestInfo).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        currency: { symbol: 'USDC', amount: 2000n },
        totalHopFee: 0n,
        paysDestFee: false
      })
    )
  })

  it('should handle EVM origin correctly with ahAddress provided', async () => {
    apiSpies.isChainEvm.mockReturnValue(true)
    const options: TGetTransferInfoOptions<unknown, unknown, unknown> = {
      ...baseOptions,
      api: mockApi,
      origin: 'Darwinia',
      ahAddress: 'evmAhAddress'
    }

    const initSpy = vi.spyOn(mockApi, 'init')

    await getTransferInfo(options)

    expect(initSpy).toHaveBeenCalledWith(options.origin, DEFAULT_TTL_MS, options.destination)
    expect(buildHopInfo).toHaveBeenCalledWith(
      expect.objectContaining({ ahAddress: 'evmAhAddress' })
    )
  })
})
