import { type TAssetInfo, type WithAmount } from '@paraspell/assets'
import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import type SubstrateChain from '../../chains/SubstrateChain'
import type { TMintConfig } from '../../types'
import { assertHasId } from '../../utils/assertions'
import { AssetsPallet } from './AssetsPallet'

vi.mock('../../utils/assertions')

const apiMock = {} as unknown as PolkadotApi<unknown, unknown, unknown>

const chainMock = (config: TMintConfig) =>
  ({
    chain: 'EnergyWebX',
    resolveMintConfig: vi.fn().mockReturnValue(config)
  }) as unknown as SubstrateChain<unknown, unknown, unknown>

describe('AssetsPallet.mint', () => {
  it('uses a Number id and { Id } beneficiary by default', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const asset = { assetId: '45', amount: 500n } as WithAmount<TAssetInfo>

    vi.mocked(assertHasId).mockImplementation(() => {})

    const res = await pallet.mint(apiMock, address, asset, 0n, chainMock({ useIdPrefix: true }))

    expect(assertHasId).toHaveBeenCalledTimes(1)
    expect(res.assetStatusTx?.module).toBe('Assets')
    expect(res.assetStatusTx?.method).toBe('force_asset_status')
    expect(typeof res.assetStatusTx?.params.id).toBe('number')
    expect(res.assetStatusTx?.params.id).toBe(45)
    expect(res.assetStatusTx?.params.owner).toEqual({ Id: address })
    expect(res.assetStatusTx?.params.min_balance).toBe(0n)
    expect(res.assetStatusTx?.params.is_sufficient).toBe(true)
    expect(res.assetStatusTx?.params.is_frozen).toBe(false)
    expect(res.balanceTx.module).toBe('Assets')
    expect(res.balanceTx.method).toBe('mint')
    expect(typeof res.balanceTx.params.id).toBe('number')
    expect(res.balanceTx.params.id).toBe(45)
    expect(res.balanceTx.params.beneficiary).toEqual({ Id: address })
    expect(res.balanceTx.params.amount).toBe(500n)
  })

  it('passes forceOrigin from mint config', async () => {
    const pallet = new AssetsPallet('Assets')
    const asset = { assetId: '1984', amount: 1n } as WithAmount<TAssetInfo>

    const res = await pallet.mint(
      apiMock,
      'addr',
      asset,
      0n,
      chainMock({ forceOrigin: { type: 'treasuryCouncil' } })
    )

    expect(res.forceOrigin).toEqual({ type: 'treasuryCouncil' })
  })

  it('uses a BigInt id and raw beneficiary', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '0xAlice'
    const asset = { assetId: '123', amount: 999n } as WithAmount<TAssetInfo>

    vi.mocked(assertHasId).mockImplementation(() => {})

    const res = await pallet.mint(
      apiMock,
      address,
      asset,
      0n,
      chainMock({ useIdPrefix: false, useBigIntId: true })
    )

    expect(assertHasId).toHaveBeenCalledTimes(1)
    expect(typeof res.assetStatusTx?.params.id).toBe('bigint')
    expect(res.assetStatusTx?.params.id).toBe(123n)
    expect(res.assetStatusTx?.params.owner).toBe(address)
    expect(res.balanceTx.params.id).toBe(123n)
    expect(res.balanceTx.params.beneficiary).toBe(address)
    expect(res.balanceTx.params.amount).toBe(999n)
  })

  it('uses the localized asset location as id and skips assertHasId', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const location = { parents: 1, interior: { X2: [{ Parachain: 3345 }, { GeneralIndex: 1 }] } }
    const localizedLocation = { parents: 0, interior: { X1: [{ GeneralIndex: 1 }] } }
    const asset = { location, amount: 500n } as WithAmount<TAssetInfo>
    const localizeLocation = vi.fn().mockReturnValue(localizedLocation)
    const api = { localizeLocation } as unknown as PolkadotApi<unknown, unknown, unknown>

    const res = await pallet.mint(
      api,
      address,
      asset,
      0n,
      chainMock({ useLocationId: true, useIdPrefix: true })
    )

    expect(assertHasId).not.toHaveBeenCalled()
    expect(localizeLocation).toHaveBeenCalledWith('EnergyWebX', location)
    expect(res.assetStatusTx?.params.id).toEqual(localizedLocation)
    expect(res.assetStatusTx?.params.owner).toEqual({ Id: address })
    expect(res.balanceTx.params.id).toEqual(localizedLocation)
    expect(res.balanceTx.params.beneficiary).toEqual({ Id: address })
    expect(res.balanceTx.params.amount).toBe(500n)
  })
})

describe('AssetsPallet.getBalance', () => {
  const expectBigIntRetry = async (message: string) => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const asset = { assetId: '77' } as TAssetInfo

    vi.mocked(assertHasId).mockImplementation(() => {})

    const queryState = vi
      .fn()
      .mockRejectedValueOnce(new Error(message))
      .mockResolvedValueOnce({ balance: 123n })

    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>

    const balance = await pallet.getBalance(api, address, asset)

    expect(queryState).toHaveBeenNthCalledWith(1, {
      module: 'Assets',
      method: 'Account',
      params: [77, address]
    })
    expect(queryState).toHaveBeenNthCalledWith(2, {
      module: 'Assets',
      method: 'Account',
      params: [77n, address]
    })
    expect(balance).toBe(123n)
  }

  it('retries with BigInt asset id when runtime entry is incompatible', async () => {
    await expectBigIntRetry('Incompatible runtime entry')
  })

  it('retries with BigInt asset id on API compatibility errors', async () => {
    await expectBigIntRetry('API Compatibility Error')
  })

  it('retries with BigInt asset id when the runtime expects an integer', async () => {
    await expectBigIntRetry('Number needs to be an integer')
  })
})

describe('AssetsPallet.getAssetState', () => {
  const asset = { assetId: '1984' } as TAssetInfo

  const setup = (details: unknown) => {
    const queryState = vi.fn().mockResolvedValue(details)
    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>
    return { api, queryState }
  }

  it('queries the Asset storage by asset id', async () => {
    const pallet = new AssetsPallet('Assets')
    const { api, queryState } = setup({ is_sufficient: true })

    await expect(pallet.getAssetState(api, asset)).resolves.toEqual({ isSufficient: true })

    expect(assertHasId).toHaveBeenCalledWith(asset)
    expect(queryState).toHaveBeenCalledWith({ module: 'Assets', method: 'Asset', params: [1984] })
  })

  it('normalizes camel case details', async () => {
    const pallet = new AssetsPallet('Assets')
    const { api } = setup({ isSufficient: false })

    await expect(pallet.getAssetState(api, asset)).resolves.toEqual({ isSufficient: false })
  })

  it('returns undefined when the asset is missing', async () => {
    const pallet = new AssetsPallet('Assets')
    const { api } = setup(null)

    await expect(pallet.getAssetState(api, asset)).resolves.toBeUndefined()
  })

  it('rethrows errors unrelated to the asset id type', async () => {
    const pallet = new AssetsPallet('Assets')
    const error = new Error('Connection lost')
    const queryState = vi.fn().mockRejectedValue(error)
    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>

    await expect(pallet.getAssetState(api, asset)).rejects.toBe(error)
    expect(queryState).toHaveBeenCalledOnce()
  })
})

describe('AssetsPallet asset id precision', () => {
  const U64_ASSET_ID = '18446744073709551623'
  const U128_MAX_ASSET_ID = '340282366920938463463374607431768211455'

  const setupBalanceQuery = () => {
    const queryState = vi.fn().mockResolvedValue({ balance: 5n })
    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>
    return { api, queryState }
  }

  it('queries a u64 asset id above Number.MAX_SAFE_INTEGER as BigInt', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const asset = { assetId: U64_ASSET_ID } as TAssetInfo
    const { api, queryState } = setupBalanceQuery()

    vi.mocked(assertHasId).mockImplementation(() => {})

    await expect(pallet.getBalance(api, address, asset)).resolves.toBe(5n)

    expect(BigInt(Number(U64_ASSET_ID))).not.toBe(BigInt(U64_ASSET_ID))
    expect(queryState).toHaveBeenCalledOnce()
    expect(queryState).toHaveBeenCalledWith({
      module: 'Assets',
      method: 'Account',
      params: [18446744073709551623n, address]
    })
  })

  it('keeps a u128 asset id at u128::MAX exact', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const asset = { assetId: U128_MAX_ASSET_ID } as TAssetInfo
    const { api, queryState } = setupBalanceQuery()

    vi.mocked(assertHasId).mockImplementation(() => {})

    await expect(pallet.getBalance(api, address, asset)).resolves.toBe(5n)

    expect(queryState).toHaveBeenCalledWith({
      module: 'Assets',
      method: 'Account',
      params: [340282366920938463463374607431768211455n, address]
    })
  })

  it('retries with BigInt when a Dedot u64/u128 shape rejects the number id', async () => {
    const pallet = new AssetsPallet('Assets')
    const address = '5FbrsAddr'
    const asset = { assetId: '1027' } as TAssetInfo

    vi.mocked(assertHasId).mockImplementation(() => {})

    const queryState = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Cannot convert 1027 to a BigInt'))
      .mockResolvedValueOnce({ balance: 7n })
    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>

    await expect(pallet.getBalance(api, address, asset)).resolves.toBe(7n)

    expect(queryState).toHaveBeenNthCalledWith(1, {
      module: 'Assets',
      method: 'Account',
      params: [1027, address]
    })
    expect(queryState).toHaveBeenNthCalledWith(2, {
      module: 'Assets',
      method: 'Account',
      params: [1027n, address]
    })
  })

  it('mints with a BigInt id when the id is not a safe integer', async () => {
    const pallet = new AssetsPallet('Assets')
    const asset = { assetId: U128_MAX_ASSET_ID, amount: 1n } as WithAmount<TAssetInfo>

    vi.mocked(assertHasId).mockImplementation(() => {})

    const res = await pallet.mint(apiMock, '0xAlice', asset, 0n, chainMock({ useIdPrefix: false }))

    expect(res.assetStatusTx?.params.id).toBe(340282366920938463463374607431768211455n)
    expect(res.balanceTx.params.id).toBe(340282366920938463463374607431768211455n)
  })
})
