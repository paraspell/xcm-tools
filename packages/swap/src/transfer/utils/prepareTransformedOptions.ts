import {
  AMOUNT_ALL,
  applyDecimalAbstraction,
  convertBuilderConfig,
  MIN_AMOUNT,
  MissingParameterError,
  UnsupportedOperationError,
} from '@paraspell/sdk-core';

import { supportsExchangePair } from '../../assets';
import type ExchangeChain from '../../exchanges/ExchangeChain';
import { createExchangeInstance } from '../../exchanges/ExchangeChainFactory';
import type { TCommonRouterOptions, TTransformedOptions } from '../../types';
import { getTransferableAmount } from '../getTransferableAmount';
import { selectBestExchange } from '../selectBestExchange';
import { buildExchangeApiVariant } from './buildExchangeApiVariant';
import { resolveAssets } from './resolveAssets';
import { determineFeeCalcAddress } from './utils';

export const prepareTransformedOptions = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  options: TCommonRouterOptions<TApi, TRes, TSigner, TCustomChain>,
  isForFeeEstimation = false,
  skipAmountAllResolution = false,
): Promise<{
  dex: ExchangeChain;
  options: TTransformedOptions<
    TCommonRouterOptions<TApi, TRes, TSigner, TCustomChain>,
    TApi,
    TRes,
    TSigner,
    TCustomChain
  >;
}> => {
  const { api, from, to, exchange, sender, recipient, amount } = options;

  const originApi = from ? await api.createApiForChain(from) : undefined;

  const dex =
    exchange !== undefined && !Array.isArray(exchange)
      ? createExchangeInstance(exchange)
      : await selectBestExchange(options, originApi?.api, isForFeeEstimation);

  const { assetFromOrigin, assetFromExchange, assetTo, feeAssetFromOrigin, feeAssetFromExchange } =
    resolveAssets(dex, options);

  if (!supportsExchangePair(dex.chain, assetFromExchange, assetTo)) {
    throw new UnsupportedOperationError(
      `Exchange ${dex.chain} does not support the pair ${assetFromExchange.symbol} -> ${assetTo.symbol}`,
    );
  }

  const originSpecified = from && originApi && from !== dex.chain;
  const destinationSpecified = to && to !== dex.chain;

  const exchangeApi = await api.createApiForChain(dex.chain);

  const { config } = api;
  const exchangeConfig = convertBuilderConfig<TApi>(config);

  let resolvedAmount: bigint;
  if (amount === AMOUNT_ALL) {
    if (skipAmountAllResolution) {
      resolvedAmount = MIN_AMOUNT;
    } else {
      if (!sender) {
        throw new MissingParameterError('sender', 'Sender address is required when amount is ALL.');
      }
      resolvedAmount = await getTransferableAmount({
        ...options,
        exchange: dex.chain,
        amount: AMOUNT_ALL,
      });
    }
  } else {
    resolvedAmount = applyDecimalAbstraction(
      amount,
      assetFromOrigin?.decimals ?? assetFromExchange.decimals,
      exchangeConfig?.abstractDecimals !== false,
    );
  }

  const transformed = {
    ...options,
    amount: resolvedAmount,
    origin:
      originSpecified && assetFromOrigin
        ? {
            api: originApi.api,
            chain: from,
            assetFrom: assetFromOrigin,
            feeAssetInfo: feeAssetFromOrigin,
          }
        : undefined,
    exchange: {
      ...(await buildExchangeApiVariant(dex, exchangeConfig)),
      api: exchangeApi,
      chain: dex.chain,
      assetFrom: assetFromExchange,
      assetTo,
      feeAssetInfo: feeAssetFromExchange,
    },
    destination:
      destinationSpecified && recipient
        ? {
            chain: to,
            address: recipient,
          }
        : undefined,
    recipient: recipient ?? sender,
    feeCalcAddress: determineFeeCalcAddress(sender, recipient),
  };

  return {
    dex,
    options: transformed,
  };
};
