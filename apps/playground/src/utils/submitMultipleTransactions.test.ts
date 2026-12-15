import { beforeEach, describe, expect, it, vi } from 'vitest';

import { importSdk } from './importSdk';
import {
  submitApiTransactions,
  submitSdkTransactions,
} from './submitMultipleTransactions';
import { submitTx } from './submitTransaction';

vi.mock('./importSdk', () => ({
  importSdk: vi.fn(),
}));

vi.mock('./submitTransaction', () => ({
  submitTx: vi.fn(),
}));

const SUBSTRATE_ADDRESS = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY';
const EVM_ADDRESS = '0xf24FF3a9CF04c71Dbc94D0b566f7A27B94566cac';
const SUBSTRATE_SIGNER = { name: 'SUBSTRATE_SIGNER' };
const EVM_SIGNER = { name: 'EVM_SIGNER' };

const baseProps = {
  apiType: 'PAPI' as const,
  signer: SUBSTRATE_SIGNER as never,
  senderAddress: SUBSTRATE_ADDRESS,
  evmSigner: EVM_SIGNER as never,
  evmSenderAddress: EVM_ADDRESS,
};

describe('submitMultipleTransactions', () => {
  beforeEach(() => {
    vi.mocked(submitTx).mockReset().mockResolvedValue(undefined);
  });

  it('selects the EVM signer and sender only for EVM chains in an SDK plan', async () => {
    const txContexts = [
      { type: 'TRANSFER', chain: 'Mythos', api: {}, tx: {} },
      { type: 'SWAP_AND_TRANSFER', chain: 'Hydration', api: {}, tx: {} },
    ];

    await submitSdkTransactions({
      ...baseProps,
      txContexts: txContexts as never,
    });

    expect(submitTx).toHaveBeenNthCalledWith(
      1,
      'PAPI',
      txContexts[0].api,
      txContexts[0].tx,
      EVM_SIGNER,
      EVM_ADDRESS,
    );
    expect(submitTx).toHaveBeenNthCalledWith(
      2,
      'PAPI',
      txContexts[1].api,
      txContexts[1].tx,
      SUBSTRATE_SIGNER,
      SUBSTRATE_ADDRESS,
    );
  });

  it('keeps the Substrate signer and sender for every step of a Substrate plan', async () => {
    const txContexts = [
      { type: 'TRANSFER', chain: 'AssetHubPolkadot', api: {}, tx: {} },
      { type: 'SWAP', chain: 'BifrostPolkadot', api: {}, tx: {} },
    ];

    await submitSdkTransactions({
      ...baseProps,
      txContexts: txContexts as never,
    });

    expect(submitTx).toHaveBeenCalledTimes(2);
    for (const [, , , signer, sender] of vi.mocked(submitTx).mock.calls) {
      expect(signer).toBe(SUBSTRATE_SIGNER);
      expect(sender).toBe(SUBSTRATE_ADDRESS);
    }
  });

  it('throws when an EVM chain has no EVM sender address', async () => {
    const txContexts = [{ type: 'SWAP', chain: 'Mythos', api: {}, tx: {} }];

    await expect(
      submitSdkTransactions({
        ...baseProps,
        evmSenderAddress: undefined,
        txContexts: txContexts as never,
      }),
    ).rejects.toThrow('EVM sender address is required for EVM chain Mythos');

    expect(submitTx).not.toHaveBeenCalled();
  });

  it('selects the EVM signer and sender for an EVM chain in an API plan', async () => {
    const tx = { tx: 'mock' };
    const api = {
      getUnsafeApi: vi.fn().mockReturnValue({
        txFromCallData: vi.fn().mockResolvedValue(tx),
      }),
    };
    vi.mocked(importSdk).mockResolvedValue({
      createChainClient: vi.fn().mockResolvedValue(api),
    } as never);
    const transactions = [
      { type: 'TRANSFER', chain: 'Mythos', tx: '0xdeadbeef' },
      { type: 'SWAP', chain: 'Hydration', tx: '0xdeadbeef' },
    ];

    await submitApiTransactions({
      ...baseProps,
      transactions: transactions as never,
    });

    expect(submitTx).toHaveBeenNthCalledWith(
      1,
      'PAPI',
      api,
      tx,
      EVM_SIGNER,
      EVM_ADDRESS,
    );
    expect(submitTx).toHaveBeenNthCalledWith(
      2,
      'PAPI',
      api,
      tx,
      SUBSTRATE_SIGNER,
      SUBSTRATE_ADDRESS,
    );
  });
});
