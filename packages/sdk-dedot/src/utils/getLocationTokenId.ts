/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import {
  getOtherAssets,
  type PolkadotApi,
  type TSubstrateChain,
} from "@paraspell/sdk-core";

export const getLocationTokenId = <
  TApi,
  TRes,
  TSigner,
  TCustomChain extends string = never,
>(
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>,
  location: any,
  chain: TSubstrateChain,
): string | null => {
  if (location.interior.type === "Here") {
    // native token
    return api.getNativeAssetSymbol(chain);
  }

  const foreignAssets = getOtherAssets(chain);

  if (location.interior.type === "X2") {
    if (
      location.interior.value[0].type === "PalletInstance" &&
      location.interior.value[0].value === 50 &&
      location.interior.value[1].type === "GeneralIndex"
    ) {
      const assetId = location.interior.value[1].value;
      return (
        foreignAssets.find((asset) => asset.assetId === String(assetId))
          ?.assetId ?? null
      );
    }
  }
  return null;
};
