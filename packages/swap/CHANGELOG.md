# Changelog

## [14.7.2](https://github.com/paraspell/xcm-tools/compare/swap-v14.7.1...swap-v14.7.2) (2026-12-29)


### Bug Fixes

* **sdk-core,swap:** Fix over-precise amounts silently rounded 🔧 ([68de08b](https://github.com/paraspell/xcm-tools/commit/68de08bfae8b31f5264eb9fe83940098a11ee8d0)), refs [#2320](https://github.com/paraspell/xcm-tools/issues/2320)
* **swap:** Fix Hydration quotes not matching swap execution 🔧 ([60ffdec](https://github.com/paraspell/xcm-tools/commit/60ffdecac235bba300fe1ee50927f41cb9771727)), refs [#2321](https://github.com/paraspell/xcm-tools/issues/2321)
* **swap:** Fix swap extension crashing on npm and Yarn installs 🔧 ([8488c27](https://github.com/paraspell/xcm-tools/commit/8488c277eabc8ecbb734ab4ceda49e4aa04a30b5))


### Build System

* Perform a monthly check 🪄 ([66b480b](https://github.com/paraspell/xcm-tools/commit/66b480bc775934b465913d044b9283a4d7301613))

## [14.7.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.7.0...swap-v14.7.1) (2026-12-25)


### Bug Fixes

* **sdk-core:** Fix custom chains used before hydration 🔧 ([9c6ffab](https://github.com/paraspell/xcm-tools/commit/9c6ffabefef47b3e6a374051a7740679443e34ff))
* **swap:** Fix best amount out quote for cross-chain swaps 🔧 ([c781ccb](https://github.com/paraspell/xcm-tools/commit/c781ccbd9fada1cbc6f57a7105505c3c0719c937))
* **swap:** Fix decimal abstraction in exchange route validation ⚙️ ([3e4ba6a](https://github.com/paraspell/xcm-tools/commit/3e4ba6a57815e8b5b94104202f7710a00458af50))
* **swap:** Fix math error in Bifrost slippage calculation ⚙️ ([2e784be](https://github.com/paraspell/xcm-tools/commit/2e784beb18377499863fbf7b7f84a02976e87f17))
* **swap:** Fix missing disableFallback param 🔧 ([000bc9a](https://github.com/paraspell/xcm-tools/commit/000bc9a1f75bfd125834a2ba3989165df1d59d3c))


### Documentation

* **xcm-tools:** Overhaul docs ([e6835de](https://github.com/paraspell/xcm-tools/commit/e6835de3f0ad74ef5d8e1b224ef2f8af7ab6e9e3))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([6aae72f](https://github.com/paraspell/xcm-tools/commit/6aae72fca75e849510f95c41cca6441dee9d2a7a))
* **swap:** Update swap assets 📋 ([6aae72f](https://github.com/paraspell/xcm-tools/commit/6aae72fca75e849510f95c41cca6441dee9d2a7a))

## [14.7.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.6.0...swap-v14.7.0) (2026-12-11)


### Bug Fixes

* Fix missing custom chain contexts params ⚙️ ([ee9bc0a](https://github.com/paraspell/xcm-tools/commit/ee9bc0a8fdd0c34ca93fc1152a7828383b0371da))
* **swap:** Fix swap router omitting dest origin fee ⚙️ ([a80e606](https://github.com/paraspell/xcm-tools/commit/a80e6060d5b7e7ca18ce4281996a6ba2f776113c))

## [14.6.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.5.4...swap-v14.6.0) (2026-11-28)


### Features

* Perform a monthly check 🪄 ([04b891c](https://github.com/paraspell/xcm-tools/commit/04b891c8e1d8f24cc81ecf8b9aecb454e19f455c))

## [14.5.4](https://github.com/paraspell/xcm-tools/compare/swap-v14.5.3...swap-v14.5.4) (2026-11-26)


### Bug Fixes

* **sdk-core:** Update Execute ExchangeAsset calculations 🛠️ ([671702f](https://github.com/paraspell/xcm-tools/commit/671702f50a93adc070efe779438fb144107c2b7a))
* **swap:** Handle recipient field on Exchange correctly 🪄 ([72bf3a5](https://github.com/paraspell/xcm-tools/commit/72bf3a552a1f5957b2e2ff4816ba7ea64e8fb9dc))


### Code Refactoring

* Remove redundant && asset check 🧹 ([a5d0219](https://github.com/paraspell/xcm-tools/commit/a5d02194b09f92306a6ab971f375416bef0dbca9))


### Build System

* **swap:** Update crypto-dex-sdk packages 📦 ([a7e5d7b](https://github.com/paraspell/xcm-tools/commit/a7e5d7b7a720855d2f25bb0f2b331840c2872d13))

## [14.5.3](https://github.com/paraspell/xcm-tools/compare/swap-v14.5.2...swap-v14.5.3) (2026-11-11)


### Bug Fixes

* **swap:** Fix Acala DEX dest fee padding 🔧 ([6a676d4](https://github.com/paraspell/xcm-tools/commit/6a676d4edf50f6e29d5a56cf9cfbccf1975ae34d))


### Code Refactoring

* **swap:** Use on-chain double swap paths for AH 🔧 ([7827564](https://github.com/paraspell/xcm-tools/commit/78275645c2d8f60a5955e340b427e5e84ee4e877))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([063681f](https://github.com/paraspell/xcm-tools/commit/063681ff6579c4fb1961fc6259c0ed2cf427625e))
* **assets:** Update SDK assets 📋 ([5702e55](https://github.com/paraspell/xcm-tools/commit/5702e557e9a88a360b587fae1024cdb93c0f3166))
* **swap:** Update swap assets 📋 ([063681f](https://github.com/paraspell/xcm-tools/commit/063681ff6579c4fb1961fc6259c0ed2cf427625e))
* **swap:** Update swap assets 📋 ([5702e55](https://github.com/paraspell/xcm-tools/commit/5702e557e9a88a360b587fae1024cdb93c0f3166))

## [14.5.2](https://github.com/paraspell/xcm-tools/compare/swap-v14.5.1...swap-v14.5.2) (2026-11-05)


### Bug Fixes

* **sdk-core:** Fix origin fee asset calculations 🔧 ([17abb6a](https://github.com/paraspell/xcm-tools/commit/17abb6a691c7787fe438ba175f729dd010348a20))
* **swap:** Pass raw bigint to Hydration fee router ([7dad07b](https://github.com/paraspell/xcm-tools/commit/7dad07bf790129349aa47ffc335cbda75002da06)), closes [#2174](https://github.com/paraspell/xcm-tools/issues/2174)

## [14.5.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.5.0...swap-v14.5.1) (2026-11-04)


### Continuous Integration

* **assets:** Update SDK assets 📋 ([e451ce4](https://github.com/paraspell/xcm-tools/commit/e451ce4a93de186b93c9d2d5bf7248cbc755f20b))
* **swap:** Update swap assets 📋 ([e451ce4](https://github.com/paraspell/xcm-tools/commit/e451ce4a93de186b93c9d2d5bf7248cbc755f20b))

## [14.5.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.4.4...swap-v14.5.0) (2026-10-30)


### Features

* Perform a monthly check 🪄 ([c68e1fd](https://github.com/paraspell/xcm-tools/commit/c68e1fdde766f4e94d5153b59d0b90e1936d8a7b))


### Bug Fixes

* Fix number amount scientific notation error 🛠️ ([24e8999](https://github.com/paraspell/xcm-tools/commit/24e8999921d4eb2c238ddb35b6c8647b06a2441c))
* **sdk-core:** Support transfers to accounts without providers ✨ ([c5e415f](https://github.com/paraspell/xcm-tools/commit/c5e415f26a9ed7448fbc96c75ffd5726eb770229))


### Code Refactoring

* Make unit tests use vitest v5 best practices 🪄 ([8f6ac8f](https://github.com/paraspell/xcm-tools/commit/8f6ac8f2bd20239a2fc337e944396d268af0383b))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([406d282](https://github.com/paraspell/xcm-tools/commit/406d282aec01486eaa154b5f351f41fc714c0db8))
* **swap:** Update swap assets 📋 ([406d282](https://github.com/paraspell/xcm-tools/commit/406d282aec01486eaa154b5f351f41fc714c0db8))

## [14.4.4](https://github.com/paraspell/xcm-tools/compare/swap-v14.4.3...swap-v14.4.4) (2026-10-20)


### Continuous Integration

* **assets:** Update SDK assets 📋 ([82266c9](https://github.com/paraspell/xcm-tools/commit/82266c9502e91c9bd8c053ee06fa5928de468735))
* **swap:** Update swap assets 📋 ([82266c9](https://github.com/paraspell/xcm-tools/commit/82266c9502e91c9bd8c053ee06fa5928de468735))

## [14.4.3](https://github.com/paraspell/xcm-tools/compare/swap-v14.4.2...swap-v14.4.3) (2026-10-12)


### Continuous Integration

* **assets:** Update SDK assets 📋 ([d202f8b](https://github.com/paraspell/xcm-tools/commit/d202f8ba8efe4c5fb5459b84f04401b946d4f32b))
* **swap:** Update swap assets 📋 ([d202f8b](https://github.com/paraspell/xcm-tools/commit/d202f8ba8efe4c5fb5459b84f04401b946d4f32b))

## [14.4.2](https://github.com/paraspell/xcm-tools/compare/swap-v14.4.1...swap-v14.4.2) (2026-10-12)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [14.4.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.4.0...swap-v14.4.1) (2026-10-12)


### Bug Fixes

* **assets:** Filter out HOLLAR pool assets 🔧 ([14837e2](https://github.com/paraspell/xcm-tools/commit/14837e21487c0001b34a519c5299d9964f5cc0b0))
* **swap:** Add missing slippage param in Acala exchange 🔧 ([42547c8](https://github.com/paraspell/xcm-tools/commit/42547c877313ee401ee45bb7e625b50259c5df5f))
* **swap:** Update Hydration dest fee calculation ⚙️ ([6d82da9](https://github.com/paraspell/xcm-tools/commit/6d82da90e2efca2d0b0d9103f563db0f7344e1de))

## [14.4.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.6...swap-v14.4.0) (2026-09-30)


### Features

* Perform a monthly check 🪄 ([c37ac84](https://github.com/paraspell/xcm-tools/commit/c37ac84d985694f64fc7347b246c9dbdfcc74fe0))


### Bug Fixes

* **sdk-core:** Handle fee asset leftover deposits 🔧 ([9ff9457](https://github.com/paraspell/xcm-tools/commit/9ff945768f4fd8815ec7c4b7b8db979cb6169058))

## [14.3.6](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.5...swap-v14.3.6) (2026-09-17)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [14.3.5](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.4...swap-v14.3.5) (2026-09-15)


### Bug Fixes

* **sdk-core:** Fix fee asset reserve selection logic 🔧 ([49b83bc](https://github.com/paraspell/xcm-tools/commit/49b83bcf6124b7cdfd36d495e3a8492f7e03b373))

## [14.3.4](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.3...swap-v14.3.4) (2026-09-07)


### Bug Fixes

* **sdk-core:** Fix Hydration Erc20 assets minting 🪙 ([ba5ca0a](https://github.com/paraspell/xcm-tools/commit/ba5ca0ac036c75a7ac1239235024c814b4438324))
* **swap:** Fix dropped swap dryRun error 🛠️ ([6eb6471](https://github.com/paraspell/xcm-tools/commit/6eb6471e10dd1559fb2bb2040e4a477a3f861b7e))
* **swap:** Fix swap fee assets relaychain checks 🔧 ([0a19a8f](https://github.com/paraspell/xcm-tools/commit/0a19a8ffd196e99ceac886add7d8c46e8d4016eb))
* **swap:** Handle exchange scenario fee asset resolution 🪄 ([9e20374](https://github.com/paraspell/xcm-tools/commit/9e2037434462deef00f38dd58c5e06f05e25d641))

## [14.3.3](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.2...swap-v14.3.3) (2026-09-02)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [14.3.2](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.1...swap-v14.3.2) (2026-09-02)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [14.3.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.3.0...swap-v14.3.1) (2026-09-02)


### Bug Fixes

* **assets:** Update Curio assets 🔧 ([97beb78](https://github.com/paraspell/xcm-tools/commit/97beb78d694c41c3f45e94d44d914c27a6dc5309))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([bf4249c](https://github.com/paraspell/xcm-tools/commit/bf4249c5bef0f89c07c64858015199b5e2a51fe9))
* **swap:** Update swap assets 📋 ([bf4249c](https://github.com/paraspell/xcm-tools/commit/bf4249c5bef0f89c07c64858015199b5e2a51fe9))

## [14.3.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.2.2...swap-v14.3.0) (2026-08-29)


### Features

* Perform a monthly check 🪄 ([13a6105](https://github.com/paraspell/xcm-tools/commit/13a61053d4c03950ef7aa79c313cdd2cfce8e494))


### Bug Fixes

* **swap:** Fix Hydration pools validation 🔧 ([a1014c6](https://github.com/paraspell/xcm-tools/commit/a1014c61f544e5a548ced8180b847e2581fa9836))
* **swap:** Handle hydration sdk disconnect 🔧 ([08497cc](https://github.com/paraspell/xcm-tools/commit/08497cc0d7d0b0fb300955d29b3a056c057e763d))
* **swap:** Improve asset support checks 🔧 ([5cb3057](https://github.com/paraspell/xcm-tools/commit/5cb305789bb8c4ddfad316ec6d9451f17b5c9483))


### Build System

* Update to papi v3 🪄 ([6d37d78](https://github.com/paraspell/xcm-tools/commit/6d37d7806c578dd6e1bdf7bca02395c369be97c6))

## [14.2.2](https://github.com/paraspell/xcm-tools/compare/swap-v14.2.1...swap-v14.2.2) (2026-08-21)


### Bug Fixes

* **assets:** Fix Bifrost native asset locations ⚙️ ([c2572a4](https://github.com/paraspell/xcm-tools/commit/c2572a486c8362e21f530bf25e2dd6a7c72469d3))

## [14.2.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.2.0...swap-v14.2.1) (2026-08-21)


### Continuous Integration

* **assets:** Update SDK assets 📋 ([aecabe2](https://github.com/paraspell/xcm-tools/commit/aecabe2c379fad33dfd8cf464379409b433c8cac))
* **swap:** Update swap assets 📋 ([aecabe2](https://github.com/paraspell/xcm-tools/commit/aecabe2c379fad33dfd8cf464379409b433c8cac))

## [14.2.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.1.1...swap-v14.2.0) (2026-08-19)


### Bug Fixes

* **swap:** Resolve native exchange assets also by ID 🔧 ([ce51feb](https://github.com/paraspell/xcm-tools/commit/ce51feb336ded725a3e45d48fc420b15614c7ad0))


### Documentation

* Add CLI info ([84afd0f](https://github.com/paraspell/xcm-tools/commit/84afd0fba0c77cd4b05562bf9400774bc2381bb7))

## [14.1.1](https://github.com/paraspell/xcm-tools/compare/swap-v14.1.0...swap-v14.1.1) (2026-08-07)


### Bug Fixes

* **assets:** Prevent stale swap asset updates 🔧 ([0b3b657](https://github.com/paraspell/xcm-tools/commit/0b3b657057af0355cb631e11b1eb132ff512dc5d))

## [14.1.0](https://github.com/paraspell/xcm-tools/compare/swap-v14.0.0...swap-v14.1.0) (2026-07-31)


### Features

* Perform a monthly check 🪄 ([7bf0ba2](https://github.com/paraspell/xcm-tools/commit/7bf0ba243441aebedbfe8b5b29796492fe86a38c))


### Build System

* Setup OIDC 🪄 ([c296f42](https://github.com/paraspell/xcm-tools/commit/c296f42068890786c802bb6e8301ed6916f8454b))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([46548b5](https://github.com/paraspell/xcm-tools/commit/46548b52d95ee47c8095995a9196370315a29ce8))
* **swap:** Update swap assets 📋 ([46548b5](https://github.com/paraspell/xcm-tools/commit/46548b52d95ee47c8095995a9196370315a29ce8))

## [14.0.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.11.0...swap-v14.0.0) (2026-07-20)


### ⚠ BREAKING CHANGES

* Unify dry run and XCM fee error fields under dryRunError 🔧
* Remove deprecated asset query functions 🧹
* Remove deprecated location override code 🧹

### Features

* Remove deprecated asset query functions 🧹 ([400d538](https://github.com/paraspell/xcm-tools/commit/400d5380f6e6bb4ed3e62efaaf331ce3f751e2e4))
* Remove deprecated location override code 🧹 ([dfc7f32](https://github.com/paraspell/xcm-tools/commit/dfc7f32738e1aa9eb35cf6d61e304dcb1b8bcf6f))


### Bug Fixes

* **assets:** Fix assets script compile errors 🔧 ([74711a9](https://github.com/paraspell/xcm-tools/commit/74711a996f6c9de59f13949f0af0b1613369cb2e))


### Code Refactoring

* **sdk:** Require chain field on dry run error 🔧 ([7cd6bb2](https://github.com/paraspell/xcm-tools/commit/7cd6bb240bd4f401eed372d4ce4173e6e6f16cc8))
* Unify dry run and XCM fee error fields under dryRunError 🔧 ([6b6849b](https://github.com/paraspell/xcm-tools/commit/6b6849b4c214fdcbee230ee6628ad257effc4281))

## [13.11.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.10.1...swap-v13.11.0) (2026-07-07)


### Bug Fixes

* **swap:** Fix assets script disconnect 🔧 ([4c1b49b](https://github.com/paraspell/xcm-tools/commit/4c1b49b9b93d5b21bbf5400584aed377f281b372))


### Code Refactoring

* **swap:** Merge papiLocationToJson with the assets normalizeLocation ♻️ ([f3e9ea7](https://github.com/paraspell/xcm-tools/commit/f3e9ea71f38e3738b771ede518fb5d2ae73daa0f))


### Build System

* **assets:** Update assets map ([b17dda2](https://github.com/paraspell/xcm-tools/commit/b17dda2017fd820eb9c994f4d787875b55945a94))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([259564c](https://github.com/paraspell/xcm-tools/commit/259564c63c14816020abd24819661015e6b56b6b))
* **swap:** Update swap assets 📋 ([259564c](https://github.com/paraspell/xcm-tools/commit/259564c63c14816020abd24819661015e6b56b6b))

## [13.10.1](https://github.com/paraspell/xcm-tools/compare/swap-v13.10.0...swap-v13.10.1) (2026-07-03)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.10.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.9.0...swap-v13.10.0) (2026-06-30)


### Bug Fixes

* **sdk-core:** Enable native asset teleports to and from AssetHub 🔧 ([a8931b2](https://github.com/paraspell/xcm-tools/commit/a8931b250126a24a9c681f2bbcd2ed225107701e))


### Tests

* Fix deprecated vitest method 🔧 ([0dbe054](https://github.com/paraspell/xcm-tools/commit/0dbe05490655c9e6c00550e971077da993fe0030))


### Build System

* Perform a monthly check 🪄 ([a3ae1ed](https://github.com/paraspell/xcm-tools/commit/a3ae1ed6cf634c839a239ff2dc6a562b2b9787f6))

## [13.9.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.8.0...swap-v13.9.0) (2026-06-22)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.8.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.7.2...swap-v13.8.0) (2026-06-18)


### Features

* **xcm-api:** Add EVM chains endpoint ✨ ([956003a](https://github.com/paraspell/xcm-tools/commit/956003adbc762f70a25180b64a53a81426ab69e1))


### Code Refactoring

* **sdk-core:** Fully refactor multi-assets handling ⚙️ ([d1ead73](https://github.com/paraspell/xcm-tools/commit/d1ead73388ef30c4cd95c881f41dc46fc365296e))
* Update all scripts to use polkadot-api (PAPI) 🪄 ([92499f5](https://github.com/paraspell/xcm-tools/commit/92499f51898cc80d8f81af788536f296d38254da))


### Tests

* Fix custom assets e2e tests 🧪 ([a844095](https://github.com/paraspell/xcm-tools/commit/a84409537ced5b20dda0349691e83a9d75cfcf41))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([9dcdd56](https://github.com/paraspell/xcm-tools/commit/9dcdd56ff3809d2affa798efb72c4ab99ca152d8))
* **swap:** Update swap assets 📋 ([9dcdd56](https://github.com/paraspell/xcm-tools/commit/9dcdd56ff3809d2affa798efb72c4ab99ca152d8))

## [13.7.2](https://github.com/paraspell/xcm-tools/compare/swap-v13.7.1...swap-v13.7.2) (2026-06-11)


### Code Refactoring

* **sdk-core:** Make custom chains fully type safe 🔧 ([9447cb6](https://github.com/paraspell/xcm-tools/commit/9447cb6636a8759c39cfea0d7300d41c5a57aefe))

## [13.7.1](https://github.com/paraspell/xcm-tools/compare/swap-v13.7.0...swap-v13.7.1) (2026-06-08)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.7.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.6.0...swap-v13.7.0) (2026-06-05)


### Bug Fixes

* **sdk-core:** Prioritize selecting by location when TAssetInfo passed 🪄 ([17f4d4a](https://github.com/paraspell/xcm-tools/commit/17f4d4af81d62e9c68f5c8c20c0aaf20d6e00587))

## [13.6.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.5.0...swap-v13.6.0) (2026-05-31)


### Features

* **playground:** Add UI for customChains & customAssets feature 🔧 ([faed715](https://github.com/paraspell/xcm-tools/commit/faed715a05cf2951da43cd53a40f3301b5255ef0))


### Build System

* Perform a monthly check 🪄 ([1edf4c5](https://github.com/paraspell/xcm-tools/commit/1edf4c503ca6bf69118c5677dc44f392c6fca097))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([0ab78f6](https://github.com/paraspell/xcm-tools/commit/0ab78f6cfc1f9367da13a60f35880353e586c9c2))
* **swap:** Update swap assets 📋 ([0ab78f6](https://github.com/paraspell/xcm-tools/commit/0ab78f6cfc1f9367da13a60f35880353e586c9c2))

## [13.5.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.4.1...swap-v13.5.0) (2026-05-13)


### Features

* **swap:** Extend builder methods support 🪄 ([22f893e](https://github.com/paraspell/xcm-tools/commit/22f893ef6cec8f2cbfa1d7124bd71140ab2f3222))


### Bug Fixes

* **sdk-core:** Do not use RefundSurplus before DepositReserve 🔧 ([f1624de](https://github.com/paraspell/xcm-tools/commit/f1624dede8a6b92ed0d375f30ad721c0e74a6841))


### Tests

* **swap:** Add missing tests 🧪 ([e046a03](https://github.com/paraspell/xcm-tools/commit/e046a03e1f1659bc95bd63cf449a9d20342e222e))


### Build System

* **swap:** Migrate Hydration SDK to PAPI 🪄 ([84669dc](https://github.com/paraspell/xcm-tools/commit/84669dce74f5fea92a6be1399462fdf3f934112a))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([261a38c](https://github.com/paraspell/xcm-tools/commit/261a38c0a45729e1ebec6d0c4ee05b45e698fba7))
* **swap:** Update swap assets 📋 ([261a38c](https://github.com/paraspell/xcm-tools/commit/261a38c0a45729e1ebec6d0c4ee05b45e698fba7))

## [13.4.1](https://github.com/paraspell/xcm-tools/compare/swap-v13.4.0...swap-v13.4.1) (2026-04-30)


### Build System

* Perform a monthly check 🪄 ([e0a64a1](https://github.com/paraspell/xcm-tools/commit/e0a64a1513786f3c729d1699788f1a47a7b1ed3c))

## [13.4.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.3.0...swap-v13.4.0) (2026-04-28)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.3.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.2.2...swap-v13.3.0) (2026-04-28)


### Features

* **evm-snowbridge:** Add evm-snowbridge extension ✨ ([72bd5e4](https://github.com/paraspell/xcm-tools/commit/72bd5e47d1a2856c07f5cb9c4a4d53270651ca42))


### Bug Fixes

* Remove unnecessary type casts 🔧 ([d878270](https://github.com/paraspell/xcm-tools/commit/d87827082ab8180626eff4aa952cac3fb277712a))
* Remove unused cjs build files link 🔧 ([612d3e4](https://github.com/paraspell/xcm-tools/commit/612d3e4a5f38e4168ea85b7d784cab0ae8dd9be2))
* Resolve the swap extension circular dependency problem ⚙️ ([482aeb8](https://github.com/paraspell/xcm-tools/commit/482aeb8eb18cff37789441b6ede84871cd955b6b))


### Documentation

* Update documentation links ([eed2f41](https://github.com/paraspell/xcm-tools/commit/eed2f4131c850d04cd6064a14bac8cb0f8e00bcc))


### Code Refactoring

* **swap:** Make AH exchange generic 🔧 ([a56de67](https://github.com/paraspell/xcm-tools/commit/a56de67238f4df7aadb46cf8d4754adc7c591e79))


### Continuous Integration

* **assets:** Update SDK assets 📋 ([1930227](https://github.com/paraspell/xcm-tools/commit/1930227f1f6e593857aa9412a5fcd0618660bbe7))
* **assets:** Update SDK assets 📋 ([2dbcf67](https://github.com/paraspell/xcm-tools/commit/2dbcf67c74c7a941d77d5ded4d12b973b38f6652))
* **swap:** Update swap assets 📋 ([1930227](https://github.com/paraspell/xcm-tools/commit/1930227f1f6e593857aa9412a5fcd0618660bbe7))
* **swap:** Update swap assets 📋 ([2dbcf67](https://github.com/paraspell/xcm-tools/commit/2dbcf67c74c7a941d77d5ded4d12b973b38f6652))

## [13.2.2](https://github.com/paraspell/xcm-tools/compare/swap-v13.2.1...swap-v13.2.2) (2026-04-16)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.2.1](https://github.com/paraspell/xcm-tools/compare/swap-v13.2.0...swap-v13.2.1) (2026-04-16)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.2.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.1.0...swap-v13.2.0) (2026-04-16)


### Tests

* Add e2e for Dedot & PJS sdks 🧪 ([b4816ba](https://github.com/paraspell/xcm-tools/commit/b4816ba08e42756330fe44b2cac3a9b2c8ae2ee3))


### Build System

* **sdk:** Update to Papi v2 ✨ ([be558c6](https://github.com/paraspell/xcm-tools/commit/be558c69cfbf4e9ec0060f60355007a339645a07))
* Update to [@mantine](https://github.com/mantine) v9 📦 ([7244055](https://github.com/paraspell/xcm-tools/commit/724405546cf073b875ea401bd2d570a6c54c2d5a))

## [13.1.0](https://github.com/paraspell/xcm-tools/compare/swap-v13.0.1...swap-v13.1.0) (2026-04-08)


### Continuous Integration

* **assets:** Update SDK assets 📋 ([114dfb1](https://github.com/paraspell/xcm-tools/commit/114dfb1320051bbf4f8ca37f7231ac9532ab6b4c))
* **swap:** Update swap assets 📋 ([114dfb1](https://github.com/paraspell/xcm-tools/commit/114dfb1320051bbf4f8ca37f7231ac9532ab6b4c))

## [13.0.1](https://github.com/paraspell/xcm-tools/compare/swap-v13.0.0...swap-v13.0.1) (2026-04-02)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [13.0.0](https://github.com/paraspell/xcm-tools/compare/swap-v12.10.0...swap-v13.0.0) (2026-04-02)


### ⚠ BREAKING CHANGES

* **swap:** Remove dex suffix to simplify code 🔧
* **swap:** Make swap package generic ⚡️
* **swap:** Remove moved isExchange flag 🧹
* **swap:** Remove deprecated xcm-router types 🧹
* **swap:** Rename senderAddress -> sender & recipientAddress -> recipient ⚙️
* **sdk-core:** Rename senderAddress -> sender & address -> recipient ✨

### Features

* **assets:** Make findAssetInfo destination optional ✨ ([0617bc8](https://github.com/paraspell/xcm-tools/commit/0617bc8286eeb240cdbe6591b23824c3fb6ea082))
* **sdk-core:** Rename senderAddress -&gt; sender & address -&gt; recipient ✨ ([f31049f](https://github.com/paraspell/xcm-tools/commit/f31049f96d5a6c1fc8ce961b40c4354a778cc496))
* **swap:** Make swap package generic ⚡️ ([5f35a8e](https://github.com/paraspell/xcm-tools/commit/5f35a8e43d7874c839bcd7d062e96f5e44d62e3b))
* **swap:** Remove deprecated xcm-router types 🧹 ([60aa0c7](https://github.com/paraspell/xcm-tools/commit/60aa0c7bfffba084427cc7be3ed85e9d1ddb8e97))
* **swap:** Remove moved isExchange flag 🧹 ([7c7df6f](https://github.com/paraspell/xcm-tools/commit/7c7df6fd16a887bb6003e9ed0516a509248e37ae))
* **swap:** Rename senderAddress -&gt; sender & recipientAddress -&gt; recipient ⚙️ ([2645cee](https://github.com/paraspell/xcm-tools/commit/2645cee99d9691cf5cded61a7e8e285cfc366985))


### Bug Fixes

* Fix playground errors & Update sdk-core peer deps 🔧 ([#1734](https://github.com/paraspell/xcm-tools/issues/1734)) ([c70077a](https://github.com/paraspell/xcm-tools/commit/c70077acbe5356005706f18881867dba237c08eb))
* Re-enable execute for Hydration chain ✨ ([f7fe395](https://github.com/paraspell/xcm-tools/commit/f7fe395d39447c85973868f9a22a248c6ce1aecd))
* **sdk-core:** Update code to use new generic router builder ✨ ([6c8d8d0](https://github.com/paraspell/xcm-tools/commit/6c8d8d0a4927fdd627ece58bd9a18a1b8a918c7e))
* **sdk-pjs:** Fix PJS tx decoder 🔧 ([6ee82ef](https://github.com/paraspell/xcm-tools/commit/6ee82efc7c6a22cf77fbd18b0567e88fc9ecb740))
* **swap:** Add support for exchange empty array ✨ ([#1750](https://github.com/paraspell/xcm-tools/issues/1750)) ([e071e79](https://github.com/paraspell/xcm-tools/commit/e071e7994aef9397db4e8fab89a90fb354b92275))
* **swap:** Add temporary swap types bypass 🔧 ([1468736](https://github.com/paraspell/xcm-tools/commit/14687362256f26410e8f744b64b8e4c679425f26))
* **swap:** Create extension registry 🔧 ([335a678](https://github.com/paraspell/xcm-tools/commit/335a67873effef8a82f90e4a8f90bae2c730d1b9))
* **swap:** Fix pool error when using automatic exchange 🛠️ ([f9ae778](https://github.com/paraspell/xcm-tools/commit/f9ae7780baed66e2bdf87bc22fc1d031b7b1515b))
* **swap:** Handle empty exchange array correctly 🔧 ([b95ce73](https://github.com/paraspell/xcm-tools/commit/b95ce734e33175c69c3f47e4786def51cc6f079a))
* **swap:** Register swap extension in playground 🔧 ([6b45d52](https://github.com/paraspell/xcm-tools/commit/6b45d52069875fba8412c2b7e677426a91bc644c))
* **swap:** Remove unnecessary exports 🔧 ([b5882ef](https://github.com/paraspell/xcm-tools/commit/b5882ef94970a5399bafd340e7c206834ca976ea))
* Update release versions to bump to v13 ([2a23119](https://github.com/paraspell/xcm-tools/commit/2a2311964761da578a7cba05732c80b65bef0ca1))


### Documentation

* Swap readme relocation ([#1733](https://github.com/paraspell/xcm-tools/issues/1733)) ([a93a69c](https://github.com/paraspell/xcm-tools/commit/a93a69cc6161a050694f4964816c4d3aa5fde7c2))


### Code Refactoring

* **swap:** Remove dex suffix to simplify code 🔧 ([3974b18](https://github.com/paraspell/xcm-tools/commit/3974b18a479df51c27c51495db973410aabb60d2))
* **swap:** Store only location references in swap assets map 🔑 ([#1737](https://github.com/paraspell/xcm-tools/issues/1737)) ([c50c83b](https://github.com/paraspell/xcm-tools/commit/c50c83bb8293be87c66fa69d199c416befd601e2))


### Build System

* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))
* Rename xcm-router package to swap 📦 ([#1728](https://github.com/paraspell/xcm-tools/issues/1728)) ([97e41ed](https://github.com/paraspell/xcm-tools/commit/97e41edd9cc1f46d5a4756fc271b2d020b16ef18))
* **sdk-core:** Bump swap pkg to v12.9.6 📦 ([0a3a08f](https://github.com/paraspell/xcm-tools/commit/0a3a08fbe9ba58a84f27e57fe52f534d0b9cadb1))
* Update to TypeScript v6 📦 ([0ecad63](https://github.com/paraspell/xcm-tools/commit/0ecad63ab0c39484572232bd33f7fbc0f3409de2))


### Continuous Integration

* Update assets map 📋 ([#1744](https://github.com/paraspell/xcm-tools/issues/1744)) ([a880611](https://github.com/paraspell/xcm-tools/commit/a8806116a942785c93d0f1c886c51fe553fe188f))

## [12.9.7](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.6...swap-v12.9.7) (2026-03-31)


### Build System

* **sdk-core:** Bump swap pkg to v12.9.6 📦 ([0a3a08f](https://github.com/paraspell/xcm-tools/commit/0a3a08fbe9ba58a84f27e57fe52f534d0b9cadb1))

## [12.9.6](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.5...swap-v12.9.6) (2026-03-31)


### Bug Fixes

* **swap:** Add temporary swap types bypass 🔧 ([1468736](https://github.com/paraspell/xcm-tools/commit/14687362256f26410e8f744b64b8e4c679425f26))


### Build System

* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))

## [12.9.5](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.4...swap-v12.9.5) (2026-03-26)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [12.9.4](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.3...swap-v12.9.4) (2026-03-26)


### Bug Fixes

* **swap:** Fix pool error when using automatic exchange 🛠️ ([f9ae778](https://github.com/paraspell/xcm-tools/commit/f9ae7780baed66e2bdf87bc22fc1d031b7b1515b))
* **swap:** Handle empty exchange array correctly 🔧 ([b95ce73](https://github.com/paraspell/xcm-tools/commit/b95ce734e33175c69c3f47e4786def51cc6f079a))

## [12.9.3](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.2...swap-v12.9.3) (2026-03-25)


### Bug Fixes

* **swap:** Register swap extension in playground 🔧 ([6b45d52](https://github.com/paraspell/xcm-tools/commit/6b45d52069875fba8412c2b7e677426a91bc644c))

## [12.9.2](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.1...swap-v12.9.2) (2026-03-25)


### Bug Fixes

* Re-enable execute for Hydration chain ✨ ([f7fe395](https://github.com/paraspell/xcm-tools/commit/f7fe395d39447c85973868f9a22a248c6ce1aecd))
* **swap:** Create extension registry 🔧 ([335a678](https://github.com/paraspell/xcm-tools/commit/335a67873effef8a82f90e4a8f90bae2c730d1b9))

## [12.9.1](https://github.com/paraspell/xcm-tools/compare/swap-v12.9.0...swap-v12.9.1) (2026-03-17)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [12.9.0](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.9...swap-v12.9.0) (2026-03-17)


### Bug Fixes

* **swap:** Add support for exchange empty array ✨ ([#1750](https://github.com/paraspell/xcm-tools/issues/1750)) ([e071e79](https://github.com/paraspell/xcm-tools/commit/e071e7994aef9397db4e8fab89a90fb354b92275))

## [12.8.9](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.8...swap-v12.8.9) (2026-03-17)


### Continuous Integration

* Update assets map 📋 ([#1744](https://github.com/paraspell/xcm-tools/issues/1744)) ([a880611](https://github.com/paraspell/xcm-tools/commit/a8806116a942785c93d0f1c886c51fe553fe188f))

## [12.8.8](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.7...swap-v12.8.8) (2026-03-10)


### Miscellaneous Chores

* **swap:** Synchronize main versions

## [12.8.7](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.6...swap-v12.8.7) (2026-03-10)


### Code Refactoring

* **swap:** Store only location references in swap assets map 🔑 ([#1737](https://github.com/paraspell/xcm-tools/issues/1737)) ([c50c83b](https://github.com/paraspell/xcm-tools/commit/c50c83bb8293be87c66fa69d199c416befd601e2))

## [12.8.6](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.5...swap-v12.8.6) (2026-03-09)


### Bug Fixes

* Fix playground errors & Update sdk-core peer deps 🔧 ([#1734](https://github.com/paraspell/xcm-tools/issues/1734)) ([c70077a](https://github.com/paraspell/xcm-tools/commit/c70077acbe5356005706f18881867dba237c08eb))

## [12.8.5](https://github.com/paraspell/xcm-tools/compare/swap-v12.8.4...swap-v12.8.5) (2026-03-09)


### Documentation

* Swap readme relocation ([#1733](https://github.com/paraspell/xcm-tools/issues/1733)) ([a93a69c](https://github.com/paraspell/xcm-tools/commit/a93a69cc6161a050694f4964816c4d3aa5fde7c2))


### Build System

* Rename xcm-router package to swap 📦 ([#1728](https://github.com/paraspell/xcm-tools/issues/1728)) ([97e41ed](https://github.com/paraspell/xcm-tools/commit/97e41edd9cc1f46d5a4756fc271b2d020b16ef18))

## [12.8.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.8.3...xcm-router-v12.8.4) (2026-03-09)


### Documentation

* Add documentation for new swap feature ([#1727](https://github.com/paraspell/xcm-tools/issues/1727)) ([3abe749](https://github.com/paraspell/xcm-tools/commit/3abe749c6ed5e44e156799db1872cd38d4f8bced))

## [12.8.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.8.2...xcm-router-v12.8.3) (2026-03-03)


### Bug Fixes

* **xcm-router:** Add missing generic param 🔧 ([501b60a](https://github.com/paraspell/xcm-tools/commit/501b60abce1f3b5e51bad19a4641b63c3d9534a4))

## [12.8.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.8.1...xcm-router-v12.8.2) (2026-03-02)


### Code Refactoring

* **xcm-router:** Use SDK dry-run & xcm-fee types ⚙️ ([9f0a273](https://github.com/paraspell/xcm-tools/commit/9f0a273c3f24063f5d71ff9f0a64157d5ce45e43))

## [12.8.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.8.0...xcm-router-v12.8.1) (2026-02-27)


### Build System

* Perform a monthly check 🪄 ([6d53c32](https://github.com/paraspell/xcm-tools/commit/6d53c32c3e4e9921053528a148c0687c3249c040))


### Continuous Integration

* Update assets map 📋 ([87562ed](https://github.com/paraspell/xcm-tools/commit/87562ed6b667c09f98bd55a92a5da2dbf1acd55d))

## [12.8.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.7.1...xcm-router-v12.8.0) (2026-02-20)


### Features

* **xcm-router:** Add feeAsset method to router builder ✨ ([489b040](https://github.com/paraspell/xcm-tools/commit/489b0405691e00b5306d8ec031cce1eac392d922))


### Continuous Integration

* Update assets map 📋 ([0a7f2c7](https://github.com/paraspell/xcm-tools/commit/0a7f2c750ebbdea87098f1270f9882437c9a1a31))

## [12.7.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.7.0...xcm-router-v12.7.1) (2026-02-18)


### Bug Fixes

* **sdk-core:** Fix bridge system asset selection 🔧 ([3305d89](https://github.com/paraspell/xcm-tools/commit/3305d892146a662ef993bab65607074ac3008e2c))

## [12.7.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.6.3...xcm-router-v12.7.0) (2026-02-13)


### Bug Fixes

* **xcm-api:** validate router best-amount-out and add regression test ([93f77d8](https://github.com/paraspell/xcm-tools/commit/93f77d8be2bd1fae31fed49e4aa0d2cc3f103353))
* **xcm-router:** handle ambiguous asset selection with 400 error and add tests ([d6c2989](https://github.com/paraspell/xcm-tools/commit/d6c2989000879b2604ec103621d1f6bc239c7728))


### Continuous Integration

* Update assets map 📋 ([ee0fe76](https://github.com/paraspell/xcm-tools/commit/ee0fe763b1b6a4f2d79fc28c86e0243c0b8f642a))

## [12.6.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.6.2...xcm-router-v12.6.3) (2026-02-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.6.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.6.1...xcm-router-v12.6.2) (2026-02-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.6.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.6.0...xcm-router-v12.6.1) (2026-02-10)


### Code Refactoring

* Fill missing locations & remove unnecessary assets 🔧 ([96255c8](https://github.com/paraspell/xcm-tools/commit/96255c844a6acfa3f6dc0bcb8b1ca5b97b11fa25))
* Update logic to account for non-null locations 🔧 ([5ce50cd](https://github.com/paraspell/xcm-tools/commit/5ce50cd4bb611483152bf412da6777bdc784b037))

## [12.6.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.5.1...xcm-router-v12.6.0) (2026-02-05)


### Features

* **sdk-core:** Add support for external signer in builder 🪄 ([1f4ddea](https://github.com/paraspell/xcm-tools/commit/1f4ddea3558004451ac60e4f589ca98a48443a57))
* **xcm-router:** Add alias field to assets ([f7cc703](https://github.com/paraspell/xcm-tools/commit/f7cc7037f7995afce05eb503bc19c8c23a9450a0))


### Continuous Integration

* Update assets map 📋 ([7db0393](https://github.com/paraspell/xcm-tools/commit/7db0393b887af58bb7ceff9213f31cfc286d9b94))

## [12.5.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.5.0...xcm-router-v12.5.1) (2026-01-30)


### Build System

* Perform a monthly check 🪄 ([0da5837](https://github.com/paraspell/xcm-tools/commit/0da5837c2b424274bf4dfa53afa6dfde5c7e6be6))

## [12.5.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.4.0...xcm-router-v12.5.0) (2026-01-30)


### Features

* **xcm-router:** Add missing AssetHub dexes ([b16264f](https://github.com/paraspell/xcm-tools/commit/b16264f9ee82db44d5809a8783595350cb044b84))
* **xcm-router:** Allow single element aray in exchange() ([e722b57](https://github.com/paraspell/xcm-tools/commit/e722b57364a85d26fdeef45299a6fb930963a720))


### Bug Fixes

* **xcm-router:** Use TAmount type for amount 🔧 ([5978673](https://github.com/paraspell/xcm-tools/commit/5978673a5c700a4f43b76d9db400e7c683a62acd))

## [12.4.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.3.0...xcm-router-v12.4.0) (2026-01-22)


### Bug Fixes

* Add logos that change based on mode ☀️🌑 ([fb3dedf](https://github.com/paraspell/xcm-tools/commit/fb3dedf4683453942c8d07e0744e15d78e71cdc0))
* Update LICENSES and Sponsor logos ([2e3a881](https://github.com/paraspell/xcm-tools/commit/2e3a881a3d843101bdaf93db945e0a2bb48a7cf3))


### Documentation

* Update readmes to be up to date ([864f206](https://github.com/paraspell/xcm-tools/commit/864f206106c545fbbd68d292139ab3224e474bb2))

## [12.3.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.2.2...xcm-router-v12.3.0) (2026-01-19)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.2.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.2.1...xcm-router-v12.2.2) (2026-01-13)


### Continuous Integration

* Update assets map 📋 ([96d2a70](https://github.com/paraspell/xcm-tools/commit/96d2a70e0c075b261ecd7c32c6256471fd88dbe9))

## [12.2.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.2.0...xcm-router-v12.2.1) (2026-01-08)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.1.2...xcm-router-v12.2.0) (2026-01-07)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.1.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.1.1...xcm-router-v12.1.2) (2026-01-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.1.0...xcm-router-v12.1.1) (2025-12-30)


### Build System

* Perform a monthly maintenance check ⚙️ ([87d1246](https://github.com/paraspell/xcm-tools/commit/87d1246a107ccecb97f7106fc16948a1078d6de6))

## [12.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.6...xcm-router-v12.1.0) (2025-12-25)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.0.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.5...xcm-router-v12.0.6) (2025-12-24)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.0.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.4...xcm-router-v12.0.5) (2025-12-23)


### Bug Fixes

* Update documentation ([019c185](https://github.com/paraspell/xcm-tools/commit/019c185c2bc327f76fb73f7af7bfc802447e7fff))

## [12.0.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.3...xcm-router-v12.0.4) (2025-12-22)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.0.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.2...xcm-router-v12.0.3) (2025-12-19)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.0.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.1...xcm-router-v12.0.2) (2025-12-18)


### Documentation

* Comprehensively refresh documentation ([a643836](https://github.com/paraspell/xcm-tools/commit/a643836916961d5765ffc240a3e200ddf8832f1b))

## [12.0.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v12.0.0...xcm-router-v12.0.1) (2025-12-17)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [12.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.9...xcm-router-v12.0.0) (2025-12-12)


### ⚠ BREAKING CHANGES

* **sdk-core:** Merge assets into one array 🧹
* Migrate packages & visualizer-be to ESM only 🪄
* **sdk-core:** Remove foreign & native balance methods 🧹
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹

### Features

* **sdk-core:** Merge assets into one array 🧹 ([b7ce50b](https://github.com/paraspell/xcm-tools/commit/b7ce50bc3e29f7b6b0c23ab1aec6f3f714117ef6))
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹 ([a997907](https://github.com/paraspell/xcm-tools/commit/a997907f4356dc121d633f9bf183ce3d2b392fad))
* **sdk-core:** Remove foreign & native balance methods 🧹 ([5b34577](https://github.com/paraspell/xcm-tools/commit/5b34577e361504a52dde974b356cd1ef1032c550))


### Code Refactoring

* Overhaul error classes ✨ ([eaa27ea](https://github.com/paraspell/xcm-tools/commit/eaa27ea8a16238874830452f80932d185b488dc4))


### Build System

* Migrate packages & visualizer-be to ESM only 🪄 ([2afa5a9](https://github.com/paraspell/xcm-tools/commit/2afa5a94f81adcf3b00c14bb351de6c4c58df16c))

## [11.14.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.8...xcm-router-v11.14.9) (2025-12-09)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.14.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.7...xcm-router-v11.14.8) (2025-12-02)


### Continuous Integration

* Update assets map 📋 ([e18dbf0](https://github.com/paraspell/xcm-tools/commit/e18dbf032f623b81b05039c4becdd1c33c65bcb5))

## [11.14.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.6...xcm-router-v11.14.7) (2025-11-29)


### Code Refactoring

* Improve transfers to Ethereum ✨ ([303f0a2](https://github.com/paraspell/xcm-tools/commit/303f0a2c233bdeb3f8b571766c98576b4c1c1ae3))


### Build System

* Perform a monthly maintenance check 🔧 ([1d7a4c3](https://github.com/paraspell/xcm-tools/commit/1d7a4c37cbcf94438b29a1c6e2be2874fc49f7db))


### Continuous Integration

* Update assets map 📋 ([f6a85eb](https://github.com/paraspell/xcm-tools/commit/f6a85eb363ec455bf83f9c278565abee72eac73c))

## [11.14.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.5...xcm-router-v11.14.6) (2025-11-26)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.14.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.4...xcm-router-v11.14.5) (2025-11-25)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.14.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.3...xcm-router-v11.14.4) (2025-11-21)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.14.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.2...xcm-router-v11.14.3) (2025-11-19)


### Bug Fixes

* Fix router moonbeam transfers & SDK acala balance 🔧 ([baaf2b8](https://github.com/paraspell/xcm-tools/commit/baaf2b8cbd3c7bb13c70ac5d32950e31d0c28994))
* **xcm-router:** Fix AcalaDex balance validation in getXcmFees 🔧 ([#1470](https://github.com/paraspell/xcm-tools/issues/1470)) ([0aaf854](https://github.com/paraspell/xcm-tools/commit/0aaf854a9fd5ae890284294dafad2e58e51416ee))

## [11.14.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.1...xcm-router-v11.14.2) (2025-11-14)


### Code Refactoring

* **sdk-core:** Refactor duplicate destChain resolution & refactor relayToPara overrides 🧹 ([239593a](https://github.com/paraspell/xcm-tools/commit/239593a913b428ce8810332e988d9a36d00eaf19))


### Continuous Integration

* Update assets map 📋 ([94e8b3f](https://github.com/paraspell/xcm-tools/commit/94e8b3f5198761531d41008a35c9133e0087f581))

## [11.14.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.14.0...xcm-router-v11.14.1) (2025-11-13)


### Bug Fixes

* **sdk-core:** Update typeAndThen calls to use forwardedXcms for fee calculation ⚙️ ([5303a08](https://github.com/paraspell/xcm-tools/commit/5303a08d47863b03080f6b526548701d54a4d495))
* **sdk:** Fix e2e errors 🔧 ([4619da8](https://github.com/paraspell/xcm-tools/commit/4619da83cf5fdc7ea384b3d6b2decd1d8146f88c))

## [11.14.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.13.0...xcm-router-v11.14.0) (2025-11-12)


### Bug Fixes

* Update Assets & Add e2e disabled chains filtering ✨ ([465bdac](https://github.com/paraspell/xcm-tools/commit/465bdaccaf2adff5531743786df98af01cefb359))

## [11.13.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.15...xcm-router-v11.13.0) (2025-11-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.15](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.14...xcm-router-v11.12.15) (2025-11-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.14](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.13...xcm-router-v11.12.14) (2025-11-05)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.13](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.12...xcm-router-v11.12.13) (2025-11-04)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.12](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.11...xcm-router-v11.12.12) (2025-11-04)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.11](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.10...xcm-router-v11.12.11) (2025-11-04)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.10](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.9...xcm-router-v11.12.10) (2025-11-03)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.8...xcm-router-v11.12.9) (2025-10-31)


### Build System

* Perform a monthly maintenance check ⚙️ ([65d72b0](https://github.com/paraspell/xcm-tools/commit/65d72b032251ba023ff5340fce8d737bb884968a))

## [11.12.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.7...xcm-router-v11.12.8) (2025-10-31)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.6...xcm-router-v11.12.7) (2025-10-30)


### Bug Fixes

* **sdk-core:** Fix Acala & Bifrost minting logic 🔧 ([0189bfa](https://github.com/paraspell/xcm-tools/commit/0189bfaa9c3b2c8447755e2b8220803f98338012))

## [11.12.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.5...xcm-router-v11.12.6) (2025-10-30)


### Continuous Integration

* Update assets map 📋 ([6119da8](https://github.com/paraspell/xcm-tools/commit/6119da814dbb16d14e3221bda1e0be76a8f8c010))

## [11.12.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.4...xcm-router-v11.12.5) (2025-10-28)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.3...xcm-router-v11.12.4) (2025-10-28)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.2...xcm-router-v11.12.3) (2025-10-27)


### Tests

* **xcm-router:** Update unit tests 🛠️ ([7921f13](https://github.com/paraspell/xcm-tools/commit/7921f132b01fa843c16b1340b83c13c26e24a042))


### Continuous Integration

* Update assets map 📋 ([55cd350](https://github.com/paraspell/xcm-tools/commit/55cd3506b7e5492cf95eed1dcd71338f22d3b490))

## [11.12.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.1...xcm-router-v11.12.2) (2025-10-22)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.12.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.12.0...xcm-router-v11.12.1) (2025-10-21)


### Bug Fixes

* **xcm-router:** Fix HydrationDex conversion to native bigint 🛠️ ([ef7efb6](https://github.com/paraspell/xcm-tools/commit/ef7efb66bf7e5127926b1c27e17cadc3642a7bec))

## [11.12.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.11.0...xcm-router-v11.12.0) (2025-10-21)


### Features

* **xcm-router:** Add dryRun function to RouterBuilder 🪄 ([1f14dc9](https://github.com/paraspell/xcm-tools/commit/1f14dc94cb40edce7ade9faf157ddcf6cdbd5925))
* **xcm-router:** Add getMinTransferableAmount to RouterBuilder 🪄 ([845a2bf](https://github.com/paraspell/xcm-tools/commit/845a2bf00d683cd73923a023b1da1a0e1130c145))
* **xcm-router:** Add transferable amount for router ✨ ([575e3d2](https://github.com/paraspell/xcm-tools/commit/575e3d2b858c1ec422d64cb11c3d0a03cf1b7ebb))


### Code Refactoring

* **xcm-router:** Use native bigint instead of bignumber.js 📦 ([e0d227e](https://github.com/paraspell/xcm-tools/commit/e0d227e3ad0d59578fccf494bd0598c6e2d39b51))


### Tests

* **xcm-router:** Add getMinTransferable unit tests 🧪 ([bf1428c](https://github.com/paraspell/xcm-tools/commit/bf1428c57311aeee52a9f68e8232f431c1efddba))


### Continuous Integration

* Update assets map 📋 ([d591a28](https://github.com/paraspell/xcm-tools/commit/d591a28841a92109f7162c32cfa627f3d6a6b86f))

## [11.11.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.10.0...xcm-router-v11.11.0) (2025-10-14)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.10.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.9.3...xcm-router-v11.10.0) (2025-10-13)


### Features

* **xcm-router:** Add support for apiOverrides ✨ ([12ac6b8](https://github.com/paraspell/xcm-tools/commit/12ac6b8cdea3479fc486535036bb68253eb09238))

## [11.9.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.9.2...xcm-router-v11.9.3) (2025-10-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.9.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.9.1...xcm-router-v11.9.2) (2025-10-10)


### Bug Fixes

* **sdk:** Add PAPI support for legacy chains 🔧 ([5388409](https://github.com/paraspell/xcm-tools/commit/538840978eb132b36ba78e93c19927d553781d11))


### Continuous Integration

* Update assets map 📋 ([6d3fd87](https://github.com/paraspell/xcm-tools/commit/6d3fd8758cd5b8f20b8b4bebe44d0fbfca404627))

## [11.9.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.9.0...xcm-router-v11.9.1) (2025-10-09)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.9.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.6...xcm-router-v11.9.0) (2025-10-08)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.8.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.5...xcm-router-v11.8.6) (2025-10-06)


### Bug Fixes

* Perform a monthly check ⚙️ ([e5fba54](https://github.com/paraspell/xcm-tools/commit/e5fba54c4b724b716c20f26ae92e7a0f8d9b0524))


### Continuous Integration

* Update assets map 📋 ([aee28f6](https://github.com/paraspell/xcm-tools/commit/aee28f6104e17f29975b396175a2f3fc637d46b6))

## [11.8.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.4...xcm-router-v11.8.5) (2025-09-26)


### Continuous Integration

* Update assets map 📋 ([2e3c184](https://github.com/paraspell/xcm-tools/commit/2e3c184dc665a658f564113e091fb1db54fc441e))

## [11.8.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.3...xcm-router-v11.8.4) (2025-09-24)


### Bug Fixes

* **sdk-core:** Fix BridgeHub fees 💰 ([e9c4d87](https://github.com/paraspell/xcm-tools/commit/e9c4d87b750b5c1ce506e49ef78d35c09a29ad35))

## [11.8.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.2...xcm-router-v11.8.3) (2025-09-24)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.8.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.1...xcm-router-v11.8.2) (2025-09-22)


### Bug Fixes

* Fix reverse tx creation 🔧 ([778e210](https://github.com/paraspell/xcm-tools/commit/778e2102b46ffdcff62a0f45aba8b94414d8e101))


### Continuous Integration

* Update assets map 📋 ([36eb2de](https://github.com/paraspell/xcm-tools/commit/36eb2deaed633200d16dadd7fa32277eca68de36))

## [11.8.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.8.0...xcm-router-v11.8.1) (2025-09-19)


### Bug Fixes

* Add dynamic bypass amount calculations ⚙️ ([21369d1](https://github.com/paraspell/xcm-tools/commit/21369d19870140327f08f74c83dc41dde6c0d23d))

## [11.8.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.7.2...xcm-router-v11.8.0) (2025-09-19)


### Bug Fixes

* **xcm-router:** Fix router getXcmFee edge case ⚙️ ([3c52c66](https://github.com/paraspell/xcm-tools/commit/3c52c66840226c367e6ef374c288040a2c08839a))


### Continuous Integration

* Update assets map 📋 ([2147bce](https://github.com/paraspell/xcm-tools/commit/2147bce8ef94a931141b07ecc70cf728989a0250))

## [11.7.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.7.1...xcm-router-v11.7.2) (2025-09-17)


### Bug Fixes

* **sdk-core:** Fix router fee bypass ⚙️ ([955f450](https://github.com/paraspell/xcm-tools/commit/955f450bfc49257edf26a289a5c94fbed654da5c))

## [11.7.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.7.0...xcm-router-v11.7.1) (2025-09-17)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.7.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.6.1...xcm-router-v11.7.0) (2025-09-16)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.6.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.6.0...xcm-router-v11.6.1) (2025-09-16)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.6.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.5.1...xcm-router-v11.6.0) (2025-09-15)


### Build System

* Update PAPI version 📦 ([61fc210](https://github.com/paraspell/xcm-tools/commit/61fc210568e1d4f1dff51aad1c6400435892bda7))

## [11.5.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.5.0...xcm-router-v11.5.1) (2025-09-12)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.5.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.4.2...xcm-router-v11.5.0) (2025-09-12)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.4.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.4.1...xcm-router-v11.4.2) (2025-09-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.4.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.4.0...xcm-router-v11.4.1) (2025-09-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.4.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.3.2...xcm-router-v11.4.0) (2025-09-10)


### Features

* Add dry run preview 🪄 ([101f25d](https://github.com/paraspell/xcm-tools/commit/101f25da6a4f4fcce9435a948ddeae7b0631cdc5))

## [11.3.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.3.1...xcm-router-v11.3.2) (2025-09-08)


### Continuous Integration

* Update assets map 📋 ([5758af9](https://github.com/paraspell/xcm-tools/commit/5758af9a8f626edc23eef1cfa7bfb1cd589b4b64))

## [11.3.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.3.0...xcm-router-v11.3.1) (2025-09-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.3.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.2.4...xcm-router-v11.3.0) (2025-09-06)


### Features

* Add full asset info to fee queries 🪄 ([0c56240](https://github.com/paraspell/xcm-tools/commit/0c562408361e1e3d4301799b4a5a140893385451))

## [11.2.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.2.3...xcm-router-v11.2.4) (2025-09-02)


### Bug Fixes

* Refactor location localization & fix bifrost dex issues 🔧 ([0d83ded](https://github.com/paraspell/xcm-tools/commit/0d83ded64dae482ac84986475dd76e4a8f714e82))

## [11.2.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.2.2...xcm-router-v11.2.3) (2025-08-31)


### Bug Fixes

* Perform monthly maintenance check ([8854677](https://github.com/paraspell/xcm-tools/commit/88546775fbb5ab4b95ec1a1dde9f0c92d99a5bb5))

## [11.2.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.2.1...xcm-router-v11.2.2) (2025-08-29)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.2.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.2.0...xcm-router-v11.2.1) (2025-08-29)


### Code Refactoring

* Use dryRun bypass in every func ✨ ([5997993](https://github.com/paraspell/xcm-tools/commit/59979932ced5a3d91ee3873d2b470597eb87e7e8))

## [11.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.1.1...xcm-router-v11.2.0) (2025-08-29)


### Features

* **sdk-core:** Use dryRun root bypass to always show fees 🪄 ([76fee70](https://github.com/paraspell/xcm-tools/commit/76fee703be840203a97eac07d747221c273257ab))


### Continuous Integration

* Update assets map 📋 ([d4c24f8](https://github.com/paraspell/xcm-tools/commit/d4c24f8c950bccbb4dbad13f9ec3d00aeef3eac5))

## [11.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.1.0...xcm-router-v11.1.1) (2025-08-22)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.0.1...xcm-router-v11.1.0) (2025-08-21)


### Bug Fixes

* Add missing locations & fix AcalaDex 🔧 ([4e47cb9](https://github.com/paraspell/xcm-tools/commit/4e47cb962570037986bae6efe713d717e4b5368b))

## [11.0.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v11.0.0...xcm-router-v11.0.1) (2025-08-18)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [11.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.10...xcm-router-v11.0.0) (2025-08-16)


### ⚠ BREAKING CHANGES

* Rename `node` to `chain` 👨‍💻
* Remove multi prefix 🪄

### Features

* Add decimal abstraction feature ✨ ([604ab79](https://github.com/paraspell/xcm-tools/commit/604ab795c219f29b2276e5f0e7b644c26f4a281c))
* Remove multi prefix 🪄 ([2577fd8](https://github.com/paraspell/xcm-tools/commit/2577fd868dca2a06cca452357dc84385910b9c19))
* Rename `node` to `chain` 👨‍💻 ([ec1a66f](https://github.com/paraspell/xcm-tools/commit/ec1a66fc7d6ee3a68f2072516c2fbfd176dbaa14))


### Bug Fixes

* **assets:** Migrate to new Snowbridge asset registry 🪄 ([d36c1b7](https://github.com/paraspell/xcm-tools/commit/d36c1b753836f6cee00b45119e6644c135d442f9))


### Documentation

* Prepare package docs for v11 ([b533e8b](https://github.com/paraspell/xcm-tools/commit/b533e8bc77f523957483ace131f2965f0644b856))

## [10.11.10](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.9...xcm-router-v10.11.10) (2025-08-14)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.8...xcm-router-v10.11.9) (2025-08-13)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.7...xcm-router-v10.11.8) (2025-08-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.6...xcm-router-v10.11.7) (2025-08-08)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.5...xcm-router-v10.11.6) (2025-08-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.4...xcm-router-v10.11.5) (2025-08-05)


### Bug Fixes

* **xcm-router:** Run pnpm format ([d76540a](https://github.com/paraspell/xcm-tools/commit/d76540afd32741d3f8c10124eb1e085f8473b8dc))
* **xcm-router:** Update asset map in XCM Router ([89833a0](https://github.com/paraspell/xcm-tools/commit/89833a0df42f1ebdeef211de93fd1f9be6fd0d48))

## [10.11.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.3...xcm-router-v10.11.4) (2025-08-04)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.2...xcm-router-v10.11.3) (2025-08-03)


### Bug Fixes

* **sdk-core:** Patch transfer_assets to type_and_then 🔧 ([c6718fb](https://github.com/paraspell/xcm-tools/commit/c6718fbf8c963103205ec112b63f5805384b72db))

## [10.11.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.1...xcm-router-v10.11.2) (2025-08-01)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.11.0...xcm-router-v10.11.1) (2025-08-01)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.11.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.11...xcm-router-v10.11.0) (2025-07-31)


### Features

* **sdk-core:** Update chains to XCM v5 🪄 ([738de6d](https://github.com/paraspell/xcm-tools/commit/738de6d32f4d636017ca26e32d8a0009c3ad2c0d))


### Bug Fixes

* **assets:** Remove XCM GAR from assets scripts 🔧 ([5a47369](https://github.com/paraspell/xcm-tools/commit/5a47369cca1d142955cd4bb5412d4d601be0725f))


### Documentation

* Add bug bounty into docs🪲 ([085ad79](https://github.com/paraspell/xcm-tools/commit/085ad799f18edb6c088bfe4271cde3c8d9d87a16))
* Update Router to pnpm for testing guide ([1e7850f](https://github.com/paraspell/xcm-tools/commit/1e7850fd86eb74f0c1e02123cf567138bad9276b))


### Tests

* **sdk:** Add snapshot tests 🧪 ([6e34e92](https://github.com/paraspell/xcm-tools/commit/6e34e920e190e5ae447c964ac905ee546f83b9f9))


### Build System

* Perform a monthly maintenance check 🧹 ([6a5d4ab](https://github.com/paraspell/xcm-tools/commit/6a5d4ab8838d70ed81582fb3e7abcc54a400ae77))

## [10.10.11](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.10...xcm-router-v10.10.11) (2025-07-22)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.10.10](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.9...xcm-router-v10.10.10) (2025-07-22)


### Documentation

* Add contact options ([0709bb2](https://github.com/paraspell/xcm-tools/commit/0709bb26210a3c97b913e7518eba01f400a10cd8))

## [10.10.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.8...xcm-router-v10.10.9) (2025-07-17)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.10.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.7...xcm-router-v10.10.8) (2025-07-16)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.10.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.6...xcm-router-v10.10.7) (2025-07-14)


### Bug Fixes

* **sdk-core:** Fix execute swap transfer amountOut 🔧 ([2db8414](https://github.com/paraspell/xcm-tools/commit/2db8414f5de18a7a04ef9ac679fc8caad9d6ce6c))

## [10.10.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.5...xcm-router-v10.10.6) (2025-07-12)


### Bug Fixes

* Fix execute swaps for origins without XcmPaymentApi 🔧 ([70b9726](https://github.com/paraspell/xcm-tools/commit/70b97266f1e41623a89c621f5bafdb7f6d69f494))


### Continuous Integration

* Fix assets update script 🔧 ([c16b50e](https://github.com/paraspell/xcm-tools/commit/c16b50e66d13d78503c78d9181f3c190308d9779))

## [10.10.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.4...xcm-router-v10.10.5) (2025-07-11)


### Continuous Integration

* Add assets update Github action ✨ ([be9952a](https://github.com/paraspell/xcm-tools/commit/be9952a394840c883ad4faba487f2545bcf25756))

## [10.10.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.3...xcm-router-v10.10.4) (2025-07-10)


### Bug Fixes

* Update assets maps 📋 ([49613c0](https://github.com/paraspell/xcm-tools/commit/49613c0065d05904261cffd75a05a6ac4ec274f3))

## [10.10.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.2...xcm-router-v10.10.3) (2025-07-08)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.10.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.1...xcm-router-v10.10.2) (2025-07-08)


### Bug Fixes

* **xcm-router:** Fix fee query currencies 🔧 ([a09ccf8](https://github.com/paraspell/xcm-tools/commit/a09ccf809fe0079b107dfc27c032a1e0eadffc87))

## [10.10.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.10.0...xcm-router-v10.10.1) (2025-07-04)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.10.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.9.0...xcm-router-v10.10.0) (2025-07-04)


### Features

* Add testnets support 🧪 ✨ ([6a9f19e](https://github.com/paraspell/xcm-tools/commit/6a9f19ed05e937d097f9e3846016f6e773e27a7e))

## [10.9.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.8.3...xcm-router-v10.9.0) (2025-07-03)


### Features

* **sdk-core:** Add Jamton parachain 🕺✨ ([e7bd8e6](https://github.com/paraspell/xcm-tools/commit/e7bd8e69f5798e4e363a1a95b4be80fa9c8c6124))
* **xcm-router:** Add support for 1-click transfer -&gt; swaps 🪄✨ ([32925d0](https://github.com/paraspell/xcm-tools/commit/32925d04d4833ec6deb67491b1855b89a6d8f9be))


### Documentation

* Mention one click cross-chain swaps ([f037f2e](https://github.com/paraspell/xcm-tools/commit/f037f2e67d8c385d083deb03b81d7015375b6c1b))

## [10.8.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.8.2...xcm-router-v10.8.3) (2025-07-01)


### Bug Fixes

* Fix PJS package compile error 🛠️ ([70d1d8b](https://github.com/paraspell/xcm-tools/commit/70d1d8b7c919babcdfb1530642bb81556727aa6e))

## [10.8.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.8.1...xcm-router-v10.8.2) (2025-06-30)


### Build System

* Perform a monthly maintenance check ✨ ([9ac0349](https://github.com/paraspell/xcm-tools/commit/9ac0349d2a8e02f850588a434ffaf8d7065da128))

## [10.8.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.8.0...xcm-router-v10.8.1) (2025-06-28)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.8.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.7.2...xcm-router-v10.8.0) (2025-06-20)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.7.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.7.1...xcm-router-v10.7.2) (2025-06-20)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.7.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.7.0...xcm-router-v10.7.1) (2025-06-19)


### Build System

* **xcm-router:** Update Hydration SDK 📦 ([c7a9a30](https://github.com/paraspell/xcm-tools/commit/c7a9a306737109f23f35a4bb41ef50e97e701f22))

## [10.7.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.6.0...xcm-router-v10.7.0) (2025-06-19)


### Features

* **sdk-core:** Add execute transfers for Hydration ✨ ([d1e741a](https://github.com/paraspell/xcm-tools/commit/d1e741a8f77691c26c678d6f2178e31faf38202b))

## [10.6.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.5.2...xcm-router-v10.6.0) (2025-06-18)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.5.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.5.1...xcm-router-v10.5.2) (2025-06-13)


### Bug Fixes

* **xcm-router:** Fix getSwapFee function 🔧 ([4a45aec](https://github.com/paraspell/xcm-tools/commit/4a45aec4b3fdd76ed94a25fedb975d1067747c64))

## [10.5.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.5.0...xcm-router-v10.5.1) (2025-06-13)


### Bug Fixes

* **sdk:** Prefer to use XcmPaymentApi for fee calculation ✨ ([8421510](https://github.com/paraspell/xcm-tools/commit/84215108db522624d70aabc1c88036808f971b05))

## [10.5.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.10...xcm-router-v10.5.0) (2025-06-12)


### Features

* **assets:** Add supported destinations query 🪄 ([dfebfee](https://github.com/paraspell/xcm-tools/commit/dfebfeea6683ce54bed489ebbf669916170cbb12))

## [10.4.10](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.9...xcm-router-v10.4.10) (2025-06-12)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.8...xcm-router-v10.4.9) (2025-06-11)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.7...xcm-router-v10.4.8) (2025-06-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.6...xcm-router-v10.4.7) (2025-06-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.5...xcm-router-v10.4.6) (2025-06-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.4...xcm-router-v10.4.5) (2025-06-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.3...xcm-router-v10.4.4) (2025-06-09)


### Bug Fixes

* Improve XCM version handling & Update calls to V4 🔧 ([7e5e356](https://github.com/paraspell/xcm-tools/commit/7e5e3565b0e94a7f88fa48f0209f786276bed829))

## [10.4.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.2...xcm-router-v10.4.3) (2025-06-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.1...xcm-router-v10.4.2) (2025-06-05)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.4.0...xcm-router-v10.4.1) (2025-06-05)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.4.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.3.1...xcm-router-v10.4.0) (2025-06-04)


### Features

* **sdk-core:** Add para -&gt; AH autoswap transfer ✨ ([fdf6ec6](https://github.com/paraspell/xcm-tools/commit/fdf6ec6517c948510d279b1b0638eea15025a5d1))

## [10.3.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.3.0...xcm-router-v10.3.1) (2025-05-30)


### Code Refactoring

* Perform a monthly maintenance check ✨📆 ([bcfe0bd](https://github.com/paraspell/xcm-tools/commit/bcfe0bdeb645ebe3048b354cb4f242e9df0b02cf))
* **xcm-router:** Rewrite AssetHub DEX to PAPI 🛠️ ([8077a2c](https://github.com/paraspell/xcm-tools/commit/8077a2c3e54d9cc8b0f86c83d2f997bf46050df4))

## [10.3.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.2.0...xcm-router-v10.3.0) (2025-05-29)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.7...xcm-router-v10.2.0) (2025-05-28)


### Features

* **xcm-router:** Add support for ethereum destination ✨ ([06afba5](https://github.com/paraspell/xcm-tools/commit/06afba56015336ca193d9f1df570403711e9c8ec))

## [10.1.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.6...xcm-router-v10.1.7) (2025-05-28)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.5...xcm-router-v10.1.6) (2025-05-28)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.4...xcm-router-v10.1.5) (2025-05-27)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.3...xcm-router-v10.1.4) (2025-05-27)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.2...xcm-router-v10.1.3) (2025-05-27)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.1...xcm-router-v10.1.2) (2025-05-27)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.1.0...xcm-router-v10.1.1) (2025-05-26)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.0.2...xcm-router-v10.1.0) (2025-05-26)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [10.0.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.0.1...xcm-router-v10.0.2) (2025-05-23)


### Bug Fixes

* Use custom errors instead of generic errors to prevent HTTP 500 🔧 ([1e192da](https://github.com/paraspell/xcm-tools/commit/1e192da24e472997cb7b96901f8f2c7507a90630))

## [10.0.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v10.0.0...xcm-router-v10.0.1) (2025-05-22)


### Bug Fixes

* **sdk-core:** Use conversion fee if fee asset specified 🔧 ([01921b1](https://github.com/paraspell/xcm-tools/commit/01921b13c1f75761505a55a4579b45047f57503f))

## [10.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.2.2...xcm-router-v10.0.0) (2025-05-21)


### ⚠ BREAKING CHANGES

* **sdk-core:** Refactor transfer / fee helper functions 👷

### Code Refactoring

* **sdk-core:** Refactor transfer / fee helper functions 👷 ([1b33cb7](https://github.com/paraspell/xcm-tools/commit/1b33cb704fdca2b7c80d53384210761d3a85a76a))

## [9.2.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.2.1...xcm-router-v9.2.2) (2025-05-20)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [9.2.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.2.0...xcm-router-v9.2.1) (2025-05-19)


### Bug Fixes

* **xcm-api:** Fix XCM API Router endpoints 🛠️ ([aa52d08](https://github.com/paraspell/xcm-tools/commit/aa52d08f29a525ae92a9ce9aa8d3b615ce14c1f6))

## [9.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.1.2...xcm-router-v9.2.0) (2025-05-17)


### Features

* **xcm-router:** Add router XCM fees query 🪄 ([4b31830](https://github.com/paraspell/xcm-tools/commit/4b31830bbd36d91f49ca49101629185f529cc096))

## [9.1.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.1.1...xcm-router-v9.1.2) (2025-05-16)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [9.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.1.0...xcm-router-v9.1.1) (2025-05-16)


### Bug Fixes

* **xcm-router:** Fix exchange assets export 🪲 ([d5d0e9b](https://github.com/paraspell/xcm-tools/commit/d5d0e9b02c8fe48c6f7d1b7fa5a888a04e56fe27))

## [9.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.0.0...xcm-router-v9.1.0) (2025-05-15)


### Features

* **xcm-router:** Add asset pairs checks & expose function ✨ ([8c0d6a3](https://github.com/paraspell/xcm-tools/commit/8c0d6a3767cd54bdfed5b7a4905876fcd0bae22e))


### Miscellaneous Chores

* Fix router docs ([8f73a7e](https://github.com/paraspell/xcm-tools/commit/8f73a7ec432e1c1a38f2e5bc461aa35b20ebe2b8))
* **main:** release main libraries ([7d1a8bd](https://github.com/paraspell/xcm-tools/commit/7d1a8bd18709af151783235794ea63efc6acfe89))
* Update router docs ([d1cf3d7](https://github.com/paraspell/xcm-tools/commit/d1cf3d74a6e344ea55dbaa61df0cedadca2b351f))

## [9.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v9.0.0...xcm-router-v9.0.0) (2025-05-14)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [9.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.16.0...xcm-router-v9.0.0) (2025-05-13)


### ⚠ BREAKING CHANGES

* **xcm-router:** Refactor XCM Router to use PAPI ✨

### Features

* **xcm-router:** Refactor XCM Router to use PAPI ✨ ([7ca577f](https://github.com/paraspell/xcm-tools/commit/7ca577f3ae307e349a1a7b6c8901f232f59ab1fe))


### Miscellaneous Chores

* Update docs Router &gt; PAPI migration ([d4e04b0](https://github.com/paraspell/xcm-tools/commit/d4e04b0023b2725c1247ef40e5fa5fa4356f0b1a))

## [8.16.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.15.2...xcm-router-v8.16.0) (2025-05-12)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.15.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.15.1...xcm-router-v8.15.2) (2025-05-09)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.15.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.15.0...xcm-router-v8.15.1) (2025-05-09)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.15.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.14.0...xcm-router-v8.15.0) (2025-05-07)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.14.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.13.2...xcm-router-v8.14.0) (2025-05-07)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.13.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.13.1...xcm-router-v8.13.2) (2025-05-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.13.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.13.0...xcm-router-v8.13.1) (2025-05-05)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.13.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.12.1...xcm-router-v8.13.0) (2025-05-05)


### Features

* Improve dryRun function to check destination ✨ ([8c78c8c](https://github.com/paraspell/xcm-tools/commit/8c78c8c922d8b2b53b8979d0951586e81fc48ce3))

## [8.12.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.12.0...xcm-router-v8.12.1) (2025-05-01)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.12.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.11.1...xcm-router-v8.12.0) (2025-04-30)


### Features

* **sdk-core:** Add XCM fee queries ✨ ([1bcca3f](https://github.com/paraspell/xcm-tools/commit/1bcca3f45d45c47714a1ffb20d32c83486df2179))


### Miscellaneous Chores

* Perform monthly maintenance check ✨ ([2922557](https://github.com/paraspell/xcm-tools/commit/292255751429cb59dc5086b3f4dd93b4b4ee8f21))

## [8.11.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.11.0...xcm-router-v8.11.1) (2025-04-29)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.11.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.10.0...xcm-router-v8.11.0) (2025-04-22)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.10.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.10...xcm-router-v8.10.0) (2025-04-17)


### Bug Fixes

* **xcm-router:** Fix amountIn & BifrostDex decimal error 🛠️ ([bb44edb](https://github.com/paraspell/xcm-tools/commit/bb44edb587d3e34efdcd1654b3788bb2e6e5a2be))

## [8.9.10](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.9...xcm-router-v8.9.10) (2025-04-15)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.9](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.8...xcm-router-v8.9.9) (2025-04-14)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.8](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.7...xcm-router-v8.9.8) (2025-04-10)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.7](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.6...xcm-router-v8.9.7) (2025-04-09)


### Miscellaneous Chores

* **xcm-router:** Update batch to batchAll ([9944b69](https://github.com/paraspell/xcm-tools/commit/9944b698c8f45a0043051bf5cb1e89541a777ebf))

## [8.9.6](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.5...xcm-router-v8.9.6) (2025-04-07)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.5](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.4...xcm-router-v8.9.5) (2025-04-07)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.4](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.3...xcm-router-v8.9.4) (2025-04-06)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.2...xcm-router-v8.9.3) (2025-04-01)


### Miscellaneous Chores

* Add unit test for native currency ([8e0e6dd](https://github.com/paraspell/xcm-tools/commit/8e0e6ddd44e5c8020ad873ce5823d0b5af2236c2))
* Fix formatting ([8e0e6dd](https://github.com/paraspell/xcm-tools/commit/8e0e6ddd44e5c8020ad873ce5823d0b5af2236c2))
* Update Hydration native asset config ([8e0e6dd](https://github.com/paraspell/xcm-tools/commit/8e0e6ddd44e5c8020ad873ce5823d0b5af2236c2))

## [8.9.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.1...xcm-router-v8.9.2) (2025-03-27)


### Miscellaneous Chores

* Perform a monthly check 🪄 ([d0e49e1](https://github.com/paraspell/xcm-tools/commit/d0e49e1d808e81e3179ff64a714f89559b46c6f8))
* Perform a monthly check 🪄 ([baa54a1](https://github.com/paraspell/xcm-tools/commit/baa54a1e37ea1324643005c813983fe5ef86dbf8))

## [8.9.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.9.0...xcm-router-v8.9.1) (2025-03-24)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.9.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.8.0...xcm-router-v8.9.0) (2025-03-18)


### Features

* **sdk-core:** Add support for additional &lt;&gt;Polimec transfers 🪄 ([600e0e6](https://github.com/paraspell/xcm-tools/commit/600e0e6935bcac72d98b92b0c68b2a92669934e4))


### Code Refactoring

* Change multi-location type ✨ ([997e605](https://github.com/paraspell/xcm-tools/commit/997e605a1f5816ac44f4a18ee90859a677c55141))
* Create separate packages for assets and common code ✨ ([d1ed352](https://github.com/paraspell/xcm-tools/commit/d1ed3523e86219916e810fffa06e53b2a3ef96ea))
* Create separate packages for assets and common code e ✨ ([371b3ec](https://github.com/paraspell/xcm-tools/commit/371b3ec72558e2177c6d7129871820ad50a02a4e))

## [8.8.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.7.1...xcm-router-v8.8.0) (2025-03-13)


### Features

* **xcm-router:** Add support for precise exchange auto-select ✨ ([ee018a3](https://github.com/paraspell/xcm-tools/commit/ee018a38f72cba5b8e20b4f7d537a6ad4027f92a))
* **xcm-router:** Add support for precise exchange auto-select ✨ ([18d65d8](https://github.com/paraspell/xcm-tools/commit/18d65d8dead2ef68c71e956a41ea0b1dcca3993b))

## [8.7.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.7.0...xcm-router-v8.7.1) (2025-03-13)


### Miscellaneous Chores

* **xcm-router:** Synchronize main versions

## [8.7.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.6.2...xcm-router-v8.7.0) (2025-03-12)


### Features

* **sdk-core:** Add support for PolkadotXCM execute transfers ✨ ([7387c96](https://github.com/paraspell/xcm-tools/commit/7387c96ab45dbc4e20cfa8254f808c5d621504b7))
* **sdk-core:** Add support for PolkadotXCM execute transfers ✨ ([3fee6ac](https://github.com/paraspell/xcm-tools/commit/3fee6ac6f45808758ebcbf1fedddbd3e825bcbd2))

## [8.6.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v8.6.1...xcm-router-v8.6.2) (2025-03-11)


### Code Refactoring

* **sdk-core:** Refactor override currency logic 🔧 ([6f4f636](https://github.com/paraspell/xcm-tools/commit/6f4f63685402907efb18b6346ce4c189773d219f))
* **sdk-core:** Refactor override currency logic 🔧 ([905e9c5](https://github.com/paraspell/xcm-tools/commit/905e9c5355fd7e0f1e8defbef34d4247e6b39f9d))

## [8.6.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.3.0...xcm-router-v8.6.1) (2025-03-10)


### Build System

* Add sort-imports ESlint rule ✨ ([d9bd402](https://github.com/paraspell/xcm-tools/commit/d9bd4024ba87f6c8fedad012100ea76fdf7658c8))

## [2.3.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.2.3...xcm-router-v2.3.0) (2025-02-28)


### Features

* **xcm-router:** Add getBestAmountOut function to builder 🪄 ([8e0e46e](https://github.com/paraspell/xcm-tools/commit/8e0e46e9d16b1fae7b53df5266519034598ffd9b))
* **xcm-router:** Add support for AssetHub DEX ✨ ([274ad41](https://github.com/paraspell/xcm-tools/commit/274ad41d8e7f70f327d2918a8d2fd0aca5374101))


### Miscellaneous Chores

* Perform monthly check 🔧 ([fdcb194](https://github.com/paraspell/xcm-tools/commit/fdcb194681947b4e92ff8b34ebd7b3c84e6d0048))

## [2.2.3](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.2.2...xcm-router-v2.2.3) (2025-02-25)


### Bug Fixes

* Remove ahAddress field in favor of senderAddress & Router fixes 🔧 ([9c2680a](https://github.com/paraspell/xcm-tools/commit/9c2680afe64caec8b7e91b2e1a584cf8e527eb8e))
* **sdk-core:** Add complete multi-locations for AH assets ([8d5e2ce](https://github.com/paraspell/xcm-tools/commit/8d5e2ce855f9becd5afb446d88e36111ec8bf47f))


### Build System

* **xcm-router:** Update Bifrost DEX SDK 📦 ([fe85f27](https://github.com/paraspell/xcm-tools/commit/fe85f273c6371c27a97e86c57d59b8913f5bff68))

## [2.2.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.2.1...xcm-router-v2.2.2) (2025-02-19)


### Bug Fixes

* **sdk-core:** Add multi-locations to native assets ([8e40da1](https://github.com/paraspell/xcm-tools/commit/8e40da1450722e37de7cf0365a806e424b58c453))

## [2.2.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.2.0...xcm-router-v2.2.1) (2025-02-13)


### Bug Fixes

* **xcm-router:** Update Acala SDK to latest version 📦 ([011fb29](https://github.com/paraspell/xcm-tools/commit/011fb2931fd9de98acc40706a1e2a0eb9b07be27))


### Miscellaneous Chores

* **xcm-router:** Update README.md ([879f672](https://github.com/paraspell/xcm-tools/commit/879f6725dd7e360e1faa94e7bb793a491ef77d33))

## [2.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.1.0...xcm-router-v2.2.0) (2025-02-10)


### Features

* **xcm-router:** Remove Snowbridge support 🔧 ([cb5e5f3](https://github.com/paraspell/xcm-tools/commit/cb5e5f3737f607aa734e551279f53cf34d735915))


### Bug Fixes

* **sdk-pjs:** Fix Snowbridge transfers not working for some wallets 🔧 ([b846b70](https://github.com/paraspell/xcm-tools/commit/b846b708e90675b3e47c3da1b2142a1ef2528f0a))
* **xcm-router:** Modify fee calculations ([9e0f19b](https://github.com/paraspell/xcm-tools/commit/9e0f19bab007b58033dacde352e2529530b380b5))


### Code Refactoring

* **xcm-router:** Enhance XCM Router to use only 2 signatures ✍️ ([f4f1761](https://github.com/paraspell/xcm-tools/commit/f4f17614a2842af69b4b8ef0480f3df531ce9eed))
* **xcm-router:** Improve asset selection and validation 🪄 ([138f633](https://github.com/paraspell/xcm-tools/commit/138f633fbe3e2de851dd70be305e792208350320))
* **xcm-router:** Refactor to use route plan object 🛠️ ([3650a42](https://github.com/paraspell/xcm-tools/commit/3650a4254c9fa8dc442a8b0fe00abfcc91b7d63d))


### Build System

* **xcm-router:** Bump @galacticcouncil/sdk to v5.3.0 📦 ([8830300](https://github.com/paraspell/xcm-tools/commit/8830300d594f14f1780dbf918212e3d88a34ec2d))

## [2.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v2.0.0...xcm-router-v2.1.0) (2025-01-25)


### Features

* **playground:** Improve playground ✨ ([441fa6f](https://github.com/paraspell/xcm-tools/commit/441fa6fb197f2b8f35f34c14fd8f94dcdc15635d))


### Bug Fixes

* Add no-console rule to ESlint configuration ✨ ([d58a744](https://github.com/paraspell/xcm-tools/commit/d58a744c8fb4a892697eed9fca0f5514c7dfb243))
* Enable support for bigint literals ✨ ([0090106](https://github.com/paraspell/xcm-tools/commit/0090106babe2dcecf66d4eaa532d3963a230958b))
* Fix package json warnings 🔧 ([de6ea5d](https://github.com/paraspell/xcm-tools/commit/de6ea5df89513753b7a83e4053121a4b207a97c5))
* Update Rollup TypeScript plugin to official version ⬆ ([20c0f25](https://github.com/paraspell/xcm-tools/commit/20c0f25224a86b859ac1ad043c5cf04febdf743e))


### Miscellaneous Chores

* Perform monthly check 🔧 ([b459bc4](https://github.com/paraspell/xcm-tools/commit/b459bc48044711b02e3ed1bf0ea1d9ddecd32098))


### Code Refactoring

* **xcm-router:** Refactor transfer functions 🔧 ([420db1e](https://github.com/paraspell/xcm-tools/commit/420db1ec3361add1a24764ac0d6a6d6353d31032))


### Tests

* **xcm-router:** Speed up XCM Router tests 🧪 ([e1e2373](https://github.com/paraspell/xcm-tools/commit/e1e2373f6c4b7a515d6af8d805d66bef28b19110))

## [2.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.5.0...xcm-router-v2.0.0) (2024-12-29)


### ⚠ BREAKING CHANGES

* Split SDK into separate packages for PJS and PAPI ✨
* **sdk:** Refactor transfer Builder to explicitly include from, to parameters for relaychains

### Features

* **playground:** Add support for multi-assets to playground 🛝 ([132f475](https://github.com/paraspell/xcm-tools/commit/132f4753e49f89f479cd29043b67917ad9993755))
* **sdk:** Add fail-safe support ✨ ([18b1328](https://github.com/paraspell/xcm-tools/commit/18b1328ba3f079d03adebc67ba2d15634d115055))
* **sdk:** Add support for Moonbeam EVM transfers ✨ ([d30ba8e](https://github.com/paraspell/xcm-tools/commit/d30ba8e941c9f0835b35d9887339e88e9f1986e8))
* **sdk:** Refactor transfer Builder to explicitly include from, to parameters for relaychains ([395b45e](https://github.com/paraspell/xcm-tools/commit/395b45e2d1bfe68c84cea7d19b44e16f2a3b4cd8))
* Split SDK into separate packages for PJS and PAPI ✨ ([ff465e9](https://github.com/paraspell/xcm-tools/commit/ff465e92e57640f525c7d350afec0b9dcf364453))


### Miscellaneous Chores

* Perform monthly maintenance check  👨‍🔧 ([a85c3bd](https://github.com/paraspell/xcm-tools/commit/a85c3bd427b6d1d829155bf32a4524637eb78a1f))
* **xcm-router:** Default to builder pattern ([82b6305](https://github.com/paraspell/xcm-tools/commit/82b6305c0bceeab9ea84e4a6797aa4b6ba06d2bc))
* **xcm-router:** Update README.md ([c38cb49](https://github.com/paraspell/xcm-tools/commit/c38cb49c50c39b02ab84a2a4c5e9cb5e4fd45fa0))


### Continuous Integration

* Update Node.js to v22 LTS 📦 ([f7d4902](https://github.com/paraspell/xcm-tools/commit/f7d49029e295fb4bd3840ab27abe40d3168beae5))

## [1.5.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.4.1...xcm-router-v1.5.0) (2024-11-30)


### Features

* **sdk:** Add asset search by multi-location ✨ ([54d0d46](https://github.com/paraspell/xcm-tools/commit/54d0d46d96e4b17b315856a61563a13209fef026))
* **sdk:** Add support for abstracted assets selection ✨ ([b5ffed8](https://github.com/paraspell/xcm-tools/commit/b5ffed8958aa5680a5ffc9308f0f7f0dd1c1d727))


### Bug Fixes

* Add destination address checks ([f072da7](https://github.com/paraspell/xcm-tools/commit/f072da7c032ed9fb871191f4975115e779608ed0))
* **sdk:** Remove @polkadot/apps-config depencency ([8a5bbc7](https://github.com/paraspell/xcm-tools/commit/8a5bbc7e5f31ec928e4be2714a69f666fd706fd1))
* **xcm-api:** Remove old XCM API code 👴 ([973dfde](https://github.com/paraspell/xcm-tools/commit/973dfde2cc6206ebdee90b45bda1cd871c0063b3))


### Miscellaneous Chores

* Perform November monthly check 🔧 ([6aceb38](https://github.com/paraspell/xcm-tools/commit/6aceb38be5fd65c9f7dbfd037bdcc947c9cf37d8))

## [1.4.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.4.0...xcm-router-v1.4.1) (2024-11-01)


### Bug Fixes

* **playground:** Remove Ethereum option from some selects ✨ ([825702e](https://github.com/paraspell/xcm-tools/commit/825702e55f2cfab2d52f0c3c6bfcab7904b285a5))


### Documentation

* Add TSDoc reference comments to exported functions 📄 ([73b8cfe](https://github.com/paraspell/xcm-tools/commit/73b8cfe6d0944a0ea2c649552c844501ad10b19c))


### Miscellaneous Chores

* Add consistent type imports ESlint rule ✏️ ([61c20ae](https://github.com/paraspell/xcm-tools/commit/61c20ae24b83d871a6a5e3819e09748df3026061))
* Perform a monthly check 🛠️ ([46a8802](https://github.com/paraspell/xcm-tools/commit/46a8802cb68a49b28f131b337e5b4b4731e01fd4))
* **xcm-tools:** Add starter template projects to readme ([8e9cbf7](https://github.com/paraspell/xcm-tools/commit/8e9cbf7f6a8c25e7bf7dd48287d0dd66557c4c02))


### Tests

* Improve overall unit test coverage to above 90% 🧪 ([aeb32bb](https://github.com/paraspell/xcm-tools/commit/aeb32bb6a54c1bc2e527cf587b8e0a44e3c397a5))

## [1.4.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.3.0...xcm-router-v1.4.0) (2024-09-30)


### Features

* **xcm-router:** Refactor currency inputs ✨ ([28db4a9](https://github.com/paraspell/xcm-tools/commit/28db4a918f896f496a5b8c984d9f0413d6f827ae))


### Bug Fixes

* Fix ignored ESlint errors 🔧 ([495fc06](https://github.com/paraspell/xcm-tools/commit/495fc067758db128df1d0c46c1c2534dc28aaf3f))


### Miscellaneous Chores

* Perform monthly maintenance check 🛠️ ([e85ed15](https://github.com/paraspell/xcm-tools/commit/e85ed15e709ccf3b59f7aa8c0fcaf7134e0fe8a3))
* Update readme ([fd92c72](https://github.com/paraspell/xcm-tools/commit/fd92c72edcf16ec4450606f0e5938cf1f5a3bc01))


### Continuous Integration

* Setup Codecov bundle analysis 📦 ([c3e0e53](https://github.com/paraspell/xcm-tools/commit/c3e0e535cef0e2d8dd77035cb10ee596163d54a0))

## [1.3.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.2.2...xcm-router-v1.3.0) (2024-08-30)


### Features

* Add Select component for selecting assets ([850483f](https://github.com/paraspell/xcm-tools/commit/850483fc75dbef266b46a5bbb15da8517985c620))
* **xcm-api:** Add support for XCM Router API Snowbridge transfers ([c468a80](https://github.com/paraspell/xcm-tools/commit/c468a804845fa3fd78649f01af7eee32a7305aae))
* **xcm-router:** Add Snowbridge transfers support ❄️ ([d69fda6](https://github.com/paraspell/xcm-tools/commit/d69fda6e723f3e7e7820c2eeaf2800975d43b53f))


### Bug Fixes

* **xcm-router:** Add missing methods to Router builder ([fac5bc0](https://github.com/paraspell/xcm-tools/commit/fac5bc01fb33bc1e54a8d7d99622efb27c218073))
* **xcm-router:** Add missing Router builder methods ([2048e9c](https://github.com/paraspell/xcm-tools/commit/2048e9c380b94ed788f0176ecb28276d551538f6))


### Miscellaneous Chores

* Perform montly check ✨ ([3f20805](https://github.com/paraspell/xcm-tools/commit/3f20805195f11ca9f37c57f1c6ee6e37c07f6edc))
* Remove unused standard-version package 🔨 ([f36f10c](https://github.com/paraspell/xcm-tools/commit/f36f10ccbdf67ec61fea78a9fe20030b5fcea705))
* **xcm-tools:** Update readme to reflect latest changes ([65c7a72](https://github.com/paraspell/xcm-tools/commit/65c7a72963eaf9eaba147a13c2b9da654d5cf8fb))


### Build System

* Update all package commands to use pnpm ([5478cf3](https://github.com/paraspell/xcm-tools/commit/5478cf3166613eb7fdd9571bc20811d45d1d2fcd))


### Continuous Integration

* Integrate Codecov PR comments 💬 ([220da1b](https://github.com/paraspell/xcm-tools/commit/220da1b6d060b7aa4d8262e779256e40ce145f3f))

## [1.2.2](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.2.1...xcm-router-v1.2.2) (2024-07-27)

### Miscellaneous Chores

- **sdk:** Perform monthly maintenance check 🛠️ ([71e0bdd](https://github.com/paraspell/xcm-tools/commit/71e0bdd6e4df2c87bb428a66d6dea637131f27c1))
- Update docs ([1cea10f](https://github.com/paraspell/xcm-tools/commit/1cea10f78a1377ce4526dba7a54ad3a806afc024))
- Update Polkadot dependencies to latest version ([319ec70](https://github.com/paraspell/xcm-tools/commit/319ec70e4f3771f0ca339f770d6474a8fcceb8ed))

### Code Refactoring

- Upgrade ESlint to v9 & create shared config ([524161b](https://github.com/paraspell/xcm-tools/commit/524161b9a9509c3beb15af99bfc0151c7eeb5619))

## [1.2.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.2.0...xcm-router-v1.2.1) (2024-06-30)

### Miscellaneous Chores

- Perform monthly maintenance check ([5b1b76a](https://github.com/paraspell/xcm-tools/commit/5b1b76a249d52568488242908581fe061dee2750))

## [1.2.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.1.1...xcm-router-v1.2.0) (2024-06-30)

### Features

- Add support for Polkadot and Kusama bridge ([0b935fe](https://github.com/paraspell/xcm-tools/commit/0b935fecf6e49e7e58abb1efee239bce53126a0b))
- **xcm-router:** Add support for EVM signer ([569f4fc](https://github.com/paraspell/xcm-tools/commit/569f4fc3e0316df4ac82a1b4f3714a7528548c14))
- **xcm-router:** Remove Mangata DEX ([b601bbf](https://github.com/paraspell/xcm-tools/commit/b601bbffc8ba285b159c14cc395dc27594f1a068))

### Bug Fixes

- Fix WS endpoints timing out ([32f34b8](https://github.com/paraspell/xcm-tools/commit/32f34b8eecaf46be06b968bbd97b817860dd8e52))
- Properly handle smaller amounts in exchanges ([6004c13](https://github.com/paraspell/xcm-tools/commit/6004c137c470719ed5d3f9c138c59a187b6e42a2))
- **xcm-router:** Fix handling small amounts before sending XCM to exchange ([ae27b5b](https://github.com/paraspell/xcm-tools/commit/ae27b5b4bbbce3ad9bfa656ce5cea1186de067e9))

### Miscellaneous Chores

- Update Node.js to v20 LTS ([4b00caa](https://github.com/paraspell/xcm-tools/commit/4b00caa58649051f4dea57e7f6ebb94baa6e307a))
- **xcm-router:** Update all dependencies ([b71eaec](https://github.com/paraspell/xcm-tools/commit/b71eaec3ee5c2fb2a73e37e2b0fb3013a2d53b95))
- **xcm-router:** Update README.md ([0b24925](https://github.com/paraspell/xcm-tools/commit/0b2492503dc573379ec2f1b988939bf89316133a))

### Code Refactoring

- **xcm-router:** Reduce unit tests code duplication & add tests for small amount error ([384803d](https://github.com/paraspell/xcm-tools/commit/384803da3528087124fe2f2182d7d4ee8fdf9120))

## [1.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.1.0...xcm-router-v1.1.1) (2024-04-30)

### Miscellaneous Chores

- **sdk:** Perform monthly check ⚙️ ([0edf441](https://github.com/paraspell/xcm-tools/commit/0edf441af391711f4884032a8ed0f9c3b1818cc6))
- **xcm-router:** Update License ([1422afe](https://github.com/paraspell/xcm-tools/commit/1422afe61d08cb9083fa3d724e900b1f7d54ec86))

## [1.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v1.0.0...xcm-router-v1.1.0) (2024-04-13)

### Features

- **sdk:** Add MultiLocation override feature ⛓️ ([eb6cdbe](https://github.com/paraspell/xcm-tools/commit/eb6cdbedd8bdfb2570e0bc94192afe6079a20b11))

## [1.0.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v0.1.1...xcm-router-v1.0.0) (2024-04-02)

### ⚠ BREAKING CHANGES

- **sdk:** Refactor public functions to use parameter object ⚙️

### Bug Fixes

- **router:** Update README.md ([4cef3e2](https://github.com/paraspell/xcm-tools/commit/4cef3e2f644d4d27df6ec6f2490c64a66cc7da4f))

### Miscellaneous Chores

- **sdk:** Monthly check ✨ ([bee15fb](https://github.com/paraspell/xcm-tools/commit/bee15fb231932705bdfcdb14a13770b8f566035d))

### Code Refactoring

- **sdk:** Refactor public functions to use parameter object ⚙️ ([53e81b5](https://github.com/paraspell/xcm-tools/commit/53e81b56523e14e90f5f1ffc0103cb2bd9420c08))

## [0.1.1](https://github.com/paraspell/xcm-tools/compare/xcm-router-v0.1.0...xcm-router-v0.1.1) (2024-02-25)

### Bug Fixes

- Add xcm router description ([70f674c](https://github.com/paraspell/xcm-tools/commit/70f674c84693814073a33f9ec38548fa83e3b782))

### Miscellaneous Chores

- **main:** release xcm-router 0.1.0 ([#153](https://github.com/paraspell/xcm-tools/issues/153)) ([7d3380c](https://github.com/paraspell/xcm-tools/commit/7d3380c5edbae22515d7991578e48d73988df86b))

## [0.1.0](https://github.com/paraspell/xcm-tools/compare/xcm-router-v0.0.9...xcm-router-v0.1.0) (2024-02-21)

### Features

- Migrate to a pnpm monorepo 🗂️ ([e8dc883](https://github.com/paraspell/xcm-tools/commit/e8dc883900ab2cc31e293efd205e93478619e572))

### [0.0.9](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.8...v0.0.9) (2024-01-30)

### Bug Fixes

- Fork Interlay SDK and fix circular dependency ([c8bbaef](https://github.com-absolonmm/paraspell/xcm-router/commit/c8bbaeffbbb34f5628ea4e20ed59dc0b00be706d))
- Update @galacticcouncil/sdk & remove patch ([c695e3b](https://github.com-absolonmm/paraspell/xcm-router/commit/c695e3b1b498508c49caebe9715ba9f4fad331ec))

### [0.0.8](https://github.com/paraspell/xcm-router/compare/v0.0.7...v0.0.8) (2024-01-26)

### [0.0.7](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.6...v0.0.7) (2024-01-25)

### Bug Fixes

- Fix error ExtrinsicStatus:: 1010 not shown in UI ([e57b71a](https://github.com-absolonmm/paraspell/xcm-router/commit/e57b71a869a11a73293693031d63aae3ce9224a4))

### [0.0.6](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.5...v0.0.6) (2024-01-08)

### [0.0.5](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.4...v0.0.5) (2023-12-22)

### [0.0.4](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.3...v0.0.4) (2023-12-22)

### [0.0.3](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.2...v0.0.3) (2023-12-21)

### [0.0.2](https://github.com-absolonmm/paraspell/xcm-router/compare/v0.0.1...v0.0.2) (2023-12-18)

### 0.0.1 (2023-12-15)
