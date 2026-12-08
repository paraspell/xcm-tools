/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */

import { lowercaseFirstLetter, snakeToCamel } from "@paraspell/sdk-common";
import type {
  TAssetInfo,
  TBridgedXcmParams,
  TBridgeStatus,
  TDryRunCallBaseOptions,
  TDryRunChainResult,
  TDryRunError,
  TDryRunXcmBaseOptions,
  TLocation,
  TModuleError,
  TPallet,
  TPalletEntry,
  TPaymentInfo,
  TRuntimeApi,
  TSender,
  TSerializedExtrinsics,
  TSerializedRuntimeApiQuery,
  TSerializedStateQuery,
  TSubstrateChain,
  TSystemProperties,
  TUrl,
  TWeight,
  Version,
} from "@paraspell/sdk-core";
import {
  addXcmVersionHeader,
  BatchMode,
  createAssetId,
  createBridgedXcmPrefix,
  createClientCache,
  createClientPoolHelpers,
  EXTENSION_MS,
  isAssetEqual,
  isConfig,
  isCustomChain,
  isSenderSigner,
  localizeLocation,
  MAX_CLIENTS,
  PolkadotApi,
  RELAY_LOCATION,
  replaceBigInt,
  RoutingResolutionError,
  RuntimeApiError,
  RuntimeApiUnavailableError,
  SubmitTransactionError,
  UnsupportedOperationError,
  wrapTxBypass,
} from "@paraspell/sdk-core";
import { buildDryRunError, resolveModuleError } from "@paraspell/sdk-core";
import { DedotClient, WsProvider } from "dedot";
import {
  blake2AsHex,
  decodeAddress,
  encodeAddress,
  hexToU8a,
  isHex,
  stringToU8a,
  u8aToHex,
  xxhashAsHex,
} from "dedot/utils";

import type { TDedotApi, TDedotExtrinsic, TDedotSigner } from "./types";
import { findCodecByType } from "./utils";
import { computeOriginFee } from "./utils/computeOriginFee";
import { createKeyringPair } from "./utils/signer";
import { transform } from "./XcmTransformer";

const ACCOUNT_ID_HEX_LENGTH = 66;

const isAccountIdHex = (value: string) =>
  value.length === ACCOUNT_ID_HEX_LENGTH && /^0x[0-9a-fA-F]+$/.test(value);

// A raw 32-byte hex public key is rejected by the node with `-32602: Invalid
// params` on account-keyed system calls; SS58 is accepted by every adapter.
const normalizeRpcKey = (module: string, method: string, key: string): string => {
  if (module === "system" && method === "accountNextIndex" && isAccountIdHex(key)) {
    return encodeAddress(key);
  }
  return key;
};

const u8aToHexString = (value: Uint8Array) =>
  `0x${Array.from(value)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")}`;

// getFromRpc is typed Promise<string> and its consumers hash the text
// (generateMessageId) or strip the 0x prefix (getParaEthTransferFees), so raw
// dedot values are normalised to the hex string the rest of the SDK expects.
const toRpcResultHex = (value: unknown): string => {
  if (value === null || value === undefined) return "0x";
  if (typeof value === "string") return value;
  if (typeof value === "number") return `0x${value.toString(16).padStart(8, "0")}`;
  if (typeof value === "bigint") return `0x${value.toString(16).padStart(8, "0")}`;
  if (value instanceof Uint8Array) return u8aToHexString(value);
  return String(value);
};

const clientPool = createClientCache<TDedotApi>(
  MAX_CLIENTS,
  async (client) => {
    await client.rpc.system_chain();
  },
  (_key, entry) => {
    entry.client.disconnect().catch(() => {
      /* ignore */
    });
  },
  EXTENSION_MS,
);

const createDedotClient = async (ws: TUrl): Promise<TDedotApi> =>
  DedotClient.new(new WsProvider(ws));

const { leaseClient, releaseClient } = createClientPoolHelpers(
  clientPool,
  createDedotClient,
);

const extractDryRunXcmFailureReason = (
  result: any,
): Pick<TDryRunError, "reason" | "instructionIndex"> => {
  const executionResult = result?.value?.executionResult;

  const error = executionResult?.value?.error;

  const failureType =
    error?.error?.type ??
    error?.value?.error?.type ??
    error?.value?.value?.type ??
    error?.value?.type ??
    error?.type;

  const instructionIndex =
    typeof error?.index === "number" ? error.index : undefined;

  if (typeof failureType === "string") {
    return { reason: failureType, instructionIndex };
  }

  if (typeof executionResult?.type === "string") {
    return { reason: executionResult.type, instructionIndex };
  }

  return {
    reason: JSON.stringify(
      result?.value ?? result ?? "Unknown error structure",
      replaceBigInt,
    ),
    instructionIndex,
  };
};

class DedotApi<TCustomChain extends string = never> extends PolkadotApi<
  TDedotApi,
  TDedotExtrinsic,
  TDedotSigner,
  TCustomChain
> {
  readonly type = "DEDOT";

  leaseClient(wsUrl: TUrl, ttlMs: number): Promise<TDedotApi> {
    return leaseClient(wsUrl, ttlMs);
  }

  accountToHex(address: string, isPrefixed = true) {
    const hex = isHex(address) ? address : u8aToHex(decodeAddress(address));
    return isPrefixed ? hex : hex.slice(2);
  }

  accountToUint8a(address: string): Uint8Array {
    return decodeAddress(address);
  }

  private convertToDedotCall<
    T extends
      | TSerializedExtrinsics
      | TSerializedStateQuery
      | TSerializedRuntimeApiQuery,
  >({ module, method }: T) {
    return {
      module: lowercaseFirstLetter(module),
      method: snakeToCamel(method),
    };
  }

  deserializeExtrinsics(serialized: TSerializedExtrinsics) {
    const { params } = serialized;
    const transformedParams = transform(params, this.api.registry);
    const values = Object.values(transformedParams);
    const { module, method } = this.convertToDedotCall(serialized);
    return this.api.tx[module][method](...values);
  }

  txFromHex(hex: string): Promise<TDedotExtrinsic> {
    return Promise.resolve(this.api.toTx(hex as `0x${string}`));
  }

  txToHex(tx: TDedotExtrinsic): Promise<string> {
    return Promise.resolve(tx.callHex);
  }

  encodeTx(hex: string) {
    // Pad odd-length hex to match PAPI behavior (0x0 -> 0x00)
    const prefix = hex.startsWith("0x") ? "0x" : "";
    const body = prefix ? hex.slice(2) : hex;
    const padded = body.length % 2 === 1 ? `0${body}` : body;
    return { encoded: `${prefix}${padded}` };
  }

  queryState<T>(serialized: TSerializedStateQuery): Promise<T> {
    const { params } = serialized;
    const { module, method } = this.convertToDedotCall(serialized);
    return this.api.query[module][method](
      transform(params.length > 1 ? params : params[0], this.api.registry),
    );
  }

  queryRuntimeApi<T>(serialized: TSerializedRuntimeApiQuery): Promise<T> {
    const { params } = serialized;
    const { module, method } = this.convertToDedotCall(serialized);
    return this.api.call[module][method](
      ...params.map((param) => transform(param, this.api.registry)),
    );
  }

  callBatchMethod(calls: TDedotExtrinsic[], mode: BatchMode) {
    const method = mode === BatchMode.BATCH_ALL ? "batchAll" : "batch";
    return this.api.tx.utility[method](calls.map(({ call }) => call));
  }

  objectToHex(obj: unknown, typeName: string) {
    const $XcmVersionedXcm = findCodecByType(this.api.registry, typeName);
    const transformedXcm = transform(obj);
    const hex = u8aToHex($XcmVersionedXcm.tryEncode(transformedXcm));
    return Promise.resolve(hex.toString());
  }

  hexToUint8a(hex: string) {
    return hexToU8a(hex);
  }

  stringToUint8a(str: string) {
    return stringToU8a(str);
  }

  async getPaymentInfo(
    tx: TDedotExtrinsic,
    address: string,
  ): Promise<TPaymentInfo> {
    return tx.paymentInfo(address);
  }

  getMethod(tx: TDedotExtrinsic): string {
    return lowercaseFirstLetter(tx.call.palletCall.name);
  }

  getTypeThenAssetCount(tx: TDedotExtrinsic): number | undefined {
    const method = this.getMethod(tx);
    if (method !== "transferAssetsUsingTypeAndThen") return undefined;
    const assets = tx.call?.palletCall?.params?.assets;
    if (assets && Array.isArray(assets.value)) {
      return assets.value.length;
    }
    return undefined;
  }

  hasMethod(pallet: TPallet, method: string): Promise<boolean> {
    const palletFormatted = lowercaseFirstLetter(pallet);
    const methodFormatted = snakeToCamel(method);
    try {
      return Promise.resolve(
        this.api.tx[palletFormatted]?.[methodFormatted] !== undefined,
      );
    } catch {
      return Promise.resolve(false);
    }
  }

  hasRuntimeApi(runtimeApi: TRuntimeApi): Promise<boolean> {
    return Promise.resolve(
      this.api.call[lowercaseFirstLetter(runtimeApi)] !== undefined,
    );
  }

  fetchPalletList(): Promise<TPalletEntry[]> {
    const entries: TPalletEntry[] = this.api.metadata.latest.pallets.map(
      (p) => ({
        name: p.name,
        index: p.index,
        hasExtrinsics: p.calls !== undefined,
      }),
    );
    return Promise.resolve(entries);
  }

  isEvmChain(): Promise<boolean> {
    const path = this.api.metadata.latest.types[0]?.path;
    return Promise.resolve(path?.includes("AccountId20") ?? false);
  }

  async getFromRpc(module: string, method: string, key: string) {
    const rpcModule = (this.api.rpc as any)[`${module}_${method}`];
    if (!rpcModule) {
      throw new UnsupportedOperationError(
        `RPC method ${module}.${method} not available`,
      );
    }
    const value = await rpcModule(normalizeRpcKey(module, method, key));
    return toRpcResultHex(value);
  }

  blake2AsHex(data: Uint8Array) {
    return blake2AsHex(data);
  }

  xxhashAsHex(data: Uint8Array) {
    return xxhashAsHex(data);
  }

  clone() {
    return new DedotApi<TCustomChain>(
      isConfig(this._config) ? this._config : undefined,
    );
  }

  async createApiForChain(chain: TSubstrateChain) {
    const api = new DedotApi<TCustomChain>(
      isConfig(this._config) ? this._config : undefined,
    );
    await api.init(chain);
    return api;
  }

  resolveDefaultFeeAsset({
    chain,
    feeAsset,
  }: TDryRunCallBaseOptions<TDedotExtrinsic>) {
    return feeAsset ?? this.findNativeAssetInfoOrThrow(chain);
  }

  async resolveFeeAsset(options: TDryRunCallBaseOptions<TDedotExtrinsic>) {
    const { chain, address } = options;

    if (!chain.startsWith("Hydration")) {
      return {
        isCustomAsset: false,
        asset: this.resolveDefaultFeeAsset(options),
      };
    }

    const assetId =
      await this.api.query.multiTransactionPayment.accountCurrencyMap(address);

    if (assetId === null || assetId === undefined) {
      return {
        isCustomAsset: false,
        asset: this.resolveDefaultFeeAsset(options),
      };
    }

    return {
      isCustomAsset: true,
      asset: this.findAssetInfoOrThrow(chain, { id: assetId }),
    };
  }

  async getDryRunCall(
    options: TDryRunCallBaseOptions<TDedotExtrinsic>,
  ): Promise<TDryRunChainResult> {
    const {
      tx,
      address,
      chain,
      destination,
      version,
      useRootOrigin = false,
      bypassOptions,
    } = options;

    const supportsDryRunApi = this.hasDryRunSupport(chain);

    if (!supportsDryRunApi) {
      throw new RuntimeApiUnavailableError(chain, "DryRunApi");
    }

    const feeAsset =
      this.getMethod(tx) === "execute" ? options.feeAsset : undefined;

    const basePayload = {
      type: "System",
      value: useRootOrigin
        ? { type: "Root" }
        : { type: "Signed", value: address },
    };

    const resolvedTx = useRootOrigin
      ? await wrapTxBypass(
          {
            ...options,
            api: this,
          },
          bypassOptions,
        )
      : tx;

    let resolvedFeeAsset = await this.resolveFeeAsset({
      ...options,
      feeAsset,
    });

    const performDryRunCall = (includeVersion: boolean) => {
      const versionNum = Number(version.charAt(1));
      return this.api.call.dryRunApi.dryRunCall(
        basePayload,
        resolvedTx.call,
        ...(includeVersion ? [versionNum] : []),
      );
    };

    const findFailingEventInResult = (res: any) =>
      res?.value?.emittedEvents?.find(
        (event: any) =>
          event.pallet === "Utility" &&
          event.palletEvent?.name === "DispatchedAs" &&
          event.palletEvent?.data?.result?.isErr === true,
      );

    const getExecutionSuccessFromResult = (result: any): boolean => {
      const errorInEvents = findFailingEventInResult(result);
      if (result?.isOk) {
        const execResult = result?.value?.executionResult;
        if (execResult?.isOk) return !errorInEvents;
      }
      return (
        Boolean(result?.isOk && result.value.executionResult?.isOk) &&
        !errorInEvents
      );
    };

    const extractFailureReasonFromResult = (result: any): TDryRunError => {
      const execResult = result?.value?.executionResult;
      const execErr = execResult?.value ?? execResult?.err;

      if (execErr?.error) {
        const { type, value } = execErr.error;
        if (type === "Module") {
          return resolveModuleError(this, chain, value as TModuleError);
        }
        if (typeof value === "string") {
          return { reason: value };
        }
        const otherErr = execErr.error?.Other ?? execErr.error?.other;
        if (otherErr) {
          return { reason: String(otherErr) };
        }
        if (typeof execErr.error === "string") {
          return { reason: execErr.error };
        }
        return { reason: JSON.stringify(execErr.error) };
      }

      const erroredEvent = findFailingEventInResult(result);
      if (erroredEvent) {
        const eventResult = erroredEvent.palletEvent.data.result;
        const err = eventResult?.err ?? eventResult?.value;
        if (err?.type === "Module") {
          return resolveModuleError(this, chain, err.value as TModuleError);
        }
        if (err?.type) {
          return {
            reason: typeof err.value === "string" ? err.value : err.type,
          };
        }
      }

      return { reason: JSON.stringify(result ?? "Unknown error") };
    };

    // Attempt 1: WITHOUT version
    let result: any;
    let isSuccess = false;
    let failureErr: TDryRunError = { reason: "" };
    let shouldRetryWithVersion = false;

    try {
      result = await performDryRunCall(false);
      isSuccess = getExecutionSuccessFromResult(result);

      if (!isSuccess) {
        failureErr = extractFailureReasonFromResult(result);
        if (failureErr.reason === "VersionedConversionFailed") {
          shouldRetryWithVersion = true;
        }
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes("Expected 3 parameters")) {
        shouldRetryWithVersion = true;
      } else {
        return {
          success: false,
          dryRunError: { reason: msg },
          asset: resolvedFeeAsset.asset,
        };
      }
    }

    // Attempt 2: WITH version (only if needed)
    if (shouldRetryWithVersion) {
      try {
        result = await performDryRunCall(true);
        isSuccess = getExecutionSuccessFromResult(result);
        if (!isSuccess) {
          failureErr = extractFailureReasonFromResult(result);
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        if (!failureErr.reason) {
          failureErr = { reason: msg };
        }
        return {
          success: false,
          dryRunError: buildDryRunError(failureErr, result?.value?.localXcm),
          asset: resolvedFeeAsset.asset,
        };
      }
    }

    if (!isSuccess) {
      return {
        success: false,
        dryRunError: buildDryRunError(
          { ...failureErr, reason: failureErr.reason || "Unknown error" },
          result?.value?.localXcm,
        ),
        asset: resolvedFeeAsset.asset,
      };
    }

    const resValue = result?.value;
    const execRes = resValue?.executionResult?.value;

    const forwardedXcms =
      result.value.forwardedXcms.length > 0
        ? result.value.forwardedXcms[0]
        : [];

    const actualWeight = execRes?.actualWeight ?? execRes?.actual_weight;

    const weight: TWeight | undefined = actualWeight ? actualWeight : undefined;

    const destParaId = this.extractDestParaId(forwardedXcms);

    const localXcm = resValue?.localXcm;

    const USE_XCM_PAYMENT_API_CHAINS: TSubstrateChain[] = ["Astar"];

    if (
      (this.hasXcmPaymentApiSupport(chain) &&
        localXcm &&
        (feeAsset ||
          USE_XCM_PAYMENT_API_CHAINS.includes(chain) ||
          (chain.startsWith("AssetHub") && destination === "Ethereum"))) ||
      resolvedFeeAsset.isCustomAsset
    ) {
      const overriddenWeight = !localXcm
        ? (await this.getPaymentInfo(tx, address)).weight
        : undefined;

      const xcmFee = await this.getXcmPaymentApiFee(
        chain,
        localXcm,
        forwardedXcms,
        resolvedFeeAsset.asset,
        version,
        false,
        overriddenWeight,
      );

      if (typeof xcmFee === "bigint") {
        return {
          success: true,
          fee: xcmFee,
          asset: resolvedFeeAsset.asset,
          weight,
          forwardedXcms,
          destParaId,
        };
      } else {
        resolvedFeeAsset = {
          isCustomAsset: false,
          asset: this.resolveDefaultFeeAsset({ ...options, feeAsset }),
        };
      }
    }

    const { partialFee: executionFee } = await this.getPaymentInfo(tx, address);

    const fee = computeOriginFee(this, result, chain, executionFee);

    return {
      success: true,
      fee,
      asset: resolvedFeeAsset.asset,
      weight,
      forwardedXcms,
      destParaId,
    };
  }

  async getXcmPaymentApiFee(
    chain: TSubstrateChain,
    localXcm: any,
    forwardedXcm: any,
    asset: TAssetInfo,
    version: Version,
    transformXcm = false,
    overridenWeight?: TWeight,
  ): Promise<bigint> {
    const transformedXcm = transformXcm ? transform(localXcm) : localXcm;

    const queryWeight = async () => {
      const weightRes =
        await this.api.call.xcmPaymentApi.queryXcmWeight(transformedXcm);
      return weightRes.value;
    };

    const weight = overridenWeight ? overridenWeight : await queryWeight();

    const assetLocalizedLoc = localizeLocation(chain, asset.location);

    const assetId = createAssetId(version, assetLocalizedLoc);
    const transformedAssetId = transform(addXcmVersionHeader(assetId, version));

    const execFeeRes = await this.api.call.xcmPaymentApi.queryWeightToAssetFee(
      weight,
      transformedAssetId,
    );

    let execFee = typeof execFeeRes?.value === "bigint" ? execFeeRes.value : 0n;

    if (
      chain.startsWith("BridgeHub") &&
      execFeeRes?.isErr &&
      execFeeRes.err === "AssetNotFound"
    ) {
      execFee = await this.getBridgeHubFallbackExecFee(
        chain,
        weight,
        asset,
        version,
      );
    }

    const deliveryFee = await this.getDeliveryFee(
      chain,
      forwardedXcm,
      asset,
      assetLocalizedLoc,
      version,
    );

    return execFee + deliveryFee;
  }

  async getDeliveryFee(
    chain: TSubstrateChain,
    forwardedXcm: any[],
    asset: TAssetInfo,
    assetLocalizedLoc: TLocation,
    version: Version,
  ): Promise<bigint> {
    let usedThirdParam = false;
    let deliveryFeeRes: any;

    if (forwardedXcm.length > 0) {
      const baseArgs = [forwardedXcm[0], forwardedXcm[1][0]];

      try {
        deliveryFeeRes = await this.api.call.xcmPaymentApi.queryDeliveryFees(
          ...baseArgs,
        );
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);

        if (message.includes("Expected 3 parameters")) {
          usedThirdParam = true;
          const assetId = createAssetId(version, assetLocalizedLoc);
          const versionedAssetLoc = transform(
            addXcmVersionHeader(assetId, version),
          );
          deliveryFeeRes = await this.api.call.xcmPaymentApi.queryDeliveryFees(
            ...baseArgs,
            versionedAssetLoc,
          );
        } else {
          throw e;
        }
      }
    }

    const assets = deliveryFeeRes?.value?.value;
    const deliveryFeeResolved =
      deliveryFeeRes && assets?.length > 0 ? (assets[0]?.fun?.value ?? 0n) : 0n;

    const nativeAsset = this.findNativeAssetInfoOrThrow(chain);

    if (isAssetEqual(asset, nativeAsset) || usedThirdParam) {
      return deliveryFeeResolved;
    }

    try {
      const res = await this.queryRuntimeApi<bigint | undefined>({
        module: "AssetConversionApi",
        method: "quote_price_exact_tokens_for_tokens",
        params: [
          localizeLocation(chain, nativeAsset.location),
          assetLocalizedLoc,
          deliveryFeeResolved,
          false,
        ],
      });

      return res ?? 0n;
    } catch (_e) {
      return 0n;
    }
  }

  async getBridgeHubFallbackExecFee(
    chain: TSubstrateChain,
    weightValue: any,
    asset: TAssetInfo,
    version: Version,
  ): Promise<bigint> {
    const fallbackExecFeeRes =
      await this.api.call.xcmPaymentApi.queryWeightToAssetFee(
        weightValue,
        transform(addXcmVersionHeader(RELAY_LOCATION, version)),
      );

    const fallbackOk = fallbackExecFeeRes?.value;

    const fallbackExecFee =
      typeof fallbackOk === "bigint"
        ? fallbackOk
        : typeof fallbackOk === "string" || typeof fallbackOk === "number"
          ? BigInt(fallbackOk)
          : undefined;

    if (fallbackExecFee === undefined) {
      return 0n;
    }

    const ahApi = this.clone();
    const assetHubChain: TSubstrateChain = `AssetHub${this.getRelayChainOf(chain)}`;

    await ahApi.init(assetHubChain);

    const ahLocalizedLoc = localizeLocation(assetHubChain, asset.location);

    const convertedExecFee = await ahApi.queryRuntimeApi<bigint | undefined>({
      module: "AssetConversionApi",
      method: "quote_price_exact_tokens_for_tokens",
      params: [RELAY_LOCATION, ahLocalizedLoc, fallbackExecFee, false],
    });

    return typeof convertedExecFee === "bigint" ? convertedExecFee : 0n;
  }

  async getXcmWeight(xcm: any): Promise<TWeight> {
    const result = await this.api.call.xcmPaymentApi.queryXcmWeight(
      !xcm.type ? transform(xcm) : xcm,
    );

    if (result.isErr)
      throw new RuntimeApiError(
        `Failed to get XCM weight for payment fee calculation. Reason: ${JSON.stringify(result.err)}`,
      );

    const { refTime, proofSize } = result.value;

    return { refTime, proofSize };
  }

  extractDestParaId(forwardedXcms: any[]): number | undefined {
    const first = forwardedXcms[0];
    const interior = first?.value?.interior;

    return forwardedXcms.length === 0
      ? undefined
      : interior?.type === "Here"
        ? 0
        : (interior?.value?.[0]?.value ?? interior?.value?.value);
  }

  async getDryRunXcm({
    originLocation,
    xcm,
    asset,
    chain,
    version,
  }: TDryRunXcmBaseOptions<TDedotExtrinsic>): Promise<TDryRunChainResult> {
    const supportsDryRunApi = this.hasDryRunSupport(chain);

    if (!supportsDryRunApi) {
      throw new RuntimeApiUnavailableError(chain, "DryRunApi");
    }

    const transformedOriginLocation = transform(originLocation);

    const result = await this.api.call.dryRunApi.dryRunXcm(
      transformedOriginLocation,
      xcm,
    );

    const executionResult = result?.value?.executionResult;

    const isSuccess = result.isOk && executionResult.type === "Complete";
    if (!isSuccess) {
      const failure = extractDryRunXcmFailureReason(result);
      return {
        success: false,
        dryRunError: buildDryRunError(failure, xcm),
        asset,
      };
    }

    const actualWeight = executionResult.value.used;

    const weight: TWeight | undefined = actualWeight ? actualWeight : undefined;

    const forwardedXcms =
      result.value.forwardedXcms.length > 0
        ? result.value.forwardedXcms[0]
        : [];

    const destParaId = this.extractDestParaId(forwardedXcms);

    if (this.hasXcmPaymentApiSupport(chain)) {
      const fee = await this.getXcmPaymentApiFee(
        chain,
        xcm,
        forwardedXcms,
        asset,
        version,
      );

      if (typeof fee !== "bigint") {
        return {
          success: false,
          dryRunError: { reason: "Failed to retrieve fee from XcmPaymentApi" },
          asset,
        };
      }

      return {
        success: true,
        fee,
        asset,
        weight,
        forwardedXcms,
        destParaId,
      };
    }

    return {
      success: false,
      dryRunError: {
        reason:
          "Cannot determine destination fee. XcmPaymentApi is not supported by this chain",
      },
      asset,
    };
  }

  createBridgedForwardedXcms(forwardedXcm: any, params: TBridgedXcmParams) {
    const version: Version = forwardedXcm.type;

    const exportMessage = forwardedXcm.value.find(
      (instruction: any) => instruction.type === "ExportMessage",
    );

    if (!exportMessage) {
      throw new RoutingResolutionError(
        "ExportMessage instruction not found in the forwarded XCM",
      );
    }

    const destination = addXcmVersionHeader(params.destination, version);

    return [
      transform(destination),
      [
        {
          type: version,
          value: [
            ...transform(createBridgedXcmPrefix(version, params)),
            ...exportMessage.value.xcm,
          ],
        },
      ],
    ];
  }

  async getBridgeStatus() {
    const outboundOperatingMode =
      await this.api.query.ethereumOutboundQueue.operatingMode();
    return outboundOperatingMode as TBridgeStatus;
  }

  getConstant<T = unknown>(
    pallet: string,
    name: string,
  ): Promise<T | undefined> {
    try {
      const palletConsts = (this.api.consts as any)[
        lowercaseFirstLetter(pallet)
      ];
      const value = palletConsts
        ? palletConsts[lowercaseFirstLetter(name)]
        : undefined;
      return Promise.resolve(value as T | undefined);
    } catch {
      return Promise.resolve(undefined);
    }
  }

  async getSystemProperties(): Promise<TSystemProperties> {
    const props = (await (this.api.rpc as any).system_properties()) as
      | {
          ss58Format?: number;
          tokenSymbol?: string | string[];
          tokenDecimals?: number | number[];
        }
      | undefined;
    return {
      ss58Format:
        typeof props?.ss58Format === "number" ? props.ss58Format : undefined,
      tokenSymbol: [props?.tokenSymbol].flat()[0],
      tokenDecimals: [props?.tokenDecimals].flat()[0],
    };
  }

  disconnect(force = false) {
    const chain = this._chain;
    if (!chain) return Promise.resolve();
    if (!force && !this.disconnectAllowed) return Promise.resolve();

    const api = isConfig(this._config)
      ? isCustomChain(chain)
        ? undefined
        : this._config.apiOverrides?.[chain]
      : this._config;

    // Own client provided, destroy only if force true
    if (force && typeof api === "object") {
      void this.api.disconnect();
    }

    // Client created automatically
    if (typeof api === "string" || Array.isArray(api) || api === undefined) {
      if (force) {
        void this.api.disconnect();
      } else {
        const key = api === undefined ? this.getChainProviders(chain) : api;
        releaseClient(key);
      }
    }

    if (force || typeof api !== "object" || Array.isArray(api)) {
      this.resetChain();
    }

    return Promise.resolve();
  }

  validateSubstrateAddress(address: string): boolean {
    try {
      decodeAddress(address);
      return true;
    } catch {
      return false;
    }
  }

  deriveAddress(sender: TSender<TDedotSigner>): string {
    if (isSenderSigner(sender)) return sender.address;
    const { address } = createKeyringPair(sender);
    return address;
  }

  async signAndSubmit(
    tx: TDedotExtrinsic,
    sender: TSender<TDedotSigner>,
  ): Promise<string> {
    const account = isSenderSigner(sender) ? sender : createKeyringPair(sender);
    return await tx.signAndSend(account);
  }

  async signAndSubmitFinalized(
    tx: TDedotExtrinsic,
    sender: TSender<TDedotSigner>,
  ): Promise<string> {
    const account = isSenderSigner(sender) ? sender : createKeyringPair(sender);
    const result = await tx.signAndSend(account).untilFinalized();
    if (result.dispatchError) {
      const meta = this.api.registry.findErrorMeta(result.dispatchError);
      throw new SubmitTransactionError(
        meta
          ? `${meta.pallet}.${meta.name}: ${meta.docs.join(" ")}`
          : JSON.stringify(result.dispatchError),
      );
    }
    return result.txHash;
  }
}

export default DedotApi;
