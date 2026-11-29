// Contains builder pattern tests for different Builder pattern functionalities

import type { TAssetInfo, TCurrencyCore, WithComplexAmount } from '@paraspell/assets'
import { getRelayChainSymbol, type TCurrencyInputWithAmount } from '@paraspell/assets'
import { type TChain, Version } from '@paraspell/sdk-common'
import type { WalletClient } from 'viem'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../api/PolkadotApi'
import { AMOUNT_ALL, MIN_AMOUNT } from '../constants'
import { DryRunFailedError, UnableToComputeError } from '../errors'
import { getEvmExtensionOrThrow, getEvmSnowbridgeExtensionOrThrow } from '../extensions'
import {
  getMinTransferableAmount,
  getOriginXcmFee,
  getTransferableAmount,
  getTransferableAmountInternal,
  getTransferInfo,
  getXcmFee,
  verifyEdOnDestination
} from '../transfer'
import type {
  TDryRunResult,
  TGetXcmFeeResult,
  TTransactionContext,
  TTransferInfo,
  TXcmFeeDetail
} from '../types'
import {
  assertAddressIsString,
  assertNotEvmTransfer,
  assertSender,
  assertSenderSource,
  assertToIsString,
  createTransferOrSwap,
  createTransferOrSwapAll,
  createTxOverrideAmount,
  executeWithSwap,
  isConfig,
  isSenderSigner,
  isViemSigner
} from '../utils'
import { buildDryRun } from './buildDryRun'
import { Builder } from './Builder'

vi.mock('../transfer')
vi.mock('../utils')
vi.mock('../extensions')
vi.mock('./buildDryRun')
vi.mock('@paraspell/assets')

const CHAIN: TChain = 'Acala'
const CHAIN_2: TChain = 'Hydration'
const AMOUNT = 1000
const CURRENCY = { symbol: 'ACA', amount: AMOUNT }
const CURRENCY_ID = -1n
const ADDRESS = '23sxrMSmaUMqe2ufSJg8U3Y8kxHfKT67YbubwXWFazpYi7w6'
const SENDER_ADDRESS = '23sxrMSmaUMqe2ufSJg8U3Y8kxHfKT67YbubwXWFazpYi7w6'
const PARA_ID_TO = 1999
const SWAP_OPTIONS = {
  currencyTo: { symbol: 'GLMR' },
  exchange: undefined,
  slippage: 1
}

describe('Builder', () => {
  const mockApi = {
    init: vi.fn(),
    setApi: vi.fn(),
    deserializeExtrinsics: vi.fn(),
    callBatchMethod: vi.fn(),
    disconnectAllowed: vi.fn(),
    disconnect: vi.fn(),
    config: { abstractDecimals: true },
    signAndSubmit: vi.fn(),
    deriveAddress: vi.fn().mockReturnValue('5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'),
    clone: vi.fn().mockReturnValue({
      init: vi.fn(),
      setApi: vi.fn(),
      clone: vi.fn()
    })
  } as unknown as PolkadotApi<unknown, unknown, unknown>
  const mockExtrinsic = {
    method: 'transfer',
    args: []
  }

  beforeEach(() => {
    vi.mocked(isConfig).mockReturnValue(true)
    vi.mocked(isViemSigner).mockReturnValue(false)
    vi.mocked(getRelayChainSymbol).mockReturnValue('DOT')
    vi.spyOn(mockApi, 'signAndSubmit').mockResolvedValue('0x1234567890abcdef')
  })

  describe('Para to Para / Para to Relay / Relay to Para  transfer', () => {
    beforeEach(() => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)
    })

    it('should initiate a para to para transfer with currency symbol', async () => {
      await Builder(mockApi).from(CHAIN).to(CHAIN_2).currency(CURRENCY).recipient(ADDRESS).build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: ADDRESS,
          to: CHAIN_2
        })
      )
    })

    it('should resolve derivation path address passed to address()', async () => {
      const derivationPath = '//Alice'
      const resolvedAddress = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'

      const deriveSpy = vi.spyOn(mockApi, 'deriveAddress')

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(derivationPath)
        .build()

      expect(deriveSpy).toHaveBeenCalledWith(derivationPath)
      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: resolvedAddress,
          to: CHAIN_2
        })
      )
    })

    it('should initiate a para to para transfer with currency symbol', async () => {
      const tx = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: ADDRESS,
          to: CHAIN_2
        })
      )
      expect(tx).toEqual(mockExtrinsic)
    })

    it('should initiate a para to para transfer with custom paraId', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2, PARA_ID_TO)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: ADDRESS,
          to: CHAIN_2,
          paraIdTo: PARA_ID_TO
        })
      )
    })

    it('should initiate a transfer with assetHub address', async () => {
      const ASSET_HUB_ADDRESS = '23sxrMSmaUMqe2ufSJg8U3Y8kxHfKT67YbubwXWFazpYi7w6'
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2, PARA_ID_TO)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .ahAddress(ASSET_HUB_ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: ADDRESS,
          ahAddress: ASSET_HUB_ADDRESS,
          to: CHAIN_2,
          paraIdTo: PARA_ID_TO
        })
      )
    })

    it('should initiate a para to para transfer with specified asset ID', async () => {
      const ASSET_ID = 1
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2, PARA_ID_TO)
        .currency({
          id: ASSET_ID,
          amount: AMOUNT
        })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: {
            id: ASSET_ID,
            amount: AMOUNT
          },
          recipient: ADDRESS,
          to: CHAIN_2,
          paraIdTo: PARA_ID_TO
        })
      )
    })

    it('should initiate a para to para transfer with overriden version', async () => {
      const version = Version.V4

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2, PARA_ID_TO)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .xcmVersion(version)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: CURRENCY,
          recipient: ADDRESS,
          to: CHAIN_2,
          paraIdTo: PARA_ID_TO,
          version
        })
      )
    })

    it('should initiate a para to para transfer with currency id', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency({ id: CURRENCY_ID, amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency: { id: CURRENCY_ID, amount: AMOUNT },
          recipient: ADDRESS,
          to: CHAIN_2
        })
      )
    })

    it('should initiate a para to para transfer with fee asset', async () => {
      const currency: TCurrencyInputWithAmount = [
        { id: CURRENCY_ID, amount: AMOUNT },
        { symbol: 'USDT', amount: 10000 }
      ]

      await Builder(mockApi).from(CHAIN).to(CHAIN_2).currency(currency).recipient(ADDRESS).build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          currency,
          recipient: ADDRESS,
          to: CHAIN_2
        })
      )
    })

    it('should initiate a para to relay transfer with currency symbol', async () => {
      const currency = getRelayChainSymbol(CHAIN)

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: currency,
            amount: AMOUNT
          },
          recipient: ADDRESS
        })
      )
    })

    it('should initiate a para to relay transfer', async () => {
      const tx = await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: getRelayChainSymbol(CHAIN),
            amount: AMOUNT
          },
          recipient: ADDRESS
        })
      )
      expect(tx).toEqual(mockExtrinsic)
    })

    it('should initiate a para to relay transfer with currency symbol', async () => {
      const currency = getRelayChainSymbol(CHAIN)

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: currency,
            amount: AMOUNT
          },
          recipient: ADDRESS
        })
      )
    })

    it('should initiate a para to relay transfer with fee asset', async () => {
      const currency: TCurrencyInputWithAmount = [
        { symbol: 'DOT', amount: AMOUNT },
        { symbol: 'USDT', amount: 10000 }
      ]

      const feeAsset = {
        symbol: 'USDT'
      }

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency(currency)
        .feeAsset(feeAsset)
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency,
          feeAsset,
          recipient: ADDRESS
        })
      )
    })

    it('should initiate a para to relay transfer with overriden version', async () => {
      const currency = getRelayChainSymbol(CHAIN)
      const version = Version.V4

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .xcmVersion(version)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: currency,
            amount: AMOUNT
          },
          recipient: ADDRESS,
          version
        })
      )
    })

    it('should initiate a para to relay transfer with fee asset and overriden version', async () => {
      const currency: TCurrencyInputWithAmount = [
        { symbol: 'DOT', amount: AMOUNT },
        { symbol: 'USDT', amount: 10000 }
      ]

      const version = Version.V4
      const feeAsset = {
        symbol: 'USDT'
      }

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency(currency)
        .feeAsset(feeAsset)
        .recipient(ADDRESS)
        .xcmVersion(version)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency,
          feeAsset,
          recipient: ADDRESS,
          version
        })
      )
    })

    it('should request a para to para transfer api call with currency id', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledTimes(1)
    })

    it('should initiate a para to relay transfer using batching', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .addToBatch()
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .addToBatch()
        .buildBatch()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: getRelayChainSymbol(CHAIN),
            amount: AMOUNT
          },
          recipient: ADDRESS
        })
      )

      expect(createTransferOrSwap).toHaveBeenCalledTimes(2)
    })

    it('should initiate a para to para transfer using batching', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .addToBatch()
        .buildBatch()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS
        })
      )
    })

    it('should initiate a double para to para transfer using batching', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .addToBatch()
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .addToBatch()
        .buildBatch()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS
        })
      )

      expect(createTransferOrSwap).toHaveBeenCalledTimes(2)
    })

    it('should throw if trying to build when transactions are batched', async () => {
      await expect(
        Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency(CURRENCY)
          .recipient(ADDRESS)
          .addToBatch()
          .from(CHAIN)
          .to(CHAIN_2)
          .currency(CURRENCY)
          .recipient(ADDRESS)
          .build()
      ).rejects.toThrow(
        'Transaction manager contains batched items. Use buildBatch() to process them.'
      )
    })

    it('should initiate a relay to para transfer', async () => {
      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Polkadot',
          to: CHAIN,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS
        })
      )
    })

    it('should initiate a relay to para transfer with custom paraId', async () => {
      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN, PARA_ID_TO)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Polkadot',
          to: CHAIN,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS,
          paraIdTo: PARA_ID_TO
        })
      )
    })

    it('should initiate a relay to para transfer with overriden version', async () => {
      const version = Version.V4

      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN, PARA_ID_TO)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .xcmVersion(version)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Polkadot',
          to: CHAIN,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS,
          paraIdTo: PARA_ID_TO,
          version
        })
      )
    })

    it('should initiate a relay to para transfer with overriden version', async () => {
      const version = Version.V4

      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN, PARA_ID_TO)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .xcmVersion(version)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Polkadot',
          to: CHAIN,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS,
          paraIdTo: PARA_ID_TO,
          version
        })
      )
    })

    it('should request a relay to para transfer api call', async () => {
      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledTimes(1)
    })

    it('should initiate a double relay to para transfer using batching', async () => {
      await Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .addToBatch()
        .from('Polkadot')
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .addToBatch()
        .buildBatch()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Polkadot',
          to: CHAIN_2,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS
        })
      )

      expect(createTransferOrSwap).toHaveBeenCalledTimes(2)
    })

    it('should disconnect the api after building', async () => {
      const disconnectAllowedSpy = vi.spyOn(mockApi, 'disconnectAllowed', 'set')
      const disconnectSpy = vi.spyOn(mockApi, 'disconnect')

      const builder = Builder(mockApi)
        .from('Polkadot')
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)

      const tx = await builder.build()
      expect(tx).toBeDefined()

      await builder.disconnect()

      expect(disconnectAllowedSpy).not.toHaveBeenCalled()
      expect(disconnectSpy).toHaveBeenCalledWith()
    })

    it('should pass override pallet and method', async () => {
      const pallet = 'XcmPallet'
      const method = 'transfer'
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .customPallet(pallet, method)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: { symbol: 'DOT', amount: AMOUNT },
          recipient: ADDRESS,
          pallet: pallet,
          method: method
        })
      )
    })
  })

  describe('Dry run', () => {
    it('should dry run a normal transfer', async () => {
      vi.mocked(buildDryRun).mockResolvedValue({
        success: true,
        origin: {
          success: true,
          fee: 1000n,
          asset: {
            symbol: 'DOT',
            decimals: 10
          } as TAssetInfo,
          forwardedXcms: [],
          destParaId: 0
        },
        hops: []
      })

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .dryRun()

      expect(result).toEqual({
        success: true,
        origin: {
          success: true,
          fee: 1000n,
          forwardedXcms: [],
          destParaId: 0,
          asset: {
            symbol: 'DOT',
            decimals: 10
          }
        },
        hops: []
      })
      expect(buildDryRun).toHaveBeenCalledTimes(1)
    })

    it('should dry run preview', async () => {
      const mockDryRunResult = {
        success: true,
        origin: {
          success: true,
          fee: 1000n,
          currency: 'DOT',
          asset: {
            symbol: 'DOT',
            decimals: 10
          } as TAssetInfo,
          forwardedXcms: [],
          destParaId: 0
        },
        hops: []
      } as TDryRunResult

      vi.mocked(buildDryRun).mockResolvedValue(mockDryRunResult)

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .dryRunPreview({ mintFeeAssets: true })

      expect(result).toEqual(mockDryRunResult)
      expect(buildDryRun).toHaveBeenCalledTimes(1)
      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({ isDryRunBypass: true })
      )
    })

    it('should build tx factory txs with isDryRunBypass only when requested', async () => {
      const builder = Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)

      const buildTx = builder['createTxFactory']()

      await buildTx('1', true)
      await buildTx('1', true, true)

      const [realCall, bypassCall] = vi.mocked(createTxOverrideAmount).mock.calls
      expect(realCall[1]).toBe(builder)
      expect(bypassCall[1]._options).toEqual({ ...builder._options, isDryRunBypass: true })
    })

    it('should dry run preview with swapOptions via executeWithSwap', async () => {
      const mockDryRunResult: TDryRunResult = {
        success: true,
        origin: {
          success: true,
          fee: 500n,
          asset: {
            symbol: 'DOT',
            decimals: 10
          } as TAssetInfo,
          forwardedXcms: [],
          destParaId: 0
        },
        hops: []
      }

      const dryRunPreviewSpy = vi.fn().mockResolvedValue(mockDryRunResult)

      vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
        executor({ dryRunPreview: dryRunPreviewSpy } as unknown as Parameters<typeof executor>[0])
      )

      const previewOptions = { mintFeeAssets: true }
      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .swap(SWAP_OPTIONS)
        .dryRunPreview(previewOptions)

      expect(result).toEqual(mockDryRunResult)
      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({ swapOptions: SWAP_OPTIONS }),
        expect.any(Function)
      )
      expect(dryRunPreviewSpy).toHaveBeenCalledWith(previewOptions)
      expect(buildDryRun).not.toHaveBeenCalled()
    })

    it('should dry run with swapOptions via executeWithSwap', async () => {
      const mockDryRunResult: TDryRunResult = {
        success: true,
        origin: {
          success: true,
          fee: 500n,
          asset: {
            symbol: 'DOT',
            decimals: 10
          } as TAssetInfo,
          forwardedXcms: [],
          destParaId: 0
        },
        hops: []
      }

      const dryRunSpy = vi.fn().mockResolvedValue(mockDryRunResult)

      vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
        executor({ dryRun: dryRunSpy } as unknown as Parameters<typeof executor>[0])
      )

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .swap(SWAP_OPTIONS)
        .dryRun()

      expect(result).toEqual(mockDryRunResult)
      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          swapOptions: SWAP_OPTIONS
        }),
        expect.any(Function)
      )
      expect(dryRunSpy).toHaveBeenCalledOnce()
      expect(buildDryRun).not.toHaveBeenCalled()
    })
  })

  describe('Fee calculation', () => {
    it('should fetch XCM fee ', async () => {
      vi.mocked(getXcmFee).mockResolvedValue({} as TGetXcmFeeResult)

      const SENDER = 'sender-address'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .getXcmFee()

      expect(result).toEqual({})
      expect(getXcmFee).toHaveBeenCalledTimes(1)
      expect(assertToIsString).toHaveBeenCalledWith(CHAIN_2)
      expect(assertAddressIsString).toHaveBeenCalledWith(ADDRESS)
    })

    it('should fetch XCM fee with swapOptions via executeWithSwap', async () => {
      const mockFeeResult = {} as TGetXcmFeeResult
      const getXcmFeesSpy = vi.fn().mockResolvedValue(mockFeeResult)

      vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
        executor({ getXcmFees: getXcmFeesSpy } as unknown as Parameters<typeof executor>[0])
      )

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .swap(SWAP_OPTIONS)
        .getXcmFee()

      expect(result).toEqual(mockFeeResult)
      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          swapOptions: SWAP_OPTIONS
        }),
        expect.any(Function)
      )
      expect(getXcmFeesSpy).toHaveBeenCalledOnce()
      expect(getXcmFee).not.toHaveBeenCalled()
    })

    it('should fetch origin XCM fee', async () => {
      vi.mocked(getOriginXcmFee).mockResolvedValue({} as TXcmFeeDetail)

      const SENDER = 'sender-address'

      const disconnectSpy = vi.spyOn(mockApi, 'disconnect')

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .getOriginXcmFee()

      expect(result).toEqual({})
      expect(getOriginXcmFee).toHaveBeenCalledTimes(1)
      expect(assertToIsString).toHaveBeenCalledWith(CHAIN_2)
      expect(disconnectSpy).toHaveBeenCalledTimes(1)
    })

    it('should fetch origin XCM fee with swapOptions via executeWithSwap', async () => {
      const mockFeeResult = {} as TXcmFeeDetail
      const getOriginXcmFeeSpy = vi.fn().mockResolvedValue(mockFeeResult)

      vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
        executor({ getOriginXcmFee: getOriginXcmFeeSpy } as unknown as Parameters<
          typeof executor
        >[0])
      )

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .swap(SWAP_OPTIONS)
        .getOriginXcmFee()

      expect(result).toEqual(mockFeeResult)
      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          swapOptions: SWAP_OPTIONS
        }),
        expect.any(Function)
      )
      expect(getOriginXcmFeeSpy).toHaveBeenCalledOnce()
      expect(getOriginXcmFee).not.toHaveBeenCalled()
    })

    it('should fetch transferable amount', async () => {
      const amount = 1000n

      vi.mocked(getTransferableAmount).mockResolvedValue(amount)

      const SENDER = 'sender-address'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .getTransferableAmount()

      expect(result).toEqual(amount)
      expect(getTransferableAmount).toHaveBeenCalledTimes(1)
    })

    it('should fetch min transferable amount', async () => {
      const amount = 1000n

      vi.mocked(getMinTransferableAmount).mockResolvedValue(amount)

      const SENDER = 'sender-address'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .getMinTransferableAmount()

      expect(result).toEqual(amount)
      expect(getMinTransferableAmount).toHaveBeenCalledTimes(1)
    })

    it('should verify ed on destination', async () => {
      const mockResult = true

      vi.mocked(verifyEdOnDestination).mockResolvedValue(mockResult)

      const SENDER = 'sender-address'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .verifyEdOnDestination()

      expect(result).toEqual(mockResult)
      expect(verifyEdOnDestination).toHaveBeenCalledTimes(1)
      expect(assertAddressIsString).toHaveBeenCalledWith(ADDRESS)
      expect(assertToIsString).toHaveBeenCalledWith(CHAIN_2)
    })

    it('should fetch transfer info', async () => {
      vi.mocked(getTransferInfo).mockResolvedValue({} as TTransferInfo)

      const SENDER = 'sender-address'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .getTransferInfo()

      expect(result).toEqual({})
      expect(getTransferInfo).toHaveBeenCalledTimes(1)
      expect(assertAddressIsString).toHaveBeenCalledWith(ADDRESS)
      expect(assertToIsString).toHaveBeenCalledWith(CHAIN_2)
    })

    it('should fetch transfer info with swapOptions via executeWithSwap', async () => {
      const mockTransferInfo = {} as TTransferInfo
      const getSwapInfoSpy = vi.fn().mockResolvedValue(mockTransferInfo)

      vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
        executor({ getSwapInfo: getSwapInfoSpy } as unknown as Parameters<typeof executor>[0])
      )

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)
        .swap(SWAP_OPTIONS)
        .getTransferInfo()

      expect(result).toEqual(mockTransferInfo)
      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          swapOptions: SWAP_OPTIONS
        }),
        expect.any(Function)
      )
      expect(getSwapInfoSpy).toHaveBeenCalledOnce()
      expect(getTransferInfo).not.toHaveBeenCalled()
    })

    it('should call getTransferInfo when fetching receivable amount', async () => {
      const builder = Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)

      const receivedAmount = 123n

      const getTransferInfoSpy = vi.spyOn(builder, 'getTransferInfo').mockResolvedValue({
        destination: {
          receivedCurrency: {
            receivedAmount
          }
        }
      } as TTransferInfo)

      const result = await builder.getReceivableAmount()

      expect(getTransferInfoSpy).toHaveBeenCalledTimes(1)
      expect(result).toBe(receivedAmount)
    })

    it('should return per-asset receivable amounts in input order for currency arrays', async () => {
      const builder = Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency([
          { ...CURRENCY, amount: 100n },
          { symbol: 'USDC', amount: 200n }
        ])
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)

      vi.spyOn(builder, 'getTransferInfo').mockResolvedValue({
        destination: {
          receivedCurrency: [{ receivedAmount: 123n }, { receivedAmount: 456n }]
        }
      } as TTransferInfo<WithComplexAmount<TCurrencyCore>[]>)

      const result = await builder.getReceivableAmount()

      expect(result).toEqual([123n, 456n])
    })

    it('should throw when a receivable amount cannot be computed for currency arrays', async () => {
      const builder = Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency([
          { ...CURRENCY, amount: 100n },
          { symbol: 'USDC', amount: 200n }
        ])
        .recipient(ADDRESS)
        .sender(SENDER_ADDRESS)

      vi.spyOn(builder, 'getTransferInfo').mockResolvedValue({
        destination: {
          receivedCurrency: [
            { receivedAmount: 123n },
            { receivedAmount: new UnableToComputeError('Unable to compute') }
          ]
        }
      } as TTransferInfo<WithComplexAmount<TCurrencyCore>[]>)

      await expect(builder.getReceivableAmount()).rejects.toThrow(UnableToComputeError)
    })

    describe('when currency amount equals AMOUNT_ALL', () => {
      const NORMALIZED_AMOUNT = 987_654n

      beforeEach(() => {
        vi.mocked(getTransferableAmountInternal).mockResolvedValue(NORMALIZED_AMOUNT)
      })

      it('normalizes the amount for getXcmFee', async () => {
        const feeResult = {} as TGetXcmFeeResult
        vi.mocked(getXcmFee).mockResolvedValue(feeResult)

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .getXcmFee()

        expect(result).toBe(feeResult)
        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(getXcmFee).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for getOriginXcmFee', async () => {
        const feeDetail = {} as TXcmFeeDetail
        vi.mocked(getOriginXcmFee).mockResolvedValue(feeDetail)

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .getOriginXcmFee()

        expect(result).toBe(feeDetail)
        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(getOriginXcmFee).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for getTransferableAmount', async () => {
        const transferableAmount = 321n
        vi.mocked(getTransferableAmount).mockResolvedValue(transferableAmount)

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .getTransferableAmount()

        expect(result).toBe(transferableAmount)
        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(getTransferableAmount).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for getMinTransferableAmount', async () => {
        const minTransferable = 654n
        vi.mocked(getMinTransferableAmount).mockResolvedValue(minTransferable)

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .getMinTransferableAmount()

        expect(result).toBe(minTransferable)
        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(getMinTransferableAmount).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for verifyEdOnDestination', async () => {
        vi.mocked(verifyEdOnDestination).mockResolvedValue(true)

        await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .verifyEdOnDestination()

        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(verifyEdOnDestination).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for getTransferInfo', async () => {
        const transferInfo = {} as TTransferInfo
        vi.mocked(getTransferInfo).mockResolvedValue(transferInfo)

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .getTransferInfo()

        expect(result).toBe(transferInfo)
        expect(getTransferableAmountInternal).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          })
        )
        expect(getTransferInfo).toHaveBeenCalledWith(
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          })
        )
      })

      it('normalizes the amount for dryRun with swapOptions', async () => {
        const mockDryRunResult = { success: true } as TDryRunResult
        const getTransferableAmountSpy = vi.fn().mockResolvedValue(NORMALIZED_AMOUNT)
        const dryRunSpy = vi.fn().mockResolvedValue(mockDryRunResult)

        vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
          executor({
            getTransferableAmount: getTransferableAmountSpy,
            dryRun: dryRunSpy
          } as unknown as Parameters<typeof executor>[0])
        )

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .swap(SWAP_OPTIONS)
          .dryRun()

        expect(result).toBe(mockDryRunResult)
        expect(executeWithSwap).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({
            currency: expect.objectContaining({ amount: MIN_AMOUNT })
          }),
          expect.any(Function)
        )
        expect(executeWithSwap).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          }),
          expect.any(Function)
        )
      })

      it('normalizes the amount for dryRunPreview with swapOptions', async () => {
        const mockDryRunResult = { success: true } as TDryRunResult
        const getTransferableAmountSpy = vi.fn().mockResolvedValue(NORMALIZED_AMOUNT)
        const dryRunPreviewSpy = vi.fn().mockResolvedValue(mockDryRunResult)

        vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
          executor({
            getTransferableAmount: getTransferableAmountSpy,
            dryRunPreview: dryRunPreviewSpy
          } as unknown as Parameters<typeof executor>[0])
        )

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender(SENDER_ADDRESS)
          .swap(SWAP_OPTIONS)
          .dryRunPreview({ mintFeeAssets: true })

        expect(result).toBe(mockDryRunResult)
        expect(executeWithSwap).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          }),
          expect.any(Function)
        )
      })

      it('normalizes the amount for signAndSubmit with swapOptions', async () => {
        vi.mocked(isSenderSigner).mockReturnValue(true)
        const getTransferableAmountSpy = vi.fn().mockResolvedValue(NORMALIZED_AMOUNT)
        const signAndSubmitSpy = vi.fn().mockResolvedValue(['0xswaptx'])
        const signerSpy = vi.fn().mockReturnValue({ signAndSubmit: signAndSubmitSpy })

        vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
          executor({
            getTransferableAmount: getTransferableAmountSpy,
            signer: signerSpy
          } as unknown as Parameters<typeof executor>[0])
        )

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender('//Alice')
          .swap(SWAP_OPTIONS)
          .signAndSubmit()

        expect(result).toBe('0xswaptx')
        expect(executeWithSwap).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          }),
          expect.any(Function)
        )
      })

      it('normalizes the amount for signAndSubmitAll with swapOptions', async () => {
        vi.mocked(isSenderSigner).mockReturnValue(true)
        const getTransferableAmountSpy = vi.fn().mockResolvedValue(NORMALIZED_AMOUNT)
        const signAndSubmitSpy = vi.fn().mockResolvedValue(['0xswaptx1', '0xswaptx2'])
        const signerSpy = vi.fn().mockReturnValue({ signAndSubmit: signAndSubmitSpy })

        vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) =>
          executor({
            getTransferableAmount: getTransferableAmountSpy,
            signer: signerSpy
          } as unknown as Parameters<typeof executor>[0])
        )

        const result = await Builder(mockApi)
          .from(CHAIN)
          .to(CHAIN_2)
          .currency({ ...CURRENCY, amount: AMOUNT_ALL })
          .recipient(ADDRESS)
          .sender('//Alice')
          .swap(SWAP_OPTIONS)
          .signAndSubmitAll()

        expect(result).toEqual(['0xswaptx1', '0xswaptx2'])
        expect(executeWithSwap).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            currency: expect.objectContaining({ amount: NORMALIZED_AMOUNT })
          }),
          expect.any(Function)
        )
      })
    })
  })

  describe('XCM format check', () => {
    const mockTx = { method: 'transfer', args: [] }
    const SENDER = 'sender-address'

    beforeEach(() => {
      vi.resetAllMocks()
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockTx)
      vi.mocked(buildDryRun).mockResolvedValue({
        success: true,
        origin: {
          success: true,
          fee: 1000n,
          forwardedXcms: [],
          destParaId: 0,
          asset: { symbol: 'DOT', decimals: 10 } as TAssetInfo
        },
        hops: []
      })
      vi.spyOn(mockApi, 'config', 'get').mockReturnValue({})
    })

    it('should skip dryRun when called internally', async () => {
      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        ['buildInternal']()

      expect(buildDryRun).not.toHaveBeenCalled()
    })

    it('should assert sender address before dryRun', async () => {
      const spy = vi.spyOn(mockApi, 'config', 'get')

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .build()

      expect(spy).toHaveBeenCalled()
    })

    it('should run dryRun when called externally and config is valid', async () => {
      vi.mocked(isConfig).mockReturnValue(true)
      vi.spyOn(mockApi, 'config', 'get').mockReturnValue({
        abstractDecimals: true,
        xcmFormatCheck: true
      })

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .build()

      expect(buildDryRun).toHaveBeenCalledExactlyOnceWith(
        mockApi,
        { method: 'transfer', args: [] },
        expect.objectContaining({
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS,
          sender: SENDER
        }),
        {
          sentAssetMintMode: 'bypass'
        }
      )
      expect(assertSender).toHaveBeenCalledWith(SENDER)
    })

    it('should throw DryRunFailedError when dryRun reports a failure', async () => {
      vi.mocked(isConfig).mockReturnValue(true)
      vi.mocked(buildDryRun).mockResolvedValue({
        dryRunError: { reason: 'Bad XCM format', chain: CHAIN_2 }
      } as TDryRunResult)
      vi.spyOn(mockApi, 'config', 'get').mockReturnValue({
        abstractDecimals: true,
        xcmFormatCheck: true
      })

      const buildPromise = Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .build()

      await expect(buildPromise).rejects.toBeInstanceOf(DryRunFailedError)
      await expect(buildPromise).rejects.toMatchObject({
        dryRunError: { reason: 'Bad XCM format' },
        message: `XCM format check failed. Dry run on ${CHAIN_2} failed: Bad XCM format`
      })
    })

    it('should skip dryRun when config is not recognized by isConfig', async () => {
      vi.mocked(isConfig).mockReturnValue(false)

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .sender(SENDER)
        .build()

      expect(buildDryRun).not.toHaveBeenCalled()
    })
  })

  describe('signAndSubmit', () => {
    beforeEach(() => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)
    })

    it('should sign and submit transaction when sender is a derivation path', async () => {
      const derivationPath = '//Alice'
      const mockTxHash = '0x1234567890abcdef'

      const deriveSpy = vi.spyOn(mockApi, 'deriveAddress')
      const submitSpy = vi.spyOn(mockApi, 'signAndSubmit')

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .sender(derivationPath)
        .recipient(ADDRESS)
        .signAndSubmit()

      expect(assertSenderSource).toHaveBeenCalledWith(derivationPath)
      expect(deriveSpy).toHaveBeenCalledWith(derivationPath)
      expect(submitSpy).toHaveBeenCalledWith(mockExtrinsic, derivationPath)
      expect(result).toBe(mockTxHash)
    })
  })

  describe('signAndSubmitAll', () => {
    beforeEach(() => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)
    })

    it('should return array with single tx hash for non-swap transfer', async () => {
      const derivationPath = '//Alice'

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .sender(derivationPath)
        .recipient(ADDRESS)
        .signAndSubmitAll()

      expect(assertSenderSource).toHaveBeenCalledWith(derivationPath)
      expect(result).toEqual(['0x1234567890abcdef'])
    })

    it('should return tx hashes array from executeWithSwap for swap', async () => {
      const mockTxHashes = ['0xabc', '0xdef']
      vi.mocked(isSenderSigner).mockReturnValue(true)
      vi.mocked(executeWithSwap).mockResolvedValue(mockTxHashes)

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .sender('//Alice')
        .recipient(ADDRESS)
        .swap(SWAP_OPTIONS)
        .signAndSubmitAll()

      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          swapOptions: expect.objectContaining({
            currencyTo: { symbol: 'GLMR' }
          })
        }),
        expect.any(Function)
      )
      expect(result).toEqual(mockTxHashes)
    })
  })

  describe('EVM signer dispatch', () => {
    const walletClient = {
      account: { address: '0x000000000000000000000000000000000000dead' },
      sendTransaction: vi.fn()
    } as unknown as WalletClient

    const executeTransfer = vi.fn()
    const buildTransfer = vi.fn()
    const executeSnowbridgeTransfer = vi.fn()
    const buildSnowbridgeTransfer = vi.fn()

    beforeEach(() => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)
      executeTransfer.mockReset()
      buildTransfer.mockReset()
      executeSnowbridgeTransfer.mockReset()
      buildSnowbridgeTransfer.mockReset()
      vi.mocked(getEvmExtensionOrThrow).mockReturnValue({
        executeTransfer,
        buildTransfer
      })
      vi.mocked(getEvmSnowbridgeExtensionOrThrow).mockReturnValue({
        executeTransfer: executeSnowbridgeTransfer,
        buildTransfer: buildSnowbridgeTransfer
      })
    })

    it('routes signAndSubmit through the EVM extension when senderSource is a WalletClient', async () => {
      vi.mocked(isViemSigner).mockReturnValue(true)
      executeTransfer.mockResolvedValue('0xevmhash')

      const result = await Builder(mockApi)
        .from('Darwinia')
        .to('Polkadot')
        .currency({ symbol: 'GLMR', amount: AMOUNT })
        .sender(walletClient)
        .recipient(ADDRESS)
        .signAndSubmit()

      expect(executeTransfer).toHaveBeenCalledWith(
        expect.objectContaining({
          from: 'Darwinia',
          to: 'Polkadot',
          signer: walletClient,
          recipient: ADDRESS
        })
      )
      expect(result).toBe('0xevmhash')
    })

    it('signAndSubmitAll wraps the single EVM hash into an array', async () => {
      vi.mocked(isViemSigner).mockReturnValue(true)
      executeTransfer.mockResolvedValue('0xevmhash2')

      const result = await Builder(mockApi)
        .from('Darwinia')
        .to('Polkadot')
        .currency({ symbol: 'GLMR', amount: AMOUNT })
        .sender(walletClient)
        .recipient(ADDRESS)
        .signAndSubmitAll()

      expect(result).toEqual(['0xevmhash2'])
    })

    it('build() guards against EVM transfers via assertNotEvmTransfer', async () => {
      await Builder(mockApi)
        .from('Darwinia')
        .to('Polkadot')
        .currency({ symbol: 'GLMR', amount: AMOUNT })
        .sender(walletClient)
        .recipient(ADDRESS)
        .build()

      expect(assertNotEvmTransfer).toHaveBeenCalledWith('Darwinia', walletClient)
    })

    it('buildAll() guards against EVM transfers via assertNotEvmTransfer', async () => {
      await Builder(mockApi)
        .from('Darwinia')
        .to('Polkadot')
        .currency({ symbol: 'GLMR', amount: AMOUNT })
        .sender(walletClient)
        .recipient(ADDRESS)
        .buildAll()

      expect(assertNotEvmTransfer).toHaveBeenCalledWith('Darwinia', walletClient)
    })

    it('buildEvm() dispatches to the EVM extension with options from the builder', async () => {
      vi.mocked(isViemSigner).mockReturnValue(false)
      vi.mocked(isSenderSigner).mockReturnValue(false)
      buildTransfer.mockResolvedValue('0xserialized')

      const result = await Builder(mockApi)
        .from('Darwinia')
        .to('Polkadot')
        .currency({ symbol: 'GLMR', amount: AMOUNT })
        .sender('0xsender')
        .recipient(ADDRESS)
        .buildEvm()

      expect(buildTransfer).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Darwinia',
          to: 'Polkadot',
          recipient: ADDRESS,
          sender: '0xsender'
        })
      )
      expect(result).toBe('0xserialized')
    })

    it('buildEvm() routes external origins through the Snowbridge extension', async () => {
      vi.mocked(isViemSigner).mockReturnValue(false)
      vi.mocked(isSenderSigner).mockReturnValue(false)
      buildSnowbridgeTransfer.mockResolvedValue('0xsnowserialized')

      const result = await Builder(mockApi)
        .from('Ethereum')
        .to('Darwinia')
        .currency({ symbol: 'WETH', amount: AMOUNT })
        .sender('0xsender')
        .recipient(ADDRESS)
        .buildEvm()

      expect(buildSnowbridgeTransfer).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: 'Ethereum',
          to: 'Darwinia',
          recipient: ADDRESS,
          sender: '0xsender'
        })
      )
      expect(result).toBe('0xsnowserialized')
    })
  })

  describe('Transact', () => {
    beforeEach(() => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)
    })

    it('should initiate a transact call', async () => {
      const currency = getRelayChainSymbol(CHAIN)

      await Builder(mockApi)
        .from(CHAIN)
        .to('Polkadot')
        .currency({ symbol: 'DOT', amount: AMOUNT })
        .recipient(ADDRESS)
        .transact('0x123')
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: 'Polkadot',
          currency: {
            symbol: currency,
            amount: AMOUNT
          },
          recipient: ADDRESS,
          transactOptions: {
            call: '0x123'
          }
        })
      )
    })
  })

  describe('buildAll', () => {
    it('should return transaction contexts from createTransferOrSwapAll', async () => {
      const mockTxContexts: TTransactionContext<unknown, unknown>[] = [
        { type: 'SWAP', api: {}, chain: 'Hydration', tx: { method: 'swap' } },
        { type: 'TRANSFER', api: {}, chain: 'Acala', tx: { method: 'transfer' } }
      ]
      vi.mocked(createTransferOrSwapAll).mockResolvedValue(mockTxContexts)

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .buildAll()

      expect(createTransferOrSwapAll).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS
        })
      )
      expect(result).toEqual(mockTxContexts)
    })
  })

  describe('swap', () => {
    it('should store swap options and pass them through on build', async () => {
      vi.mocked(createTransferOrSwap).mockResolvedValue(mockExtrinsic)

      await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .swap(SWAP_OPTIONS)
        .build()

      expect(createTransferOrSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS,
          swapOptions: SWAP_OPTIONS
        })
      )
    })
  })

  describe('getBestAmountOut', () => {
    it('should delegate to executeWithSwap and return the result', async () => {
      const mockBestAmount = '500000000'
      vi.mocked(executeWithSwap).mockResolvedValue(mockBestAmount)

      const result = await Builder(mockApi)
        .from(CHAIN)
        .to(CHAIN_2)
        .currency(CURRENCY)
        .recipient(ADDRESS)
        .swap(SWAP_OPTIONS)
        .getBestAmountOut()

      expect(executeWithSwap).toHaveBeenCalledWith(
        expect.objectContaining({
          api: mockApi,
          from: CHAIN,
          to: CHAIN_2,
          currency: CURRENCY,
          recipient: ADDRESS,
          swapOptions: SWAP_OPTIONS
        }),
        expect.any(Function)
      )
      expect(result).toBe(mockBestAmount)
    })
  })
})
