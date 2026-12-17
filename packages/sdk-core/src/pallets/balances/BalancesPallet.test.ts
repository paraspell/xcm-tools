import { type TAssetInfo, type WithAmount } from '@paraspell/assets'
import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import type SubstrateChain from '../../chains/SubstrateChain'
import type { TMintConfig } from '../../types'
import { BalancesPallet } from './BalancesPallet'

const apiMock = {} as unknown as PolkadotApi<unknown, unknown, unknown>

const chainMock = (config: TMintConfig) =>
  ({ resolveMintConfig: vi.fn().mockReturnValue(config) }) as unknown as SubstrateChain<
    unknown,
    unknown,
    unknown
  >

describe('BalancesPallet.mint', () => {
  it('wraps the address as { Id } when useIdPrefix is set and adds the amount to the balance', async () => {
    const pallet = new BalancesPallet('Balances')
    const address = '5FbrsAddr'
    const asset = { amount: 111n } as WithAmount<TAssetInfo>

    const res = await pallet.mint(apiMock, address, asset, 10n, chainMock({ useIdPrefix: true }))

    expect(res.balanceTx.module).toBe('Balances')
    expect(res.balanceTx.method).toBe('force_set_balance')
    expect(res.balanceTx.params.who).toEqual({ Id: address })
    expect(res.balanceTx.params.new_free).toBe(121n)
  })

  it('uses the raw address when useIdPrefix is false', async () => {
    const pallet = new BalancesPallet('Balances')
    const address = '0xAlice'
    const asset = { amount: 444n } as WithAmount<TAssetInfo>

    const res = await pallet.mint(apiMock, address, asset, 0n, chainMock({ useIdPrefix: false }))

    expect(res.balanceTx.params.who).toBe(address)
    expect(res.balanceTx.params.new_free).toBe(444n)
  })
})

describe('BalancesPallet.getBalance', () => {
  it.each([
    ['bigint', 123n, 123n],
    ['number (PJS toJSON)', 10000, 10000n],
    [
      'hex string (PJS toJSON > 2^53 - 1)',
      '0x0000000000000111c1c1622b8aa99925',
      0x111c1c1622b8aa99925n
    ]
  ])(
    'returns bigint when queryState resolves with %s free balance',
    async (_label, free, expected) => {
      const pallet = new BalancesPallet('Balances')
      const queryState = vi.fn().mockResolvedValue({ free })
      const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>

      const balance = await pallet.getBalance(api, '5FbrsAddr')

      expect(queryState).toHaveBeenCalledWith({
        module: 'Balances',
        method: 'Account',
        params: ['5FbrsAddr']
      })
      expect(typeof balance).toBe('bigint')
      expect(balance).toBe(expected)
    }
  )

  it('returns 0n when queryState resolves with null or undefined', async () => {
    const pallet = new BalancesPallet('Balances')
    const queryState = vi.fn().mockResolvedValue(null)
    const api = { queryState } as unknown as PolkadotApi<unknown, unknown, unknown>

    await expect(pallet.getBalance(api, '5FbrsAddr')).resolves.toBe(0n)
  })
})
