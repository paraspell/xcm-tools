import { InvalidAddressError, isChainEvm, type TChain } from '@paraspell/sdk-core';
import { ethers } from 'ethers-v6';
import { describe, expect, it, vi } from 'vitest';

import { validateDestinationAddress } from './validateDestinationAddress';

vi.mock('@paraspell/sdk-core', () => ({
  isChainEvm: vi.fn(),
  InvalidAddressError: class InvalidAddressError extends Error {},
}));

vi.mock('ethers-v6');

describe('validateDestinationAddress', () => {
  it('should not throw an error when destination is EVM and address is a valid Ethereum address', () => {
    const address = '0x1234567890abcdef1234567890abcdef12345678';
    const destination: TChain = 'Darwinia';

    vi.mocked(isChainEvm).mockReturnValue(true);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(true);

    expect(() => validateDestinationAddress(address, destination)).not.toThrow();
    expect(isChainEvm).toHaveBeenCalledWith(destination);
    expect(ethers.isAddress).toHaveBeenCalledWith(address);
  });

  it('should throw an error when destination is EVM and address is not a valid Ethereum address', () => {
    const address = 'invalid-address';
    const destination: TChain = 'Darwinia';

    vi.mocked(isChainEvm).mockReturnValue(true);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(false);

    expect(() => validateDestinationAddress(address, destination)).toThrow(InvalidAddressError);
    expect(() => validateDestinationAddress(address, destination)).toThrow(
      'Destination chain is an EVM chain, but the address provided is not a valid Ethereum address.',
    );
    expect(isChainEvm).toHaveBeenCalledWith(destination);
    expect(ethers.isAddress).toHaveBeenCalledWith(address);
  });

  it('should throw an error when destination is not EVM and address is a valid Ethereum address', () => {
    const address = '0x1234567890abcdef1234567890abcdef12345678';
    const destination: TChain = 'Acala';

    vi.mocked(isChainEvm).mockReturnValue(false);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(true);

    expect(() => validateDestinationAddress(address, destination)).toThrow(InvalidAddressError);
    expect(() => validateDestinationAddress(address, destination)).toThrow(
      'EVM address provided but destination is not an EVM chain.',
    );
    expect(isChainEvm).toHaveBeenCalledWith(destination);
    expect(ethers.isAddress).toHaveBeenCalledWith(address);
  });

  it('should not throw an error when destination is not EVM and address is a valid SS58 address', () => {
    const address = '5FNDaod3wYTvg48s73H1zSB3gVoKNg2okr6UsbyTuLutTXFz';
    const destination: TChain = 'Acala';

    vi.mocked(isChainEvm).mockReturnValue(false);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(false);

    expect(() => validateDestinationAddress(address, destination)).not.toThrow();
    expect(isChainEvm).toHaveBeenCalledWith(destination);
    expect(ethers.isAddress).toHaveBeenCalledWith(address);
  });

  it('should throw an error when destination is not EVM and address is not a valid SS58 address', () => {
    const address = 'not-an-address';
    const destination: TChain = 'Acala';

    vi.mocked(isChainEvm).mockReturnValue(false);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(false);

    expect(() => validateDestinationAddress(address, destination)).toThrow(InvalidAddressError);
    expect(() => validateDestinationAddress(address, destination)).toThrow(
      'Invalid address: not-an-address',
    );
  });

  it('should accept a hex public key on a non-EVM destination', () => {
    const address = '0x' + '12'.repeat(32);
    const destination: TChain = 'Acala';

    vi.mocked(isChainEvm).mockReturnValue(false);
    vi.spyOn(ethers, 'isAddress').mockReturnValue(false);

    expect(() => validateDestinationAddress(address, destination)).not.toThrow();
  });
});
