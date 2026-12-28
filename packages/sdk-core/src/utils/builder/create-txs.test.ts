import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import type { GeneralBuilder } from '../../builder'
import { UnsupportedOperationError } from '../../errors'
import { createTransfer } from '../../transfer'
import type {
  TBuilderConfig,
  TCreateTxsOptions,
  TSubstrateTransferOptions,
  TTransferBaseOptionsWithSender
} from '../../types'
import { executeWithSwap } from '../swap'
import {
  computeOverridenAmount,
  createTransferOrSwap,
  createTransferOrSwapAll,
  createTxOverrideAmount,
  overrideTxAmount
} from './create-txs'

vi.mock('@paraspell/assets')
vi.mock('../assertions')
vi.mock('../../transfer')
vi.mock('../swap')

const makeApi = (config: TBuilderConfig<unknown>) =>
  ({
    config,
    findAssetInfoOrThrow: vi.fn(() => ({ decimals: 10 }))
  }) as unknown as PolkadotApi<unknown, unknown, unknown>

const baseOptions = {
  api: makeApi({}),
  from: 'Acala',
  to: 'Hydration',
  sender: 'SENDER',
  address: 'DEST',
  currency: { symbol: 'DOT', amount: '123' }
} as TCreateTxsOptions<unknown, unknown, unknown>

describe('computeOverridenAmount', () => {
  it('adds the increase to a human-readable amount without float errors', () => {
    const options = {
      ...baseOptions,
      api: makeApi({ abstractDecimals: true }),
      currency: { symbol: 'DOT', amount: '7.6606' }
    }

    const findAssetInfoOrThrowSpy = vi.spyOn(options.api, 'findAssetInfoOrThrow')

    expect(computeOverridenAmount(options, '1')).toBe(86_606_000_000n)
    expect(findAssetInfoOrThrowSpy).toHaveBeenCalledWith('Acala', options.currency, 'Hydration')
  })

  it('adds the increase to a raw amount when abstractDecimals is false', () => {
    const options = { ...baseOptions, api: makeApi({ abstractDecimals: false }) }

    expect(computeOverridenAmount(options, '100')).toBe(1_000_000_000_123n)
  })

  it('treats non-config objects as supporting abstractDecimals by default', () => {
    expect(computeOverridenAmount(baseOptions, '7')).toBe(1_300_000_000_000n)
  })

  it.each([true, false])(
    'returns only the increase when relative=false and abstractDecimals=%s',
    abstractDecimals => {
      const options = { ...baseOptions, api: makeApi({ abstractDecimals }) }

      expect(computeOverridenAmount(options, '100', false)).toBe(1_000_000_000_000n)
    }
  )
})

describe('overrideTxAmount', () => {
  it('calls builder.currency with overridden SUM(amount + increase) and builds tx', async () => {
    const options = { ...baseOptions, api: makeApi({ abstractDecimals: true }) }

    const builtTx = { kind: 'tx' }
    const builder = {
      currency: vi.fn().mockReturnThis(),
      buildInternal: vi.fn().mockResolvedValue({ tx: builtTx, options: {} })
    } as unknown as GeneralBuilder<
      unknown,
      unknown,
      unknown,
      TTransferBaseOptionsWithSender<unknown, unknown, unknown>
    >

    const currencySpy = vi.spyOn(builder, 'currency')

    const out = await overrideTxAmount(options, builder, '50')

    expect(currencySpy).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: 1_730_000_000_000n // 123 + 50
      })
    )
    expect(out).toBe(builtTx)
  })
})

describe('createTx', () => {
  it('when amount is undefined, builds real tx only (no override)', async () => {
    const realTx = { kind: 'realTx' }
    const currency = vi.fn().mockReturnThis()
    const buildInternal = vi.fn().mockResolvedValue({ tx: realTx, options: {} })
    const builder = { currency, buildInternal } as unknown as GeneralBuilder<
      unknown,
      unknown,
      unknown,
      TTransferBaseOptionsWithSender<unknown, unknown, unknown>
    >

    const res = await createTxOverrideAmount(baseOptions, builder, undefined)

    expect(buildInternal).toHaveBeenCalledTimes(1)
    expect(currency).not.toHaveBeenCalled()
    expect(res).toBe(realTx)
  })

  it('when amount is provided, uses override path and builds once', async () => {
    const options = { ...baseOptions, api: makeApi({ abstractDecimals: true }) }

    const tx = { kind: 'overrideTx' }
    const currency = vi.fn().mockReturnThis()
    const buildInternal = vi.fn().mockResolvedValue({ tx, options: {} })
    const builder = { currency, buildInternal } as unknown as GeneralBuilder<
      unknown,
      unknown,
      unknown,
      TTransferBaseOptionsWithSender<unknown, unknown, unknown>
    >

    const res = await createTxOverrideAmount(options, builder, '200')

    expect(currency).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 3_230_000_000_000n }) // 123 + 200
    )
    expect(buildInternal).toHaveBeenCalledTimes(1)
    expect(res).toBe(tx)
  })
})

const makeTransferOptions = (
  overrides: Partial<TSubstrateTransferOptions<unknown, unknown, unknown>> = {}
): TSubstrateTransferOptions<unknown, unknown, unknown> =>
  ({
    api: {
      api: 'mockApi',
      config: {}
    },
    from: 'Acala',
    to: 'Hydration',
    sender: 'SENDER',
    recipient: 'DEST',
    currency: { symbol: 'DOT', amount: '100' },
    isAmountAll: false,
    ...overrides
  }) as TSubstrateTransferOptions<unknown, unknown, unknown>

describe('createTransferOrSwapAll', () => {
  it('returns a single TRANSFER context when swapOptions is undefined', async () => {
    const mockTx = { kind: 'transfer' }
    vi.mocked(createTransfer).mockResolvedValue(mockTx)

    const options = makeTransferOptions()
    const result = await createTransferOrSwapAll(options)

    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      type: 'TRANSFER',
      api: 'mockApi',
      chain: 'Acala',
      tx: mockTx
    })
    expect(createTransfer).toHaveBeenCalledWith(options)
    expect(executeWithSwap).not.toHaveBeenCalled()
  })

  it('delegates to executeWithSwap when swapOptions is provided', async () => {
    const swapTxs = [
      { type: 'SWAP', api: 'api1', chain: 'Acala', tx: 'tx1' },
      { type: 'TRANSFER', api: 'api2', chain: 'Hydration', tx: 'tx2' }
    ]
    vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) => {
      const fakeBuilder = { build: vi.fn().mockResolvedValue(swapTxs) }
      return executor(fakeBuilder as never)
    })

    const swapOptions = {
      currencyTo: { symbol: 'GLMR' },
      exchange: undefined,
      slippage: 1
    }
    const options = makeTransferOptions({ swapOptions })
    const result = await createTransferOrSwapAll(options)

    expect(result).toEqual(swapTxs)
    expect(executeWithSwap).toHaveBeenCalled()
    expect(createTransfer).not.toHaveBeenCalled()
  })
})

describe('createTransferOrSwap', () => {
  it('returns the single transaction when createTransferOrSwapAll yields one result', async () => {
    const mockTx = { kind: 'singleTx' }
    vi.mocked(createTransfer).mockResolvedValue(mockTx)

    const options = makeTransferOptions()
    const result = await createTransferOrSwap(options)

    expect(result).toBe(mockTx)
  })

  it('throws UnsupportedOperationError when multiple transactions are returned', async () => {
    const multiTxs = [
      { type: 'SWAP', api: 'a1', chain: 'Acala', tx: 'tx1' },
      { type: 'TRANSFER', api: 'a2', chain: 'Hydration', tx: 'tx2' }
    ]
    vi.mocked(executeWithSwap).mockImplementation(async (_opts, executor) => {
      const fakeBuilder = { build: vi.fn().mockResolvedValue(multiTxs) }
      return executor(fakeBuilder as never)
    })

    const swapOptions = {
      currencyTo: { symbol: 'GLMR' },
      exchange: undefined,
      slippage: 1
    }
    const options = makeTransferOptions({ swapOptions })

    await expect(createTransferOrSwap(options)).rejects.toThrow(UnsupportedOperationError)
    await expect(createTransferOrSwap(options)).rejects.toThrow(/Use .buildAll\(\) instead/)
  })
})
