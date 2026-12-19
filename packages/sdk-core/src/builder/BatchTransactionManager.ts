import type { TSubstrateChain } from '@paraspell/sdk-common'

import type { PolkadotApi } from '../api/PolkadotApi'
import { TX_CLIENT_TIMEOUT_MS } from '../constants'
import { BatchValidationError } from '../errors'
import type { TBatchedTransferOptions } from '../types'
import { BatchMode, type TBatchOptions } from '../types'
import { assertSubstrateOrigin, createTransferOrSwap } from '../utils'
import { normalizeAmountAll } from './normalizeAmountAll'

class BatchTransactionManager<TApi, TRes, TSigner, TCustomChain extends string = never> {
  transactionOptions: TBatchedTransferOptions<TApi, TRes, TSigner, TCustomChain>[] = []

  addTransaction(options: TBatchedTransferOptions<TApi, TRes, TSigner, TCustomChain>) {
    this.transactionOptions.push(options)
  }

  isEmpty() {
    return this.transactionOptions.length === 0
  }

  async buildBatch(
    api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
    from: TSubstrateChain,
    options: TBatchOptions = { mode: BatchMode.BATCH_ALL }
  ): Promise<TRes> {
    await api.init(from, TX_CLIENT_TIMEOUT_MS)

    const { mode } = options
    // Snapshot the batch being built. Transactions added while the build is
    // in flight belong to the next batch, not this one.
    const batch = [...this.transactionOptions]
    if (batch.length === 0) {
      throw new BatchValidationError('No transactions to batch.')
    }

    const sameFrom = batch.every(tx => tx.from === from)

    if (!sameFrom) {
      throw new BatchValidationError('All transactions must have the same origin.')
    }

    const normalized = await Promise.all(
      batch.map(async opts => {
        const { builder } = opts
        return normalizeAmountAll(api, builder, opts)
      })
    )

    const txs = await Promise.all(
      normalized.map(({ options }) => {
        const { from: origin } = options
        assertSubstrateOrigin(origin)
        return createTransferOrSwap({ ...options, from: origin })
      })
    )

    for (const [i, { builder }] of batch.entries()) {
      const { options } = normalized[i]
      await builder['maybePerformXcmFormatCheck'](txs[i], { ...options, from }, false)
    }

    const result = await api.callBatchMethod(txs, mode)

    // A successful build consumes the batch: the same transfers must never
    // be built (and potentially submitted) twice, and the builder must be
    // reusable for a plain build() afterwards. On failure the batch is
    // kept so the caller can fix the problem and retry.
    this.transactionOptions = this.transactionOptions.filter(tx => !batch.includes(tx))

    return result
  }
}

export default BatchTransactionManager
