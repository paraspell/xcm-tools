import type { TAssetInfo } from '@paraspell/assets'
import { isAssetEqual, normalizeSymbol } from '@paraspell/assets'
import type { TChain } from '@paraspell/sdk-common'
import { type TSubstrateChain, Version } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import { getAssetBalanceInternal } from '../../balance'
import { DryRunFailedError, UnableToComputeError } from '../../errors'
import type { TGetXcmFeeResult, TVerifyEdOnDestinationOptions } from '../../types'
import { abstractDecimals, validateAddress } from '../../utils'
import { getXcmFeeInternal } from '../fees'
import { resolveCurrency } from '../utils'
import { verifyEdOnDestinationInternal } from './verifyEdOnDestinationInternal'

vi.mock('@paraspell/assets')

vi.mock('../../utils')
vi.mock('../../balance')
vi.mock('../fees')
vi.mock('../utils')

describe('verifyEdOnDestinationInternal', () => {
  const mockApi = {
    hydrateCustomChain: vi.fn().mockResolvedValue(undefined),
    getMethod: vi.fn(),
    clone: () => ({
      init: vi.fn()
    }),
    findAssetOnDestOrThrow: vi.fn(),
    findNativeAssetInfoOrThrow: vi.fn()
  } as unknown as PolkadotApi<unknown, unknown, unknown>

  const findAssetOnDestOrThrowSpy = vi.spyOn(mockApi, 'findAssetOnDestOrThrow')

  const mockOrigin: TSubstrateChain = 'Acala'
  const mockDestination: TChain = 'Astar'
  const mockAddress = 'destinationAddress'
  const mockSender = 'senderAddress'
  const mockCurrency = { symbol: 'DOT', amount: 1000000000000n }

  const realTx = { kind: 'real' }

  const buildTx = vi.fn(async () => Promise.resolve(realTx as unknown))

  const defaultOptions = {
    api: mockApi,
    buildTx,
    origin: mockOrigin,
    destination: mockDestination,
    sender: mockSender,
    recipient: mockAddress,
    currency: mockCurrency,
    version: Version.V5
  } as TVerifyEdOnDestinationOptions<unknown, unknown, unknown>

  const asset = {
    symbol: 'DOT',
    decimals: 10,
    existentialDeposit: '10000000000'
  } as TAssetInfo

  const xcmFeeRes = {
    origin: {},
    hops: [
      {
        chain: 'Acala',
        result: {
          fee: 500000000n,
          asset
        }
      }
    ],
    destination: { fee: 1000000000n, asset }
  } as TGetXcmFeeResult<boolean>

  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(validateAddress).mockImplementation(() => {})
    findAssetOnDestOrThrowSpy.mockReturnValue(asset)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(50000000000n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue(xcmFeeRes)
    vi.mocked(normalizeSymbol).mockImplementation(symbol =>
      symbol ? String(symbol).toUpperCase() : ''
    )
    vi.mocked(abstractDecimals).mockImplementation(amount => BigInt(amount))
    vi.spyOn(mockApi, 'getMethod').mockReturnValue('transferAssets')
  })

  it('returns true only when every asset passes the ED check for currency arrays', async () => {
    const usdt = { symbol: 'USDT', decimals: 6, existentialDeposit: '100' } as TAssetInfo
    const usdc = { symbol: 'USDC', decimals: 6, existentialDeposit: '100' } as TAssetInfo

    vi.mocked(resolveCurrency).mockReturnValue({
      assets: [
        { ...usdt, amount: 1000000n, isFeeAsset: true },
        { ...usdc, amount: 2000000n, isFeeAsset: false }
      ],
      asset: { ...usdt, amount: 1000000n, isFeeAsset: true }
    })
    findAssetOnDestOrThrowSpy.mockReturnValueOnce(usdt).mockReturnValueOnce(usdc)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(50000000000n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      hops: [],
      destination: { fee: 1000n, feeType: 'dryRun', asset: usdt }
    })

    const result = await verifyEdOnDestinationInternal({
      ...defaultOptions,
      feeAsset: { symbol: 'USDT' },
      currency: [
        { symbol: 'USDT', amount: 1000000n },
        { symbol: 'USDC', amount: 2000000n }
      ]
    })

    expect(result).toBe(true)
    expect(getXcmFeeInternal).toHaveBeenCalledWith(
      expect.objectContaining({
        currency: [
          { symbol: 'USDT', amount: 1000000n },
          { symbol: 'USDC', amount: 2000000n }
        ]
      })
    )
  })

  it('returns false when any asset fails the ED check for currency arrays', async () => {
    const usdt = { symbol: 'USDT', decimals: 6, existentialDeposit: '3000000' } as TAssetInfo
    const usdc = { symbol: 'USDC', decimals: 6, existentialDeposit: '3000000' } as TAssetInfo

    vi.mocked(resolveCurrency).mockReturnValue({
      assets: [
        { ...usdt, amount: 1000000n, isFeeAsset: true },
        { ...usdc, amount: 2000000n, isFeeAsset: false }
      ],
      asset: { ...usdt, amount: 1000000n, isFeeAsset: true }
    })
    findAssetOnDestOrThrowSpy.mockReturnValueOnce(usdt).mockReturnValueOnce(usdc)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(0n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      hops: [],
      destination: { fee: 1000n, feeType: 'dryRun', asset: usdt }
    })

    const result = await verifyEdOnDestinationInternal({
      ...defaultOptions,
      feeAsset: { symbol: 'USDT' },
      currency: [
        { symbol: 'USDT', amount: 5000000n },
        { symbol: 'USDC', amount: 2000000n }
      ]
    })

    expect(result).toBe(false)
  })

  it('does not subtract the destination fee from assets that do not pay it', async () => {
    const usdt = { symbol: 'USDT', decimals: 6, existentialDeposit: '1900000' } as TAssetInfo
    const usdc = { symbol: 'USDC', decimals: 6, existentialDeposit: '1900000' } as TAssetInfo

    vi.mocked(resolveCurrency).mockReturnValue({
      assets: [
        { ...usdt, amount: 5000000n, isFeeAsset: true },
        { ...usdc, amount: 2000000n, isFeeAsset: false }
      ],
      asset: { ...usdt, amount: 5000000n, isFeeAsset: true }
    })
    findAssetOnDestOrThrowSpy.mockReturnValueOnce(usdt).mockReturnValueOnce(usdc)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(0n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      hops: [],
      // USDC amount (2000000) passes its ED (1900000) only if the dest fee
      // (4000000) is not subtracted from it
      destination: { fee: 4000000n, feeType: 'dryRun', asset: usdt }
    })

    const result = await verifyEdOnDestinationInternal({
      ...defaultOptions,
      feeAsset: { symbol: 'USDT' },
      currency: [
        { symbol: 'USDT', amount: 9000000n },
        { symbol: 'USDC', amount: 2000000n }
      ]
    })

    expect(result).toBe(true)
  })

  it('calls getXcmFee with buildTx and checks method on a real built tx', async () => {
    const getMethodSpy = vi.spyOn(mockApi, 'getMethod')
    const hydrateSpy = vi.spyOn(mockApi, 'hydrateCustomChain')

    await verifyEdOnDestinationInternal(defaultOptions)

    expect(hydrateSpy).toHaveBeenNthCalledWith(1, mockDestination)
    expect(hydrateSpy).toHaveBeenNthCalledWith(2, mockOrigin)
    expect(getXcmFeeInternal).toHaveBeenCalledWith(
      expect.objectContaining({
        api: mockApi,
        buildTx,
        origin: mockOrigin,
        destination: mockDestination,
        sender: mockSender,
        recipient: mockAddress,
        currency: expect.objectContaining({ amount: expect.any(BigInt) }),
        disableFallback: false
      })
    )

    expect(buildTx).toHaveBeenCalled()
    expect(getMethodSpy).toHaveBeenCalledWith(realTx)
  })

  it('throws DryRunFailedError if hop dryRunError occurs', async () => {
    const hopError = 'AssetHubPolkadot dry run failed'
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      hops: [
        {
          chain: 'AssetHubPolkadot',
          result: {
            fee: 500000000n,
            dryRunError: { reason: hopError }
          }
        }
      ]
    } as TGetXcmFeeResult<boolean>)

    await expect(verifyEdOnDestinationInternal(defaultOptions)).rejects.toThrow(
      new DryRunFailedError({ reason: hopError, chainKind: 'hop', chain: 'AssetHubPolkadot' })
    )
  })

  it('returns true when balance < ED and amount - destFee > ED', async () => {
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(5000000000n)

    const spy = vi.spyOn(mockApi, 'getMethod')

    const result = await verifyEdOnDestinationInternal(defaultOptions)

    expect(result).toBe(true)
    expect(findAssetOnDestOrThrowSpy).toHaveBeenCalledWith(
      mockOrigin,
      mockDestination,
      mockCurrency
    )
    expect(getAssetBalanceInternal).toHaveBeenCalledWith({
      address: mockAddress,
      chain: mockDestination,
      api: expect.any(Object),
      asset
    })
    expect(getXcmFeeInternal).toHaveBeenCalledWith(
      expect.objectContaining({ buildTx, origin: mockOrigin, destination: mockDestination })
    )
    expect(spy).toHaveBeenCalledWith(realTx)
  })

  it('returns true when balance >= ED and amount - destFee > 0', async () => {
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(15000000000n)
    const result = await verifyEdOnDestinationInternal(defaultOptions)
    expect(result).toBe(true)
  })

  it.each([
    { isNative: false, balance: 0n, received: 9999999999n, expected: false },
    { isNative: false, balance: 0n, received: 10000000000n, expected: true },
    { isNative: false, balance: 5000000000n, received: 4999999999n, expected: false },
    { isNative: false, balance: 5000000000n, received: 5000000000n, expected: true },
    { isNative: true, balance: 0n, received: 9999999999n, expected: false },
    { isNative: true, balance: 0n, received: 10000000000n, expected: true },
    { isNative: true, balance: 1n, received: 1n, expected: true }
  ])(
    'returns $expected when the recipient holds $balance and receives $received (native $isNative)',
    async ({ isNative, balance, received, expected }) => {
      vi.mocked(isAssetEqual).mockImplementation((a, b) => a === b)
      vi.spyOn(mockApi, 'findNativeAssetInfoOrThrow').mockReturnValue(
        isNative ? asset : { ...asset, symbol: 'ASTR' }
      )
      vi.mocked(getAssetBalanceInternal).mockResolvedValue(balance)

      const result = await verifyEdOnDestinationInternal({
        ...defaultOptions,
        currency: { ...mockCurrency, amount: received + 1000000000n }
      })

      expect(result).toBe(expected)
    }
  )

  it('returns false when balance >= ED and amount - destFee <= 0', async () => {
    vi.mocked(isAssetEqual).mockReturnValue(true)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(15000000000n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      destination: { fee: 1000000000000n, asset }
    } as TGetXcmFeeResult<boolean>)

    const result = await verifyEdOnDestinationInternal(defaultOptions)
    expect(result).toBe(false)
  })

  it('does not subtract the destination fee when it is paid in a different asset', async () => {
    const usdc = { symbol: 'USDC', decimals: 6, existentialDeposit: '1000000' } as TAssetInfo

    findAssetOnDestOrThrowSpy.mockReturnValue(usdc)
    vi.mocked(isAssetEqual).mockReturnValue(false)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(0n)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      hops: [],
      destination: { fee: 100000000n, feeType: 'dryRun', asset }
    })

    const result = await verifyEdOnDestinationInternal({
      ...defaultOptions,
      currency: { symbol: 'USDC', amount: 2000000n }
    })

    expect(result).toBe(true)
  })

  it.each([
    { method: 'execute', expected: false },
    { method: 'transferAssets', expected: true }
  ])('subtracts hop fees only for hop-aware methods ($method)', async ({ method, expected }) => {
    vi.mocked(isAssetEqual).mockReturnValue(true)
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(0n)
    vi.spyOn(mockApi, 'getMethod').mockReturnValue(method)

    const result = await verifyEdOnDestinationInternal({
      ...defaultOptions,
      currency: { ...mockCurrency, amount: 11200000000n }
    })

    expect(result).toBe(expected)
  })

  it('throws if asset symbol and fee currency mismatch (normalizeSymbol)', async () => {
    findAssetOnDestOrThrowSpy.mockReturnValue({ symbol: 'KSM', decimals: 12 } as TAssetInfo)
    vi.mocked(getXcmFeeInternal).mockResolvedValue({
      ...xcmFeeRes,
      destination: { fee: 1000000000n, feeType: 'paymentInfo', asset }
    })
    vi.mocked(normalizeSymbol).mockImplementation(s => String(s))

    const msg = `The XCM fee could not be calculated because the origin or destination chain does not support DryRun.
       As a result, fee estimation is only available through PaymentInfo, which provides the cost in the native asset.
       This limitation restricts support to transfers involving the native asset of the Destination chain only.`

    await expect(verifyEdOnDestinationInternal(defaultOptions)).rejects.toThrow(
      new UnableToComputeError(msg)
    )
  })
})
