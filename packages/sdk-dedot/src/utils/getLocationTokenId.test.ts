import type { PolkadotApi, TAssetInfo } from "@paraspell/sdk-core";
import {
  getOtherAssets,
  type TLocation,
  type TSubstrateChain,
} from "@paraspell/sdk-core";
import { describe, expect, it, vi } from "vitest";

import { getLocationTokenId } from "./getLocationTokenId";

vi.mock("@paraspell/sdk-core");

describe("getLocationTokenId", () => {
  const mockChain: TSubstrateChain = "Acala";
  const api = {
    getNativeAssetSymbol: vi.fn(),
  } as unknown as PolkadotApi<unknown, unknown, unknown>;

  const location: TLocation = {
    parents: 1,
    interior: {
      X1: [{ Parachain: 1000 }],
    },
  };

  it('should return the native asset symbol when location interior type is "Here"', () => {
    const location = {
      interior: {
        type: "Here",
      },
    };

    const nativeSymbolSpy = vi
      .spyOn(api, "getNativeAssetSymbol")
      .mockReturnValue("DOT");

    const result = getLocationTokenId(api, location, mockChain);

    expect(result).toBe("DOT");
    expect(nativeSymbolSpy).toHaveBeenCalledWith(mockChain);
  });

  it("should return the asset ID of a valid foreign asset", () => {
    const locationPapi = {
      interior: {
        type: "X2",
        value: [
          { type: "PalletInstance", value: 50 },
          { type: "GeneralIndex", value: "123" },
        ],
      },
    };

    const foreignAssets: TAssetInfo[] = [
      {
        assetId: "123",
        symbol: "USDT",
        decimals: 6,
        existentialDeposit: "1000",
        location,
      },
      {
        assetId: "456",
        symbol: "ETH",
        decimals: 18,
        existentialDeposit: "1000",
        location,
      },
    ];

    vi.mocked(getOtherAssets).mockReturnValue(foreignAssets);

    const result = getLocationTokenId(api, locationPapi, mockChain);

    expect(result).toBe("123");
    expect(getOtherAssets).toHaveBeenCalledWith(mockChain);
  });

  it("should return null if the foreign asset is not found", () => {
    const locationPapi = {
      interior: {
        type: "X2",
        value: [
          { type: "PalletInstance", value: 50 },
          { type: "GeneralIndex", value: "999" },
        ],
      },
    };

    const foreignAssets: TAssetInfo[] = [
      {
        assetId: "123",
        symbol: "USDT",
        decimals: 6,
        existentialDeposit: "1000",
        location,
      },
      {
        assetId: "456",
        symbol: "ETH",
        decimals: 18,
        existentialDeposit: "1000",
        location,
      },
    ];

    vi.mocked(getOtherAssets).mockReturnValue(foreignAssets);

    const result = getLocationTokenId(api, locationPapi, mockChain);

    expect(result).toBeNull();
  });

  it("should return null for unsupported interior type", () => {
    const location = {
      interior: {
        type: "X3",
        value: [
          { type: "PalletInstance", value: 50 },
          { type: "GeneralIndex", value: "123" },
        ],
      },
    };

    const result = getLocationTokenId(api, location, mockChain);

    expect(result).toBeNull();
  });

  it("should return null if PalletInstance value is not 50", () => {
    const location = {
      interior: {
        type: "X2",
        value: [
          { type: "PalletInstance", value: 99 },
          { type: "GeneralIndex", value: "123" },
        ],
      },
    };

    const result = getLocationTokenId(api, location, mockChain);

    expect(result).toBeNull();
  });

  it("should return null if GeneralIndex is missing or invalid", () => {
    const location = {
      interior: {
        type: "X2",
        value: [
          { type: "PalletInstance", value: 50 },
          { type: "InvalidIndex", value: "123" }, // Invalid type
        ],
      },
    };

    const result = getLocationTokenId(api, location, mockChain);

    expect(result).toBeNull();
  });
});
