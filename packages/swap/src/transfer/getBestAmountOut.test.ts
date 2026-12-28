import type { TAssetInfo } from '@paraspell/sdk';
import { createChainClient, type PolkadotApi } from '@paraspell/sdk-core';
import { describe, expect, it, vi } from 'vitest';

import type ExchangeChain from '../exchanges/ExchangeChain';
import { createExchangeInstance } from '../exchanges/ExchangeChainFactory';
import type { TGetBestAmountOutOptions } from '../types';
import { getBestAmountOut } from './getBestAmountOut';
import { selectBestExchangeAmountOut } from './selectBestExchangeAmountOut';
import { resolveAssets } from './utils/resolveAssets';

vi.mock('@paraspell/sdk-core', async (importActual) => ({
  ...(await importActual()),
  createChainClient: vi.fn(),
}));
vi.mock('../exchanges/ExchangeChainFactory');
vi.mock('./selectBestExchangeAmountOut');
vi.mock('./utils/resolveAssets');

const mockApi = {
  getConfig: () => undefined,
  createApiForChain: vi.fn().mockResolvedValue({}),
} as unknown as PolkadotApi<unknown, unknown, unknown>;

describe('getBestAmountOut', () => {
  it('should use createExchangeInstance when exchange is provided', async () => {
    const options = {
      exchange: 'EXCHANGE_A',
      amount: 100,
      currencyFrom: 'BTC',
      currencyTo: 'ETH',
      from: undefined,
      to: undefined,
    } as unknown as TGetBestAmountOutOptions<unknown, unknown, unknown>;

    const fakeDex = {
      exchangeChain: 'EXCHANGE_A_CHAIN',
      apiType: 'PJS',
      createApiInstance: vi.fn().mockResolvedValue('api_instance'),
      createApiInstancePapi: vi.fn().mockResolvedValue('api_instance_papi'),
      getAmountOut: vi.fn().mockResolvedValue(200),
    } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);
    vi.mocked(selectBestExchangeAmountOut).mockResolvedValue({} as ExchangeChain);

    const fakeAssets = {
      assetFromOrigin: undefined,
      assetFromExchange: { symbol: 'BTC_EXCHANGE' } as TAssetInfo,
      assetTo: { symbol: 'ETH_EXCHANGE' } as TAssetInfo,
      feeAssetFromOrigin: undefined,
      feeAssetFromExchange: undefined,
    };
    vi.mocked(resolveAssets).mockReturnValue(fakeAssets);

    const createApiSpy = vi.spyOn(fakeDex, 'createApiInstance');
    const getAmountOutSpy = vi.spyOn(fakeDex, 'getAmountOut');

    const result = await getBestAmountOut({ ...options, api: mockApi });

    expect(createExchangeInstance).toHaveBeenCalledWith('EXCHANGE_A');
    expect(selectBestExchangeAmountOut).not.toHaveBeenCalled();
    expect(resolveAssets).toHaveBeenCalledWith(fakeDex, { ...options, api: mockApi });
    expect(createApiSpy).toHaveBeenCalled();
    expect(getAmountOutSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        assetFrom: fakeAssets.assetFromExchange,
        assetTo: fakeAssets.assetTo,
        amount: 100n,
      }),
    );
    expect(result).toEqual({
      exchange: fakeDex.chain,
      amountOut: 200,
    });
  });

  it('should use selectBestExchangeAmountOut when exchange is not provided', async () => {
    const options = {
      exchange: undefined,
      amount: 50,
      currencyFrom: { symbol: 'USD' },
      currencyTo: { symbol: 'EUR' },
      from: undefined,
      to: undefined,
    } as TGetBestAmountOutOptions<unknown, unknown, unknown>;

    const fakeDex = {
      exchangeChain: 'EXCHANGE_CHAIN_B',
      apiType: 'PJS',
      createApiInstance: vi.fn().mockResolvedValue('api_instance_b'),
      createApiInstancePapi: vi.fn().mockResolvedValue('api_instance_papi_b'),
      getAmountOut: vi.fn().mockResolvedValue(75),
    } as unknown as ExchangeChain;

    vi.mocked(selectBestExchangeAmountOut).mockResolvedValue(fakeDex);
    vi.mocked(createExchangeInstance).mockReturnValue({} as ExchangeChain);

    const fakeAssets = {
      assetFromOrigin: undefined,
      assetFromExchange: { symbol: 'USD_EXCHANGE' } as TAssetInfo,
      assetTo: { symbol: 'EUR_EXCHANGE' } as TAssetInfo,
      feeAssetFromOrigin: undefined,
      feeAssetFromExchange: undefined,
    };
    vi.mocked(resolveAssets).mockReturnValue(fakeAssets);

    const createApiSpy = vi.spyOn(fakeDex, 'createApiInstance');
    const getAmountOutSpy = vi.spyOn(fakeDex, 'getAmountOut');

    const result = await getBestAmountOut({ ...options, api: mockApi });

    expect(selectBestExchangeAmountOut).toHaveBeenCalledWith(
      { ...options, api: mockApi },
      undefined,
    );
    expect(createExchangeInstance).not.toHaveBeenCalled();
    expect(resolveAssets).toHaveBeenCalledWith(fakeDex, { ...options, api: mockApi });
    expect(createApiSpy).toHaveBeenCalled();
    expect(getAmountOutSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        assetFrom: fakeAssets.assetFromExchange,
        assetTo: fakeAssets.assetTo,
        amount: 50n,
      }),
    );
    expect(result).toEqual({
      exchange: fakeDex.chain,
      amountOut: 75,
    });
  });

  it.each([
    { from: 'Astar', exchange: 'BifrostPolkadot', isExecute: false, quotedAmount: 990n },
    { from: 'Astar', exchange: 'AssetHubPolkadot', isExecute: true, quotedAmount: 1000n },
    { from: 'Hydration', exchange: 'Hydration', isExecute: false, quotedAmount: 1000n },
  ] as const)(
    'quotes the amount and swap type the swap will use ($from -> $exchange)',
    async ({ from, exchange, isExecute, quotedAmount }) => {
      const assetFromOrigin = { symbol: 'DOT', decimals: 10 } as TAssetInfo;
      const getAmountOut = vi.fn().mockResolvedValue(200n);

      vi.mocked(createChainClient).mockResolvedValue({});
      vi.mocked(createExchangeInstance).mockReturnValue({
        chain: exchange,
        apiType: 'GENERIC',
        supportsExecute: exchange !== 'BifrostPolkadot',
        getAmountOut,
      } as unknown as ExchangeChain);
      vi.mocked(resolveAssets).mockReturnValue({
        assetFromOrigin,
        assetFromExchange: assetFromOrigin,
        assetTo: { symbol: 'USDT' } as TAssetInfo,
        feeAssetFromOrigin: undefined,
        feeAssetFromExchange: undefined,
      });

      await getBestAmountOut({
        api: mockApi,
        from,
        exchange,
        amount: 1000n,
        currencyFrom: { symbol: 'DOT' },
        currencyTo: { symbol: 'USDT' },
      });

      expect(getAmountOut).toHaveBeenCalledWith(
        expect.objectContaining({ amount: quotedAmount, isExecute }),
      );
    },
  );
});
