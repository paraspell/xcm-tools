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
    // Work on a snapshot so the batch can be cleared once it has been built.
    const batched = [...this.transactionOptions]

    if (batched.length === 0) {
      throw new BatchValidationError('No transactions to batch.')
    }

    const sameFrom = batched.every(tx => tx.from === from)

    if (!sameFrom) {
      throw new BatchValidationError('All transactions must have the same origin.')
    }

    const normalized = await Promise.all(
      batched.map(async opts => {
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

    for (const [i, { builder }] of batched.entries()) {
      const { options } = normalized[i]
      await builder['maybePerformXcmFormatCheck'](txs[i], { ...options, from }, false)
    }

    const batchTx = await api.callBatchMethod(txs, mode)

    // The batch has been consumed. Remove the built transactions so that a second
    // buildBatch() call does not return the same transfers again, and so that the
    // builder can be used for a plain build() afterwards.
    this.transactionOptions = this.transactionOptions.filter(opts => !batched.includes(opts))

    return batchTx
  }
}

export default BatchTransactionManager
