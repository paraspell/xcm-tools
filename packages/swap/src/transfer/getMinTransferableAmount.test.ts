import type { TPapiApi } from '@paraspell/sdk';
import type { PolkadotApi, TAssetInfo, TXcmFeeDetailWithForwardedXcm } from '@paraspell/sdk-core';
import { getExistentialDeposit, getNativeAssetSymbol } from '@paraspell/sdk-core';
import type { TSubstrateChain } from '@paraspell/sdk-pjs';
import { describe, expect, it, vi } from 'vitest';

import type ExchangeChain from '../exchanges/ExchangeChain';
import type { TBuildTransactionsOptions } from '../types';
import type {
  TBuildTransactionsBaseOptions,
  TExchangeInfo,
  TOriginInfo,
  TTransformedOptions,
} from '../types';
import { getMinTransferableAmount } from './getMinTransferableAmount';
import { getSwapOriginFee } from './getSwapOriginFee';
import {
  createToExchangeBuilder,
  prepareTransformedOptions,
  validateTransferOptions,
} from './utils';

vi.mock('./utils');
vi.mock('./getSwapOriginFee');
vi.mock('@paraspell/sdk-core', { spy: true });

const mockApi = {} as PolkadotApi<unknown, unknown, unknown>;

const createRouterAsset = (symbol: string, decimals = 12): TAssetInfo => ({
  symbol,
  decimals,
  existentialDeposit: '1000',
  assetId: `${symbol}-ID`,
  location: { parents: 1, interior: 'Here' },
});

const createAssetInfo = (symbol: string, decimals = 12): TAssetInfo =>
  ({
    symbol,
    decimals,
    assetId: `${symbol}-ID`,
  }) as TAssetInfo;

const createExchangeInfo = (
  assetFromSymbol: string,
  assetToSymbol = 'ASTR',
): TExchangeInfo<unknown, unknown, unknown> => ({
  apiType: 'PAPI',
  apiPapi: {} as TPapiApi,
  api: mockApi,
  chain: 'Hydration',
  assetFrom: createRouterAsset(assetFromSymbol),
  assetTo: createRouterAsset(assetToSymbol),
});

const createOriginInfo = (chain: TSubstrateChain, assetSymbol: string): TOriginInfo<unknown> => ({
  api: {},
  chain,
  assetFrom: createAssetInfo(assetSymbol),
});

const createOptions = (
  overrides: Partial<TBuildTransactionsBaseOptions<unknown, unknown, unknown>> = {},
): TBuildTransactionsBaseOptions<unknown, unknown, unknown> => ({
  from: 'Hydration',
  exchange: 'Hydration',
  to: 'Darwinia',
  currencyFrom: { symbol: 'HDX' },
  currencyTo: { symbol: 'GLMR' },
  amount: '1000',
  sender: 'sender',
  recipient: 'recipient',
  evmSenderAddress: undefined,
  slippagePct: '1',
  ...overrides,
});

const createTransformedOptions = (
  overrides: Partial<
    TTransformedOptions<
      TBuildTransactionsOptions<unknown, unknown, unknown>,
      unknown,
      unknown,
      unknown
    >
  > = {},
) => {
  const { exchange: _ignored, ...rest } = createOptions();

  const base = {
    ...rest,
    exchange: createExchangeInfo('HDX'),
    origin: undefined,
    destination: undefined,
    feeCalcAddress: rest.sender,
    api: mockApi,
  };

  return {
    ...base,
    ...overrides,
  } as TTransformedOptions<
    TBuildTransactionsOptions<unknown, unknown, unknown>,
    unknown,
    unknown,
    unknown
  >;
};

const createExchangeChainStub = (): ExchangeChain =>
  ({
    chain: 'Hydration',
  }) as ExchangeChain;

describe('getMinTransferableAmount', () => {
  it('delegates to SDK builder when origin is defined', async () => {
    const builderMock = { getMinTransferableAmount: vi.fn().mockResolvedValue(123n) };

    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: {
        ...createTransformedOptions({
          origin: createOriginInfo('Polkadot', 'DOT'),
          exchange: createExchangeInfo('DOT'),
        }),
      },
    });

    vi.mocked(createToExchangeBuilder).mockReturnValue(builderMock as never);

    const initialOptions = createOptions({ from: 'Polkadot' });
    const result = await getMinTransferableAmount({ ...initialOptions, api: mockApi });

    expect(result).toBe(123n);
    expect(builderMock.getMinTransferableAmount).toHaveBeenCalledTimes(1);
    expect(createToExchangeBuilder).toHaveBeenCalledWith({
      origin: expect.objectContaining({ chain: 'Polkadot' }),
      exchange: expect.objectContaining({ chain: 'Hydration' }),
      sender: 'sender',
      evmSenderAddress: undefined,
      amount: '1000',
      api: mockApi,
    });
    expect(getExistentialDeposit).not.toHaveBeenCalled();
    expect(getSwapOriginFee).not.toHaveBeenCalled();
    expect(validateTransferOptions).toHaveBeenCalledWith({ ...initialOptions, api: mockApi });
  });

  it('returns ED + 1 when a non-native input does not pay the origin fee', async () => {
    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: undefined,
        exchange: createExchangeInfo('DOT'),
      }),
    });

    vi.mocked(getExistentialDeposit).mockReturnValue(42n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 20n,
      feeType: 'dryRun',
      asset: {
        ...createRouterAsset('USDT', 6),
        location: { parents: 1, interior: { X1: [{ Parachain: 1000 }] } },
      },
    });

    const result = await getMinTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(43n);
  });

  it('adds the origin fee when a non-native input asset pays it (USDC feeAsset)', async () => {
    const dex = createExchangeChainStub();
    const options = createTransformedOptions({
      origin: undefined,
      exchange: createExchangeInfo('USDC'),
    });
    vi.mocked(prepareTransformedOptions).mockResolvedValue({ dex, options });

    vi.mocked(getExistentialDeposit).mockReturnValue(1_000n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('DOT');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 5_000_000n,
      feeType: 'dryRun',
      asset: options.exchange.assetFrom,
    });

    const result = await getMinTransferableAmount({ ...createOptions(), api: mockApi });

    expect(getSwapOriginFee).toHaveBeenCalledWith(dex, options, false);
    expect(result).toBe(5_001_001n);
  });

  it('adds swap fee when asset is native', async () => {
    const dex = createExchangeChainStub();
    const options = createTransformedOptions({
      origin: undefined,
      exchange: createExchangeInfo('HDX'),
    });
    vi.mocked(prepareTransformedOptions).mockResolvedValue({ dex, options });

    vi.mocked(getExistentialDeposit).mockReturnValue(10n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    const originFeeDetail: TXcmFeeDetailWithForwardedXcm<false> = {
      fee: 20n,
      feeType: 'dryRun',
      asset: options.exchange.assetFrom,
    };
    vi.mocked(getSwapOriginFee).mockResolvedValue(originFeeDetail);

    const result = await getMinTransferableAmount({ ...createOptions(), api: mockApi });

    expect(getSwapOriginFee).toHaveBeenCalledWith(dex, options, false);
    expect(result).toBe(31n);
  });

  it('does not add origin fee paid in a different fee asset', async () => {
    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: undefined,
        exchange: createExchangeInfo('HDX'),
      }),
    });

    vi.mocked(getExistentialDeposit).mockReturnValue(10n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 20n,
      feeType: 'dryRun',
      asset: {
        ...createRouterAsset('USDT', 6),
        location: { parents: 1, interior: { X1: [{ Parachain: 1000 }] } },
      },
    });

    const result = await getMinTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(11n);
  });
});
