import type { TAssetInfo } from '@paraspell/sdk';
import { describe, expect, it } from 'vitest';

import type { TFormValuesTransformed } from '../types';
import { buildApiPayload } from './builderUtils';

const SUBSTRATE_ADDRESS = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY';
const EVM_ADDRESS = '0xf24FF3a9CF04c71Dbc94D0b566f7A27B94566cac';
const LOCATION = { parents: 1, interior: { type: 'Here' } } as const;

const createFormValues = (withEvmSigner = false) =>
  ({
    from: 'Mythos',
    to: 'Hydration',
    recipient: SUBSTRATE_ADDRESS,
    ahAddress: '',
    useApi: true,
    keepAlive: false,
    apiOverrides: [],
    development: false,
    abstractDecimals: true,
    xcmFormatCheck: false,
    xcmVersion: null,
    transactOptions: { call: '' },
    currencies: [
      {
        currencyOptionId: 'MYTH',
        isCustomCurrency: false,
        customCurrency: '',
        amount: '200',
        currency: {
          symbol: 'MYTH',
          location: LOCATION,
        } as unknown as TAssetInfo,
      },
    ],
    feeAsset: {
      currencyOptionId: '',
      isCustomCurrency: false,
      customCurrency: '',
    },
    swapOptions: {
      exchange: ['Hydration'],
      slippage: '1',
      currencyTo: {
        currencyOptionId: 'DOT',
        isCustomCurrency: false,
        customCurrency: '',
      },
      evmInjectorAddress: EVM_ADDRESS,
      ...(withEvmSigner ? { evmSigner: () => undefined } : {}),
    },
    transformedCurrencyTo: {
      currencyOptionId: 'DOT',
      isCustomCurrency: false,
      customCurrency: '',
      currency: { symbol: 'DOT', location: LOCATION } as unknown as TAssetInfo,
    },
  }) as unknown as TFormValuesTransformed;

describe('buildApiPayload', () => {
  it('maps evmInjectorAddress to evmSenderAddress and omits the EVM signer', () => {
    const payload = buildApiPayload(createFormValues(true), SUBSTRATE_ADDRESS);

    expect(payload.swapOptions).toEqual({
      exchange: ['Hydration'],
      slippage: '1',
      currencyTo: { location: LOCATION },
      evmSenderAddress: EVM_ADDRESS,
    });
    expect(payload.swapOptions).not.toHaveProperty('evmInjectorAddress');
    expect(payload.swapOptions).not.toHaveProperty('evmSigner');
  });

  it('does not add swapOptions when no swap currency is selected', () => {
    const formValues = createFormValues();
    formValues.transformedCurrencyTo = undefined;

    const payload = buildApiPayload(formValues, SUBSTRATE_ADDRESS);

    expect(payload).not.toHaveProperty('swapOptions');
  });
});
