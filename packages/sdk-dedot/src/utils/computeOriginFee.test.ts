import type { PolkadotApi, TSubstrateChain } from "@paraspell/sdk-core";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { computeOriginFee } from "./computeOriginFee";
import { getLocationTokenId } from "./getLocationTokenId";

vi.mock("./getLocationTokenId");

describe("computeOriginFee", () => {
  const mockChain: TSubstrateChain = "Acala";
  const api = {
    getNativeAssetSymbol: vi.fn(),
  } as unknown as PolkadotApi<unknown, unknown, unknown>;

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("should compute the total fee from delivery fees and execution fee", () => {
    const dryRun = {
      value: {
        emittedEvents: [
          {
            pallet: "XcmPallet",
            palletEvent: {
              name: "FeesPaid",
              data: {
                fees: [
                  { fun: { type: "Fungible", value: 500n }, id: "tokenId1" },
                  { fun: { type: "Fungible", value: 300n }, id: "tokenId2" },
                ],
              },
            },
          },
        ],
      },
    };

    const nativeSymbolSpy = vi
      .spyOn(api, "getNativeAssetSymbol")
      .mockReturnValue("nativeSymbol");
    vi.mocked(getLocationTokenId).mockImplementation((_api, id: string) =>
      id === "tokenId1" ? "nativeSymbol" : null,
    );

    const executionFee = 200n;
    const result = computeOriginFee(api, dryRun, mockChain, executionFee);

    expect(result).toBe(700n); // 500 (delivery fee)
    expect(nativeSymbolSpy).toHaveBeenCalledWith(mockChain);
    expect(getLocationTokenId).toHaveBeenCalledTimes(2);
  });

  it("should return only the execution fee if there are no matching delivery fees", () => {
    const dryRun = {
      value: {
        emittedEvents: [
          {
            pallet: "PolkadotXcm",
            palletEvent: {
              name: "FeesPaid",
              data: {
                fees: [
                  { fun: { type: "Fungible", value: 500n }, id: "tokenId1" },
                ],
              },
            },
          },
        ],
      },
    };

    vi.spyOn(api, "getNativeAssetSymbol").mockReturnValue("nativeSymbol");
    vi.mocked(getLocationTokenId).mockReturnValue(null);

    const executionFee = 200n;
    const result = computeOriginFee(api, dryRun, mockChain, executionFee);

    expect(result).toBe(200n);
    expect(getLocationTokenId).toHaveBeenCalledWith(api, "tokenId1", mockChain);
  });

  it("should exclude NonFungible fees from the total delivery fee", () => {
    const dryRun = {
      value: {
        emittedEvents: [
          {
            pallet: "CumulusXcm",
            palletEvent: {
              name: "FeesPaid",
              data: {
                fees: [
                  { fun: { type: "NonFungible", value: 500n }, id: "tokenId1" },
                  { fun: { type: "Fungible", value: 300n }, id: "tokenId2" },
                ],
              },
            },
          },
        ],
      },
    };

    vi.spyOn(api, "getNativeAssetSymbol").mockReturnValue("nativeSymbol");
    vi.mocked(getLocationTokenId).mockImplementation((_api, id: string) =>
      id === "tokenId2" ? "nativeSymbol" : null,
    );

    const executionFee = 200n;
    const result = computeOriginFee(api, dryRun, mockChain, executionFee);

    expect(result).toBe(500n); // 300 (delivery fee)
  });

  it("should return 0 if no matching events are found", () => {
    const dryRun = {
      value: {
        emittedEvents: [
          {
            pallet: "OtherEvent",
            palletEvent: { name: "SomethingElse", data: {} },
          },
        ],
      },
    };

    const nativeSymbolSpy = vi
      .spyOn(api, "getNativeAssetSymbol")
      .mockReturnValue("nativeSymbol");

    const executionFee = 0n;
    const result = computeOriginFee(api, dryRun, mockChain, executionFee);

    expect(result).toBe(0n);
    expect(nativeSymbolSpy).toHaveBeenCalledWith(mockChain);
    expect(getLocationTokenId).not.toHaveBeenCalled();
  });

  it("should return only execution fee if no delivery fees are found", () => {
    const dryRun = {
      value: {
        emittedEvents: [],
      },
    };

    vi.spyOn(api, "getNativeAssetSymbol").mockReturnValue("nativeSymbol");

    const executionFee = 300n;
    const result = computeOriginFee(api, dryRun, mockChain, executionFee);

    expect(result).toBe(300n);
  });
});
