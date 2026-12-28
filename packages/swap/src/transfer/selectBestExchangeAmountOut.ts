import { convertBuilderConfig, type WithApi } from '@paraspell/sdk-core';

import type { TGetBestAmountOutOptions } from '../types';
import { selectBestExchangeCommon } from './selectBestExchangeCommon';
import { buildExchangeApiVariant } from './utils/buildExchangeApiVariant';
import { isExecuteSwap } from './utils/swapExecute';

export const selectBestExchangeAmountOut = async <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  options: WithApi<
    TGetBestAmountOutOptions<TApi, TRes, TSigner, TCustomChain>,
    TApi,
    TRes,
    TSigner,
    TCustomChain
  >,
  originApi: TApi | undefined,
) => {
  const exchangeConfig = convertBuilderConfig<TApi>(options.api.config);
  return selectBestExchangeCommon(
    options,
    originApi,
    async (dex, assetFromExchange, assetTo, _options, parsedAmount) => {
      const exchangeApi = await options.api.createApiForChain(dex.chain);
      return dex.getAmountOut({
        ...(await buildExchangeApiVariant(dex, exchangeConfig)),
        api: exchangeApi,
        assetFrom: assetFromExchange,
        assetTo,
        amount: BigInt(parsedAmount),
        isExecute: isExecuteSwap(dex, options),
      });
    },
  );
};
