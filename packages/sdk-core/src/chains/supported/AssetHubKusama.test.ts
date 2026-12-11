import { Version } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ScenarioNotSupportedError } from '../../errors'
import { transferPolkadotXcm } from '../../pallets/polkadotXcm'
import { type TPolkadotXCMTransferOptions } from '../../types'
import { getChain } from '../../utils'
import { handleExecuteTransfer } from '../../utils/transfer'
import type AssetHubKusama from './AssetHubKusama'

vi.mock('../../pallets/polkadotXcm')
vi.mock('../../utils/transfer')

describe('transferPolkadotXCM', () => {
  let chain: AssetHubKusama<unknown, unknown, unknown>

  const mockExtrinsic = {} as unknown

  const mockInput = {
    api: {
      deserializeExtrinsics: vi.fn().mockReturnValue(mockExtrinsic)
    },
    assetInfo: {
      symbol: 'DOT',
      assetId: '123'
    },
    scenario: 'ParaToPara'
  } as unknown as TPolkadotXCMTransferOptions<unknown, unknown, unknown>

  beforeEach(() => {
    vi.resetAllMocks()
    chain = getChain<unknown, unknown, unknown, 'AssetHubKusama'>('AssetHubKusama')
    vi.mocked(transferPolkadotXcm).mockResolvedValue(mockExtrinsic)
  })

  it('should initialize with correct values', () => {
    expect(chain.chain).toBe('AssetHubKusama')
    expect(chain.info).toBe('KusamaAssetHub')
    expect(chain.ecosystem).toBe('Kusama')
    expect(chain.version).toBe(Version.V5)
  })

  it('should create typeAndThen call when transferPolkadotXcm is invoked', async () => {
    await chain.transferPolkadotXCM(mockInput)
    expect(transferPolkadotXcm).toHaveBeenCalledWith(mockInput)
  })

  it('throws ScenarioNotSupportedError for bridged DOT transfers in para to para scenarios', () => {
    const input = {
      ...mockInput,
      assetInfo: { symbol: 'DOT' }
    } as unknown as TPolkadotXCMTransferOptions<unknown, unknown, unknown>
    expect(() => chain.transferPolkadotXCM(input)).toThrow(ScenarioNotSupportedError)
  })

  it('allows bridged DOT transfers when destination is Curio', async () => {
    const input = {
      ...mockInput,
      assetInfo: { symbol: 'DOT' },
      destination: 'Curio'
    } as unknown as TPolkadotXCMTransferOptions<unknown, unknown, unknown>
    await chain.transferPolkadotXCM(input)
    expect(transferPolkadotXcm).toHaveBeenCalledWith(input)
  })

  it('routes through handleExecuteTransfer when a non-native fee asset is provided', async () => {
    const input = {
      ...mockInput,
      assetInfo: { symbol: 'KSM', isNative: true },
      feeAssetInfo: { symbol: 'USDt', assetId: '1984' },
      scenario: 'ParaToRelay',
      destination: 'Kusama'
    } as unknown as TPolkadotXCMTransferOptions<unknown, unknown, unknown>

    vi.mocked(handleExecuteTransfer).mockResolvedValue(mockExtrinsic)

    await chain.transferPolkadotXCM(input)
    expect(handleExecuteTransfer).toHaveBeenCalled()
    expect(transferPolkadotXcm).not.toHaveBeenCalled()
  })

  it('does not route through handleExecuteTransfer when no fee asset is provided', async () => {
    await chain.transferPolkadotXCM(mockInput)
    expect(handleExecuteTransfer).not.toHaveBeenCalled()
    expect(transferPolkadotXcm).toHaveBeenCalledWith(mockInput)
  })
})
