import type { TCurrencyCore, WithApi } from '@paraspell/sdk-core';
import {
  AMOUNT_ALL,
  getBalance,
  getExistentialDeposit,
  getNativeAssetSymbol,
} from '@paraspell/sdk-core';

import type ExchangeChain from '../exchanges/ExchangeChain';
import type { TBuildTransactionsOptions } from '../types';
import type { TTransformedOptions } from '../types/TRouter';
import { getSwapFee } from './fees';
import {
  createToExchangeBuilder,
  prepareTransformedOptions,
  validateTransferOptions,
} from './utils';

const computeLocalTransferableAmount = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  dex: ExchangeChain,
  options: TTransformedOptions<
    TBuildTransactionsOptions<TApi, TRes, TSigner, TCustomChain>,
    TApi,
    TRes,
    TSigner,
    TCustomChain
  >,
  isAmountAll = false,
): Promise<bigint> => {
  const { exchange, sender } = options;

  const currency: TCurrencyCore = {
    location: exchange.assetFrom.location,
  };

  const balance = await getBalance({
    api: exchange.api,
    chain: exchange.chain,
    address: sender,
    currency,
  });

  const existentialDeposit = getExistentialDeposit(exchange.chain, currency);

  let swapFee = 0n;
  const nativeSymbol = getNativeAssetSymbol(exchange.chain);

  if (exchange.assetFrom.symbol === nativeSymbol) {
    if (isAmountAll) {
      const available = balance - existentialDeposit;
      if (available <= 0n) {
        return 0n;
      }
      const { result } = await getSwapFee(dex, { ...options, amount: available });
      swapFee = result.fee;
    } else {
      const { result } = await getSwapFee(dex, options);
      swapFee = result.fee;
    }
  }

  const transferable = balance - existentialDeposit - swapFee;
  return transferable > 0n ? transferable : 0n;
};

export const getTransferableAmount = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  initialOptions: WithApi<
    TBuildTransactionsOptions<TApi, TRes, TSigner, TCustomChain>,
    TApi,
    TRes,
    TSigner,
    TCustomChain
  >,
): Promise<bigint> => {
  validateTransferOptions(initialOptions);

  const isAmountAll = initialOptions.amount === AMOUNT_ALL;
  const { dex, options } = await prepareTransformedOptions(initialOptions, false, true);
  const transformedOptions = options;

  if (
    transformedOptions.origin &&
    transformedOptions.origin.chain !== transformedOptions.exchange.chain
  ) {
    const builder = createToExchangeBuilder({
      origin: transformedOptions.origin,
      exchange: transformedOptions.exchange,
      sender: transformedOptions.sender,
      evmSenderAddress: transformedOptions.evmSenderAddress,
      amount: transformedOptions.amount,
      api: transformedOptions.api,
    });

    return builder.getTransferableAmount();
  }

  return computeLocalTransferableAmount(dex, transformedOptions, isAmountAll);
};
