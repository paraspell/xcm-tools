import type { PolkadotApi, TAssetInfo, TXcmFeeDetailWithForwardedXcm } from '@paraspell/sdk-core';
import type { TGetXcmFeeResult } from '@paraspell/sdk-core';
import {
  getOriginXcmFee,
  getXcmFee,
  localizeLocation,
  pickCompatibleXcmVersion,
  Version,
} from '@paraspell/sdk-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type ExchangeChain from '../../exchanges/ExchangeChain';
import type { TSwapTransformedOptions } from '../../types';
import { getSwapExecuteOriginXcmFee, getSwapExecuteXcmFee } from './swapExecute';

vi.mock('@paraspell/sdk-core', async (importOriginal) => ({
  ...(await importOriginal()),
  getOriginXcmFee: vi.fn(),
  getXcmFee: vi.fn(),
  localizeLocation: vi.fn(),
  pickCompatibleXcmVersion: vi.fn(),
}));

const dot: TAssetInfo = {
  symbol: 'DOT',
  decimals: 10,
  existentialDeposit: '100000000',
  location: { parents: 1, interior: 'Here' },
};

const forwardedXcms = ['dest', ['message']];

const getDeliveryFee = vi.fn();
const findNativeAssetInfoOrThrow = vi.fn();

const api = {
  findNativeAssetInfoOrThrow,
  getDeliveryFee,
} as unknown as PolkadotApi<unknown, unknown, unknown>;

const createOptions = (feeAsset?: { symbol: string }, destChain = 'Hydration') =>
  ({
    api,
    exchange: { chain: 'AssetHubPolkadot', assetFrom: dot, assetTo: dot },
    destination: { chain: destChain, address: 'recipient' },
    currencyTo: { symbol: 'USDT' },
    currencyFrom: { symbol: 'DOT' },
    feeAsset,
    amount: 1000n,
    sender: 'sender',
  }) as unknown as TSwapTransformedOptions<unknown, unknown, unknown>;

describe('getSwapExecuteOriginXcmFee', () => {
  beforeEach(() => {
    findNativeAssetInfoOrThrow.mockReturnValue(dot);
    vi.mocked(getOriginXcmFee).mockResolvedValue({
      fee: 100n,
      asset: dot,
      forwardedXcms,
    } as TXcmFeeDetailWithForwardedXcm<false>);
  });

  it('adds the onward delivery fee withdrawn from the sender', async () => {
    const location = { parents: 0, interior: 'Here' as const };
    vi.mocked(localizeLocation).mockReturnValue(location);
    vi.mocked(pickCompatibleXcmVersion).mockReturnValue(Version.V5);
    getDeliveryFee.mockResolvedValue(30n);

    const result = await getSwapExecuteOriginXcmFee({} as ExchangeChain, createOptions(), false);

    expect(result.fee).toBe(130n);
    expect(getDeliveryFee).toHaveBeenCalledWith(
      'AssetHubPolkadot',
      forwardedXcms,
      dot,
      location,
      Version.V5,
    );
  });

  it('does not add a delivery fee when a fee asset is used', async () => {
    const result = await getSwapExecuteOriginXcmFee(
      {} as ExchangeChain,
      createOptions({ symbol: 'USDT' }),
      false,
    );

    expect(result.fee).toBe(100n);
    expect(getDeliveryFee).not.toHaveBeenCalled();
  });

  it('does not add a delivery fee for an external destination', async () => {
    const result = await getSwapExecuteOriginXcmFee(
      {} as ExchangeChain,
      createOptions(undefined, 'Ethereum'),
      false,
    );

    expect(result.fee).toBe(100n);
    expect(getDeliveryFee).not.toHaveBeenCalled();
  });
});

describe('getSwapExecuteXcmFee', () => {
  it('reports the origin fee including the onward delivery fee', async () => {
    findNativeAssetInfoOrThrow.mockReturnValue(dot);
    vi.mocked(getOriginXcmFee).mockResolvedValue({
      fee: 100n,
      asset: dot,
      forwardedXcms,
    } as TXcmFeeDetailWithForwardedXcm<false>);
    vi.mocked(getXcmFee).mockResolvedValue({
      success: true,
      origin: { fee: 100n, asset: dot },
      destination: { fee: 5n, asset: dot },
      hops: [],
    } as unknown as TGetXcmFeeResult<false>);
    getDeliveryFee.mockResolvedValue(30n);
    const dex = { getAmountOut: vi.fn().mockResolvedValue(500n) } as unknown as ExchangeChain;

    const { result } = await getSwapExecuteXcmFee(dex, createOptions(), false);

    expect(result.origin.fee).toBe(130n);
    expect(result.destination.fee).toBe(5n);
  });
});
