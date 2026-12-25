import { describe, expect, it } from "vitest";

import { isRuntimeCall, toCachedCall } from "./runtimeCall";

describe("isRuntimeCall", () => {
  it("accepts a runtime call", () => {
    expect(isRuntimeCall({ pallet: "System", palletCall: "Remark" })).toBe(
      true,
    );
  });

  it.each([undefined, null, "0x00", 1n, { type: "System", value: "Remark" }])(
    "rejects %o",
    (value) => {
      expect(isRuntimeCall(value)).toBe(false);
    },
  );
});

describe("toCachedCall", () => {
  it("converts a runtime call to a cached call", () => {
    const palletCall = { name: "Remark", params: { remark: "0x00" } };

    expect(toCachedCall({ pallet: "System", palletCall })).toEqual({
      type: "System",
      value: palletCall,
    });
  });
});
