import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../../api'
import type { TSerializedExtrinsics, TWeight, TXcmVersioned } from '../../../types'
import { createExecuteCall } from './createExecuteCall'

describe('createExecuteCall', () => {
  const mockChain = 'Hydration'
  const api = {
    getXcmPallet: vi.fn().mockReturnValue('PolkadotXcm')
  } as unknown as PolkadotApi<unknown, unknown, unknown>

  it('should return correct serialized api call with given xcm and maxWeight', () => {
    const fakeXcm = {
      V4: [{ someInstruction: 'someValue' }]
    } as TXcmVersioned<unknown>

    const maxWeight: TWeight = {
      refTime: 123n,
      proofSize: 456n
    }

    const expected: TSerializedExtrinsics = {
      module: 'PolkadotXcm',
      method: 'execute',
      params: {
        message: fakeXcm,
        max_weight: {
          ref_time: 123n,
          proof_size: 456n
        }
      }
    }

    const getXcmPalletSpy = vi.spyOn(api, 'getXcmPallet')

    const result = createExecuteCall(api, mockChain, fakeXcm, maxWeight)

    expect(getXcmPalletSpy).toHaveBeenCalledWith(mockChain)
    expect(result).toEqual(expected)
  })
})
