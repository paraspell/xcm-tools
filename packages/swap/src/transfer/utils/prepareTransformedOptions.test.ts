import type { PolkadotApi, TAssetInfo } from '@paraspell/sdk-core';
import {
  AMOUNT_ALL,
  createChainClient,
  findAssetInfo,
  getSupportedAssetsImpl,
  MIN_AMOUNT,
  MissingParameterError,
} from '@paraspell/sdk-core';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import {
  getExchangeAsset,
  getExchangeAssetByOriginAsset,
  supportsExchangePair,
} from '../../assets';
import type ExchangeChain from '../../exchanges/ExchangeChain';
import { createExchangeInstance } from '../../exchanges/ExchangeChainFactory';
import type { TTransferBaseOptions } from '../../types';
import { getTransferableAmount } from '../getTransferableAmount';
import { selectBestExchange } from '../selectBestExchange';
import { prepareTransformedOptions } from './prepareTransformedOptions';
import { determineFeeCalcAddress } from './utils';

const mockApiForChain = { api: {} };
const mockApi = {
  createApiForChain: vi.fn().mockResolvedValue(mockApiForChain),
  config: undefined,
} as unknown as PolkadotApi<unknown, unknown, unknown>;

vi.mock('../../exchanges/ExchangeChainFactory');
vi.mock('../getTransferableAmount');
vi.mock('../selectBestExchange');
vi.mock('./utils');
vi.mock('../../assets');

vi.mock('@paraspell/sdk-core', async (importActual) => ({
  ...(await importActual()),
  createChainClient: vi.fn(),
  findAssetInfo: vi.fn(),
  getSupportedAssetsImpl: vi.fn(),
  applyDecimalAbstraction: vi.fn(),
}));

describe('prepareTransformedOptions', () => {
  const acaAsset: TAssetInfo = {
    symbol: 'ACA',
    decimals: 8,
    existentialDeposit: '1000',
    location: {
      parents: 1,
      interior: 'Here',
    },
  };

  const astrAsset: TAssetInfo = {
    symbol: 'ASTR',
    decimals: 8,
    existentialDeposit: '1000',
    location: {
      parents: 2,
      interior: 'Here',
    },
  };

  beforeEach(() => {
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([]);
  });

  test('calls selectBestExchange if exchange is undefined', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
      createApiInstance: vi.fn(),
      createApiInstancePapi: vi.fn(),
    } as unknown as ExchangeChain;

    vi.mocked(selectBestExchange).mockResolvedValue(mockDexChain);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow();

    expect(selectBestExchange).toHaveBeenCalledWith({ ...mockOptions, api: mockApi }, {}, false);
  });

  test('throws error when origin asset is not found', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
    } as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(null);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      `Currency from ${JSON.stringify(mockOptions.currencyFrom)} not found in ${mockOptions.exchange?.toString()}.`,
    );
  });

  test('throws error when exchange assetFrom is not found', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
    } as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(null);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(undefined);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      `Currency from ${JSON.stringify(mockOptions.currencyFrom)} not found in ${mockDexChain.chain}.`,
    );
  });

  test('throws error when exchange assetTo is not found', async () => {
    const mockOptions = {
      from: 'Hydration',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
    } as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue({ symbol: 'ACA' } as TAssetInfo);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValue(null);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      `Currency to ${JSON.stringify(mockOptions.currencyTo)} not found in ${mockDexChain.chain}.`,
    );
  });

  test('throws error when destination does not support assetTo', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
    } as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(null);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValue(astrAsset);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      `Currency to ${JSON.stringify(mockOptions.currencyTo)} not supported by ${mockOptions.to}.`,
    );
  });

  test('returns correctly transformed options when all assets are found', async () => {
    const mockOptions = {
      from: 'Hydration',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
      sender: 'senderAddr',
      recipient: 'recipientAddr',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
      apiType: 'PJS',
      createApiInstance: vi.fn().mockResolvedValue({}),
      createApiInstancePapi: vi.fn().mockResolvedValue({}),
    } as unknown as ExchangeChain;

    const mockOriginAsset = { symbol: 'ACA', decimals: 8 } as TAssetInfo;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(mockOriginAsset);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValue(astrAsset);
    vi.mocked(createChainClient).mockResolvedValue({});
    vi.mocked(supportsExchangePair).mockReturnValue(true);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([astrAsset]);
    vi.mocked(determineFeeCalcAddress).mockReturnValue('feeCalcAddr');

    const result = await prepareTransformedOptions({ ...mockOptions, api: mockApi });

    expect(result.dex).toBe(mockDexChain);
    expect(result.options.origin).toEqual({
      api: expect.any(Object),
      chain: mockOptions.from,
      assetFrom: mockOriginAsset,
    });
    expect(result.options.exchange).toEqual({
      apiType: 'PJS',
      apiPjs: expect.any(Object),
      api: expect.anything(),
      chain: mockDexChain.chain,
      assetFrom: acaAsset,
      assetTo: astrAsset,
      feeAssetInfo: undefined,
    });
    expect(result.options.feeCalcAddress).toBe('feeCalcAddr');
  });

  test('throws error when exchange does not support the asset pair', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
    } as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValue(astrAsset);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([astrAsset]);
    vi.mocked(supportsExchangePair).mockReturnValue(false);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      `Exchange ${mockDexChain.chain} does not support the pair ASTR -> ASTR`,
    );
  });

  test('resolves AMOUNT_ALL using getTransferableAmount', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
      amount: AMOUNT_ALL,
      sender: 'senderAddr',
      recipient: 'recipientAddr',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
      createApiInstance: vi.fn().mockResolvedValue({}),
      createApiInstancePapi: vi.fn().mockResolvedValue({}),
    } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(acaAsset).mockReturnValueOnce(astrAsset);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([astrAsset]);
    vi.mocked(supportsExchangePair).mockReturnValue(true);
    vi.mocked(determineFeeCalcAddress).mockReturnValue('feeCalcAddr');
    vi.mocked(getTransferableAmount).mockResolvedValue(5000n);

    const result = await prepareTransformedOptions({ ...mockOptions, api: mockApi });

    expect(getTransferableAmount).toHaveBeenCalledWith(
      expect.objectContaining({
        exchange: 'Acala',
        amount: AMOUNT_ALL,
      }),
    );
    expect(result.options.amount).toBe(5000n);
  });

  test('uses MIN_AMOUNT for AMOUNT_ALL when skipAmountAllResolution is true', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
      amount: AMOUNT_ALL,
      sender: 'senderAddr',
      recipient: 'recipientAddr',
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
      createApiInstance: vi.fn().mockResolvedValue({}),
      createApiInstancePapi: vi.fn().mockResolvedValue({}),
    } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(acaAsset).mockReturnValueOnce(astrAsset);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([astrAsset]);
    vi.mocked(supportsExchangePair).mockReturnValue(true);
    vi.mocked(determineFeeCalcAddress).mockReturnValue('feeCalcAddr');
    vi.mocked(getTransferableAmount).mockClear();

    const result = await prepareTransformedOptions({ ...mockOptions, api: mockApi }, false, true);

    expect(getTransferableAmount).not.toHaveBeenCalled();
    expect(result.options.amount).toBe(MIN_AMOUNT);
  });

  test('throws MissingParameterError when amount is AMOUNT_ALL and sender is missing', async () => {
    const mockOptions = {
      from: 'Acala',
      to: 'Astar',
      currencyFrom: { symbol: 'ACA' },
      currencyTo: { symbol: 'ASTR' },
      exchange: 'Acala',
      amount: AMOUNT_ALL,
    } as TTransferBaseOptions<unknown, unknown, unknown>;

    const mockDexChain = {
      chain: 'Acala',
      createApiInstance: vi.fn().mockResolvedValue({}),
      createApiInstancePapi: vi.fn().mockResolvedValue({}),
    } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockReturnValue(mockDexChain);
    vi.mocked(findAssetInfo).mockReturnValue(acaAsset);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(acaAsset).mockReturnValueOnce(astrAsset);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([astrAsset]);
    vi.mocked(supportsExchangePair).mockReturnValue(true);

    await expect(prepareTransformedOptions({ ...mockOptions, api: mockApi })).rejects.toThrow(
      MissingParameterError,
    );
  });
});
