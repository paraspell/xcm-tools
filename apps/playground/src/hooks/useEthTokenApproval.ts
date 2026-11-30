import { approveToken, buildApproveToken } from '@paraspell/evm-snowbridge';
import { useCallback } from 'react';
import type { WalletClient } from 'viem';
import { publicActions } from 'viem';

import { submitEvmApproveFromApi } from '../utils';

export const useEthTokenApproval = (symbol: string, useApi?: boolean) => {
  const approve = useCallback(
    async (client: WalletClient, amount: bigint, allowance?: bigint) => {
      const sender = client.account?.address;
      if (!sender) {
        throw Error('Connected wallet has no active account');
      }

      const submitApprove = (value: bigint) =>
        useApi
          ? submitEvmApproveFromApi({ symbol, amount: value, sender }, client)
          : approveToken(client, value, symbol);

      const publicClient = client.extend(publicActions);

      const { to, data } = buildApproveToken(symbol, amount);
      const resetRequired =
        !!allowance &&
        (await publicClient.call({ to, data }).then(
          () => false,
          () => true,
        ));

      if (resetRequired) {
        const resetHash = await submitApprove(0n);
        const { status } = await publicClient.waitForTransactionReceipt({
          hash: resetHash,
        });
        if (status !== 'success') {
          throw Error(`Allowance reset transaction ${resetHash} failed`);
        }
      }

      return submitApprove(amount);
    },
    [symbol, useApi],
  );

  return { approve };
};
