import type { TDedotCachedCall, TDedotRuntimeCall } from "../types";

export const isRuntimeCall = (value: unknown): value is TDedotRuntimeCall =>
  typeof value === "object" && value !== null && "palletCall" in value;

export const toCachedCall = ({
  pallet,
  palletCall,
}: TDedotRuntimeCall): TDedotCachedCall => ({
  type: pallet,
  value: palletCall,
});
