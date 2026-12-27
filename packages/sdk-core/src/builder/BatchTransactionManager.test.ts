import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../api/PolkadotApi'
import type { TBatchedTransferOptions, TTransferBaseOptions } from '../types'
import { BatchMode } from '../types'
import { createTransferOrSwap } from '../utils'
import BatchTransactionManager from './BatchTransactionManager'
import type { GeneralBuilder } from './Builder'

vi.mock('../utils')

const mockApi = {
  init: vi.fn(),
  getApi: vi.fn(),
  callBatchMethod: vi.fn()
} as unknown as PolkadotApi<unknown, unknown, unknown>

const createBuilder = (maybePerformXcmFormatCheck = vi.fn()) =>
  ({
    createTxFactory: vi.fn(() => vi.fn()),
    maybePerformXcmFormatCheck
  }) as unknown as GeneralBuilder<
    unknown,
    unknown,
    unknown,
    TTransferBaseOptions<unknown, unknown, unknown>
  >

const createTransferOptions = (
  overrides: Partial<TBatchedTransferOptions<unknown, unknown, unknown>> = {}
): TBatchedTransferOptions<unknown, unknown, unknown> => ({
  from: 'Acala',
  api: mockApi,
  to: 'Hydration',
  currency: { symbol: 'ACA', amount: 100 },
  recipient: 'address',
  builder: createBuilder(),
  ...overrides
})

describe('BatchTransactionManager', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('addTransaction', () => {
    it('adds a transaction to the manager', () => {
      const manager = new BatchTransactionManager()
      expect(manager.isEmpty()).toBe(true)
      manager.addTransaction(createTransferOptions())
      expect(manager.isEmpty()).toBe(false)
    })
  })

  describe('isEmpty', () => {
    it('returns true when no transactions have been added', () => {
      const manager = new BatchTransactionManager()
      expect(manager.isEmpty()).toBe(true)
    })

    it('returns false when transactions are present', () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      expect(manager.isEmpty()).toBe(false)
    })
  })

  describe('buildBatch', () => {
    it('throws an error if there are no transactions', async () => {
      const manager = new BatchTransactionManager()
      await expect(
        manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      ).rejects.toThrow('No transactions to batch.')
    })

    it('calls sendTransaction for each added transaction and batches them with batchAll', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      expect(createTransferOrSwap).toHaveBeenCalledTimes(2)
    })

    it('uses batch when BATCH mode is selected', async () => {
      const spy = vi.spyOn(mockApi, 'callBatchMethod')
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH })

      expect(spy).toHaveBeenCalled()
    })

    it('uses batchAll when BATCH_ALL mode is selected', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })

      expect(createTransferOrSwap).toHaveBeenCalled()
    })

    it('performs XCM format check for each batched transaction', async () => {
      const formatCheck = vi.fn()
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions({ builder: createBuilder(formatCheck) }))
      manager.addTransaction(createTransferOptions({ builder: createBuilder(formatCheck) }))
      vi.mocked(createTransferOrSwap)
        .mockResolvedValueOnce({ hash: 'tx1' })
        .mockResolvedValueOnce({ hash: 'tx2' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })

      expect(formatCheck).toHaveBeenNthCalledWith(
        1,
        { hash: 'tx1' },
        expect.objectContaining({ from: 'Acala' }),
        false
      )
      expect(formatCheck).toHaveBeenNthCalledWith(
        2,
        { hash: 'tx2' },
        expect.objectContaining({ from: 'Acala' }),
        false
      )
    })

    it('clears the batch after a successful build', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })

      expect(manager.isEmpty()).toBe(true)
    })

    it('throws on a second buildBatch call instead of replaying the same transfers', async () => {
      const batchSpy = vi.spyOn(mockApi, 'callBatchMethod')
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })

      await expect(
        manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      ).rejects.toThrow('No transactions to batch.')
      expect(createTransferOrSwap).toHaveBeenCalledTimes(1)
      expect(batchSpy).toHaveBeenCalledTimes(1)
    })

    it('keeps the batch when building fails', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      manager.addTransaction(createTransferOptions({ from: 'Karura' }))

      await expect(
        manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      ).rejects.toThrow('All transactions must have the same origin.')
      expect(manager.isEmpty()).toBe(false)
    })

    it('keeps the batch when the batch call fails', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })
      vi.spyOn(mockApi, 'callBatchMethod').mockRejectedValueOnce(new Error('batch failed'))

      await expect(
        manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      ).rejects.toThrow('batch failed')
      expect(manager.isEmpty()).toBe(false)
    })

    it('keeps transactions added while a batch was being built', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      const lateTx = createTransferOptions({ recipient: 'otherAddress' })
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })
      vi.spyOn(mockApi, 'callBatchMethod').mockImplementationOnce(() => {
        manager.addTransaction(lateTx)
        return Promise.resolve({ hash: 'batch' })
      })

      await manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })

      expect(manager.transactionOptions).toEqual([lateTx])
    })

    it('should fail if different origins are used', async () => {
      const manager = new BatchTransactionManager()
      manager.addTransaction(createTransferOptions())
      manager.addTransaction(createTransferOptions({ from: 'Karura' }))
      vi.mocked(createTransferOrSwap).mockResolvedValue({ hash: 'hash' })

      await expect(
        manager.buildBatch(mockApi, 'Acala', { mode: BatchMode.BATCH_ALL })
      ).rejects.toThrow('All transactions must have the same origin.')
    })
  })
})
