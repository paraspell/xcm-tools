// Contains tests for different Asset queries used in XCM call creation

import type { TLocation } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { DuplicateAssetError } from '../../errors'
import type { TAssetInfo } from '../../types'
import { getNativeAssetsImpl, getOtherAssetsImpl } from '../assets'
import { Foreign, ForeignAbstract, Native } from '../assetSelectors'
import { findAssetInfo } from './findAssetInfo'

vi.mock('../assets')

const MOCK_ETH_LOCATION: TLocation = {
  parents: 2,
  interior: {
    X1: [
      {
        GlobalConsensus: {
          Ethereum: {
            chainId: 1
          }
        }
      }
    ]
  }
}

describe('findAssetInfo', () => {
  const dotAsset: TAssetInfo = {
    symbol: 'DOT',
    decimals: 10,
    existentialDeposit: '1000',
    assetId: '1',
    location: {
      parents: 1,
      interior: 'Here'
    }
  }

  const ksmAsset: TAssetInfo = {
    symbol: 'KSM',
    decimals: 12,
    existentialDeposit: '1000',
    assetId: '1',
    location: {
      parents: 2,
      interior: 'Here'
    }
  }

  const ztgAsset: TAssetInfo = {
    symbol: 'ZTG',
    decimals: 18,
    existentialDeposit: '1000',
    assetId: '2',
    location: {
      parents: 1,
      interior: { X1: [{ Parachain: 999 }] }
    }
  }

  const wethAsset: TAssetInfo = {
    symbol: 'WETH',
    decimals: 18,
    existentialDeposit: '1000',
    assetId: '3',
    location: MOCK_ETH_LOCATION
  }

  const glmrAsset: TAssetInfo = {
    symbol: 'GLMR',
    decimals: 18,
    existentialDeposit: '1000',
    assetId: '4',
    location: {
      parents: 1,
      interior: { X1: [{ Parachain: 2000 }] }
    }
  }

  const usdtLoc: TLocation = {
    parents: 1,
    interior: {
      X3: [
        {
          Parachain: 1000
        },
        {
          PalletInstance: 50
        },
        {
          GeneralIndex: 1984
        }
      ]
    }
  }

  beforeEach(() => {
    vi.mocked(getNativeAssetsImpl).mockReturnValue([])
    vi.mocked(getOtherAssetsImpl).mockReturnValue([])
  })

  it('finds asset by explicit id', () => {
    vi.mocked(getNativeAssetsImpl).mockReturnValue([ztgAsset])
    vi.mocked(getOtherAssetsImpl).mockReturnValue([])

    const result = findAssetInfo('Polkadot', { id: '2' })

    expect(result).toBe(ztgAsset)
  })

  it('should find assetId for KSM asset in AssetHubKusama', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([ksmAsset])
    const asset = findAssetInfo('AssetHubKusama', { symbol: Foreign('KSM') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset starting with "xc" for Pendulum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([ztgAsset])
    const asset = findAssetInfo('Pendulum', { symbol: 'xcZTG' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset starting with "xc" for Pendulum using Foreign selector', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...ztgAsset,
        symbol: 'xcZTG'
      }
    ])
    const asset = findAssetInfo('Pendulum', { symbol: Foreign('xcZTG') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset starting with "xc" for Pendulum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...wethAsset,
        symbol: 'WETH.e'
      }
    ])
    const asset = findAssetInfo('Pendulum', { symbol: 'xcWETH.e' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset starting with "xc" for Pendulum using Foreign selector', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...wethAsset,
        symbol: 'WETH.e'
      }
    ])
    const asset = findAssetInfo('Pendulum', { symbol: Foreign('xcWETH.e') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on AssetHubPolkadot', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'WETH.e' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on AssetHubPolkadot', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: Foreign('WETH.e') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('Ethereum', { symbol: Foreign('WETH.e') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'WETH.e' }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on Ethereum when entered without suffix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'WETH' }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should find asset without .e to match e', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([ztgAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: Foreign('ZTG.e') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on Ethereum when entered without suffix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: Foreign('WETH') }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should find weth with suffix on Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('Ethereum', { symbol: Foreign('WETH') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should find weth with suffix on Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('Ethereum', { symbol: Foreign('WETH.e') }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should find weth with suffix on Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('Ethereum', { symbol: Foreign('WETH') }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should throw when multiple Ethereum assets share the symbol and destination is Ethereum', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset, { ...wethAsset, assetId: '4' }])
    expect(() => findAssetInfo('Ethereum', { symbol: 'WETH' }, 'Ethereum')).toThrow(
      DuplicateAssetError
    )
    expect(() => findAssetInfo('Ethereum', { symbol: Foreign('WETH') }, 'Ethereum')).toThrow(
      DuplicateAssetError
    )
  })

  it('should throw when multiple Ethereum assets match a symbol with .e suffix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset, { ...wethAsset, assetId: '4' }])
    expect(() => findAssetInfo('Ethereum', { symbol: 'WETH.e' })).toThrow(DuplicateAssetError)
    expect(() => findAssetInfo('Ethereum', { symbol: Foreign('WETH.e') })).toThrow(
      DuplicateAssetError
    )
  })

  it('should keep symbol case when stripping .e suffix for Ethereum destination', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      { ...wethAsset, symbol: 'tBTC', assetId: '4' },
      { ...wethAsset, symbol: 'TBTC', assetId: '5' }
    ])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'tBTC.e' }, 'Ethereum')
    expect(asset?.assetId).toBe('4')
  })

  it('Should find asset ending with .e on AssetHubPolkadot with duplicates', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...ztgAsset,
        assetId: '1'
      },
      {
        ...ztgAsset,
        assetId: '2'
      }
    ])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'ZTG.e' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find asset ending with .e on AssetHubPolkadot ', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...ztgAsset,
        assetId: '1',
        symbol: 'WTH.e'
      },
      {
        ...ztgAsset,
        assetId: '2',
        symbol: 'WTH.e'
      }
    ])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'WTH.e' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should not find asset with xc prefix on Astar becuase of duplicates', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1'
      },
      {
        ...dotAsset,
        assetId: '2'
      }
    ])
    vi.mocked(getNativeAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        isNative: true
      }
    ])
    expect(() => findAssetInfo('Astar', { symbol: 'xcDOT' })).toThrow()
  })

  it('Should throw error when duplicate dot asset on Hydration', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1'
      },
      {
        ...dotAsset,
        assetId: '2'
      }
    ])
    expect(() => findAssetInfo('Hydration', { symbol: 'DOT' })).toThrow()
  })

  it('should throw error when multiple assets found for symbol after stripping "xc" prefix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1'
      },
      {
        ...dotAsset,
        assetId: '2'
      }
    ])
    expect(() => findAssetInfo('Hydration', { symbol: 'xcDOT' })).toThrow()
  })

  it('should throw error when multiple assets found for symbol after adding "xc" prefix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...glmrAsset,
        assetId: '1',
        symbol: 'xcGLMR'
      },
      {
        ...glmrAsset,
        assetId: '2',
        symbol: 'xcGLMR'
      }
    ])
    expect(() => findAssetInfo('Hydration', { symbol: 'GLMR' })).toThrow()
  })

  it('should throw error when multiple assets found for symbol after adding "xc" prefix', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1',
        symbol: 'xcDOT'
      },
      {
        ...dotAsset,
        assetId: '2',
        symbol: 'xcDOT'
      }
    ])
    expect(() => findAssetInfo('Hydration', { symbol: Foreign('DOT') })).toThrow()
  })

  it('should find asset with xc prefix on Acala', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '2',
        symbol: 'xcDOT'
      }
    ])
    const asset = findAssetInfo('Acala', { symbol: Foreign('DOT') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('Should find ethereum assets', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])
    const asset = findAssetInfo('AssetHubPolkadot', { symbol: 'WETH' }, 'Ethereum')
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should find native asset on Acala', () => {
    vi.mocked(getNativeAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        isNative: true
      }
    ])
    const asset = findAssetInfo('Acala', { symbol: Native('DOT') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('decimals')
  })

  it('should find foreign abstract asset on Acala', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1',
        alias: 'DOT1'
      },
      {
        ...dotAsset,
        assetId: '2',
        alias: 'DOT2'
      }
    ])
    const asset = findAssetInfo('Acala', { symbol: ForeignAbstract('DOT1') })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should throw error when multiple matches in native and foreign assets', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        assetId: '1',
        alias: 'DOT1'
      },
      {
        ...dotAsset,
        assetId: '2',
        alias: 'DOT2'
      }
    ])
    vi.mocked(getNativeAssetsImpl).mockReturnValue([
      {
        ...dotAsset,
        isNative: true
      }
    ])
    expect(() => findAssetInfo('Acala', { symbol: Foreign('DOT') })).toThrow()
  })

  it('should find asset with lowercase matching', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        ...glmrAsset,
        assetId: '2',
        alias: 'glmr2'
      }
    ])
    const asset = findAssetInfo('Acala', { symbol: 'Glmr' })
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should not find asset DOT native asset when specifier not present and is not in assets', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([])
    vi.mocked(getNativeAssetsImpl).mockReturnValue([])
    const asset = findAssetInfo('Acala', { symbol: 'dot' })
    expect(asset).toBeNull()
  })

  it('Should return null when passing a location currency that is not present', () => {
    const asset = findAssetInfo(
      'Astar',
      {
        location: {
          parents: 1,
          interior: {
            X1: {
              PalletInstance: 1
            }
          }
        }
      },
      null
    )
    expect(asset).toBeNull()
  })

  it('should return asset when passing a location currency that is present', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        assetId: '2',
        symbol: 'dot',
        decimals: 12,
        existentialDeposit: '1000',
        location: usdtLoc
      }
    ])
    const asset = findAssetInfo(
      'Astar',
      {
        location: usdtLoc
      },
      null
    )
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should return asset when passing a location currency that is present', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        assetId: '2',
        symbol: 'dot',
        decimals: 12,
        existentialDeposit: '1000',
        location: usdtLoc
      }
    ])
    const asset = findAssetInfo(
      'Astar',
      {
        location: JSON.stringify(usdtLoc)
      },
      null
    )
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('should prioritize location over symbol when both are present (e.g. a full TAssetInfo)', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([dotAsset, ksmAsset])

    const asset = findAssetInfo('Polkadot', {
      symbol: dotAsset.symbol,
      location: ksmAsset.location
    })

    expect(asset).toBe(ksmAsset)
  })

  it('should return asset when passing a location currency with commas that is present', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([
      {
        assetId: '2',
        symbol: 'dot',
        decimals: 12,
        existentialDeposit: '1000',
        location: {
          parents: 1,
          interior: {
            X3: [
              {
                Parachain: '1000'
              },
              {
                PalletInstance: '50'
              },
              {
                GeneralIndex: '1,984'
              }
            ]
          }
        }
      }
    ])
    const asset = findAssetInfo(
      'Astar',
      {
        location: JSON.stringify({
          parents: 1,
          interior: {
            X3: [
              {
                Parachain: '1000'
              },
              {
                PalletInstance: '50'
              },
              {
                GeneralIndex: '1984'
              }
            ]
          }
        })
      },
      null
    )
    expect(asset).toHaveProperty('symbol')
    expect(asset).toHaveProperty('assetId')
  })

  it('finds a Polkadot-side asset by symbol for an Ethereum destination', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([dotAsset])

    expect(findAssetInfo('Hydration', { symbol: 'DOT' }, 'Ethereum')).toBe(dotAsset)
    expect(findAssetInfo('Hydration', { symbol: Foreign('DOT') }, 'Ethereum')).toBe(dotAsset)
  })

  it('finds a native asset by symbol for an Ethereum destination', () => {
    const mythAsset: TAssetInfo = {
      symbol: 'MYTH',
      decimals: 18,
      existentialDeposit: '1000',
      location: {
        parents: 1,
        interior: 'Here'
      }
    }
    vi.mocked(getNativeAssetsImpl).mockReturnValue([mythAsset])

    expect(findAssetInfo('Mythos', { symbol: 'MYTH' }, 'Ethereum')).toBe(mythAsset)
  })

  it('uses the EthereumTestnet chain id for symbol lookups', () => {
    const wethTestnetLocation: TLocation = {
      parents: 2,
      interior: {
        X1: [
          {
            GlobalConsensus: {
              Ethereum: {
                chainId: 11155111
              }
            }
          }
        ]
      }
    }
    const wethTestnet: TAssetInfo = {
      symbol: 'WETH',
      decimals: 18,
      existentialDeposit: '1000',
      location: wethTestnetLocation
    }
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethTestnet])

    expect(findAssetInfo('AssetHubPaseo', { symbol: 'WETH' }, 'EthereumTestnet')).toBe(wethTestnet)
  })

  it('does not fall back to a mainnet Ethereum asset for EthereumTestnet', () => {
    vi.mocked(getOtherAssetsImpl).mockReturnValue([wethAsset])

    expect(findAssetInfo('AssetHubPaseo', { symbol: 'WETH' }, 'EthereumTestnet')).toBeNull()
  })
})
