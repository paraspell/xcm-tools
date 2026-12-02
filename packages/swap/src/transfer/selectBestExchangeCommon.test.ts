import type { PolkadotApi, TAssetInfo, TExchangeChain, TParachain } from '@paraspell/sdk-core';
import {
  AMOUNT_ALL,
  applyDecimalAbstraction,
  findAssetInfo,
  getSupportedAssetsImpl,
  MissingParameterError,
} from '@paraspell/sdk-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getExchangeAsset, getExchangeAssetByOriginAsset } from '../assets';
import type ExchangeChain from '../exchanges/ExchangeChain';
import { createExchangeInstance } from '../exchanges/ExchangeChainFactory';
import type { TCommonRouterOptions } from '../types';
import { getTransferableAmount } from './getTransferableAmount';
import { selectBestExchangeCommon } from './selectBestExchangeCommon';

const mockApi = { getConfig: () => undefined } as unknown as PolkadotApi<unknown, unknown, unknown>;

vi.mock('@paraspell/sdk-core', async (importActual) => ({
  ...(await importActual()),
  findAssetInfo: vi.fn(),
  getSupportedAssetsImpl: vi.fn(),
  applyDecimalAbstraction: vi.fn(),
  RoutingResolutionError: class extends Error {},
  UnsupportedOperationError: class extends Error {},
}));

vi.mock('../assets');
vi.mock('../exchanges/ExchangeChainFactory');
vi.mock('./getTransferableAmount');

vi.mock('./canBuildToExchangeTx', () => ({
  canBuildToExchangeTx: vi.fn().mockResolvedValue({ success: true }),
}));

vi.mock('../Logger/Logger');

const baseOptions = {
  from: 'originDex',
  to: 'destDex',
  currencyFrom: { symbol: 'AAA' },
  currencyTo: { symbol: 'BBB' },
  api: mockApi,
} as unknown as TCommonRouterOptions<unknown, unknown, unknown>;

describe('selectBestExchangeCommon', () => {
  const asset1: TAssetInfo = {
    symbol: 'AAA',
    decimals: 8,
    existentialDeposit: '1000',
    location: {
      parents: 1,
      interior: 'Here',
    },
  };

  const asset2: TAssetInfo = {
    symbol: 'BBB',
    decimals: 8,
    existentialDeposit: '1000',
    location: {
      parents: 2,
      interior: 'Here',
    },
  };

  beforeEach(() => {
    vi.mocked(applyDecimalAbstraction).mockImplementation((amount) =>
      amount ? (amount as bigint) : 0n,
    );
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([asset2]);
  });

  it('throws error if assetFromOrigin is not found', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(null);
    await expect(
      selectBestExchangeCommon(baseOptions, undefined, () => Promise.resolve(0n)),
    ).rejects.toThrow(
      `Currency from ${JSON.stringify(baseOptions.currencyFrom)} not found in ${baseOptions.from}.`,
    );
  });

  it('throws error with bigint values serialized if assetFromOrigin is not found', async () => {
    const options = {
      ...baseOptions,
      currencyFrom: { location: { parents: 1, interior: { X1: { GeneralIndex: 1984n } } } },
    };
    vi.mocked(findAssetInfo).mockReturnValue(null);
    await expect(
      selectBestExchangeCommon(options, undefined, () => Promise.resolve(0n)),
    ).rejects.toThrow(
      'Currency from {"location":{"parents":1,"interior":{"X1":{"GeneralIndex":"1984"}}}} not found in originDex.',
    );
  });

  it('throws error if currencyTo is specified by id', async () => {
    const options = { ...baseOptions, currencyTo: { id: 'some-id' } };
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    await expect(
      selectBestExchangeCommon(options, undefined, () => Promise.resolve(0n)),
    ).rejects.toThrow(
      'Cannot select currencyTo by ID when auto-selecting is enabled. Please specify currencyTo by symbol or location.',
    );
  });

  it('returns best exchange if one qualifies', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValue(asset2);

    const fakeDex1 = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    const fakeDex2 = { chain: 'ex2', exchangeChain: 'ex2Ex' } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockImplementation((exchangeChain) => {
      return exchangeChain === ('ex1' as TExchangeChain) ? fakeDex1 : fakeDex2;
    });

    const computeAmountOut = (dex: ExchangeChain) => {
      if (dex.chain === ('ex1' as TParachain)) return Promise.resolve(100n);
      if (dex.chain === ('ex2' as TParachain)) return Promise.resolve(200n);
      return Promise.resolve(0n);
    };

    const originApi = undefined;

    const bestExchange = await selectBestExchangeCommon(baseOptions, originApi, computeAmountOut);
    expect(bestExchange).toBe(fakeDex2);
  });

  it('throws error if no exchange qualifies (assets not found)', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(undefined);
    vi.mocked(getExchangeAsset).mockReturnValue(null);

    const fakeDex = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    await expect(
      selectBestExchangeCommon(baseOptions, undefined, () => Promise.resolve(0n)),
    ).rejects.toThrow();
  });

  it('throws error with aggregated errors if computeAmountOut fails for all exchanges', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValue(asset2);

    const fakeDex1 = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    const fakeDex2 = { chain: 'ex2', exchangeChain: 'ex2Ex' } as unknown as ExchangeChain;

    vi.mocked(createExchangeInstance).mockImplementation((exchangeChain) => {
      return exchangeChain === ('ex1' as TExchangeChain) ? fakeDex1 : fakeDex2;
    });

    const error1 = new Error('Error from ex1');
    const error2 = new Error('Error from ex2');
    const computeAmountOut = (dex: ExchangeChain) => {
      if (dex.chain === ('ex1' as TParachain)) throw error1;
      if (dex.chain === ('ex2' as TParachain)) throw error2;
      return Promise.resolve(0n);
    };

    await expect(
      selectBestExchangeCommon(baseOptions, undefined, computeAmountOut),
    ).rejects.toThrow();
  });

  it('uses getExchangeAsset when from is not specified', async () => {
    const optionsWithoutFrom = {
      ...baseOptions,
      from: undefined,
      exchange: ['Acala'],
    } as TCommonRouterOptions<unknown, unknown, unknown>;

    vi.mocked(getExchangeAsset).mockReturnValueOnce(asset1);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(asset2);
    vi.mocked(findAssetInfo).mockReturnValue(asset2);

    const fakeDex = { chain: 'Acala' } as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    const computeAmountOut = vi.fn().mockResolvedValue(100n);

    const bestExchange = await selectBestExchangeCommon(
      optionsWithoutFrom,
      undefined,
      computeAmountOut,
    );

    expect(bestExchange).toBe(fakeDex);
    expect(getExchangeAsset).toHaveBeenCalledWith('Acala', optionsWithoutFrom.currencyFrom);
  });

  it('uses getExchangeAsset when from equals dex.chain', async () => {
    const optionsWithSameChain = {
      ...baseOptions,
      from: 'Acala',
      exchange: ['Acala'],
    } as TCommonRouterOptions<unknown, unknown, unknown>;

    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(asset1);
    vi.mocked(getExchangeAsset).mockReturnValueOnce(asset2);

    const fakeDex = { chain: 'Acala' } as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    const computeAmountOut = vi.fn().mockResolvedValue(100n);

    const bestExchange = await selectBestExchangeCommon(
      optionsWithSameChain,
      undefined,
      computeAmountOut,
    );

    expect(bestExchange).toBe(fakeDex);
    expect(getExchangeAsset).toHaveBeenCalledWith('Acala', optionsWithSameChain.currencyFrom);
  });

  it('passes the origin chain when resolving the exchange asset', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValue(asset2);

    const fakeDex = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    await selectBestExchangeCommon(baseOptions, undefined, () => Promise.resolve(100n));

    expect(getExchangeAssetByOriginAsset).toHaveBeenCalledWith(baseOptions.from, 'ex1', asset1);
  });

  it('skips exchanges that cannot transfer the target asset to the destination', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValue(asset2);
    vi.mocked(getSupportedAssetsImpl).mockReturnValue([]);

    const fakeDex = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    const computeAmountOut = vi.fn().mockResolvedValue(100n);

    await expect(
      selectBestExchangeCommon(baseOptions, undefined, computeAmountOut),
    ).rejects.toThrow();

    expect(computeAmountOut).not.toHaveBeenCalled();
  });

  it('resolves per-exchange transferable amount when amount is AMOUNT_ALL', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);
    vi.mocked(getExchangeAssetByOriginAsset).mockReturnValue(asset1);
    vi.mocked(getExchangeAsset).mockReturnValue(asset2);
    vi.mocked(getTransferableAmount).mockResolvedValue(4200n);

    const fakeDex = { chain: 'ex1', exchangeChain: 'ex1Ex' } as unknown as ExchangeChain;
    vi.mocked(createExchangeInstance).mockReturnValue(fakeDex);

    const computeAmountOut = vi.fn().mockResolvedValue(999n);
    const allOptions = {
      ...baseOptions,
      amount: AMOUNT_ALL,
      sender: 'senderAddr',
    };

    const best = await selectBestExchangeCommon(allOptions, undefined, computeAmountOut);

    expect(best).toBe(fakeDex);
    expect(getTransferableAmount).toHaveBeenCalledWith(
      expect.objectContaining({
        exchange: 'ex1',
        amount: AMOUNT_ALL,
        sender: 'senderAddr',
      }),
    );
    expect(computeAmountOut).toHaveBeenCalledWith(fakeDex, asset1, asset2, allOptions, '4200');
  });

  it('throws MissingParameterError when amount is AMOUNT_ALL and sender is missing', async () => {
    vi.mocked(findAssetInfo).mockReturnValue(asset1);

    await expect(
      selectBestExchangeCommon(
        { ...baseOptions, amount: AMOUNT_ALL, sender: '' },
        undefined,
        vi.fn(),
      ),
    ).rejects.toThrow(MissingParameterError);
  });
});
