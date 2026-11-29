import {
  ActionIcon,
  Badge,
  Button,
  Checkbox,
  Fieldset,
  Group,
  Paper,
  Stack,
  TextInput,
  useComputedColorScheme,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import type { TChain } from '@paraspell/sdk';
import {
  CHAINS,
  formatUnits,
  hydrateCustomChain,
  isChainEvmImpl,
  isExternalChain,
} from '@paraspell/sdk';
import {
  IconCurrencyEthereum,
  IconPlus,
  IconTransfer,
  IconTrash,
} from '@tabler/icons-react';
import {
  parseAsBoolean,
  parseAsJson,
  parseAsNativeArrayOf,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs';
import type { FC, FormEvent } from 'react';
import { useCallback, useEffect, useState } from 'react';

import {
  DEFAULT_ADDRESS,
  DEFAULT_CURRENCY_ENTRY,
  DEFAULT_CURRENCY_ENTRY_BASE,
  EVM_CHAINS,
  MAIN_FORM_NAME,
} from '../../constants';
import {
  customAssetKey,
  useActiveCurrencyOptions,
  useCustomAssets,
  useCustomChains,
  useFeeCurrencyOptions,
  useMergedCurrencyOptions,
  useWallet,
} from '../../hooks';
import {
  advancedOptionsParsers,
  CurrencyEntrySchema,
  FeeAssetSchema,
  parseAsWalletAddress,
  swapOptionsParsers,
  transactOptionsParsers,
} from '../../parsers';
import type {
  TFormValues,
  TFormValuesTransformed,
  TQuerySubmitType,
  TSubmitType,
} from '../../types';
import type { TCustomAssetFormValues } from '../../types/TCustomAsset';
import type { TCustomChainFormValues } from '../../types/TCustomChain';
import {
  isSwapActive,
  isValidPolkadotAddress,
  resolveCurrencyAsset,
  validateCustomEndpoint,
  validateTransferAddress,
} from '../../utils';
import { AdvancedOptions } from '../AdvancedOptions';
import { CurrencySelection } from '../common/CurrencySelection';
import { KeepAliveCheckbox } from '../common/KeepAliveCheckbox';
import { SubmitWarningAlert } from '../common/SubmitWarningAlert';
import {
  TransferWarningModal,
  useTransferWarning,
} from '../common/TransferWarningModal';
import { XcmApiCheckbox } from '../common/XcmApiCheckbox';
import { customAssetInfoToForm } from '../CustomAsset/customAssetInfoToForm';
import { CustomAssetModal } from '../CustomAsset/CustomAssetModal';
import { formToCustomAssetInfo } from '../CustomAsset/formToCustomAssetInfo';
import { CustomChainModal } from '../ParachainSelect/CustomChainModal';
import { formToCustomChainInput } from '../ParachainSelect/formToCustomChainInput';
import { inputToCustomChainForm } from '../ParachainSelect/inputToCustomChainForm';
import { ParachainSelect } from '../ParachainSelect/ParachainSelect';
import { Swap } from '../Swap/Swap';
import { AddressTooltip } from '../Tooltip';
import { Transact } from '../Transact/Transact';
import { EthAssetActions } from './EthAssetActions';
import { XcmActionsMenu } from './XcmActionsMenu';
import { XcmTransferFormSkeleton } from './XcmTransferFormSkeleton';

type Props = {
  onSubmit: (values: TFormValuesTransformed, submitType: TSubmitType) => void;
  loading: boolean;
  isBatchMode: boolean;
  initialValues?: TFormValues;
  isVisible?: boolean;
};

const XcmTransferFormContent: FC<Props> = ({
  onSubmit,
  loading,
  isBatchMode,
  initialValues,
}) => {
  const {
    connectWallet,
    selectedAccount,
    isLoadingExtensions,
    selectedEvmAccount,
    getEvmWalletClient,
  } = useWallet();

  const { warningOpened, warningOnClose, warningOnConfirm, guardTransfer } =
    useTransferWarning();

  const [
    customChainModalOpened,
    { open: openCustomChainModal, close: closeCustomChainModal },
  ] = useDisclosure(false);

  const [
    customAssetModalOpened,
    { open: openCustomAssetModal, close: closeCustomAssetModal },
  ] = useDisclosure(false);

  const { customChains, customChainAssets, addCustomChain, removeCustomChain } =
    useCustomChains();
  const { customAssets, addCustomAsset, updateCustomAsset, removeCustomAsset } =
    useCustomAssets();

  const chainOptions = [...CHAINS, ...Object.keys(customChains)];
  const customChainNames = Object.keys(customChains);

  const [editingChainName, setEditingChainName] = useState<string | null>(null);
  const [editingAsset, setEditingAsset] = useState<{
    key: string;
    index: number;
  } | null>(null);
  const [overrideInitialValues, setOverrideInitialValues] =
    useState<TCustomAssetFormValues | null>(null);

  const [queryState, setQueryState] = useQueryStates({
    from: parseAsStringLiteral(CHAINS).withDefault('Astar'),
    to: parseAsStringLiteral(CHAINS).withDefault('Hydration'),
    currencies: parseAsNativeArrayOf(
      parseAsJson(CurrencyEntrySchema),
    ).withDefault([DEFAULT_CURRENCY_ENTRY]),
    feeAsset: parseAsJson(FeeAssetSchema).withDefault(
      DEFAULT_CURRENCY_ENTRY_BASE,
    ),
    recipient: parseAsWalletAddress.withDefault(
      selectedEvmAccount?.address ??
        selectedAccount?.address ??
        DEFAULT_ADDRESS,
    ),
    ahAddress: parseAsString.withDefault(''),
    useApi: parseAsBoolean.withDefault(false),
    keepAlive: parseAsBoolean.withDefault(true),
    ...transactOptionsParsers,
    ...swapOptionsParsers,
    ...advancedOptionsParsers,
  });

  const form = useForm<TFormValues>({
    name: MAIN_FORM_NAME,
    initialValues: initialValues ?? queryState,
    transformValues: (values) => {
      const { from, to, keepAlive, swapOptions } = values;
      return {
        ...values,
        // Use keepAlive only for local transfers
        keepAlive:
          from === to && !isSwapActive(swapOptions) ? keepAlive : false,
      };
    },
    validate: {
      recipient: (value, values) =>
        validateTransferAddress(value, values, selectedAccount?.address),
      currencies: {
        currencyOptionId: (value, values, path) => {
          const index = Number(path.split('.')[1]);
          if (values.currencies[index].isCustomCurrency) {
            return values.currencies[index].customCurrency
              ? null
              : 'Custom currency is required';
          } else {
            return value ? null : 'Currency selection is required';
          }
        },
        customCurrency: (value, values, path) => {
          const index = Number(path.split('.')[1]);
          if (values.currencies[index].isCustomCurrency) {
            return value ? null : 'Custom currency is required';
          }
          return null;
        },
        amount: (value, values, path) => {
          // Skip validation when MAX is selected for this currency
          const index = Number(path.split('.')[1]);
          if (values.currencies?.[index]?.isMax) return null;
          return Number(value) > 0 ? null : 'Amount must be greater than 0';
        },
      },
      feeAsset(value, values) {
        return !value && values.currencies.length > 1
          ? 'Fee asset is required'
          : null;
      },
      swapOptions: {
        currencyTo: {
          currencyOptionId: (value, values) => {
            const { exchange, currencyTo } = values.swapOptions;
            if (currencyTo.isCustomCurrency) return null;
            return exchange.length > 0 && !value
              ? 'Swap target currency is required'
              : null;
          },
        },
      },
      ahAddress: (value) => {
        if (value.length === 0) return null;
        return isValidPolkadotAddress(value)
          ? null
          : 'Invalid Polkadot address';
      },
      apiOverrides: { endpoints: { url: validateCustomEndpoint } },
    },
  });

  useEffect(() => {
    void setQueryState(form.values);
  }, [form.values, setQueryState]);

  const [swapOpened, { open: openSwap, close: closeSwap }] = useDisclosure(
    isSwapActive(form.values.swapOptions),
  );

  const [transactOpened, { open: openTransact, close: closeTransact }] =
    useDisclosure(form.values.transactOptions.call !== '');

  const { from, to, currencies, feeAsset } = form.getValues();

  const {
    activeCurrencyOptions,
    activeCurrencyMap,
    currencyKey,
    isNotParaToPara,
    currencyMap,
    swapCurrencyToMap,
  } = useActiveCurrencyOptions(
    form,
    from,
    to,
    form.values.swapOptions.exchange,
  );

  const { currencyOptions: feeCurrencyOptions, currencyMap: feeCurrencyMap } =
    useFeeCurrencyOptions(from, to);

  const { options: mergedCurrencyOptions, map: mergedCurrencyMap } =
    useMergedCurrencyOptions(from, activeCurrencyOptions, activeCurrencyMap);

  const fromCustomAssets = customAssets[from] ?? [];
  const customAssetKeys = new Set(fromCustomAssets.map(customAssetKey));

  const handleAddCustomChain = () => {
    setEditingChainName(null);
    openCustomChainModal();
  };

  const handleEditCustomChain = (name: string) => {
    if (!customChains[name]) return;
    setEditingChainName(name);
    openCustomChainModal();
  };

  const handleRemoveCustomChain = (name: string) => {
    removeCustomChain(name);
    if (form.getValues().from === name)
      form.setFieldValue('from', '' as TChain);
    if (form.getValues().to === name) form.setFieldValue('to', '' as TChain);
  };

  const handleChainSubmit = async (values: TCustomChainFormValues) => {
    const name = values.name.trim();
    const input = formToCustomChainInput(values);
    const assetsInfo = await hydrateCustomChain(name, input);
    if (editingChainName && editingChainName !== name) {
      removeCustomChain(editingChainName);
      if (form.getValues().from === editingChainName)
        form.setFieldValue('from', name as TChain);
      if (form.getValues().to === editingChainName)
        form.setFieldValue('to', name as TChain);
    }
    addCustomChain(name, input, assetsInfo);
  };

  const handleAddCustomAsset = () => {
    setEditingAsset(null);
    setOverrideInitialValues(null);
    openCustomAssetModal();
  };

  const handleEditCustomAsset = (key: string) => {
    const index = fromCustomAssets.findIndex(
      (asset) => customAssetKey(asset) === key,
    );
    if (index === -1) return;
    setOverrideInitialValues(null);
    setEditingAsset({ key, index });
    openCustomAssetModal();
  };

  const handleOverrideAsset = (key: string) => {
    const asset = mergedCurrencyMap[key];
    if (!asset) return;
    setEditingAsset(null);
    setOverrideInitialValues({
      symbol: asset.symbol,
      decimals: asset.decimals,
      assetId: asset.assetId ?? '',
      location: JSON.stringify(asset.location, null, 2),
      existentialDeposit: formatUnits(
        BigInt(asset.existentialDeposit),
        asset.decimals,
      ),
      isNative: asset.isNative ?? false,
      forceOverride: true,
      overrideAssetKey: key,
    });
    openCustomAssetModal();
  };

  const handleRemoveCustomAsset = (key: string) => {
    const index = fromCustomAssets.findIndex(
      (asset) => customAssetKey(asset) === key,
    );
    if (index === -1) return;
    removeCustomAsset(from, index);
    form.getValues().currencies.forEach((currency, i) => {
      if (currency.currencyOptionId === key) {
        form.setFieldValue(`currencies.${i}.currencyOptionId`, '');
      }
    });
  };

  const handleAssetSubmit = (values: TCustomAssetFormValues) => {
    const asset = formToCustomAssetInfo(values);
    if (editingAsset) {
      updateCustomAsset(from, editingAsset.index, asset);
    } else {
      addCustomAsset(from, asset);
    }
  };

  const resolveAndSubmit = useCallback(
    (values: TFormValues, submitType: TSubmitType) => {
      // If MAX is selected for a local transfer, convert amount to 'ALL'
      const normalizedValues = {
        ...values,
        currencies: values.currencies.map((c) =>
          c.isMax ? { ...c, amount: 'ALL' } : c,
        ),
      };

      // Transform each currency entry
      const transformedCurrencies = normalizedValues.currencies.map((entry) =>
        resolveCurrencyAsset(entry, mergedCurrencyMap),
      );

      const transformedFeeAsset =
        normalizedValues.feeAsset.currencyOptionId ||
        normalizedValues.feeAsset.isCustomCurrency
          ? resolveCurrencyAsset(normalizedValues.feeAsset, feeCurrencyMap)
          : undefined;

      const { currencyTo } = normalizedValues.swapOptions;
      const transformedCurrencyTo =
        currencyTo.currencyOptionId || currencyTo.isCustomCurrency
          ? resolveCurrencyAsset(currencyTo, swapCurrencyToMap)
          : undefined;

      const { from, to, ahAddress } = normalizedValues;

      // Only forward ahAddress when the input is actually rendered (both chains EVM)
      const transformedAhAddress =
        isChainEvmImpl(from, { customChainAssets }) &&
        isChainEvmImpl(to, { customChainAssets }) &&
        from !== to
          ? ahAddress
          : '';

      const transformedValues: TFormValuesTransformed = {
        ...normalizedValues,
        ahAddress: transformedAhAddress,
        currencies: transformedCurrencies,
        transformedFeeAsset,
        transformedCurrencyTo,
      };

      if (
        submitType === 'dryRun' ||
        submitType === 'dryRunPreview' ||
        submitType === 'delete'
      ) {
        onSubmit(transformedValues, submitType);
        return;
      }

      onSubmit(transformedValues, initialValues ? 'update' : submitType);
    },
    [
      activeCurrencyMap,
      feeCurrencyMap,
      swapCurrencyToMap,
      customChainAssets,
      initialValues,
      onSubmit,
    ],
  );
  const onSubmitInternal = (
    values: TFormValues,
    _event: FormEvent<HTMLFormElement> | undefined,
    submitType: TSubmitType = 'default',
  ) => {
    if (
      submitType === 'dryRun' ||
      submitType === 'dryRunPreview' ||
      submitType === 'delete' ||
      submitType === 'addToBatch'
    ) {
      resolveAndSubmit(values, submitType);
      return;
    }

    guardTransfer(() => resolveAndSubmit(values, submitType));
  };

  const onSubmitInternalDryRun = () => {
    form.validate();
    if (form.isValid()) {
      onSubmitInternal(form.getTransformedValues(), undefined, 'dryRun');
    }
  };

  const onSubmitInternalDryRunPreview = () => {
    form.validate();
    if (form.isValid()) {
      onSubmitInternal(form.getTransformedValues(), undefined, 'dryRunPreview');
    }
  };

  const onSubmitInternalAddToBatch = () => {
    form.validate();
    if (form.isValid()) {
      onSubmitInternal(form.getTransformedValues(), undefined, 'addToBatch');
    }
  };

  const onDeleteFromBatch = () => {
    onSubmitInternal(form.getTransformedValues(), undefined, 'delete');
  };

  const onSubmitUtils = (submitType: TQuerySubmitType) => {
    form.validate();
    if (form.isValid()) {
      resolveAndSubmit(form.getTransformedValues(), submitType);
    }
  };

  useEffect(() => {
    if (isNotParaToPara && Object.keys(currencyMap).length === 1) {
      form.setFieldValue(
        'currencies.0.currencyOptionId',
        Object.keys(currencyMap)[0],
      );
    }
  }, [isNotParaToPara, currencyMap]);

  // Ensure that the fee asset is valid when the form values change
  useEffect(() => {
    const currentFeeAssetIsCustom = form.values.feeAsset.isCustomCurrency;
    const feeAssetOptionId = form.values.feeAsset.currencyOptionId;

    if (!currentFeeAssetIsCustom && feeAssetOptionId) {
      const isOptionStillValid = feeCurrencyOptions.some(
        (option) => option.value === feeAssetOptionId,
      );

      if (!isOptionStillValid) {
        form.setFieldValue('feeAsset.currencyOptionId', '');
      }
    }
  }, [from, feeCurrencyOptions, form.values.feeAsset.isCustomCurrency]);

  const onSwap = () => {
    const { from, to } = form.getValues();
    if (!isExternalChain(to)) {
      form.setFieldValue('from', to);
      form.setFieldValue('to', from);
    }
  };

  const isEvmMode = Boolean(selectedEvmAccount);
  const activeAccount = selectedEvmAccount?.address ?? selectedAccount?.address;

  const onConnectWalletClick = () => void connectWallet();

  const getSubmitLabel = () => {
    if (initialValues) return 'Update transaction';
    return isBatchMode ? 'Submit batch' : 'Submit transaction';
  };

  const colorScheme = useComputedColorScheme();

  const showAhAddress =
    isChainEvmImpl(from, { customChainAssets }) &&
    isChainEvmImpl(to, { customChainAssets }) &&
    from !== to;

  const isLocalTransfer = from === to;

  const onFeeAssetClear = () => {
    form.setFieldValue('feeAsset', DEFAULT_CURRENCY_ENTRY_BASE);
  };

  const renderEthAssetActions = (index: number) => {
    if (!isEvmMode || !EVM_CHAINS.includes(from) || currencies.length !== 1) {
      return null;
    }
    const entry = currencies[index];
    if (entry.isCustomCurrency) return null;
    const asset = activeCurrencyMap[entry.currencyOptionId];
    if (!asset?.assetId) return null;
    return (
      <EthAssetActions
        key={entry.currencyOptionId + selectedEvmAccount?.address}
        symbol={asset.symbol}
        decimals={asset.decimals}
        assetId={asset.assetId}
        amount={entry.amount}
        isMax={entry.isMax}
        useApi={form.values.useApi}
        getEvmWalletClient={getEvmWalletClient}
      />
    );
  };

  return (
    <Paper p="xl" pt={isEvmMode ? 48 : 'xl'} shadow="md" pos="relative">
      <TransferWarningModal
        opened={warningOpened}
        onClose={warningOnClose}
        onConfirm={warningOnConfirm}
      />
      <CustomChainModal
        opened={customChainModalOpened}
        onClose={closeCustomChainModal}
        mode={editingChainName ? 'edit' : 'add'}
        initialValues={
          editingChainName && customChains[editingChainName]
            ? inputToCustomChainForm(
                editingChainName,
                customChains[editingChainName],
              )
            : undefined
        }
        onSubmit={handleChainSubmit}
      />
      <CustomAssetModal
        opened={customAssetModalOpened}
        onClose={closeCustomAssetModal}
        chain={from}
        overrideAssetOptions={mergedCurrencyOptions}
        overrideAssetMap={mergedCurrencyMap}
        existingAssets={fromCustomAssets.filter(
          (_, i) => i !== editingAsset?.index,
        )}
        mode={editingAsset ? 'edit' : 'add'}
        initialValues={
          overrideInitialValues ??
          (editingAsset && fromCustomAssets[editingAsset.index]
            ? customAssetInfoToForm(fromCustomAssets[editingAsset.index])
            : undefined)
        }
        onSubmit={handleAssetSubmit}
      />
      {isEvmMode && (
        <Badge
          variant="light"
          color="blue"
          radius="sm"
          size="sm"
          leftSection={<IconCurrencyEthereum size={12} />}
          pos="absolute"
          top={20}
          right={24}
          data-testid="badge-evm-mode"
        >
          EVM mode
        </Badge>
      )}
      <form onSubmit={form.onSubmit(onSubmitInternal)}>
        <Stack gap="lg">
          <ParachainSelect
            label="Origin"
            placeholder="Pick value"
            description="Select the origin chain"
            data={chainOptions}
            data-testid="select-origin"
            onAddCustom={handleAddCustomChain}
            customChainNames={customChainNames}
            onEditCustomChain={handleEditCustomChain}
            onRemoveCustomChain={handleRemoveCustomChain}
            {...form.getInputProps('from')}
          />

          <ActionIcon
            variant="outline"
            style={{ margin: '0 auto', marginBottom: -12 }}
          >
            <IconTransfer
              size={24}
              style={{ rotate: '90deg' }}
              onClick={onSwap}
            />
          </ActionIcon>

          <ParachainSelect
            label="Destination"
            placeholder="Pick value"
            description="Select the destination chain"
            data={chainOptions}
            data-testid="select-destination"
            onAddCustom={handleAddCustomChain}
            customChainNames={customChainNames}
            onEditCustomChain={handleEditCustomChain}
            onRemoveCustomChain={handleRemoveCustomChain}
            {...form.getInputProps('to')}
          />

          <Stack gap="md">
            {currencies.map((_, index) => (
              <Fieldset
                key={index}
                legend={
                  currencies.length > 1 ? `Asset ${index + 1}` : undefined
                }
                pos="relative"
              >
                <Group>
                  <Stack gap="xs" flex={1}>
                    <CurrencySelection
                      key={currencyKey + index}
                      form={form}
                      fieldPath={`currencies.${index}`}
                      fieldValue={currencies[index]}
                      size={currencies.length > 1 ? 'xs' : 'sm'}
                      currencyOptions={mergedCurrencyOptions}
                      chain={from}
                      currencyMap={mergedCurrencyMap}
                      balanceActions={renderEthAssetActions(index)}
                      onAddCustom={from ? handleAddCustomAsset : undefined}
                      customAssetKeys={customAssetKeys}
                      onEditCustomAsset={handleEditCustomAsset}
                      onRemoveCustomAsset={handleRemoveCustomAsset}
                      onOverrideAsset={handleOverrideAsset}
                    />
                    <Group gap="xs" wrap="nowrap">
                      <TextInput
                        label="Amount"
                        rightSectionWidth={80}
                        rightSection={
                          <Group>
                            <Checkbox
                              label="MAX"
                              labelPosition="left"
                              size={currencies.length > 1 ? 'xs' : 'sm'}
                              radius="xl"
                              {...form.getInputProps(
                                `currencies.${index}.isMax`,
                                {
                                  type: 'checkbox',
                                },
                              )}
                            />
                          </Group>
                        }
                        placeholder="0"
                        size={currencies.length > 1 ? 'xs' : 'sm'}
                        required
                        disabled={Boolean(
                          form.values.currencies?.[index]?.isMax,
                        )}
                        data-testid={`input-amount-${index}`}
                        {...form.getInputProps(`currencies.${index}.amount`)}
                        value={
                          form.values.currencies?.[index]?.isMax
                            ? 'MAX'
                            : form.values.currencies?.[index]?.amount
                        }
                        style={{ flex: 1 }}
                      />
                    </Group>
                  </Stack>
                  {form.values.currencies.length > 1 && (
                    <ActionIcon
                      color="red"
                      variant="subtle"
                      bg={colorScheme === 'light' ? 'white' : 'dark.7'}
                      pos="absolute"
                      right={20}
                      top={-25}
                      onClick={() => form.removeListItem('currencies', index)}
                    >
                      <IconTrash size={16} />
                    </ActionIcon>
                  )}
                </Group>
              </Fieldset>
            ))}

            <Button
              variant="transparent"
              size="compact-xs"
              leftSection={<IconPlus size={16} />}
              onClick={() =>
                form.insertListItem('currencies', DEFAULT_CURRENCY_ENTRY)
              }
            >
              Add another asset
            </Button>
          </Stack>

          <CurrencySelection
            key={currencyKey}
            form={form}
            fieldPath="feeAsset"
            label="Fee asset"
            description="This asset will be used to pay fees"
            fieldValue={feeAsset}
            currencyOptions={feeCurrencyOptions}
            required={false}
            onClear={onFeeAssetClear}
            dataTestId="select-fee-currency"
          />

          <TextInput
            label="Recipient address"
            description="SS58 or Ethereum address"
            placeholder="Enter address"
            rightSection={<AddressTooltip />}
            required
            data-testid="input-recipient"
            {...form.getInputProps('recipient')}
          />

          {showAhAddress && (
            <TextInput
              label="AssetHub address"
              description="SS58 address"
              placeholder="Enter address"
              required
              data-testid="input-address"
              {...form.getInputProps('ahAddress')}
            />
          )}

          <Stack gap="xs">
            <Swap
              form={form}
              opened={swapOpened}
              disabled={transactOpened}
              onOpen={openSwap}
              onClose={closeSwap}
            />
            <Transact
              form={form}
              opened={transactOpened}
              disabled={swapOpened}
              onOpen={openTransact}
              onClose={closeTransact}
            />
          </Stack>

          <Group gap="lg">
            <XcmApiCheckbox
              {...form.getInputProps('useApi', { type: 'checkbox' })}
            />
            <KeepAliveCheckbox
              display={isLocalTransfer ? 'block' : 'none'}
              {...form.getInputProps('keepAlive', { type: 'checkbox' })}
            />
          </Group>

          <AdvancedOptions form={form} />

          <SubmitWarningAlert />

          {activeAccount ? (
            <Button.Group>
              <Button
                type="submit"
                loading={loading}
                flex={1}
                data-testid="submit"
              >
                {getSubmitLabel()}
              </Button>

              {!isEvmMode && (
                <XcmActionsMenu
                  initialValues={initialValues}
                  showSwapItems={isSwapActive(form.values.swapOptions)}
                  onDryRun={onSubmitInternalDryRun}
                  onDryRunPreview={onSubmitInternalDryRunPreview}
                  onAddToBatch={onSubmitInternalAddToBatch}
                  onDeleteFromBatch={onDeleteFromBatch}
                  onQueryAction={onSubmitUtils}
                />
              )}
            </Button.Group>
          ) : (
            <Button
              onClick={onConnectWalletClick}
              data-testid="btn-connect-wallet"
              loading={isLoadingExtensions}
            >
              Connect wallet
            </Button>
          )}
        </Stack>
      </form>
    </Paper>
  );
};

export const XcmTransferForm: FC<Props> = ({ isVisible = true, ...props }) => {
  const { isInitialized } = useWallet();

  if (!isVisible) return null;

  return isInitialized ? (
    <XcmTransferFormContent {...props} />
  ) : (
    <XcmTransferFormSkeleton />
  );
};
