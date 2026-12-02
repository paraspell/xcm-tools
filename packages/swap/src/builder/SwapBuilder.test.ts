import type { PolkadotApi, TExchangeInput } from '@paraspell/sdk-core';
import { AMOUNT_ALL } from '@paraspell/sdk-core';
import type { TxCreator } from 'polkadot-api';
import { beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';

import {
  buildApiTransactions,
  dryRunRouterPreview,
  getBestAmountOut,
  getMinTransferableAmount,
  getOriginXcmFee,
  getXcmFees,
  transfer,
} from '../transfer';
import type { TTransferBaseOptions } from '../types';
import { SwapBuilder } from './SwapBuilder';

vi.mock('../transfer');

const mockApi = {} as PolkadotApi<unknown, unknown, unknown>;

export const transferParams: TTransferBaseOptions<unknown, unknown, unknown> = {
  from: 'Astar',
  exchange: 'Hydration',
  to: 'Darwinia',
  currencyFrom: { symbol: 'ASTR' },
  currencyTo: { symbol: 'GLMR' },
  amount: '1000000000',
  sender: 'YkszY2JueDnb31wGtFiEQMSZVn9QpJyrn2rTC6tG6UFYKpg',
  recipient: '0x1501C1413e4178c38567Ada8945A80351F7B8496',
  signer: {},
  slippagePct: '1',
};

const {
  from,
  exchange = 'Acala',
  to,
  currencyFrom,
  currencyTo,
  amount,
  sender,
  recipient,
  signer,
  slippagePct,
} = transferParams;

describe('Builder', () => {
  let transferSpy: MockInstance;
  let buildApiTransactionsSpy: MockInstance;
  let getBestAmountOutSpy: MockInstance;
  let getMinTransferableAmountSpy: MockInstance;

  beforeEach(() => {
    transferSpy = vi.mocked(transfer).mockResolvedValue(['0x']);
    buildApiTransactionsSpy = vi.mocked(buildApiTransactions).mockResolvedValue([]);
    getBestAmountOutSpy = vi
      .mocked(getBestAmountOut)
      .mockResolvedValue({ amountOut: 900000000n, exchange: 'Acala' });
    getMinTransferableAmountSpy = vi.mocked(getMinTransferableAmount).mockResolvedValue(123n);
  });

  it('should construct transactions using SwapBuilder', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .build();

    expect(buildApiTransactionsSpy).toHaveBeenCalledWith({ ...transferParams, api: mockApi });
  });

  it('should construct a transfer using SwapBuilder', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .signAndSubmit();

    expect(transferSpy).toHaveBeenCalledWith({ ...transferParams, api: mockApi });
  });

  it('should construct a transfer using SwapBuilder with onStatusChange', async () => {
    const onStatusChange = vi.fn();

    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .onStatusChange(onStatusChange)
      .signAndSubmit();

    expect(transferSpy).toHaveBeenCalledWith({ ...transferParams, onStatusChange, api: mockApi });
  });

  it('should construct a transfer using SwapBuilder with evmSenderAddress and evmSigner', async () => {
    const onStatusChange = vi.fn();
    const evmSenderAddress = '0x1234567890';
    const evmSigner = {} as TxCreator;

    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .evmSenderAddress(evmSenderAddress)
      .evmSigner(evmSigner)
      .onStatusChange(onStatusChange)
      .signAndSubmit();

    expect(transferSpy).toHaveBeenCalledWith({
      ...transferParams,
      onStatusChange,
      evmSenderAddress,
      evmSigner,
      api: mockApi,
    });
  });

  it('should construct a transfer using SwapBuilder with feeAsset', async () => {
    const feeAsset = { symbol: 'DOT' };

    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .feeAsset(feeAsset)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .signAndSubmit();

    expect(transferSpy).toHaveBeenCalledWith({
      ...transferParams,
      feeAsset,
      api: mockApi,
    });
  });

  it('should construct a transfer using SwapBuilder with automatic selection', async () => {
    const onStatusChange = vi.fn();

    await SwapBuilder(mockApi)
      .from(from)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .onStatusChange(onStatusChange)
      .signAndSubmit();

    expect(transferSpy).toHaveBeenCalledWith({
      ...transferParams,
      onStatusChange,
      exchange: undefined,
      api: mockApi,
    });
  });

  it('should get best amount out', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .getBestAmountOut();

    expect(getBestAmountOutSpy).toHaveBeenCalled();
  });

  it('should get xcm fees', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .slippagePct(slippagePct)
      .getXcmFees();

    expect(getXcmFees).toHaveBeenCalledWith(
      {
        from,
        exchange,
        to,
        currencyFrom,
        currencyTo,
        amount,
        sender,
        recipient,
        slippagePct,
        api: mockApi,
      },
      false,
    );
  });

  it('should get origin xcm fee', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .slippagePct(slippagePct)
      .getOriginXcmFee();

    expect(getOriginXcmFee).toHaveBeenCalledWith(
      {
        from,
        exchange,
        to,
        currencyFrom,
        currencyTo,
        amount,
        sender,
        recipient,
        slippagePct,
        api: mockApi,
      },
      false,
    );
  });

  it('should get origin xcm fee with disableFallback', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .slippagePct(slippagePct)
      .getOriginXcmFee({ disableFallback: true });

    expect(getOriginXcmFee).toHaveBeenCalledWith(expect.any(Object), true);
  });

  it('should dry run preview with provided options', async () => {
    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .dryRunPreview({ mintFeeAssets: true });

    expect(dryRunRouterPreview).toHaveBeenCalledWith(
      { ...transferParams, api: mockApi },
      { mintFeeAssets: true },
    );
  });

  it('should get min transferable amount', async () => {
    const result = await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .slippagePct(slippagePct)
      .getMinTransferableAmount();

    expect(result).toBe(123n);
    expect(getMinTransferableAmountSpy).toHaveBeenCalledWith({
      from,
      exchange,
      to,
      currencyFrom,
      currencyTo,
      amount,
      sender,
      recipient,
      slippagePct,
      api: mockApi,
    });
  });

  it('should construct transactions using SwapBuilder with single element exchange array', async () => {
    const exchange: TExchangeInput = ['Hydration'];

    await SwapBuilder(mockApi)
      .from(from)
      .exchange(exchange)
      .to(to)
      .currencyFrom(currencyFrom)
      .currencyTo(currencyTo)
      .amount(amount)
      .sender(sender)
      .recipient(recipient)
      .signer(signer)
      .slippagePct(slippagePct)
      .build();

    expect(buildApiTransactionsSpy).toHaveBeenCalledWith({
      api: mockApi,
      from,
      exchange: exchange[0],
      to,
      currencyFrom,
      currencyTo,
      amount,
      sender,
      recipient,
      signer,
      slippagePct,
    });
  });

  it.each([0.0000005, 2_000_000_000_000_000_000n, AMOUNT_ALL])(
    'should pass amount %s through unchanged',
    async (rawAmount) => {
      await SwapBuilder(mockApi)
        .from(from)
        .exchange(exchange)
        .to(to)
        .currencyFrom(currencyFrom)
        .currencyTo(currencyTo)
        .amount(rawAmount)
        .sender(sender)
        .recipient(recipient)
        .signer(signer)
        .slippagePct(slippagePct)
        .build();

      expect(buildApiTransactionsSpy).toHaveBeenCalledWith({
        ...transferParams,
        amount: rawAmount,
        api: mockApi,
      });
    },
  );
});
