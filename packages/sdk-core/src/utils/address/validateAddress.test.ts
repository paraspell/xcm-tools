import type { TChain } from '@paraspell/sdk-common'
import { isAddress } from 'viem'
import { describe, expect, it, vi } from 'vitest'

import type { PolkadotApi } from '../../api'
import { InvalidAddressError } from '../../errors'
import type { TAddress } from '../../types'
import { validateAddress } from './validateAddress'

vi.mock('viem', async importActual => ({
  ...(await importActual()),
  isAddress: vi.fn()
}))

describe('validateAddress', () => {
  const mockApi = {
    isChainEvm: vi.fn(),
    validateSubstrateAddress: vi.fn().mockReturnValue(true)
  } as unknown as PolkadotApi<unknown, unknown, unknown>

  it('should not throw when address is a TLocation', () => {
    const address: TAddress = { parents: 0, interior: { X1: { Parachain: 100 } } }
    const chain: TChain = 'Polkadot'

    expect(() => validateAddress(mockApi, address, chain)).not.toThrow()
  })

  it('should not throw when chain is EVM and address is a valid Ethereum address', () => {
    const address: TAddress = '0x1234567890abcdef1234567890abcdef12345678'
    const chain: TChain = 'Darwinia'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(true)
    vi.mocked(isAddress).mockReturnValue(true)

    expect(() => validateAddress(mockApi, address, chain)).not.toThrow()
  })

  it('should throw InvalidAddressError when chain is EVM and address is not a valid Ethereum address', () => {
    const address: TAddress = 'invalid-address'
    const chain: TChain = 'Darwinia'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(true)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain)).toThrow(InvalidAddressError)
    expect(() => validateAddress(mockApi, address, chain)).toThrow(
      'Destination chain is an EVM chain, but the address provided is not a valid Ethereum address.'
    )
  })

  it('should not throw when chain is non-EVM and address is not a valid Ethereum address', () => {
    const address: TAddress = 'some-non-ethereum-address'
    const chain: TChain = 'Acala'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain)).not.toThrow()
  })

  it('should throw InvalidAddressError when chain is non-EVM and address is a valid Ethereum address', () => {
    const address: TAddress = '0x1234567890abcdef1234567890abcdef12345678'
    const chain: TChain = 'Polkadot'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(true)

    expect(() => validateAddress(mockApi, address, chain)).toThrow(InvalidAddressError)
    expect(() => validateAddress(mockApi, address, chain)).toThrow(
      'EVM address provided but destination chain is not an EVM chain.'
    )
  })

  it('should customize the error message when isDestination is false and chain is EVM and address is invalid', () => {
    const address: TAddress = 'invalid-address'
    const chain: TChain = 'Darwinia'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(true)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain, false)).toThrow(InvalidAddressError)
    expect(() => validateAddress(mockApi, address, chain, false)).toThrow(
      'Chain is an EVM chain, but the address provided is not a valid Ethereum address.'
    )
  })

  it('should customize the error message when isDestination is false and chain is non-EVM and address is valid', () => {
    const address: TAddress = '0x1234567890abcdef1234567890abcdef12345678'
    const chain: TChain = 'Polkadot'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(true)

    expect(() => validateAddress(mockApi, address, chain, false)).toThrow(InvalidAddressError)
    expect(() => validateAddress(mockApi, address, chain, false)).toThrow(
      'EVM address provided but chain is not an EVM chain.'
    )
  })

  it('should not throw for a 32-byte public key on non-EVM chain', () => {
    const address: TAddress = '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
    const chain: TChain = 'Polkadot'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain)).not.toThrow()
  })

  it.each([
    ['33 bytes', '0x021234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    ['odd length', '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdefa'],
    ['31 bytes', '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcd'],
    ['non-hex characters', '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdeg']
  ])('should throw InvalidAddressError for invalid public key (%s)', (_, address) => {
    const chain: TChain = 'Polkadot'

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain)).toThrow(InvalidAddressError)
    expect(() => validateAddress(mockApi, address, chain)).toThrow(`Invalid address: ${address}`)
  })

  it('should validate Substrate address when API is provided and address is valid', () => {
    const address: TAddress = '5FHneW46xGXgs5mUiveU4sbTyGBzmst2oT29E5c9F7NYtiLP'
    const chain: TChain = 'Polkadot'
    const mockApi = {
      isChainEvm: vi.fn(),
      validateSubstrateAddress: vi.fn().mockReturnValue(true)
    } as unknown as PolkadotApi<unknown, unknown, unknown>

    const validateSpy = vi.spyOn(mockApi, 'validateSubstrateAddress')

    vi.spyOn(mockApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(mockApi, address, chain, true)).not.toThrow()
    expect(validateSpy).toHaveBeenCalledWith(address)
  })

  it('should throw InvalidAddressError when API is provided and Substrate address is invalid', () => {
    const address: TAddress = 'invalid-address'
    const chain: TChain = 'Polkadot'
    const invalidApi = {
      isChainEvm: vi.fn(),
      validateSubstrateAddress: vi.fn().mockReturnValue(false)
    } as unknown as PolkadotApi<unknown, unknown, unknown>

    const validateSpy = vi.spyOn(invalidApi, 'validateSubstrateAddress')

    vi.spyOn(invalidApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(invalidApi, address, chain, true)).toThrow(InvalidAddressError)
    expect(() => validateAddress(invalidApi, address, chain, true)).toThrow(
      'Invalid address: invalid-address'
    )
    expect(validateSpy).toHaveBeenCalledWith(address)
  })

  it('should throw InvalidAddressError for invalid address that causes getSs58AddressInfo to throw (bug scenario)', () => {
    const address: TAddress = 'invalid-address'
    const chain: TChain = 'Polkadot'
    const invalidApi = {
      isChainEvm: vi.fn(),
      validateSubstrateAddress: vi.fn().mockReturnValue(false)
    } as unknown as PolkadotApi<unknown, unknown, unknown>

    const validateSpy = vi.spyOn(invalidApi, 'validateSubstrateAddress')

    vi.spyOn(invalidApi, 'isChainEvm').mockReturnValue(false)
    vi.mocked(isAddress).mockReturnValue(false)

    expect(() => validateAddress(invalidApi, address, chain, true)).toThrow(InvalidAddressError)
    expect(() => validateAddress(invalidApi, address, chain, true)).toThrow(
      'Invalid address: invalid-address'
    )
    expect(validateSpy).toHaveBeenCalledWith(address)

    try {
      validateAddress(invalidApi, address, chain, true)
      expect.fail('Should have thrown InvalidAddressError')
    } catch (error) {
      expect(error).toBeInstanceOf(InvalidAddressError)
      expect((error as InvalidAddressError).constructor.name).toBe('InvalidAddressError')
    }
  })
})
