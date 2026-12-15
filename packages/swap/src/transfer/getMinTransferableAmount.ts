import { getExistentialDeposit, isAssetEqual } from '@paraspell/sdk-core';

import type ExchangeChain from '../exchanges/ExchangeChain';
import type { TBuildTransactionsOptions } from '../types';
import type { TTransformedOptions } from '../types/TRouter';
import { getSwapOriginFee } from './getSwapOriginFee';
import {
  createToExchangeBuilder,
  prepareTransformedOptions,
  validateTransferOptions,
} from './utils';

const computeExchangeMinAmount = async <TApi, TRes, TSigner, TCustomChain extends string = never>(
  dex: ExchangeChain,
  options: TTransformedOptions<
    TBuildTransactionsOptions<TApi, TRes, TSigner, TCustomChain>,
    TApi,
    TRes,
    TSigner,
    TCustomChain
  >,
): Promise<bigint> => {
  const { exchange } = options;

  const existentialDeposit = getExistentialDeposit(exchange.chain, {
    location: exchange.assetFrom.location,
  });

  // The origin fee is charged in the swap fee asset: the configured feeAsset, or the
  // native token when none is set. It therefore has to come out of the spent balance
  // whenever that asset is the input asset itself. Comparing fee asset with input asset
  // instead of checking the native symbol keeps a non-native input that also pays the fee
  // (e.g. USDC -> DOT on AssetHubPolkadot with feeAsset USDC) from being quoted ED + 1.
  const { fee, asset } = await getSwapOriginFee(dex, options, false);
  const originFee = isAssetEqual(asset, exchange.assetFrom) ? fee : 0n;

  return existentialDeposit + originFee + 1n;
};

export const getMinTransferableAmount = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  initialOptions: TBuildTransactionsOptions<TApi, TRes, TSigner, TCustomChain>,
): Promise<bigint> => {
  validateTransferOptions(initialOptions);

  const { dex, options } = await prepareTransformedOptions(initialOptions);

  const { origin, exchange, sender, evmSenderAddress, amount, api } = options;

  if (origin) {
    const builder = createToExchangeBuilder({
      origin,
      exchange,
      sender,
      evmSenderAddress,
      amount,
      api,
    });

    return builder.getMinTransferableAmount();
  }

  return computeExchangeMinAmount(dex, options);
};
