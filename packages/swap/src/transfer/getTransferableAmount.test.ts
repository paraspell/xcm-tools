import type { TPapiApi } from '@paraspell/sdk';
import type { PolkadotApi, TAssetInfo, TXcmFeeDetailWithForwardedXcm } from '@paraspell/sdk-core';
import {
  getAssetBalanceInternal,
  getBalance,
  getExistentialDeposit,
  getNativeAssetSymbol,
} from '@paraspell/sdk-core';
import type { TSubstrateChain } from '@paraspell/sdk-pjs';
import { describe, expect, it, vi } from 'vitest';

import type ExchangeChain from '../exchanges/ExchangeChain';
import type { TBuildTransactionsOptions } from '../types';
import type {
  TAdditionalTransferOptions,
  TBuildTransactionsBaseOptions,
  TExchangeInfo,
  TOriginInfo,
  TTransformedOptions,
} from '../types/TRouter';
import { getSwapOriginFee } from './getSwapOriginFee';
import { getTransferableAmount } from './getTransferableAmount';
import {
  canUseExecuteTransfer,
  createToExchangeBuilder,
  getSwapExecuteOriginXcmFee,
  isFilteredError,
  prepareTransformedOptions,
  validateTransferOptions,
} from './utils';

vi.mock('@paraspell/sdk-core', { spy: true });

vi.mock('./utils');
vi.mock('./getSwapOriginFee');

const mockApi = {} as PolkadotApi<unknown, unknown, unknown>;

const sdkAsset: TAssetInfo = {
  symbol: 'DOT',
  assetId: '1',
  decimals: 10,
  existentialDeposit: '1000',
  location: {
    parents: 1,
    interior: 'Here',
  },
};

const routerAsset: TAssetInfo = {
  symbol: 'ASTR',
  assetId: 'ASTR-ID',
  decimals: 18,
  existentialDeposit: '1000',
  location: {
    parents: 1,
    interior: {
      X1: [{ Parachain: 1000 }],
    },
  },
};

const createExchangeInfo = (
  assetFromSymbol: string,
  assetToSymbol?: string,
): TExchangeInfo<unknown, unknown, unknown> => ({
  apiType: 'PAPI',
  apiPapi: {} as TPapiApi,
  api: {} as unknown as PolkadotApi<unknown, unknown, unknown>,
  chain: 'Hydration',
  assetFrom: {
    ...routerAsset,
    symbol: assetFromSymbol,
  },
  assetTo: assetToSymbol
    ? {
        ...routerAsset,
        symbol: assetToSymbol,
      }
    : routerAsset,
});

const createOriginInfo = (chain: TSubstrateChain): TOriginInfo<unknown> => ({
  api: {},
  chain,
  assetFrom: sdkAsset,
});

const createOptions = (
  overrides: Partial<TBuildTransactionsBaseOptions<unknown, unknown, unknown>> = {},
): TBuildTransactionsBaseOptions<unknown, unknown, unknown> => ({
  from: 'Polkadot',
  exchange: 'Hydration',
  to: undefined,
  currencyFrom: { symbol: 'DOT' },
  currencyTo: { symbol: 'ASTR' },
  amount: '1000',
  sender: 'sender',
  recipient: undefined,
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
): TBuildTransactionsOptions<unknown, unknown, unknown> &
  TAdditionalTransferOptions<unknown, unknown, unknown> => {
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
  } as unknown as TBuildTransactionsOptions<unknown, unknown, unknown> &
    TAdditionalTransferOptions<unknown, unknown, unknown>;
};

const createExchangeChainStub = (): ExchangeChain =>
  ({
    chain: 'Hydration',
  }) as ExchangeChain;

describe('getTransferableAmount', () => {
  it('delegates to the SDK builder when origin differs from exchange chain', async () => {
    const builderMock = { getTransferableAmount: vi.fn().mockResolvedValue(123n) };
    mockApi.findNativeAssetInfoOrThrow = vi.fn().mockReturnValue(sdkAsset);

    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: createOriginInfo('Polkadot'),
        exchange: createExchangeInfo('DOT'),
        amount: 1000n,
      }),
    });

    vi.mocked(createToExchangeBuilder).mockReturnValue(builderMock as never);

    const initialOptions = createOptions();
    const result = await getTransferableAmount({ ...initialOptions, api: mockApi });

    expect(result).toBe(123n);
    expect(builderMock.getTransferableAmount).toHaveBeenCalledTimes(1);
    expect(createToExchangeBuilder).toHaveBeenCalledWith({
      origin: expect.objectContaining({ chain: 'Polkadot' }),
      exchange: expect.objectContaining({ chain: 'Hydration' }),
      sender: 'sender',
      evmSenderAddress: undefined,
      amount: 1000n,
      api: mockApi,
    });
    expect(getBalance).not.toHaveBeenCalled();
    expect(getSwapOriginFee).not.toHaveBeenCalled();
    expect(validateTransferOptions).toHaveBeenCalledWith({ ...initialOptions, api: mockApi });
  });

  it('subtracts the execute fee when the swap is an execute on origin', async () => {
    const dex = createExchangeChainStub();
    const options = createTransformedOptions({
      origin: createOriginInfo('Polkadot'),
      exchange: createExchangeInfo('DOT'),
      amount: 1000n,
    });

    vi.mocked(prepareTransformedOptions).mockResolvedValue({ dex, options });
    mockApi.findNativeAssetInfoOrThrow = vi.fn().mockReturnValue(sdkAsset);
    vi.mocked(canUseExecuteTransfer).mockReturnValue(true);
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(10_000n);
    vi.mocked(getSwapExecuteOriginXcmFee).mockResolvedValue({
      fee: 150n,
      asset: sdkAsset,
    } as TXcmFeeDetailWithForwardedXcm<false>);

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(9_850n);
    expect(getSwapExecuteOriginXcmFee).toHaveBeenCalledWith(
      dex,
      { ...options, amount: 10_000n },
      false,
    );
    expect(createToExchangeBuilder).not.toHaveBeenCalled();
  });

  it('does not subtract execute fees paid in a different asset', async () => {
    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: createOriginInfo('Polkadot'),
        exchange: createExchangeInfo('DOT'),
        amount: 1000n,
      }),
    });
    mockApi.findNativeAssetInfoOrThrow = vi.fn().mockReturnValue(sdkAsset);
    vi.mocked(canUseExecuteTransfer).mockReturnValue(true);
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(10_000n);
    vi.mocked(getSwapExecuteOriginXcmFee).mockResolvedValue({
      fee: 100n,
      asset: routerAsset,
    } as TXcmFeeDetailWithForwardedXcm<false>);

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(10_000n);
  });

  it('falls back to the SDK builder when the execute is filtered', async () => {
    const builderMock = { getTransferableAmount: vi.fn().mockResolvedValue(123n) };

    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: createOriginInfo('Polkadot'),
        exchange: createExchangeInfo('DOT'),
        amount: 1000n,
      }),
    });
    mockApi.findNativeAssetInfoOrThrow = vi.fn().mockReturnValue(sdkAsset);
    vi.mocked(canUseExecuteTransfer).mockReturnValue(true);
    vi.mocked(getAssetBalanceInternal).mockResolvedValue(10_000n);
    vi.mocked(getSwapExecuteOriginXcmFee).mockRejectedValue(new Error('Filtered'));
    vi.mocked(isFilteredError).mockReturnValue(true);
    vi.mocked(createToExchangeBuilder).mockReturnValue(builderMock as never);

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(123n);
    expect(builderMock.getTransferableAmount).toHaveBeenCalledTimes(1);
  });

  it('computes transferable amount locally when already on exchange chain', async () => {
    const dex = createExchangeChainStub();
    const options = createTransformedOptions({
      origin: undefined,
      exchange: createExchangeInfo('HDX'),
    });
    vi.mocked(prepareTransformedOptions).mockResolvedValue({ dex, options });

    vi.mocked(getBalance).mockResolvedValue(2000n);
    vi.mocked(getExistentialDeposit).mockReturnValue(100n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    const originFeeDetail: TXcmFeeDetailWithForwardedXcm<false> = {
      fee: 300n,
      feeType: 'dryRun',
      asset: options.exchange.assetFrom,
    };
    vi.mocked(getSwapOriginFee).mockResolvedValue(originFeeDetail);

    const result = await getTransferableAmount({
      ...createOptions({ from: undefined }),
      api: mockApi,
    });

    expect(result).toBe(1600n);
    expect(getBalance).toHaveBeenCalledWith({
      api: expect.anything(),
      chain: 'Hydration',
      address: 'sender',
      currency: expect.objectContaining({ location: routerAsset.location }),
    });
    expect(getExistentialDeposit).toHaveBeenCalledWith('Hydration', expect.anything());
    expect(getSwapOriginFee).toHaveBeenCalledWith(dex, options, false);
  });

  it('does not subtract origin fee paid in a different fee asset', async () => {
    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: undefined,
        exchange: createExchangeInfo('HDX'),
      }),
    });

    vi.mocked(getBalance).mockResolvedValue(2000n);
    vi.mocked(getExistentialDeposit).mockReturnValue(100n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 300n,
      feeType: 'dryRun',
      asset: sdkAsset,
    });

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(1900n);
  });

  it('does not subtract the swap fee from a non-native input when the fee is paid in another asset', async () => {
    vi.mocked(prepareTransformedOptions).mockResolvedValue({
      dex: createExchangeChainStub(),
      options: createTransformedOptions({
        origin: undefined,
        exchange: createExchangeInfo('DOT'),
      }),
    });

    vi.mocked(getBalance).mockResolvedValue(1000n);
    vi.mocked(getExistentialDeposit).mockReturnValue(100n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('HDX');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 300n,
      feeType: 'dryRun',
      asset: {
        ...sdkAsset,
        symbol: 'USDT',
        assetId: '1984',
        location: { parents: 1, interior: { X1: [{ Parachain: 1000 }] } },
      },
    });

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(result).toBe(900n);
  });

  it('subtracts the origin fee from a non-native input that pays it (USDC feeAsset)', async () => {
    const dex = createExchangeChainStub();
    const options = createTransformedOptions({
      origin: undefined,
      exchange: createExchangeInfo('USDC'),
    });
    vi.mocked(prepareTransformedOptions).mockResolvedValue({ dex, options });

    vi.mocked(getBalance).mockResolvedValue(1000n);
    vi.mocked(getExistentialDeposit).mockReturnValue(100n);
    vi.mocked(getNativeAssetSymbol).mockReturnValue('DOT');
    vi.mocked(getSwapOriginFee).mockResolvedValue({
      fee: 300n,
      feeType: 'dryRun',
      asset: options.exchange.assetFrom,
    });

    const result = await getTransferableAmount({ ...createOptions(), api: mockApi });

    expect(getSwapOriginFee).toHaveBeenCalledWith(dex, options, false);
    expect(result).toBe(600n);
  });
});