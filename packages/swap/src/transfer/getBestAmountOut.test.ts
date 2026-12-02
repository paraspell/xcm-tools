import type { TAssetInfo } from '@paraspell/sdk';
import type { PolkadotApi } from '@paraspell/sdk-core';
import { AMOUNT_ALL, MissingParameterError } from '@paraspell/sdk-core';
import { describe, expect, it, vi } from 'vitest';

import type ExchangeChain from '../exchanges/ExchangeChain';
import { createExchangeInstance } from '../exchanges/ExchangeChainFactory';
import type { TGetBestAmountOutOptions } from '../types';
import { getBestAmountOut } from './getBestAmountOut';
import { getTransferableAmount } from './getTransferableAmount';
import { selectBestExchangeAmountOut } from './selectBestExchangeAmountOut';
import { resolveAssets } from './utils/resolveAssets';

vi.mock('../exchanges/ExchangeChainFactory');
vi.mock('./getTransferableAmount');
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
      assetFromOrigin: { symbol: 'BTC' } as TAssetInfo,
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
      assetFromOrigin: { symbol: 'BTC' } as TAssetInfo,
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

  it('should resolve transferable amount when amount is AMOUNT_ALL', async () => {
    const options = {
      exchange: 'Hydration',
      amount: AMOUNT_ALL,
      currencyFrom: { symbol: 'DOT' },
      currencyTo: { symbol: 'HDX' },
      from: undefined,
      to: 'Moonbeam',
      sender: 'senderAddr',
    } as unknown as TGetBestAmountOutOptions<unknown, unknown, unknown>;

    const fakeDex = {
      chain: 'Hydration',
      createApiInstance: vi.fn().mockResolvedValue({}),
      createApiInstancePapi: vi.fn().mockResolvedValue({}),
      getAmountOut: vi.fn().mockResolvedValue(1234n),
    } as unknown as ExchangeChain;

    const fakeAssets = {
      assetFromOrigin: undefined,
      assetFromExchange: { symbol: 'DOT', decimals: 10 } as TAssetInfo,
      assetTo: { symbol: 'HDX', decimals: 12 } as TAssetInfo,
      feeAssetFromOrigin: undefined,
      feeAssetFromExchange: undefined,
    };

    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);
    vi.mocked(resolveAssets).mockReturnValue(fakeAssets);
    vi.mocked(getTransferableAmount).mockResolvedValue(9999n);
    const getAmountOutSpy = vi.spyOn(fakeDex, 'getAmountOut');

    const result = await getBestAmountOut({ ...options, api: mockApi });

    expect(getTransferableAmount).toHaveBeenCalledWith(
      expect.objectContaining({
        exchange: 'Hydration',
        amount: AMOUNT_ALL,
        sender: 'senderAddr',
        to: undefined,
      }),
    );
    expect(getAmountOutSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: 9999n,
      }),
    );
    expect(result).toEqual({
      exchange: 'Hydration',
      amountOut: 1234n,
    });
  });

  it('should throw MissingParameterError when amount is AMOUNT_ALL without sender', async () => {
    const options = {
      exchange: 'Hydration',
      amount: AMOUNT_ALL,
      currencyFrom: { symbol: 'DOT' },
      currencyTo: { symbol: 'HDX' },
      from: undefined,
      to: undefined,
    } as unknown as TGetBestAmountOutOptions<unknown, unknown, unknown>;

    await expect(getBestAmountOut({ ...options, api: mockApi })).rejects.toThrow(
      MissingParameterError,
    );
  });
});
