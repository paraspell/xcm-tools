import type { DedotClient } from "dedot";
import type {
  ChainSubmittableExtrinsic,
  GenericSubstrateApi,
  IKeyringPair,
  IRuntimeTxCall,
} from "dedot/types";

export type TDedotApi = DedotClient<GenericSubstrateApi>;
export type TDedotExtrinsic = ChainSubmittableExtrinsic;
export type TDedotSigner = IKeyringPair;

export type TDedotRuntimeCall = IRuntimeTxCall;
export type TDedotCachedCall = {
  type: TDedotRuntimeCall["pallet"];
  value: TDedotRuntimeCall["palletCall"];
};
