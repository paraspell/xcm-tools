// Unit tests for ExchangeChainFactory

import type { TExchangeChain } from '@paraspell/sdk';
import { ValidationError } from '@paraspell/sdk-core';
import { describe, expect, it } from 'vitest';

import AcalaExchange from './Acala/AcalaExchange';
import BifrostExchange from './Bifrost/BifrostExchange';
import type ExchangeChain from './ExchangeChain';
import { createExchangeInstance } from './ExchangeChainFactory';
import HydrationExchange from './Hydration/HydrationExchange';

describe('createExchangeInstance', () => {
  const testCases: Array<{
    chain: TExchangeChain;
    expectedClass: new (chain: TExchangeChain) => ExchangeChain;
  }> = [
    { chain: 'Hydration', expectedClass: HydrationExchange },
    { chain: 'Acala', expectedClass: AcalaExchange },
    { chain: 'BifrostPolkadot', expectedClass: BifrostExchange },
  ];

  testCases.forEach(({ chain, expectedClass }) => {
    it(`should create an instance of ${expectedClass.name} for ${chain}`, () => {
      const exchangeChain = createExchangeInstance(chain);
      expect(exchangeChain).toBeInstanceOf(expectedClass);
    });
  });

  it('should throw a ValidationError naming the valid exchanges for an unknown exchange name', () => {
    const unknown = 'AssetHubPolkadotDex' as TExchangeChain;
    expect(() => createExchangeInstance(unknown)).toThrow(ValidationError);
    expect(() => createExchangeInstance(unknown)).toThrow(
      'Expected one of: AssetHubPolkadot, AssetHubKusama, AssetHubPaseo, AssetHubWestend, Hydration, Acala, Karura, BifrostPolkadot, BifrostKusama.',
    );
  });
});
