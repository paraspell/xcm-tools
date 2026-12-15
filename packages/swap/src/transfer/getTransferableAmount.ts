import type { TCurrencyCore, WithApi } from '@paraspell/sdk-core';
import {
  getAssetBalanceInternal,
  getBalance,
  getExistentialDeposit,
  isAssetEqual,
} from '@paraspell/sdk-core';

import type ExchangeChain from '../exchanges/ExchangeChain';
import type { TBuildTransactionsOptions } from '../types';
import type { TOriginInfo, TTransformedOptions } from '../types/TRouter';
import { getSwapOriginFee } from './getSwapOriginFee';
import {
  canUseExecuteTransfer,
  createToExchangeBuilder,
  getSwapExecuteOriginXcmFee,
  isFilteredError,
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

  // Same rule as getMinTransferableAmount: the fee asset (feeAsset, or the native token
  // when none is set) decides whether the origin fee leaves this balance, so a non-native
  // input asset that pays the fee is charged it too.
  let originFee = 0n;
  const { fee, asset } = await getSwapOriginFee(dex, options, false);
  if (isAssetEqual(asset, exchange.assetFrom)) originFee = fee;

  const transferable = balance - existentialDeposit - originFee;
  return transferable > 0n ? transferable : 0n;
};

const computeExecuteTransferableAmount = async <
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
  origin: TOriginInfo<TApi>,
): Promise<bigint> => {
  const { api, sender, evmSenderAddress } = options;

  const balance = await getAssetBalanceInternal({
    api,
    address: evmSenderAddress ?? sender,
    chain: origin.chain,
    asset: origin.assetFrom,
  });

  const { fee, asset } = await getSwapExecuteOriginXcmFee(
    dex,
    { ...options, amount: balance },
    false,
  );

  if (!isAssetEqual(asset, origin.assetFrom)) return balance;

  const transferable = balance - fee;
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

  const { dex, options } = await prepareTransformedOptions(initialOptions);
  const transformedOptions = options;

  const { origin, api } = transformedOptions;

  if (origin && origin.chain !== transformedOptions.exchange.chain) {
    const isNativeAsset = isAssetEqual(
      api.findNativeAssetInfoOrThrow(origin.chain),
      origin.assetFrom,
    );

    if (isNativeAsset && canUseExecuteTransfer(dex, transformedOptions)) {
      try {
        return await computeExecuteTransferableAmount(dex, transformedOptions, origin);
      } catch (error) {
        if (!isFilteredError(error)) throw error;
      }
    }

    const builder = createToExchangeBuilder({
      origin,
      exchange: transformedOptions.exchange,
      sender: transformedOptions.sender,
      evmSenderAddress: transformedOptions.evmSenderAddress,
      amount: transformedOptions.amount,
      api: transformedOptions.api,
    });

    return builder.getTransferableAmount();
  }

  return computeLocalTransferableAmount(dex, transformedOptions);
};
