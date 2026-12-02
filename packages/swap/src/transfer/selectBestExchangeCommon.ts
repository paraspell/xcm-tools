import type { WithApi } from '@paraspell/sdk-core';
import {
  AMOUNT_ALL,
  AmountTooLowError,
  applyDecimalAbstraction,
  EXCHANGE_CHAINS,
  findAssetInfo,
  getSupportedAssetsImpl,
  isAssetEqual,
  isConfig,
  MissingParameterError,
  replaceBigInt,
  RoutingResolutionError,
  type TAssetInfo,
  type TChain,
  UnsupportedOperationError,
} from '@paraspell/sdk-core';

import { getExchangeAsset, getExchangeAssetByOriginAsset } from '../assets';
import type ExchangeChain from '../exchanges/ExchangeChain';
import { createExchangeInstance } from '../exchanges/ExchangeChainFactory';
import Logger from '../Logger/Logger';
import type { TCommonRouterOptions, TGetBestAmountOutOptions } from '../types';
import { canBuildToExchangeTx } from './canBuildToExchangeTx';
import { getTransferableAmount } from './getTransferableAmount';

export const selectBestExchangeCommon = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string,
  T extends
    | TCommonRouterOptions<TApi, TRes, TSigner, TCustomChain>
    | TGetBestAmountOutOptions<TApi, TRes, TSigner, TCustomChain>,
>(
  options: WithApi<T, TApi, TRes, TSigner, TCustomChain>,
  originApi: TApi | undefined,
  computeAmountOut: (
    dex: ExchangeChain,
    assetFromExchange: TAssetInfo,
    assetTo: TAssetInfo,
    options: WithApi<T, TApi, TRes, TSigner, TCustomChain>,
    parsedAmount: string,
  ) => Promise<bigint>,
): Promise<ExchangeChain> => {
  const { api, from, exchange, to, currencyFrom, currencyTo, sender } = options;

  const assetFromOrigin = from ? findAssetInfo(from, currencyFrom) : undefined;

  if (from && !assetFromOrigin) {
    throw new RoutingResolutionError(
      `Currency from ${JSON.stringify(options.currencyFrom, replaceBigInt)} not found in ${options.from}.`,
    );
  }

  if ('id' in currencyTo) {
    throw new UnsupportedOperationError(
      'Cannot select currencyTo by ID when auto-selecting is enabled. Please specify currencyTo by symbol or location.',
    );
  }

  if (options.amount === AMOUNT_ALL && !sender) {
    throw new MissingParameterError('sender', 'Sender address is required when amount is ALL.');
  }

  Logger.log(
    `Selecting best exchange for asset pair ${assetFromOrigin?.symbol} -> ${JSON.stringify('symbol' in currencyTo ? currencyTo.symbol : '')}`,
  );

  const filteredExchangeChains = Array.isArray(exchange) ? exchange : EXCHANGE_CHAINS;

  let bestExchange: ExchangeChain | undefined;
  let maxAmountOut: bigint = 0n;
  const errors = new Map<TChain, Error>();
  let triedAnyExchange = false;
  for (const exchangeChain of filteredExchangeChains) {
    const dex = createExchangeInstance(exchangeChain);

    const originSpecified = from && from !== dex.chain;
    const destinationSpecified = to && to !== dex.chain;

    const assetFromExchange =
      originSpecified && assetFromOrigin
        ? getExchangeAssetByOriginAsset(from, dex.chain, assetFromOrigin)
        : getExchangeAsset(dex.chain, currencyFrom);

    if (!assetFromExchange) {
      continue;
    }

    const assetTo = getExchangeAsset(dex.chain, currencyTo, true);

    if (!assetTo) {
      continue;
    }

    if (
      destinationSpecified &&
      !getSupportedAssetsImpl(dex.chain, to).some((asset) => isAssetEqual(asset, assetTo))
    ) {
      continue;
    }

    triedAnyExchange = true;

    Logger.log(`Checking ${exchangeChain}...`);

    const res = await canBuildToExchangeTx(options, dex.chain, originApi, assetFromOrigin);
    if (!res.success) {
      errors.set(dex.chain, res.error);
      continue;
    }

    const { config } = api;
    const isAmountAll = options.amount === AMOUNT_ALL;
    const staticParsedAmount = isAmountAll
      ? ''
      : applyDecimalAbstraction(
          options.amount,
          assetFromExchange.decimals,
          !(isConfig(config) && config.abstractDecimals === false),
        ).toString();

    try {
      let parsedAmount = staticParsedAmount;
      if (isAmountAll && sender) {
        const transferable = await getTransferableAmount({
          ...options,
          to: options.recipient ? options.to : undefined,
          sender,
          slippagePct: options.slippagePct ?? '1',
          exchange: dex.chain,
          amount: AMOUNT_ALL,
        });
        if (transferable <= 0n) {
          throw new AmountTooLowError();
        }
        parsedAmount = transferable.toString();
      }

      const amountOut = await computeAmountOut(
        dex,
        assetFromExchange,
        assetTo,
        options,
        parsedAmount,
      );
      if (amountOut > maxAmountOut) {
        bestExchange = dex;
        maxAmountOut = amountOut;
      }
    } catch (e) {
      if (e instanceof Error) {
        errors.set(dex.chain, e);
      }
      continue;
    }
  }
  if (bestExchange === undefined) {
    if (!triedAnyExchange && errors.size === 0) {
      throw new RoutingResolutionError(
        `No exchange found that supports asset pair: ` +
          `${JSON.stringify(assetFromOrigin?.symbol)} -> ${JSON.stringify('symbol' in currencyTo ? currencyTo.symbol : '')}.`,
      );
    }

    throw new RoutingResolutionError(
      `Could not select best exchange automatically. Please specify one manually. Errors: \n\n${Array.from(
        errors.entries(),
      )
        .map(([key, value]) => `${key}: ${value.message}`)
        .join('\n\n')}`,
    );
  }
  Logger.log(`Selected exchange: ${bestExchange.chain}`);
  return bestExchange;
};
