import {
  AMOUNT_ALL,
  applyDecimalAbstraction,
  convertBuilderConfig,
  createChainClient,
  MissingParameterError,
} from '@paraspell/sdk-core';

import { createExchangeInstance } from '../exchanges/ExchangeChainFactory';
import type { TGetBestAmountOutOptions, TGetBestAmountOutResult } from '../types';
import { canBuildToExchangeTx } from './canBuildToExchangeTx';
import { getTransferableAmount } from './getTransferableAmount';
import { selectBestExchangeAmountOut } from './selectBestExchangeAmountOut';
import { buildExchangeApiVariant } from './utils/buildExchangeApiVariant';
import { resolveAssets } from './utils/resolveAssets';

export const getBestAmountOut = async <TApi, TRes, TSigner, TCustomChain extends string = never>(
  options: TGetBestAmountOutOptions<TApi, TRes, TSigner, TCustomChain>,
): Promise<TGetBestAmountOutResult> => {
  const { api, exchange, amount, from, sender } = options;

  if (amount === AMOUNT_ALL && !sender) {
    throw new MissingParameterError('sender', 'Sender address is required when amount is ALL.');
  }

  const originApi = from ? await createChainClient(api, from) : undefined;

  const isExchangeAutoSelect = exchange === undefined || Array.isArray(exchange);

  const dex = isExchangeAutoSelect
    ? await selectBestExchangeAmountOut(options, originApi)
    : createExchangeInstance(exchange);

  const { assetFromOrigin, assetFromExchange: assetFrom, assetTo } = resolveAssets(dex, options);

  if (!isExchangeAutoSelect) {
    const res = await canBuildToExchangeTx(options, dex.chain, originApi, assetFromOrigin);
    if (!res.success) {
      throw res.error;
    }
  }

  const { config } = api;
  const exchangeConfig = convertBuilderConfig<TApi>(config);
  const exchangeApi = await api.createApiForChain(dex.chain);

  const resolvedAmount =
    amount === AMOUNT_ALL && sender
      ? await getTransferableAmount({
          ...options,
          to: options.recipient ? options.to : undefined,
          sender,
          slippagePct: options.slippagePct ?? '1',
          exchange: dex.chain,
          amount: AMOUNT_ALL,
        })
      : applyDecimalAbstraction(
          amount,
          assetFromOrigin?.decimals ?? assetFrom.decimals,
          exchangeConfig?.abstractDecimals !== false,
        );

  return {
    exchange: dex.chain,
    amountOut: await dex.getAmountOut({
      ...(await buildExchangeApiVariant(dex, exchangeConfig)),
      api: exchangeApi,
      assetFrom,
      assetTo,
      amount: resolvedAmount,
    }),
  };
};
