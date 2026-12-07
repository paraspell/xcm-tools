import type { TAssetInfo } from '@paraspell/assets'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import { getAssetBalanceInternal } from '../../balance'
import type { TBuildOriginInfoOptions } from '../../types'
import { buildOriginInfo } from './buildOriginInfo'

vi.mock('@paraspell/assets', { spy: true })

vi.mock('../../balance')

describe('buildOriginInfo', () => {
  const ED = 1000000000n

  const dotAsset = {
    symbol: 'DOT',
    assetId: '1',
    decimals: 10,
    existentialDeposit: ED.toString(),
    location: { parents: 1, interior: { Here: null } }
  } as TAssetInfo

  const usdtAsset = {
    symbol: 'USDT',
    assetId: '1984',
    decimals: 6,
    existentialDeposit: '1000000',
    location: {
      parents: 1,
      interior: {
        X2: [{ PalletInstance: 50 }, { GeneralIndex: '1984' }]
      }
    }
  } as TAssetInfo

  let mockApi: PolkadotApi<unknown, unknown, unknown>
  let baseOptions: Omit<TBuildOriginInfoOptions<unknown, unknown, unknown>, 'assets' | 'amount'>

  const mockBalance = (balance: bigint) =>
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(balance)

  const build = (asset: TAssetInfo, amount: bigint) =>
    buildOriginInfo({
      ...baseOptions,
      assets: [{ ...asset, amount }],
      amount
    })

  beforeEach(() => {
    vi.mocked(getAssetBalanceInternal).mockReset()

    mockApi = {
      findNativeAssetInfoOrThrow: vi.fn().mockReturnValue(dotAsset)
    } as unknown as PolkadotApi<unknown, unknown, unknown>

    baseOptions = {
      api: mockApi,
      origin: 'Astar',
      sender: 'senderAlice',
      originFee: 0n,
      originFeeAsset: dotAsset,
      isOriginFeeAsset: true
    }
  })

  it('treats a native balance as sufficient when the whole reported balance is spent', async () => {
    // The system pallet reports free minus the existential deposit, so spending the reported
    // balance leaves exactly the ED on chain and the transfer is valid.
    mockBalance(5000000000n)

    const { selectedCurrency } = await build(dotAsset, 5000000000n)

    expect(selectedCurrency[0].balance).toBe(5000000000n)
    expect(selectedCurrency[0].balanceAfter).toBe(0n)
    expect(selectedCurrency[0].sufficient).toBe(true)
  })

  it('treats a native balance as insufficient when the amount exceeds the reported balance', async () => {
    mockBalance(5000000000n)

    const { selectedCurrency } = await build(dotAsset, 5000000001n)

    expect(selectedCurrency[0].sufficient).toBe(false)
  })

  it('still applies the existential deposit floor to a non-native asset', async () => {
    mockBalance(100000000n)

    const { selectedCurrency } = await build(usdtAsset, 99500000n)

    expect(selectedCurrency[0].balanceAfter).toBe(500000n)
    expect(selectedCurrency[0].sufficient).toBe(false)
  })

  it('accepts a non-native asset when the remainder is at least the existential deposit', async () => {
    mockBalance(100000000n)

    const { selectedCurrency } = await build(usdtAsset, 99000000n)

    expect(selectedCurrency[0].balanceAfter).toBe(1000000n)
    expect(selectedCurrency[0].sufficient).toBe(true)
  })
})
