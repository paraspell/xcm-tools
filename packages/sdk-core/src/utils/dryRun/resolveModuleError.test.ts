import type { TSubstrateChain } from '@paraspell/sdk-common'
import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import {
  PolkadotXcmError,
  PolkadotXcmExecutionError,
  type TModuleError,
  XTokensError
} from '../../types'
import { resolveModuleError } from './resolveModuleError'

describe('resolveModuleError', () => {
  const mockChain: TSubstrateChain = 'Acala'
  const api = {
    getSupportedPalletsDetails: vi.fn()
  } as unknown as PolkadotApi<unknown, unknown, unknown>

  it('should return the failure reason for XTokens pallet', () => {
    const error: TModuleError = { index: '1', error: '0x00' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 1, name: 'XTokens' }])

    const { reason } = resolveModuleError(api, mockChain, error)

    expect(reason).toBe(Object.values(XTokensError)[0])
  })

  it('should return the failure reason for PolkadotXcm pallet', () => {
    const error: TModuleError = { index: '2', error: '0x01' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 2, name: 'PolkadotXcm' }])

    const { reason } = resolveModuleError(api, mockChain, error)

    expect(reason).toBe(Object.values(PolkadotXcmError)[1])
  })

  it('should return the failure reason for PolkadotXcm pallet', () => {
    const error: TModuleError = { index: '2', error: '0x02' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 2, name: 'PolkadotXcm' }])

    const { reason } = resolveModuleError(api, mockChain, error)

    expect(reason).toBe(Object.values(PolkadotXcmError)[2])
  })

  it('should throw an error if pallet is not supported', () => {
    const error: TModuleError = { index: '3', error: '0x00' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 3, name: 'System' }])

    expect(() => resolveModuleError(api, mockChain, error)).toThrow(
      'Pallet System is not supported'
    )
  })

  it('should throw an error if pallet is not found', () => {
    const error: TModuleError = { index: '4', error: '0x00' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([])

    expect(() => resolveModuleError(api, mockChain, error)).toThrow('Pallet with index 4 not found')
  })

  it('should throw an error if error index is not found in the pallet', () => {
    const error: TModuleError = { index: '1', error: '0xff' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 1, name: 'XTokens' }])

    expect(() => resolveModuleError(api, mockChain, error)).toThrow(
      'Error index 255 not found in XTokens pallet'
    )
  })

  it('should return failure reason and sub-reason for LocalExecutionIncompleteWithError', () => {
    // 0x1c00 - 26 (LocalExecutionIncompleteWithError), 0x10 - 10 (UnknownClaim)
    const error: TModuleError = { index: '2', error: '0x1c001000' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 2, name: 'PolkadotXcm' }])

    const result = resolveModuleError(api, mockChain, error)

    expect(result).toEqual({
      reason: PolkadotXcmError.LocalExecutionIncompleteWithError,
      subReason: PolkadotXcmExecutionError.UnknownClaim,
      instructionIndex: 0
    })
  })

  it('should extract a non-zero instructionIndex for LocalExecutionIncompleteWithError', () => {
    // 0x1c - LocalExecutionIncompleteWithError, 0x03 - instruction index, 0x10 - UnknownClaim
    const error: TModuleError = { index: '2', error: '0x1c031000' }
    vi.spyOn(api, 'getSupportedPalletsDetails').mockReturnValue([{ index: 2, name: 'PolkadotXcm' }])

    const result = resolveModuleError(api, mockChain, error)

    expect(result).toEqual({
      reason: PolkadotXcmError.LocalExecutionIncompleteWithError,
      subReason: PolkadotXcmExecutionError.UnknownClaim,
      instructionIndex: 3
    })
  })
})
