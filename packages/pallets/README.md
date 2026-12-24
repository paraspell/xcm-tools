<br /><br />

<div align="center">
  <h1 align="center">@paraspell/pallets</h1>
  <h4 align="center"> Pallet queries for Polkadot, Kusama, Paseo and Westend ecosystems. </h4>
  <p align="center">
    <a href="https://npmjs.com/package/@paraspell/pallets">
      <img alt="version" src="https://img.shields.io/npm/v/@paraspell/pallets?style=flat-square" />
    </a>
    <a href="https://npmjs.com/package/@paraspell/pallets">
      <img alt="downloads" src="https://img.shields.io/npm/dm/@paraspell/pallets?style=flat-square" />
    </a>
    <a href="https://github.com/paraspell/xcm-tools/actions">
      <img alt="build" src="https://github.com/paraspell/xcm-tools/actions/workflows/release.yml/badge.svg" />
    </a>
  </p>
</div>

<br /><br />
<br /><br />

## Information

This package serves as a `core` component for `@paraspell/sdk-core` (and therefore for `@paraspell/sdk`, `@paraspell/sdk-pjs` and `@paraspell/sdk-dedot`) and is `automatically` installed as a `dependency`. The package on its own offers functionality that can be imported separately and be used in front-end applications. It allows developers to query the `XCM pallets` that Parachains currently support. 

## Implementation

### Install package

```bash
npm install | pnpm add | yarn add @paraspell/pallets
```

### Import functionality

To use this functionality you first have to import it in the following way.
```ts
import { getDefaultPallet, getSupportedPallets, getPalletIndex, PALLETS, getNativeAssetsPallet, getOtherAssetsPallets } from  '@paraspell/pallets'
```

### Get default XCM pallet

The function returns the default XCM pallet for selected compatible Parachain.
```ts
getDefaultPallet(chain: TChain)
```

### Get all supported XCM pallets

The function returns all supported XCM pallets for selected compatible Parachain.
```ts
getSupportedPallets(chain: TChain)
```

### Get index of XCM Pallet

The function returns the index of the given XCM pallet on selected Parachain (undefined if the chain does not have it).
```ts
getPalletIndex(chain: TChain, pallet: TPallet)
```

### Print all supported XCM pallets

This returns all pallets supported by the SDK as constant. Subsets are also exported as `CROSSCHAIN_PALLETS`, `ASSETS_PALLETS`, `OTHER_PALLETS` and `BRIDGE_PALLETS`.
```ts
console.log(PALLETS)
```


### Print local pallets for native assets

Following function returns all pallets for local transfers of native assets for specific chain.
```ts
getNativeAssetsPallet(chain: TChain)
```

### Print local pallets for foreign assets

Following function returns all pallets for local transfers of foreign assets for specific chain.
```ts
getOtherAssetsPallets(chain: TChain)
```

## 💻 Tests

- Run compilation using `pnpm compile`

- Run linter using `pnpm lint`

- Run unit tests using `pnpm test`

- Update XCM pallets in the map using script - `pnpm updatePallets`

> [!NOTE]
> Pallet queries can be tested in [XCM Playground](https://github.com/paraspell/xcm-tools/tree/main/apps/playground).

## Contribute to XCM Tools and earn rewards 💰

We run an open Bug Bounty Program that rewards contributors for reporting and fixing bugs in the project. More information on bug bounty can be found in the [official documentation](https://paraspell.github.io/docs/contribution-guidelines.html).

## Get Support 🚑

- Contact form on our [landing page](https://paraspell.xyz/#contact-us).
- Message us on our [X](https://x.com/paraspell).
- Support channel on [telegram](https://t.me/paraspell).

## License

Made with 💛 by [ParaSpell✨](https://paraspell.xyz/)

Published under [MIT License](https://github.com/paraspell/xcm-tools/blob/main/packages/pallets/LICENSE).

## Supported by

<p align="center">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/paraspell/presskit/blob/main/logos_supporters/polkadot_kusama_transparent.png">
      <source media="(prefers-color-scheme: light)" srcset="https://github.com/paraspell/presskit/blob/main/logos_supporters/polkadot_kusama_w3f_standard.png">
      <img width="750" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/paraspell/presskit/blob/main/logos_supporters/polkadot_kusama_w3f_standard.png">
    </picture>
</p>