import {
  isChainEvm,
  type TApiType,
  type TChain,
  type TTransactionContext,
} from '@paraspell/sdk';
import type { ApiPromise } from '@polkadot/api';
import type { Signer } from '@polkadot/api/types';
import type { DedotClient } from 'dedot';
import type { PolkadotClient, TxCreator } from 'polkadot-api';
import { Binary } from 'polkadot-api';

import type { TApiTransaction, TProgressSwapEvent } from '../types';
import type { TApi, TTransaction } from './importSdk';
import { importSdk } from './importSdk';
import { submitTx } from './submitTransaction';

const selectTxOptions = (
  chain: TChain,
  signer: TxCreator | Signer,
  senderAddress: string,
  evmSigner?: TxCreator | Signer,
  evmSenderAddress?: string,
): { signer: TxCreator | Signer; senderAddress: string } => {
  if (isChainEvm(chain)) {
    if (!evmSigner) {
      throw new Error(`EVM signer is required for EVM chain ${chain}`);
    }
    if (!evmSenderAddress) {
      throw new Error(`EVM sender address is required for EVM chain ${chain}`);
    }
    return { signer: evmSigner, senderAddress: evmSenderAddress };
  }
  return { signer, senderAddress };
};

const txFromHex = async (
  apiType: TApiType,
  api: TApi,
  hex: string,
): Promise<TTransaction> => {
  if (apiType === 'DEDOT') {
    return (api as DedotClient).toTx(hex as `0x${string}`);
  } else if (apiType === 'PJS') {
    return (api as ApiPromise).tx(hex);
  } else {
    const callData = Binary.fromHex(hex);
    return (api as PolkadotClient)
      .getUnsafeApi()
      .txFromCallData(callData) as Promise<TTransaction>;
  }
};

export const submitApiTransactions = async ({
  transactions,
  apiType,
  signer,
  senderAddress,
  evmSigner,
  evmSenderAddress,
  onStatusChange,
}: {
  transactions: TApiTransaction[];
  apiType: TApiType;
  signer: TxCreator | Signer;
  senderAddress: string;
  evmSigner?: TxCreator | Signer;
  evmSenderAddress?: string;
  onStatusChange?: (status: TProgressSwapEvent) => void;
}) => {
  const { createChainClient } = await importSdk(apiType);

  for (const [index, { type, chain, tx: txHex }] of transactions.entries()) {
    onStatusChange?.({
      type,
      currentStep: index,
      routerPlan: transactions,
    });

    const api = await createChainClient(chain);
    const tx = await txFromHex(apiType, api, txHex);

    const txOptions = selectTxOptions(
      chain,
      signer,
      senderAddress,
      evmSigner,
      evmSenderAddress,
    );

    await submitTx(apiType, api, tx, txOptions.signer, txOptions.senderAddress);
  }

  onStatusChange?.({
    type: 'COMPLETED',
    currentStep: transactions.length - 1,
    routerPlan: transactions,
  });
};

export const submitSdkTransactions = async ({
  txContexts,
  apiType,
  signer,
  senderAddress,
  evmSigner,
  evmSenderAddress,
  onStatusChange,
}: {
  txContexts: TTransactionContext<TApi, TTransaction>[];
  apiType: TApiType;
  signer: TxCreator | Signer;
  senderAddress: string;
  evmSigner?: TxCreator | Signer;
  evmSenderAddress?: string;
  onStatusChange?: (status: TProgressSwapEvent) => void;
}) => {
  for (const [index, txContext] of txContexts.entries()) {
    onStatusChange?.({
      type: txContext.type,
      currentStep: index,
      routerPlan: txContexts,
    });

    const txOptions = selectTxOptions(
      txContext.chain,
      signer,
      senderAddress,
      evmSigner,
      evmSenderAddress,
    );

    await submitTx(
      apiType,
      txContext.api,
      txContext.tx,
      txOptions.signer,
      txOptions.senderAddress,
    );
  }

  onStatusChange?.({
    type: 'COMPLETED',
    currentStep: txContexts.length - 1,
    routerPlan: txContexts,
  });
};
