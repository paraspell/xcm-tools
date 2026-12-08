import type { TAsset, TAssetInfo, WithAmount } from '@paraspell/assets'
import { isAssetEqual } from '@paraspell/assets'
import { isExternalChain, type TLocation, Version } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest'

import { PolkadotApi } from '../../../api'
import { getParaId } from '../../../chains/config'
import { AmountTooLowError } from '../../../errors'
import { getParaEthTransferFees } from '../../../transfer'
import type { TCreateSwapXcmInternalOptions } from '../../../types'
import { createAsset } from '../../asset'
import { getRelayChainOf } from '../../chain'
import { createEthereumBridgeInstructions } from '../../ethereum/createCustomXcmOnDest'
import { generateMessageId } from '../../ethereum/generateMessageId'
import { localizeLocation } from '../../location'
import { createAssetsFilter } from './createAssetsFilter'
import { createBaseExecuteXcm } from './createBaseExecuteXcm'
import { createExchangeInstructions, createSwapExecuteXcm } from './createSwapExecuteXcm'
import { isMultiHopSwap } from './isMultiHopSwap'
import { prepareCommonExecuteXcm } from './prepareCommonExecuteXcm'

vi.mock('@paraspell/assets')
vi.mock('@paraspell/sdk-common', { spy: true })
vi.mock('../../../chains/config')
vi.mock('../../../transfer', () => ({
  getParaEthTransferFees: vi.fn()
}))
vi.mock('../../location')
vi.mock('../../asset')
vi.mock('../../chain')
vi.mock('../../ethereum/createCustomXcmOnDest')
vi.mock('../../ethereum/generateMessageId')
vi.mock('./createAssetsFilter')
vi.mock('./createBaseExecuteXcm')
vi.mock('./prepareCommonExecuteXcm')
vi.mock('./isMultiHopSwap')

const createTestApi = (): PolkadotApi<object, object, never> => {
  const api: PolkadotApi<object, object, never> = Object.create(PolkadotApi.prototype)
  api.createApiForChain = vi.fn<PolkadotApi<object, object, never>['createApiForChain']>()
  return api
}

type TestOptions = TCreateSwapXcmInternalOptions<object, object, never>

const LOCATION: TLocation = {
  parents: 0,
  interior: 'Here'
}

const ASSET: TAsset = {
  id: LOCATION,
  fun: { Fungible: 1n }
}

const ASSETS_FILTER = {
  Wild: {
    AllOf: {
      id: LOCATION,
      fun: 'Fungible' as const
    }
  }
}

const ASSET_FROM: WithAmount<TAssetInfo> = {
  symbol: 'DOT',
  decimals: 10,
  existentialDeposit: '1000',
  amount: 2000n,
  location: LOCATION
}

const ASSET_TO: WithAmount<TAssetInfo> = {
  symbol: 'USDT',
  decimals: 6,
  existentialDeposit: '1000',
  amount: 1500n,
  location: LOCATION
}

const PREPARED_XCM = {
  prefix: [{ SetFeesMode: { jit_withdraw: true } }],
  depositInstruction: {
    DepositAsset: {
      assets: ASSETS_FILTER,
      beneficiary: LOCATION
    }
  }
}

const createOptions = (overrides: Partial<TestOptions> = {}): TestOptions => ({
  api: createTestApi(),
  exchangeChain: 'Hydration',
  assetInfoFrom: ASSET_FROM,
  assetInfoTo: ASSET_TO,
  currencyTo: { symbol: ASSET_TO.symbol },
  sender: 'sender',
  recipient: 'recipient',
  calculateMinAmountOut: vi.fn().mockResolvedValue(100n),
  version: Version.V3,
  fees: {
    originFee: 0n,
    originReserveFee: 10n,
    exchangeFee: 0n,
    destReserveFee: 20n,
    destFee: 0n
  },
  ...overrides
})

describe('createSwapExecuteXcm', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('builds a simple swap XCM when no multi-hop and no destChain', async () => {
    const api = createTestApi()
    vi.mocked(isMultiHopSwap).mockReturnValue(false)
    vi.mocked(createAsset).mockReturnValue(ASSET)
    vi.mocked(localizeLocation).mockReturnValue(LOCATION)
    vi.mocked(createAssetsFilter).mockReturnValue(ASSETS_FILTER)
    vi.mocked(prepareCommonExecuteXcm).mockReturnValue(PREPARED_XCM)

    const options = createOptions({ api })
    const result = await createSwapExecuteXcm(options)

    expect(prepareCommonExecuteXcm).toHaveBeenCalledOnce()
    expect(isMultiHopSwap).toHaveBeenCalledWith(
      'Hydration',
      options.assetInfoFrom,
      options.assetInfoTo
    )
    expect(result).toEqual({
      [Version.V3]: [
        ...PREPARED_XCM.prefix,
        expect.objectContaining({
          ExchangeAsset: {
            maximal: true,
            give: expect.any(Object),
            want: expect.any(Array)
          }
        }),
        PREPARED_XCM.depositInstruction
      ]
    })
  })

  it('builds a multi-hop swap XCM with destChain and chain provided', async () => {
    const api = createTestApi()
    vi.spyOn(api, 'findNativeAssetInfoOrThrow').mockReturnValue(ASSET_FROM)
    vi.mocked(isMultiHopSwap).mockReturnValue(true)
    vi.mocked(localizeLocation).mockImplementation((_chain, location) => location)
    vi.mocked(createAsset).mockReturnValue(ASSET)
    vi.mocked(prepareCommonExecuteXcm).mockReturnValue(PREPARED_XCM)
    vi.mocked(createBaseExecuteXcm)
      .mockReturnValueOnce([{ ClearOrigin: undefined }])
      .mockReturnValueOnce([{ RefundSurplus: undefined }])
    vi.mocked(getParaId).mockReturnValue(99)

    const minOut = 123n
    const calculateMinAmountOut = vi.fn().mockResolvedValue(minOut)
    const options = createOptions({
      api,
      chain: 'Kusama',
      exchangeChain: 'AssetHubKusama',
      destChain: 'Shiden',
      calculateMinAmountOut,
      version: Version.V4,
      fees: {
        originFee: 0n,
        originReserveFee: 5n,
        exchangeFee: 10n,
        destReserveFee: 15n,
        destFee: 25n
      }
    })

    const result = await createSwapExecuteXcm(options)

    expect(isMultiHopSwap).toHaveBeenCalledWith(
      'AssetHubKusama',
      options.assetInfoFrom,
      options.assetInfoTo
    )
    expect(calculateMinAmountOut).toHaveBeenCalledWith(1985n, ASSET_FROM, undefined)
    expect(createBaseExecuteXcm).toHaveBeenCalledTimes(2)
    expect(createBaseExecuteXcm).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        chain: 'AssetHubKusama',
        destChain: 'Shiden',
        feeAssetInfo: undefined,
        fees: { originFee: 0n, reserveFee: 15n, destFee: 25n }
      })
    )
    expect(createBaseExecuteXcm).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        chain: 'Kusama',
        destChain: 'AssetHubKusama',
        feeAssetInfo: undefined,
        fees: { originFee: 0n, reserveFee: 5n, destFee: 10n }
      })
    )
    const commonCall = vi.mocked(prepareCommonExecuteXcm).mock.calls[0][0]
    expect(commonCall.fees).toEqual({ originFee: 0n, reserveFee: 0n, destFee: 0n })
    expect(result).toEqual({
      [Version.V4]: [...PREPARED_XCM.prefix, { RefundSurplus: undefined }]
    })
  })

  it('throws AmountTooLowError when amount out does not cover the destination reserve fee', async () => {
    vi.mocked(isMultiHopSwap).mockReturnValue(false)
    vi.mocked(createAsset).mockReturnValue(ASSET)
    vi.mocked(prepareCommonExecuteXcm).mockReturnValue(PREPARED_XCM)

    const options = createOptions({
      destChain: 'AssetHubPolkadot',
      assetInfoTo: { ...ASSET_TO, amount: 20n }
    })

    await expect(createSwapExecuteXcm(options)).rejects.toThrow(AmountTooLowError)
    expect(createBaseExecuteXcm).not.toHaveBeenCalled()
  })

  describe('Ethereum destination', () => {
    const mockApi = createTestApi()
    const createApiForChain = vi.spyOn(mockApi, 'createApiForChain')
    let findNativeAssetInfoOrThrow: MockInstance<typeof mockApi.findNativeAssetInfoOrThrow>

    const wethFrom: WithAmount<TAssetInfo> = {
      amount: 5000n,
      location: { parents: 1, interior: 'Here' },
      symbol: 'WETH',
      decimals: 18,
      existentialDeposit: '1000'
    }

    const wethTo: WithAmount<TAssetInfo> = {
      amount: 3000n,
      location: LOCATION,
      symbol: 'WETH',
      decimals: 18,
      existentialDeposit: '1000',
      assetId: '0x123'
    }

    const baseEthOptions = createOptions({
      api: mockApi,
      chain: 'Hydration',
      exchangeChain: 'AssetHubPolkadot',
      destChain: 'Ethereum',
      assetInfoFrom: wethFrom,
      assetInfoTo: wethTo,
      currencyTo: { symbol: 'WETH' },
      sender: 'sender1',
      recipient: 'ethAddr',
      paraIdTo: 1000,
      calculateMinAmountOut: vi.fn().mockResolvedValue(100n),
      fees: {
        originFee: 0n,
        originReserveFee: 10n,
        exchangeFee: 5n,
        destReserveFee: 20n,
        destFee: 0n
      }
    })

    beforeEach(() => {
      vi.mocked(isExternalChain).mockReturnValue(true)
      vi.mocked(getRelayChainOf).mockReturnValue('Polkadot')
      createApiForChain.mockResolvedValue(createTestApi())
      findNativeAssetInfoOrThrow = vi.spyOn(mockApi, 'findNativeAssetInfoOrThrow').mockReturnValue({
        symbol: 'DOT',
        decimals: 10,
        existentialDeposit: '1000',
        location: { parents: 1, interior: 'Here' }
      })
      vi.mocked(getParaEthTransferFees).mockResolvedValue([500n, 200n])
      vi.mocked(isAssetEqual).mockReturnValue(false)
      vi.spyOn(mockApi, 'findAssetInfoOrThrow').mockReturnValue({
        symbol: 'WETH',
        decimals: 18,
        existentialDeposit: '1000',
        location: LOCATION,
        assetId: '0x123'
      })
      vi.mocked(generateMessageId).mockResolvedValue('msg-id-1')
      vi.mocked(createEthereumBridgeInstructions).mockReturnValue([{ SetTopic: 'snowbridge' }])
      vi.mocked(isMultiHopSwap).mockReturnValue(false)
      vi.mocked(createAsset).mockReturnValue(ASSET)
      vi.mocked(createAssetsFilter).mockReturnValue(ASSETS_FILTER)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(getParaId).mockReturnValue(1000)
      vi.mocked(prepareCommonExecuteXcm).mockReturnValue(PREPARED_XCM)
      vi.mocked(createBaseExecuteXcm).mockReturnValue([{ ClearOrigin: undefined }])
    })

    it('sets up separate fee asset when main asset is not DOT', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)

      await createSwapExecuteXcm(baseEthOptions)

      expect(findNativeAssetInfoOrThrow).toHaveBeenCalledWith('Polkadot')

      const [commonCall, , depositFeeAsset] = vi.mocked(prepareCommonExecuteXcm).mock.calls[0]
      expect(commonCall.feeAssetInfo).toBeDefined()
      expect(depositFeeAsset).toBe(false)
      expect(commonCall.useJitWithdraw).toBe(true)
      expect(commonCall.fees).toEqual({ originFee: 700n, reserveFee: 0n, destFee: 0n })

      // bridge fee pool in DOT is offered on every leg
      expect(createBaseExecuteXcm).toHaveBeenCalledWith(
        expect.objectContaining({
          chain: 'Hydration',
          destChain: 'AssetHubPolkadot',
          feeAssetInfo: expect.objectContaining({ symbol: 'DOT' }),
          fees: { originFee: 700n, reserveFee: 700n, destFee: 700n }
        })
      )
    })

    it('does not set separate fee asset when main asset IS DOT', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(true)

      await createSwapExecuteXcm(baseEthOptions)

      const commonCall = vi.mocked(prepareCommonExecuteXcm).mock.calls[0][0]
      expect(commonCall.feeAssetInfo).toBeUndefined()
      expect(commonCall.useJitWithdraw).toBe(true)
      expect(commonCall.fees).toEqual({ originFee: 0n, reserveFee: 0n, destFee: 0n })

      expect(createBaseExecuteXcm).toHaveBeenCalledWith(
        expect.objectContaining({
          chain: 'Hydration',
          destChain: 'AssetHubPolkadot',
          feeAssetInfo: undefined,
          fees: { originFee: 0n, reserveFee: 10n, destFee: 700n }
        })
      )
    })

    it('generates snowbridge instructions for Ethereum dest', async () => {
      await createSwapExecuteXcm(baseEthOptions)

      expect(generateMessageId).toHaveBeenCalled()
      expect(createEthereumBridgeInstructions).toHaveBeenCalled()
    })

    it('uses snowbridge instructions directly when exchange chain is AssetHub', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)
      vi.mocked(createBaseExecuteXcm).mockReturnValue([{ ClearOrigin: undefined }])

      const ahOptions: TestOptions = {
        ...baseEthOptions,
        exchangeChain: 'AssetHubPolkadot'
      }

      await createSwapExecuteXcm(ahOptions)

      expect(createBaseExecuteXcm).toHaveBeenCalledTimes(1)
    })
  })

  describe('user fee asset', () => {
    const FEE_ASSET: TAssetInfo = {
      symbol: 'USDC',
      decimals: 6,
      existentialDeposit: '1000',
      location: { parents: 1, interior: { X1: [{ Parachain: 1000 }] } }
    }

    const fees = {
      originFee: 1n,
      originReserveFee: 2n,
      exchangeFee: 3n,
      destReserveFee: 4n,
      destFee: 5n
    }

    const api = createTestApi()
    let findAssetInfo: MockInstance<typeof api.findAssetInfo>

    beforeEach(() => {
      findAssetInfo = vi.spyOn(api, 'findAssetInfo').mockReturnValue(FEE_ASSET)
      vi.mocked(isMultiHopSwap).mockReturnValue(false)
      vi.mocked(createAsset).mockReturnValue(ASSET)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAssetsFilter).mockReturnValue(ASSETS_FILTER)
      vi.mocked(prepareCommonExecuteXcm).mockReturnValue(PREPARED_XCM)
      vi.mocked(createBaseExecuteXcm).mockReturnValue([{ ClearOrigin: undefined }])
      vi.mocked(getParaId).mockReturnValue(2034)
    })

    it('pays every leg in the fee asset and withdraws the whole fee budget', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: FEE_ASSET,
          fees
        })
      )

      const commonCall = vi.mocked(prepareCommonExecuteXcm).mock.calls[0][0]
      expect(commonCall.feeAssetInfo).toBe(FEE_ASSET)
      expect(commonCall.fees).toEqual({ originFee: 15n, reserveFee: 0n, destFee: 0n })

      expect(createBaseExecuteXcm).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          chain: 'Hydration',
          destChain: 'Astar',
          assetInfo: ASSET_TO,
          feeAssetInfo: FEE_ASSET,
          fees: { originFee: 0n, reserveFee: 4n, destFee: 5n }
        })
      )
      expect(createBaseExecuteXcm).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({
          chain: 'AssetHubPolkadot',
          destChain: 'Hydration',
          assetInfo: ASSET_FROM,
          feeAssetInfo: FEE_ASSET,
          fees: { originFee: 0n, reserveFee: 2n, destFee: 3n }
        })
      )

      const { suffixXcm } = vi.mocked(createBaseExecuteXcm).mock.calls[1][0]
      expect(suffixXcm?.[0]).toMatchObject({ ExchangeAsset: { maximal: true } })
    })

    it('ignores a fee asset equal to the swapped asset', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(true)

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: ASSET_FROM,
          fees
        })
      )

      const commonCall = vi.mocked(prepareCommonExecuteXcm).mock.calls[0][0]
      expect(commonCall.feeAssetInfo).toBeUndefined()
      expect(commonCall.fees).toEqual({ originFee: 1n, reserveFee: 0n, destFee: 0n })

      expect(createBaseExecuteXcm).toHaveBeenCalledTimes(2)
      expect(createBaseExecuteXcm).toHaveBeenCalledWith(
        expect.objectContaining({ chain: 'AssetHubPolkadot', feeAssetInfo: undefined })
      )

      const { suffixXcm } = vi.mocked(createBaseExecuteXcm).mock.calls[1][0]
      expect(suffixXcm?.[0]).toMatchObject({ ExchangeAsset: { maximal: true } })
    })
    it('deposits the fee asset when its leftover reaches the final chain ED', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)
      findAssetInfo.mockReturnValue({ ...FEE_ASSET, existentialDeposit: '1' })

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: FEE_ASSET,
          fees
        })
      )

      expect(findAssetInfo).toHaveBeenCalledWith('Astar', { location: FEE_ASSET.location })
      expect(vi.mocked(prepareCommonExecuteXcm).mock.calls[0][2]).toBe(true)
    })

    it('deposits only the swapped asset when the fee asset leftover is below the final chain ED', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: FEE_ASSET,
          fees
        })
      )

      expect(vi.mocked(prepareCommonExecuteXcm).mock.calls[0][2]).toBe(false)
    })

    it('checks the fee asset ED on the exchange chain when it is the final chain', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)
      findAssetInfo.mockReturnValue({ ...FEE_ASSET, existentialDeposit: '1' })

      await createSwapExecuteXcm(
        createOptions({ api, chain: 'AssetHubPolkadot', feeAssetInfo: FEE_ASSET, fees })
      )

      expect(findAssetInfo).toHaveBeenCalledWith('Hydration', { location: FEE_ASSET.location })
      expect(vi.mocked(prepareCommonExecuteXcm).mock.calls[0][2]).toBe(true)
    })

    it('deposits only the swapped asset when the fee asset is not found on the final chain', async () => {
      vi.mocked(isAssetEqual).mockReturnValue(false)
      findAssetInfo.mockReturnValue(null)

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: FEE_ASSET,
          fees
        })
      )

      expect(vi.mocked(prepareCommonExecuteXcm).mock.calls[0][2]).toBe(false)
    })

    it('does not deposit the fee asset separately when it equals the received asset', async () => {
      vi.mocked(isAssetEqual).mockImplementation((a, b) => a === b)

      await createSwapExecuteXcm(
        createOptions({
          api,
          chain: 'AssetHubPolkadot',
          destChain: 'Astar',
          feeAssetInfo: ASSET_TO,
          fees
        })
      )

      expect(findAssetInfo).not.toHaveBeenCalled()
      expect(vi.mocked(prepareCommonExecuteXcm).mock.calls[0][2]).toBe(false)
    })
  })

  describe('createExchangeInstructions', () => {
    const api = createTestApi()

    const baseOptions = createOptions({
      api,
      exchangeChain: 'Hydration',
      assetInfoFrom: {
        ...ASSET_FROM,
        amount: 1000n
      },
      assetInfoTo: {
        ...ASSET_TO,
        amount: 500n
      },
      calculateMinAmountOut: vi.fn()
    })

    const feeAssetInfo: TAssetInfo = {
      symbol: 'USDC',
      decimals: 6,
      existentialDeposit: '1000',
      location: LOCATION
    }

    beforeEach(() => {
      vi.spyOn(api, 'findNativeAssetInfoOrThrow').mockReturnValue(ASSET_FROM)
      vi.mocked(createAssetsFilter).mockReturnValue(ASSETS_FILTER)
    })

    it('sells exactly the amount left after hop fees for at least the min amount out', async () => {
      vi.mocked(isMultiHopSwap).mockReturnValue(false)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAsset).mockReturnValue(ASSET)

      const result = await createExchangeInstructions(
        { ...baseOptions, chain: 'Astar', fees: { ...baseOptions.fees, exchangeFee: 10n } },
        undefined
      )

      expect(createAsset).toHaveBeenCalledWith(Version.V3, 980n, LOCATION)
      expect(result).toEqual([
        { ExchangeAsset: { give: { Definite: [ASSET] }, want: [ASSET], maximal: true } }
      ])
    })

    it('sells half of the amount for any amount out in the dummy fee dry run', async () => {
      vi.mocked(isMultiHopSwap).mockReturnValue(false)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAsset).mockReturnValue(ASSET)

      const result = await createExchangeInstructions({ ...baseOptions, chain: 'Astar' }, undefined)

      expect(createAsset).toHaveBeenCalledWith(Version.V3, 495n, LOCATION)
      expect(result).toEqual([
        {
          ExchangeAsset: {
            give: { Definite: [ASSET] },
            want: [{ ...ASSET, fun: { Fungible: 1n } }],
            maximal: true
          }
        }
      ])
    })

    it('sells the full amount in the dummy fee dry run when the origin is the exchange chain', async () => {
      vi.mocked(isMultiHopSwap).mockReturnValue(false)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAsset).mockReturnValue(ASSET)

      await createExchangeInstructions(baseOptions, undefined)

      expect(createAsset).toHaveBeenCalledWith(Version.V3, 1000n, LOCATION)
    })

    it('quotes the first hop without slippage and gives only the swapped native amount in the second hop when the fee asset is the native asset', async () => {
      vi.mocked(isMultiHopSwap).mockReturnValue(true)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAsset).mockReturnValue(ASSET)
      const calculateMinAmountOut = vi.fn().mockResolvedValue(400n)
      const options = createOptions({ api, calculateMinAmountOut })

      vi.mocked(isAssetEqual).mockReturnValue(true)
      const [firstHop, nativeFeeHop] = await createExchangeInstructions(options, ASSET_FROM)

      expect(isAssetEqual).toHaveBeenCalledWith(ASSET_FROM, ASSET_FROM)
      expect(calculateMinAmountOut).toHaveBeenLastCalledWith(2000n, ASSET_FROM, '0')
      expect(firstHop).toMatchObject({
        ExchangeAsset: { give: { Definite: [ASSET] }, maximal: true }
      })
      expect(nativeFeeHop).toMatchObject({
        ExchangeAsset: { give: { Definite: [ASSET] }, maximal: true }
      })

      vi.mocked(isAssetEqual).mockReturnValue(false)
      const [, otherFeeHop] = await createExchangeInstructions(options, feeAssetInfo)

      expect(calculateMinAmountOut).toHaveBeenLastCalledWith(2000n, ASSET_FROM, undefined)
      expect(otherFeeHop).toMatchObject({
        ExchangeAsset: { give: ASSETS_FILTER, maximal: true }
      })
    })

    it('does not subtract hop fees from the multi-hop amount when fees are paid separately', async () => {
      vi.mocked(isMultiHopSwap).mockReturnValue(true)
      vi.mocked(localizeLocation).mockReturnValue(LOCATION)
      vi.mocked(createAsset).mockReturnValue(ASSET)
      const calculateMinAmountOut = vi.fn().mockResolvedValue(400n)
      const options = createOptions({
        api,
        chain: 'Astar',
        assetInfoFrom: { ...ASSET_FROM, amount: 1000n },
        calculateMinAmountOut,
        fees: {
          originFee: 0n,
          originReserveFee: 5n,
          exchangeFee: 10n,
          destReserveFee: 0n,
          destFee: 0n
        }
      })

      await createExchangeInstructions(options, feeAssetInfo)
      expect(calculateMinAmountOut).toHaveBeenLastCalledWith(1000n, ASSET_FROM, undefined)

      await createExchangeInstructions(options, undefined)
      expect(calculateMinAmountOut).toHaveBeenLastCalledWith(985n, ASSET_FROM, undefined)
    })
  })
})
