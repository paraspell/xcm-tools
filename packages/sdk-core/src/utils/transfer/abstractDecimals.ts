import type { TAmount } from '@paraspell/assets'

import type { PolkadotApi } from '../../api'
import { NumberFormatError } from '../../errors'
import { isConfig } from '..'
import { parseUnits } from '../unit'

export const abstractDecimals = <TApi, TRes, TSigner, TCustomChain extends string = never>(
  amount: TAmount,
  decimals: number | undefined,
  api: PolkadotApi<TApi, TRes, TSigner, TCustomChain>
): bigint => {
  const { config } = api
  const abstractDecimals = !(isConfig(config) && config.abstractDecimals === false)

  return applyDecimalAbstraction(amount, decimals, abstractDecimals)
}

const toDecimalString = (amount: TAmount): string => {
  if (typeof amount !== 'number') return amount.toString()
  const [mantissa, exponent] = amount.toString().split('e')
  if (exponent === undefined) return mantissa
  const sign = amount < 0 ? '-' : ''
  const digits = mantissa.replace(/[-.]/g, '')
  const point = Number(exponent) + 1
  return sign + (point > 0 ? digits.padEnd(point, '0') : `0.${'0'.repeat(-point)}${digits}`)
}

export const applyDecimalAbstraction = (
  amount: TAmount,
  decimals: number | undefined,
  shouldAbstract: boolean
): bigint => {
  // If amount is already bigint, return as-is
  if (typeof amount === 'bigint') {
    return amount
  }

  const strAmount = toDecimalString(amount)

  if (!shouldAbstract) {
    if (strAmount.includes('.')) {
      throw new NumberFormatError(`Non-abstracted amount cannot have decimals: ${strAmount}`)
    }
    return BigInt(strAmount)
  }

  if (decimals === undefined) {
    if (strAmount.includes('.')) {
      // Return integer part only as fallback
      return BigInt(strAmount.split('.')[0])
    }
    return BigInt(strAmount)
  }

  const [, fraction = ''] = strAmount.split('.')

  if (Number(fraction.slice(decimals)) > 0) {
    throw new NumberFormatError(
      `Amount ${strAmount} exceeds the asset precision of ${decimals} decimals`
    )
  }

  return parseUnits(strAmount, decimals)
}
