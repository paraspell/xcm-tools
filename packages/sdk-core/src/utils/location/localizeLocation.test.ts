import type { TRelaychain } from '@paraspell/sdk-common'
import { isRelayChain, Parents, type TChain, type TLocation } from '@paraspell/sdk-common'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getParaId } from '../../chains/config'
import { RELAY_LOCATION } from '../../constants'
import { getRelayChainOf } from '../chain'
import { localizeLocation } from './localizeLocation'

vi.mock('../../chains/config')
vi.mock('../chain', () => ({
  getRelayChainOf: vi.fn()
}))
vi.mock('@paraspell/sdk-common', { spy: true })

describe('localizeLocation', () => {
  const relaychain: TRelaychain = 'Polkadot'
  const parachain: TChain = 'Acala'

  beforeEach(() => {
    vi.mocked(isRelayChain).mockImplementation(chain => chain === 'Polkadot' || chain === 'Kusama')

    vi.mocked(getParaId).mockImplementation(chain => {
      if (chain === 'Acala') return 2000
      if (chain === 'Darwinia') return 2004
      if (chain === 'AssetHubPolkadot') return 1000
      if (chain === 'AssetHubKusama') return 1000
      if (chain === 'BifrostKusama') return 2001
      if (chain === 'Curio') return 3339
      return 0
    })

    vi.mocked(getRelayChainOf).mockImplementation(chain => {
      switch (chain) {
        case 'Acala':
        case 'Astar':
        case 'AssetHubPolkadot':
        case 'Darwinia':
          return 'Polkadot'
        case 'AssetHubKusama':
          return 'Kusama'
        case 'BifrostKusama':
        case 'Curio':
          return 'Kusama'
        default:
          return 'Polkadot'
      }
    })
  })

  describe('interior "Here" handling', () => {
    it('should return interior as "Here" and set parents to 0 if input interior is "Here" and chain is relay chain', () => {
      const input = { parents: 5, interior: 'Here' } as const
      const result = localizeLocation(relaychain, input)
      expect(result.interior).toEqual({ Here: null })
      expect(result.parents).toBe(Parents.ZERO)
    })

    it('should keep parents unchanged if input interior is "Here" and chain is not relay chain', () => {
      const input = { parents: 5, interior: 'Here' } as const
      const result = localizeLocation(parachain, input)
      expect(result.interior).toEqual({ Here: null })
      expect(result.parents).toBe(5)
    })
  })

  describe('Parachain junction filtering', () => {
    it('should filter out matching Parachain junction and set parents to 0', () => {
      const input: TLocation = {
        parents: 1,
        interior: {
          X3: [{ Parachain: 2000 }, { PalletInstance: 50 }, { GeneralIndex: 50000028 }]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(Parents.ZERO)
      expect(result.interior).toEqual({
        X2: [{ PalletInstance: 50 }, { GeneralIndex: 50000028 }]
      })
    })

    it('should NOT filter out non-matching Parachain junction and keep parents unchanged', () => {
      const input: TLocation = {
        parents: 1,
        interior: {
          X3: [{ Parachain: 3000 }, { PalletInstance: 50 }, { GeneralIndex: 50000028 }]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(1)
      expect(result.interior).toEqual(input.interior)
    })

    it('should return interior as "Here" and set parents to 0 if only junction is matching Parachain', () => {
      const input: TLocation = {
        parents: 2,
        interior: {
          X1: [{ Parachain: 2000 }]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(Parents.ZERO)
      expect(result.interior).toEqual({ Here: null })
    })
  })

  describe('no Parachain filtering needed', () => {
    it('should not change anything if no Parachain is present', () => {
      const input: TLocation = {
        parents: 3,
        interior: {
          X2: [{ PalletInstance: 99 }, { GeneralKey: { length: 3, data: 'abc' } }]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(3)
      expect(result.interior).toEqual(input.interior)
    })

    it('should preserve complex junctions when no Parachain matches', () => {
      const input: TLocation = {
        parents: 1,
        interior: {
          X5: [
            { GlobalConsensus: { Polkadot: null } },
            { AccountId32: { id: '0x123', network: null } },
            { PalletInstance: 50 },
            { GeneralIndex: 1 },
            { GeneralKey: { length: 2, data: 'ab' } }
          ]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(1)
      expect(result.interior).toEqual({
        X4: [
          { AccountId32: { id: '0x123', network: null } },
          { PalletInstance: 50 },
          { GeneralIndex: 1 },
          { GeneralKey: { length: 2, data: 'ab' } }
        ]
      })
    })
  })

  describe('relay chain specific behavior', () => {
    it('should handle relay chain with Parachain junction', () => {
      const input: TLocation = {
        parents: 0,
        interior: {
          X2: [{ Parachain: 1000 }, { GeneralIndex: 1 }]
        }
      }
      const result = localizeLocation(relaychain, input)
      expect(result.parents).toBe(0)
      expect(result.interior).toEqual(input.interior)
    })

    it('should set parents to 0 when relay chain processes empty interior result', () => {
      vi.mocked(getParaId).mockReturnValueOnce(1000)

      const input: TLocation = {
        parents: 1,
        interior: {
          X1: [{ Parachain: 1000 }]
        }
      }
      const result = localizeLocation(relaychain, input)
      expect(result.parents).toBe(Parents.ZERO)
      expect(result.interior).toEqual({ Here: null })
    })
  })

  describe('edge cases', () => {
    it('should handle X1 with single non-Parachain junction', () => {
      const input: TLocation = {
        parents: 2,
        interior: {
          X1: [{ AccountId32: { id: '0xabc', network: null } }]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(2)
      expect(result.interior).toEqual(input.interior)
    })

    it('should handle deeply nested junction structures', () => {
      const input: TLocation = {
        parents: 1,
        interior: {
          X8: [
            { Parachain: 2000 },
            { PalletInstance: 1 },
            { PalletInstance: 2 },
            { PalletInstance: 3 },
            { PalletInstance: 4 },
            { PalletInstance: 5 },
            { PalletInstance: 6 },
            { GeneralIndex: 7 }
          ]
        }
      }
      const result = localizeLocation(parachain, input)
      expect(result.parents).toBe(Parents.ZERO)
      expect(result.interior).toEqual({
        X7: [
          { PalletInstance: 1 },
          { PalletInstance: 2 },
          { PalletInstance: 3 },
          { PalletInstance: 4 },
          { PalletInstance: 5 },
          { PalletInstance: 6 },
          { GeneralIndex: 7 }
        ]
      })
    })

    it('should handle different chain types correctly', () => {
      // Test with AssetHubPolkadot (paraId 1000)
      const input: TLocation = {
        parents: 1,
        interior: {
          X2: [{ Parachain: 1000 }, { GeneralIndex: 42 }]
        }
      }
      const result = localizeLocation('AssetHubPolkadot', input)
      expect(result.parents).toBe(Parents.ZERO)
      expect(result.interior).toEqual({
        X1: [{ GeneralIndex: 42 }]
      })
    })

    it('should preserve parent count when no changes are made', () => {
      const testCases: TLocation[] = [
        { parents: Parents.ZERO, interior: { X1: [{ GeneralIndex: 1 }] } },
        { parents: Parents.ONE, interior: { X2: [{ PalletInstance: 1 }, { GeneralIndex: 2 }] } },
        { parents: Parents.TWO, interior: { X1: [{ Parachain: 9999 }] } } // Non-matching parachain
      ]

      testCases.forEach(input => {
        const result = localizeLocation(parachain, input)
        expect(result.parents).toBe(input.parents)
      })
    })
  })

  describe('cross-ecosystem adjustments', () => {
    it('should keep multi-junction global-consensus location when origin ecosystem differs', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X2: [{ GlobalConsensus: { polkadot: null } }, { Parachain: 2000 }]
        }
      }

      const result = localizeLocation('Acala', input, 'BifrostKusama')

      expect(result).toEqual({ parents: Parents.ZERO, interior: { Here: null } })
    })

    it('should expand relay location with global consensus when origin ecosystem differs', () => {
      const result = localizeLocation('Astar', RELAY_LOCATION, 'BifrostKusama')

      expect(result).toEqual({
        parents: Parents.TWO,
        interior: {
          X1: [{ GlobalConsensus: { kusama: null } }]
        }
      })
    })

    it('should prepend GlobalConsensus and bump parents when localizing between different ecosystems', () => {
      const input: TLocation = {
        parents: Parents.ONE,
        interior: {
          X3: [{ Parachain: 1000 }, { PalletInstance: 50 }, { GeneralIndex: 1984 }]
        }
      }

      const result = localizeLocation('AssetHubKusama', input, 'AssetHubPolkadot')

      expect(result).toEqual({
        parents: Parents.TWO,
        interior: {
          X4: [
            { GlobalConsensus: { polkadot: null } },
            { Parachain: 1000 },
            { PalletInstance: 50 },
            { GeneralIndex: 1984 }
          ]
        }
      })
    })

    it('should collapse system asset location with only GlobalConsensus when origin ecosystem differs', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X1: [{ GlobalConsensus: { kusama: null } }]
        }
      }

      const result = localizeLocation('AssetHubPolkadot', input, 'BifrostKusama')

      expect(result).toEqual(input)
    })

    it('should drop GC and Parachain when location already targets destination relay', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X4: [
            { GlobalConsensus: { polkadot: null } },
            { Parachain: 1000 },
            { PalletInstance: 50 },
            { GeneralIndex: 1984 }
          ]
        }
      }

      const result = localizeLocation('AssetHubPolkadot', input, 'AssetHubKusama')

      expect(result).toEqual({
        parents: Parents.ZERO,
        interior: {
          X2: [{ PalletInstance: 50 }, { GeneralIndex: 1984 }]
        }
      })
    })

    it('should keep location unchanged when it already targets another ecosystem via GlobalConsensus and origin is undefined', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X4: [
            { GlobalConsensus: { polkadot: null } },
            { Parachain: 1000 },
            { PalletInstance: 50 },
            { GeneralIndex: 1984 }
          ]
        }
      }

      const result = localizeLocation('AssetHubKusama', input)

      expect(result).toEqual(input)
    })

    it('should keep location unchanged when it targets another ecosystem and origin shares the target ecosystem', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X4: [
            { GlobalConsensus: { polkadot: null } },
            { Parachain: 1000 },
            { PalletInstance: 50 },
            { GeneralIndex: 1984 }
          ]
        }
      }

      const result = localizeLocation('AssetHubKusama', input, 'Curio')

      expect(result).toEqual(input)
    })

    it('should keep location unchanged in the reverse direction', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X4: [
            { GlobalConsensus: { polkadot: null } },
            { Parachain: 1000 },
            { PalletInstance: 50 },
            { GeneralIndex: 1984 }
          ]
        }
      }

      const result = localizeLocation('Curio', input, 'AssetHubKusama')

      expect(result).toEqual(input)
    })

    it('should keep a bare global-consensus location unchanged within the same ecosystem', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X1: [{ GlobalConsensus: { polkadot: null } }]
        }
      }

      expect(localizeLocation('AssetHubKusama', input, 'Curio')).toEqual(input)
      expect(localizeLocation('Curio', input, 'AssetHubKusama')).toEqual(input)
    })

    it('should detect the consensus anchor regardless of interior key order', () => {
      const input = {
        parents: Parents.TWO,
        interior: {
          X2: [{ Parachain: 1000 }, { PalletInstance: 50 }],
          X1: [{ GlobalConsensus: { polkadot: null } }]
        }
      } as unknown as TLocation

      const result = localizeLocation('AssetHubKusama', input, 'Curio')

      expect(result).toEqual(input)
    })
  })

  describe('external chain handling', () => {
    it('should remove GlobalConsensus and set parents to 0 when localizing for external chain Ethereum', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X2: [
            {
              GlobalConsensus: {
                Ethereum: {
                  chainId: 1
                }
              }
            },
            {
              AccountKey20: {
                network: null,
                key: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2'
              }
            }
          ]
        }
      }

      const result = localizeLocation('Ethereum', input, 'AssetHubPolkadot')

      expect(result).toEqual({
        parents: Parents.ZERO,
        interior: {
          X1: [
            {
              AccountKey20: {
                network: null,
                key: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2'
              }
            }
          ]
        }
      })
    })

    it('should expand relay location to GlobalConsensus when localizing for external chain', () => {
      const result = localizeLocation('Ethereum', RELAY_LOCATION, 'AssetHubPolkadot')

      expect(result).toEqual({
        parents: Parents.ONE,
        interior: {
          X1: [{ GlobalConsensus: { polkadot: null } }]
        }
      })
    })

    it('should bump parents to 1 for parents=2 GlobalConsensus location targeting external chain', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X1: [{ GlobalConsensus: { polkadot: null } }]
        }
      }

      const result = localizeLocation('Ethereum', input)

      expect(result).toEqual({
        parents: Parents.ONE,
        interior: {
          X1: [{ GlobalConsensus: { polkadot: null } }]
        }
      })
    })

    it('should keep Ethereum location unchanged when localizing for a Polkadot chain', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X2: [
            {
              GlobalConsensus: {
                Ethereum: {
                  chainId: 1
                }
              }
            },
            {
              AccountKey20: {
                network: null,
                key: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2'
              }
            }
          ]
        }
      }

      const result = localizeLocation('AssetHubPolkadot', input, 'Ethereum')

      expect(result).toEqual(input)
    })

    it('should recognize a Sepolia location as being on the target external chain EthereumTestnet', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X2: [
            {
              GlobalConsensus: {
                Ethereum: {
                  chainId: 11155111
                }
              }
            },
            {
              AccountKey20: {
                network: null,
                key: '0xfff9976782d46cc05630d1f6ebab18b2324d6b14'
              }
            }
          ]
        }
      }

      const result = localizeLocation('EthereumTestnet', input, 'AssetHubPolkadot')

      expect(result).toEqual({
        parents: Parents.ZERO,
        interior: {
          X1: [
            {
              AccountKey20: {
                network: null,
                key: '0xfff9976782d46cc05630d1f6ebab18b2324d6b14'
              }
            }
          ]
        }
      })
    })

    it('should not strip a mainnet GlobalConsensus when localizing for EthereumTestnet', () => {
      const input: TLocation = {
        parents: Parents.TWO,
        interior: {
          X2: [
            {
              GlobalConsensus: {
                Ethereum: {
                  chainId: 1
                }
              }
            },
            {
              AccountKey20: {
                network: null,
                key: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2'
              }
            }
          ]
        }
      }

      const result = localizeLocation('EthereumTestnet', input)

      expect(result).toEqual(input)
    })
  })
})
