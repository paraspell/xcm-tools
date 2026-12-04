import { validateAddress as isValidSs58Address } from '@polkadot/util-crypto';

/**
 * A hex public key is a valid Substrate address representation, mirroring
 * `sdk-core`'s `validateAddress`, which accepts it for non-EVM chains.
 */
const isPublicKeyFormat = (address: string) => address.startsWith('0x');

/**
 * Checks whether an address is a well-formed Substrate SS58 address.
 * Codec libraries throw on malformed input, so this normalises that into a boolean.
 */
export const isValidSubstrateAddress = (address: string): boolean => {
  if (isPublicKeyFormat(address)) return true;
  try {
    return isValidSs58Address(address);
  } catch {
    return false;
  }
};
