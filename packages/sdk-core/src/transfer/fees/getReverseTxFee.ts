import type { TCurrencyInput, WithAmount } from '@paraspell/assets'
import { isAddress } from 'viem'

import { Builder } from '../../builder'
import type { TGetReverseTxFeeOptions } from '../../types'
import { padFee } from '../../utils/fees'

const determineAddress = (isEvm: boolean, recipient: string, sender: string): string => {
  if (isEvm) {
    return isAddress(recipient) ? recipient : sender
  }
  return isAddress(recipient) ? sender : recipient
}

export const getReverseTxFee = async <TApi, TRes, TSigner, TCustomChain extends string = never>(
  {
    api,
    origin,
    destination,
    sender,
    recipient,
    skipReverseFeeCalculation
  }: TGetReverseTxFeeOptions<TApi, TRes, TSigner, TCustomChain>,
  currencyInput: WithAmount<TCurrencyInput>
) => {
  if (skipReverseFeeCalculation) return 0n

  const toAddress = determineAddress(api.isChainEvm(origin), recipient, sender)
  const fromAddress = determineAddress(api.isChainEvm(destination), recipient, sender)

  const { tx } = await Builder(api)
    .from(destination)
    .to(origin)
    .sender(fromAddress)
    .recipient(toAddress)
    .currency(currencyInput)
    ['buildInternal']()

  const { partialFee } = await api.getPaymentInfo(tx, fromAddress)
  return padFee(partialFee, origin, destination, 'destination')
}
