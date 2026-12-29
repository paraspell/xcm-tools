# Changelog

## [14.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-v14.7.1...sdk-v14.7.2) (2026-12-29)


### Bug Fixes

* **sdk,sdk-dedot:** Fix incorrect Astar origin fee 🔧 ([bdb4c62](https://github.com/paraspell/xcm-tools/commit/bdb4c62aafbe225426fb6112cf1f0c35ece62ae2)), refs [#2315](https://github.com/paraspell/xcm-tools/issues/2315)


### Build System

* Perform a monthly check 🪄 ([66b480b](https://github.com/paraspell/xcm-tools/commit/66b480bc775934b465913d044b9283a4d7301613))

## [14.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.7.0...sdk-v14.7.1) (2026-12-25)


### Bug Fixes

* **sdk-core:** Handle Ethereum Sepolia asset validation correctly 🛠️ ([5830364](https://github.com/paraspell/xcm-tools/commit/5830364f0b5917ad557b2305b68d329e8d4beeb8))


### Documentation

* **xcm-tools:** Overhaul docs ([e6835de](https://github.com/paraspell/xcm-tools/commit/e6835de3f0ad74ef5d8e1b224ef2f8af7ab6e9e3))

## [14.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.6.0...sdk-v14.7.0) (2026-12-11)


### Bug Fixes

* Fix missing custom chain contexts params ⚙️ ([ee9bc0a](https://github.com/paraspell/xcm-tools/commit/ee9bc0a8fdd0c34ca93fc1152a7828383b0371da))

## [14.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.5.4...sdk-v14.6.0) (2026-11-28)


### Features

* Perform a monthly check 🪄 ([04b891c](https://github.com/paraspell/xcm-tools/commit/04b891c8e1d8f24cc81ecf8b9aecb454e19f455c))


### Code Refactoring

* Create new shared UI package 🪄 ([2eecb68](https://github.com/paraspell/xcm-tools/commit/2eecb689b7bd0f41984d0c5771cdfb9829a7c79d))

## [14.5.4](https://github.com/paraspell/xcm-tools/compare/sdk-v14.5.3...sdk-v14.5.4) (2026-11-26)


### Code Refactoring

* Remove redundant && asset check 🧹 ([a5d0219](https://github.com/paraspell/xcm-tools/commit/a5d02194b09f92306a6ab971f375416bef0dbca9))
* Remove unused fee asset param from computeOriginFee 🧹 ([0000e66](https://github.com/paraspell/xcm-tools/commit/0000e6604074d175a7439a978371d56d7cba659f))

## [14.5.3](https://github.com/paraspell/xcm-tools/compare/sdk-v14.5.2...sdk-v14.5.3) (2026-11-11)


### Bug Fixes

* **sdk-dedot:** Fix dry run error resolver 🛠️ ([587caa5](https://github.com/paraspell/xcm-tools/commit/587caa516ab5d6fbdf8f9b2ed0bf6525d4cdf243))

## [14.5.2](https://github.com/paraspell/xcm-tools/compare/sdk-v14.5.1...sdk-v14.5.2) (2026-11-05)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.5.0...sdk-v14.5.1) (2026-11-04)


### Bug Fixes

* **sdk-core:** Enable People chain to Hydration transfers ([d26e425](https://github.com/paraspell/xcm-tools/commit/d26e4258564e03b0512207a57ef38f4369131753))
* **sdk-core:** Fix Xode minting error 🔧 ([bb8cfbe](https://github.com/paraspell/xcm-tools/commit/bb8cfbe33b23934a31077872c8c61effa33571a0))

## [14.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.4.4...sdk-v14.5.0) (2026-10-30)


### Features

* Perform a monthly check 🪄 ([c68e1fd](https://github.com/paraspell/xcm-tools/commit/c68e1fdde766f4e94d5153b59d0b90e1936d8a7b))


### Bug Fixes

* **sdk-core:** Improve local transfers keepAlive logic ❤️ ([dc30213](https://github.com/paraspell/xcm-tools/commit/dc30213d31e3e6a8a96be2f6cd6de613063a4816))
* **sdk-core:** Support transfers to accounts without providers ✨ ([c5e415f](https://github.com/paraspell/xcm-tools/commit/c5e415f26a9ed7448fbc96c75ffd5726eb770229))


### Code Refactoring

* Make unit tests use vitest v5 best practices 🪄 ([8f6ac8f](https://github.com/paraspell/xcm-tools/commit/8f6ac8f2bd20239a2fc337e944396d268af0383b))


### Tests

* Fix snapshot comparison logic to ignore small changes in fees 🧪 ([d022997](https://github.com/paraspell/xcm-tools/commit/d022997db25928c31b575e016ba3ab4f4aba82c4))
* Refactor sdk e2e test case generation 🧪 ([f30a398](https://github.com/paraspell/xcm-tools/commit/f30a398ce42e273e203a37ed24f9a8dba81227f1))

## [14.4.4](https://github.com/paraspell/xcm-tools/compare/sdk-v14.4.3...sdk-v14.4.4) (2026-10-20)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.4.3](https://github.com/paraspell/xcm-tools/compare/sdk-v14.4.2...sdk-v14.4.3) (2026-10-12)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-v14.4.1...sdk-v14.4.2) (2026-10-12)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.4.0...sdk-v14.4.1) (2026-10-12)


### Bug Fixes

* Do not ignore isPrefixed option when address is hex 🛠️ ([479e4ac](https://github.com/paraspell/xcm-tools/commit/479e4ac1e78b566474446ab533ed461df8f986ab))
* **sdk-core:** Fix Unique minting logic for dry-run 🪄 ([23387a5](https://github.com/paraspell/xcm-tools/commit/23387a509606e84f465f3eb9e36a1e063326b5ce))

## [14.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.6...sdk-v14.4.0) (2026-09-30)


### Features

* Perform a monthly check 🪄 ([c37ac84](https://github.com/paraspell/xcm-tools/commit/c37ac84d985694f64fc7347b246c9dbdfcc74fe0))


### Bug Fixes

* **sdk-core:** Handle fee asset leftover deposits 🔧 ([9ff9457](https://github.com/paraspell/xcm-tools/commit/9ff945768f4fd8815ec7c4b7b8db979cb6169058))

## [14.3.6](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.5...sdk-v14.3.6) (2026-09-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.3.5](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.4...sdk-v14.3.5) (2026-09-15)


### Bug Fixes

* **sdk-core:** Fix fee asset reserve selection logic 🔧 ([49b83bc](https://github.com/paraspell/xcm-tools/commit/49b83bcf6124b7cdfd36d495e3a8492f7e03b373))
* **sdk-core:** Use xcms from export message in substrate bridge calls 🔧 ([d852e87](https://github.com/paraspell/xcm-tools/commit/d852e87ee8fae19d771fd0f04466970ab0f7ba2c))

## [14.3.4](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.3...sdk-v14.3.4) (2026-09-07)


### Bug Fixes

* **sdk-dedot:** Check dispatch error after tx is finalized ⚙️ ([f74bc27](https://github.com/paraspell/xcm-tools/commit/f74bc27215aae029fccaad761fea35146759f1c7))

## [14.3.3](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.2...sdk-v14.3.3) (2026-09-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.3.2](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.1...sdk-v14.3.2) (2026-09-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.3.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.3.0...sdk-v14.3.1) (2026-09-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.2.2...sdk-v14.3.0) (2026-08-29)


### Features

* Perform a monthly check 🪄 ([13a6105](https://github.com/paraspell/xcm-tools/commit/13a61053d4c03950ef7aa79c313cdd2cfce8e494))


### Bug Fixes

* **swap:** Fix Hydration pools validation 🔧 ([a1014c6](https://github.com/paraspell/xcm-tools/commit/a1014c61f544e5a548ced8180b847e2581fa9836))
* **swap:** Improve asset support checks 🔧 ([5cb3057](https://github.com/paraspell/xcm-tools/commit/5cb305789bb8c4ddfad316ec6d9451f17b5c9483))
* **xcm-analyser:** Fix Network location types 🔧 ([02cd0a0](https://github.com/paraspell/xcm-tools/commit/02cd0a08e7fbc51c72ae462b54fffc01bad3fa0b))


### Build System

* Update to papi v3 🪄 ([6d37d78](https://github.com/paraspell/xcm-tools/commit/6d37d7806c578dd6e1bdf7bca02395c369be97c6))

## [14.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v14.2.1...sdk-v14.2.2) (2026-08-21)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.2.0...sdk-v14.2.1) (2026-08-21)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [14.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.1.1...sdk-v14.2.0) (2026-08-19)


### Bug Fixes

* **sdk-core:** Enable Jamton runtime apis 🔧 ([34cf272](https://github.com/paraspell/xcm-tools/commit/34cf27279ec123d67cb2c9fe2fc238c668eed4dc))


### Documentation

* Add CLI info ([84afd0f](https://github.com/paraspell/xcm-tools/commit/84afd0fba0c77cd4b05562bf9400774bc2381bb7))

## [14.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v14.1.0...sdk-v14.1.1) (2026-08-07)


### Bug Fixes

* Wait for PAPI transaction finalization 🔧 ([3c88db1](https://github.com/paraspell/xcm-tools/commit/3c88db1e6fbc453b8672600d049666263920fcec))

## [14.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v14.0.0...sdk-v14.1.0) (2026-07-31)


### Features

* Perform a monthly check 🪄 ([7bf0ba2](https://github.com/paraspell/xcm-tools/commit/7bf0ba243441aebedbfe8b5b29796492fe86a38c))


### Build System

* Setup OIDC 🪄 ([c296f42](https://github.com/paraspell/xcm-tools/commit/c296f42068890786c802bb6e8301ed6916f8454b))

## [14.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.11.0...sdk-v14.0.0) (2026-07-20)


### ⚠ BREAKING CHANGES

* Unify dry run and XCM fee error fields under dryRunError 🔧
* Remove deprecated asset query functions 🧹
* Remove EvmBuilder code 🧹
* Remove deprecated location override code 🧹

### Features

* Remove deprecated asset query functions 🧹 ([400d538](https://github.com/paraspell/xcm-tools/commit/400d5380f6e6bb4ed3e62efaaf331ce3f751e2e4))
* Remove deprecated location override code 🧹 ([dfc7f32](https://github.com/paraspell/xcm-tools/commit/dfc7f32738e1aa9eb35cf6d61e304dcb1b8bcf6f))
* Remove EvmBuilder code 🧹 ([f9c7e2a](https://github.com/paraspell/xcm-tools/commit/f9c7e2a31a8cfdae7601ffa0d5b40390b3d6623b))
* **sdk:** Add papi type descriptors and use typed api ✨ ([21c9723](https://github.com/paraspell/xcm-tools/commit/21c972375e913e08a70f4b74ad206edd50bc293a))


### Bug Fixes

* **xcm-api:** Update error handling list 🔧 ([ad015f6](https://github.com/paraspell/xcm-tools/commit/ad015f6dbb215744edba96c69823924101109270))


### Documentation

* Update docs to reflect v14 ✨ ([1b9c70f](https://github.com/paraspell/xcm-tools/commit/1b9c70fa310118fe090e2fbb4de1a479d68547da))


### Code Refactoring

* Remove TSubstrateChain type casts 🔧 ([3d99cb7](https://github.com/paraspell/xcm-tools/commit/3d99cb7f15190a55bba5af789bb192a8e597e333))
* Unify dry run and XCM fee error fields under dryRunError 🔧 ([6b6849b](https://github.com/paraspell/xcm-tools/commit/6b6849b4c214fdcbee230ee6628ad257effc4281))

## [13.11.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.10.1...sdk-v13.11.0) (2026-07-07)


### Features

* **sdk-core:** Add failure instruction field ✨ ([5235aac](https://github.com/paraspell/xcm-tools/commit/5235aacb086f6f93ef8bd189e1ab3134de2cfd5a))


### Code Refactoring

* **sdk-core:** Use api.* instead of impl methods directly ([0a0d2f8](https://github.com/paraspell/xcm-tools/commit/0a0d2f8d4830f97dc31c73ae40069cd9159c5d3b))

## [13.10.1](https://github.com/paraspell/xcm-tools/compare/sdk-v13.10.0...sdk-v13.10.1) (2026-07-03)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [13.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.9.0...sdk-v13.10.0) (2026-06-30)


### Bug Fixes

* **sdk-core:** Enable native asset teleports to and from AssetHub 🔧 ([a8931b2](https://github.com/paraspell/xcm-tools/commit/a8931b250126a24a9c681f2bbcd2ed225107701e))


### Build System

* Perform a monthly check 🪄 ([a3ae1ed](https://github.com/paraspell/xcm-tools/commit/a3ae1ed6cf634c839a239ff2dc6a562b2b9787f6))

## [13.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.8.0...sdk-v13.9.0) (2026-06-22)


### Features

* **sdk:** Expose failing XCM instruction index in dry run results ✨ ([4d46339](https://github.com/paraspell/xcm-tools/commit/4d46339e447c6ce0d3a764f0d8fb4d96d64bfabc))


### Bug Fixes

* **sdk-core:** Add missing isExchange helper 🔧 ([5e8795d](https://github.com/paraspell/xcm-tools/commit/5e8795d638f8e861afd861f82f3d13f5e2be7586))

## [13.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.7.2...sdk-v13.8.0) (2026-06-18)


### Features

* **xcm-api:** Add EVM chains endpoint ✨ ([956003a](https://github.com/paraspell/xcm-tools/commit/956003adbc762f70a25180b64a53a81426ab69e1))


### Code Refactoring

* Update all scripts to use polkadot-api (PAPI) 🪄 ([92499f5](https://github.com/paraspell/xcm-tools/commit/92499f51898cc80d8f81af788536f296d38254da))

## [13.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-v13.7.1...sdk-v13.7.2) (2026-06-11)


### Code Refactoring

* **sdk-core:** Make custom chains fully type safe 🔧 ([9447cb6](https://github.com/paraspell/xcm-tools/commit/9447cb6636a8759c39cfea0d7300d41c5a57aefe))

## [13.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v13.7.0...sdk-v13.7.1) (2026-06-08)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [13.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.6.0...sdk-v13.7.0) (2026-06-05)


### Bug Fixes

* **sdk-core:** Fix errors when setting custom chain as destination 🔧 ([0fbc1af](https://github.com/paraspell/xcm-tools/commit/0fbc1afea5e1ed7c556438e1a4ea24360abc0dc7))


### Documentation

* Add ed ([a2f0f5c](https://github.com/paraspell/xcm-tools/commit/a2f0f5c105d468603aea3453db5a22be6b61a1d9))


### Tests

* Add tests for getConstant function 🧪 ([63dd704](https://github.com/paraspell/xcm-tools/commit/63dd704f1fce9cd1377bdee1fec1871a682447bd))

## [13.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.5.0...sdk-v13.6.0) (2026-05-31)


### Features

* **playground:** Add UI for customChains & customAssets feature 🔧 ([faed715](https://github.com/paraspell/xcm-tools/commit/faed715a05cf2951da43cd53a40f3301b5255ef0))
* Support custom chains & Custom assets support in builder config 🪄 ([079dc0e](https://github.com/paraspell/xcm-tools/commit/079dc0e73e5a46d3cfd2c4e34be335171fc67d31))


### Documentation

* Push override feature documentation ([213dfa6](https://github.com/paraspell/xcm-tools/commit/213dfa60a064e6d6c606fa95639212a497e0f4d1))
* Update address to recipient ([32f4520](https://github.com/paraspell/xcm-tools/commit/32f45206e981f0b9c85aa53cff5bd4d13a0c0574))


### Build System

* Perform a monthly check 🪄 ([1edf4c5](https://github.com/paraspell/xcm-tools/commit/1edf4c503ca6bf69118c5677dc44f392c6fca097))

## [13.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.4.1...sdk-v13.5.0) (2026-05-13)


### Features

* **swap:** Extend builder methods support 🪄 ([22f893e](https://github.com/paraspell/xcm-tools/commit/22f893ef6cec8f2cbfa1d7124bd71140ab2f3222))

## [13.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v13.4.0...sdk-v13.4.1) (2026-04-30)


### Build System

* Perform a monthly check 🪄 ([e0a64a1](https://github.com/paraspell/xcm-tools/commit/e0a64a1513786f3c729d1699788f1a47a7b1ed3c))

## [13.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.3.0...sdk-v13.4.0) (2026-04-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [13.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.2.2...sdk-v13.3.0) (2026-04-28)


### Features

* **evm-snowbridge:** Add evm-snowbridge extension ✨ ([72bd5e4](https://github.com/paraspell/xcm-tools/commit/72bd5e47d1a2856c07f5cb9c4a4d53270651ca42))
* **evm:** add @paraspell/evm extension and unify EVM dispatch in Builder ([0ade7ba](https://github.com/paraspell/xcm-tools/commit/0ade7ba4f793d5cfc3215e7e03e64e752d3c628f))
* **playground:** Redesign EVM transfers ✨ ([07855a8](https://github.com/paraspell/xcm-tools/commit/07855a8aa533d9b803a3bcd52ace5a57851a8072))


### Bug Fixes

* Remove unnecessary type casts 🔧 ([d878270](https://github.com/paraspell/xcm-tools/commit/d87827082ab8180626eff4aa952cac3fb277712a))
* Remove unused cjs build files link 🔧 ([612d3e4](https://github.com/paraspell/xcm-tools/commit/612d3e4a5f38e4168ea85b7d784cab0ae8dd9be2))
* Update transact call param encoding 🔧 ([5c450cb](https://github.com/paraspell/xcm-tools/commit/5c450cb6f4ce1628ab3e5d703a8eb7caa359bc0f))


### Documentation

* Add evm extension docs ([8f46808](https://github.com/paraspell/xcm-tools/commit/8f4680841646b8a1586e96d8416fd0c5550bf68f))
* Update documentation links ([eed2f41](https://github.com/paraspell/xcm-tools/commit/eed2f4131c850d04cd6064a14bac8cb0f8e00bcc))


### Code Refactoring

* **swap:** Make AH exchange generic 🔧 ([a56de67](https://github.com/paraspell/xcm-tools/commit/a56de67238f4df7aadb46cf8d4754adc7c591e79))


### Tests

* Improve xcm-tools e2e tests 🧪 ([568cea8](https://github.com/paraspell/xcm-tools/commit/568cea82e38125bd938e74aa00087b0814e8c7ed))

## [13.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v13.2.1...sdk-v13.2.2) (2026-04-16)


### Bug Fixes

* **sdk-core:** Update swap peer dep version range 📦 ([b1c4ed5](https://github.com/paraspell/xcm-tools/commit/b1c4ed5e663e756c3c07e8ef49bb5152e6471691))

## [13.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v13.2.0...sdk-v13.2.1) (2026-04-16)


### Bug Fixes

* **sdk:** Remove papi desriptors temporarily 🔧 ([49bd23d](https://github.com/paraspell/xcm-tools/commit/49bd23df8ca2065f32665f00ab47ee1af9b6a561))

## [13.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.1.0...sdk-v13.2.0) (2026-04-16)


### Bug Fixes

* Fix some XCM v3 transfers not working 🔧 ([536d291](https://github.com/paraspell/xcm-tools/commit/536d291e9820ca22b0febc215ebb80a4b7b8c9fe))


### Documentation

* Remove snyk ([c9385d3](https://github.com/paraspell/xcm-tools/commit/c9385d3c88b72d9fc333a4a6b13cd29d46b804d3))


### Tests

* Add e2e for Dedot & PJS sdks 🧪 ([b4816ba](https://github.com/paraspell/xcm-tools/commit/b4816ba08e42756330fe44b2cac3a9b2c8ae2ee3))


### Build System

* **sdk:** Update to Papi v2 ✨ ([be558c6](https://github.com/paraspell/xcm-tools/commit/be558c69cfbf4e9ec0060f60355007a339645a07))

## [13.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v13.0.1...sdk-v13.1.0) (2026-04-08)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [13.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v13.0.0...sdk-v13.0.1) (2026-04-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [13.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.10.0...sdk-v13.0.0) (2026-04-02)


### ⚠ BREAKING CHANGES

* **swap:** Remove dex suffix to simplify code 🔧
* **swap:** Make swap package generic ⚡️
* **sdk-core:** Rename TSendOptions to TTransferOptions for clarity ✨
* **sdk-core:** Rename senderAddress -> sender & address -> recipient ✨
* Remove deprecated fee estimate functions 🧹
* **sdk-core:** Merge assets into one array 🧹
* Migrate packages & visualizer-be to ESM only 🪄
* **sdk-core:** Remove foreign & native balance methods 🧹
* Remove getOriginFeeDetails function & deprecate estimate funcs 🧹
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹
* Rename `node` to `chain` 👨‍💻
* Remove multi prefix 🪄

### Features

* Add decimal abstraction feature ✨ ([604ab79](https://github.com/paraspell/xcm-tools/commit/604ab795c219f29b2276e5f0e7b644c26f4a281c))
* Add dry run preview 🪄 ([101f25d](https://github.com/paraspell/xcm-tools/commit/101f25da6a4f4fcce9435a948ddeae7b0631cdc5))
* Add full asset info to fee queries 🪄 ([0c56240](https://github.com/paraspell/xcm-tools/commit/0c562408361e1e3d4301799b4a5a140893385451))
* Add IntegriteePolkadot parachain 🪄 ([843d4d6](https://github.com/paraspell/xcm-tools/commit/843d4d68f21e9aaf52a95a8040085f1d75023358))
* Add support for local accounts 🪄 ([d92fc44](https://github.com/paraspell/xcm-tools/commit/d92fc440441bed3bcf913bbfcbed07c18a541b6c))
* Add support for transact XCM instruction 🪄 ([a855e45](https://github.com/paraspell/xcm-tools/commit/a855e455a9d6cd846b55b315b2f41995a8a04637))
* Add support for Westend, Paseo snowbridge ↔ ([d3954d5](https://github.com/paraspell/xcm-tools/commit/d3954d539a1f5348c140e5e31d955d5e66dad055))
* Add xcm format check using dry-run 👨‍💻 ([0c80198](https://github.com/paraspell/xcm-tools/commit/0c801985aa489f7c233144a39385dc5d0a6f7e70))
* Add Xode parachain 🪄 ([d051bef](https://github.com/paraspell/xcm-tools/commit/d051bef2eee54dcd4d7d40a7a5395cba0d068068))
* **assets:** Make findAssetInfo destination optional ✨ ([0617bc8](https://github.com/paraspell/xcm-tools/commit/0617bc8286eeb240cdbe6591b23824c3fb6ea082))
* Extend substrate bridge asset support 🪄 ([69ebb18](https://github.com/paraspell/xcm-tools/commit/69ebb182de979e89d2c37cbf6121eb84fe1d3f3e))
* **pallets:** Add assets pallet info to pallets.json 🪄 ([66279f1](https://github.com/paraspell/xcm-tools/commit/66279f17765fccfc72b36d4ffd28b4789de88343))
* Remove Composable Finance chain 🧹 ([0475bbc](https://github.com/paraspell/xcm-tools/commit/0475bbc365050f36086526ffd006b038108aefc3))
* Remove deprecated fee estimate functions 🧹 ([3d2b422](https://github.com/paraspell/xcm-tools/commit/3d2b422ebac75afb64c86fce87555b7c211406ab))
* Remove getOriginFeeDetails function & deprecate estimate funcs 🧹 ([45ec791](https://github.com/paraspell/xcm-tools/commit/45ec791e4eccfe66e6874699514cd0dc41ed66ff))
* Remove multi prefix 🪄 ([2577fd8](https://github.com/paraspell/xcm-tools/commit/2577fd868dca2a06cca452357dc84385910b9c19))
* Rename `node` to `chain` 👨‍💻 ([ec1a66f](https://github.com/paraspell/xcm-tools/commit/ec1a66fc7d6ee3a68f2072516c2fbfd176dbaa14))
* **sdk-core:** Add getReceivableAmount func to builder 🧱 ([6691a0d](https://github.com/paraspell/xcm-tools/commit/6691a0d294b9df3c4a05e8557ea45d36ff46c0a6))
* **sdk-core:** Add min transferable amount function 🪄 ([5bf88e1](https://github.com/paraspell/xcm-tools/commit/5bf88e146bd63ef8fc6610efbbffed6fd74fac00))
* **sdk-core:** Add support for ALL amount for local transfers ✨ ([4d06874](https://github.com/paraspell/xcm-tools/commit/4d06874e7365cb55e9522e7b42433118992d7551))
* **sdk-core:** Add support for external signer in builder 🪄 ([1f4ddea](https://github.com/paraspell/xcm-tools/commit/1f4ddea3558004451ac60e4f589ca98a48443a57))
* **sdk-core:** Merge assets into one array 🧹 ([b7ce50b](https://github.com/paraspell/xcm-tools/commit/b7ce50bc3e29f7b6b0c23ab1aec6f3f714117ef6))
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹 ([a997907](https://github.com/paraspell/xcm-tools/commit/a997907f4356dc121d633f9bf183ce3d2b392fad))
* **sdk-core:** Remove foreign & native balance methods 🧹 ([5b34577](https://github.com/paraspell/xcm-tools/commit/5b34577e361504a52dde974b356cd1ef1032c550))
* **sdk-core:** Rename senderAddress -&gt; sender & address -&gt; recipient ✨ ([f31049f](https://github.com/paraspell/xcm-tools/commit/f31049f96d5a6c1fc8ce961b40c4354a778cc496))
* **sdk-core:** Use dryRun root bypass to always show fees 🪄 ([76fee70](https://github.com/paraspell/xcm-tools/commit/76fee703be840203a97eac07d747221c273257ab))
* **sdk-dedot:** Add support for Dedot 🪄✨ ([928c691](https://github.com/paraspell/xcm-tools/commit/928c691e92c413ddffc7bc3aa67496967939024c))
* **sdk:** Add support for more specific dry run errors ✨ ([0cdb43d](https://github.com/paraspell/xcm-tools/commit/0cdb43d5ee9516cc509136abeba6638a845c44e2))
* **swap:** Make swap package generic ⚡️ ([5f35a8e](https://github.com/paraspell/xcm-tools/commit/5f35a8e43d7874c839bcd7d062e96f5e44d62e3b))
* Switch system asset transfers to type and then 🛠️ ([f2c3dd5](https://github.com/paraspell/xcm-tools/commit/f2c3dd54d8e90b8f27415f0b8c8f6f3650218678))
* Update [@scure](https://github.com/scure) & [@noble](https://github.com/noble) libs to v2 📦 ([c9e65f1](https://github.com/paraspell/xcm-tools/commit/c9e65f18570f009c239b0cafc5321906225f3b27))
* **xcm-api,playground:** Expose getAssetReserveChain ✨ ([81ecaa9](https://github.com/paraspell/xcm-tools/commit/81ecaa90adc333aae4ed374a0301ffd4c749961c))
* **xcm-router:** Add support for apiOverrides ✨ ([12ac6b8](https://github.com/paraspell/xcm-tools/commit/12ac6b8cdea3479fc486535036bb68253eb09238))


### Bug Fixes

* Add delivery fees fetching ⚙️ ([e8a2193](https://github.com/paraspell/xcm-tools/commit/e8a2193734c998e8f9535da39b0ecb872d5a3d56))
* Add logos that change based on mode ☀️🌑 ([fb3dedf](https://github.com/paraspell/xcm-tools/commit/fb3dedf4683453942c8d07e0744e15d78e71cdc0))
* Add missing Moonbeam wh assets 🔧 ([25d5cbc](https://github.com/paraspell/xcm-tools/commit/25d5cbc6a4e3a99f6e30c73c777ef59e560f0139))
* **assets:** Fix incorrect decimals returned for AH chains 🔧 ([f5cd331](https://github.com/paraspell/xcm-tools/commit/f5cd3312fe078472a666e3b654cd05c6f7bc0ec0))
* Fix compile errors 🛠️ ([3144f89](https://github.com/paraspell/xcm-tools/commit/3144f8926fb9d6d524275f97c69799e6992b1865))
* Fix Ethereum native asset search for fee queries 🔧 ([c71e004](https://github.com/paraspell/xcm-tools/commit/c71e004ff77c4b036cd75a7914709a819be20134))
* Fix origin fee incorrect currency selected 🔧 ([e875c9b](https://github.com/paraspell/xcm-tools/commit/e875c9b2d34e26a71fda7b86cbde72a3f4a035d4))
* Fix router moonbeam transfers & SDK acala balance 🔧 ([baaf2b8](https://github.com/paraspell/xcm-tools/commit/baaf2b8cbd3c7bb13c70ac5d32950e31d0c28994))
* Fix type then teleport to system chains 🔧 ([f0d9cf1](https://github.com/paraspell/xcm-tools/commit/f0d9cf1f574451ea706330b1a59438a319ae9839))
* Override XCM Payment API on System chains ([aedb287](https://github.com/paraspell/xcm-tools/commit/aedb2874c72538e6ac41b07d48a8c96cea19a540))
* Perform a monthly check ⚙️ ([e5fba54](https://github.com/paraspell/xcm-tools/commit/e5fba54c4b724b716c20f26ae92e7a0f8d9b0524))
* Perform monthly maintenance check ([8854677](https://github.com/paraspell/xcm-tools/commit/88546775fbb5ab4b95ec1a1dde9f0c92d99a5bb5))
* Re-enable mythos ([4d6027e](https://github.com/paraspell/xcm-tools/commit/4d6027e883745e451287b38d9487a2115602a66d))
* Refactor location localization & fix bifrost dex issues 🔧 ([0d83ded](https://github.com/paraspell/xcm-tools/commit/0d83ded64dae482ac84986475dd76e4a8f714e82))
* Run format ([8bf26eb](https://github.com/paraspell/xcm-tools/commit/8bf26ebbb7dcc507182f9ddfe067112a97822d5f))
* **sdk-core:** Add amount all handling for fee functions ✨ ([ceead0e](https://github.com/paraspell/xcm-tools/commit/ceead0ef919080f18123f6289e1d3b2a7f33663c))
* **sdk-core:** Add relay asset reserve auto-select ✨ ([a7fb4b4](https://github.com/paraspell/xcm-tools/commit/a7fb4b4bd6c18448a70a9fef75e951870c30ae51))
* **sdk-core:** Add SDK level address validation 📕 ([57c6a2c](https://github.com/paraspell/xcm-tools/commit/57c6a2c9aaef9d0e152d6f4f1de1fe668237f9bc))
* **sdk-core:** Always use AH as reserve in system asset transfers ⚙️ ([eae3708](https://github.com/paraspell/xcm-tools/commit/eae37087cc5656e1052eecf7ee46939ee5cca1af))
* **sdk-core:** Fix BridgeHub fees 💰 ([e9c4d87](https://github.com/paraspell/xcm-tools/commit/e9c4d87b750b5c1ce506e49ef78d35c09a29ad35))
* **sdk-core:** Fix incorrect feeAsset when relay asset is not attached 🔧 ([aefc3eb](https://github.com/paraspell/xcm-tools/commit/aefc3eb19869370bdd4a92819047ad59fc5fa789))
* **sdk-core:** Fix min transferable amount incorrect result 🛠️ ([#1469](https://github.com/paraspell/xcm-tools/issues/1469)) ([a964629](https://github.com/paraspell/xcm-tools/commit/a964629012989c0e18b3e590e6dc723e20681f97))
* **sdk-core:** Fix MYTH transfer scenarios 🔧 ([2441ca4](https://github.com/paraspell/xcm-tools/commit/2441ca4f093731a5b138c4c504f92665f804de99))
* **sdk-core:** Fix NeuroWebPaseo minting & Update getXcmFee retry logic 🔧 ([fd0b0b8](https://github.com/paraspell/xcm-tools/commit/fd0b0b8437331568eeb35f6747f24d8f2187e3ce))
* **sdk-core:** Fix sufficient param calculations ⚙️ ([81327c5](https://github.com/paraspell/xcm-tools/commit/81327c50765dd71574af00dc66159a210b1cf6d4))
* **sdk-core:** Fix use type and then condition 🔧 ([6b2fd37](https://github.com/paraspell/xcm-tools/commit/6b2fd375f250f433bf69e11827f52accd1cc3d93))
* **sdk-core:** Handle Hydration custom fee assets ⚙️ ([c7bfc88](https://github.com/paraspell/xcm-tools/commit/c7bfc88a0fcf1498ff843d779698823cc4917555))
* **sdk-core:** improve PAPI enhancer usage ([5e409ab](https://github.com/paraspell/xcm-tools/commit/5e409ab48c5fef002159f0213f04a5f259ff0531))
* **sdk-core:** Patch transfer_assets to type_and_then 🔧 ([c6718fb](https://github.com/paraspell/xcm-tools/commit/c6718fbf8c963103205ec112b63f5805384b72db))
* **sdk-core:** Temporarily disable Ajuna transfers 🔧 ([031912e](https://github.com/paraspell/xcm-tools/commit/031912e53025697712b6fc1dbee3aeb65b558431))
* **sdk-core:** Update code to use new generic router builder ✨ ([6c8d8d0](https://github.com/paraspell/xcm-tools/commit/6c8d8d0a4927fdd627ece58bd9a18a1b8a918c7e))
* **sdk-core:** Use TypeAndThen for BILL asset 🔧 ([ad07a47](https://github.com/paraspell/xcm-tools/commit/ad07a47dc59d9298ddc2c364db87c5efd42d078e))
* **sdk-pjs:** Add client pool ✨ ([332c13b](https://github.com/paraspell/xcm-tools/commit/332c13baaf481e4dddeb604b980e0afca2fc79d2))
* **sdk-pjs:** Fix PJS dry run & fees implementation 🛠️ ([ac107a9](https://github.com/paraspell/xcm-tools/commit/ac107a91ea5191ee34cdf4d9a364180d2f94183f))
* **sdk-pjs:** Fix PJS tx decoder 🔧 ([6ee82ef](https://github.com/paraspell/xcm-tools/commit/6ee82efc7c6a22cf77fbd18b0567e88fc9ecb740))
* **sdk,sdk-pjs:** Fix Hydration custom fee asset conversion 🔧 ([0020702](https://github.com/paraspell/xcm-tools/commit/0020702b26e8d3edcd3727b30b45b4fbc18fd411))
* **sdk:** Add PAPI support for legacy chains 🔧 ([5388409](https://github.com/paraspell/xcm-tools/commit/538840978eb132b36ba78e93c19927d553781d11))
* **sdk:** Fix Astar execution fee estimation 🔧 ([4460583](https://github.com/paraspell/xcm-tools/commit/4460583c83d9575bd734e9957280b9fc0c19710a))
* **sdk:** Fix e2e errors 🔧 ([4619da8](https://github.com/paraspell/xcm-tools/commit/4619da83cf5fdc7ea384b3d6b2decd1d8146f88c))
* **sdk:** Fix Hydration balance query 🛠️ ([dd27640](https://github.com/paraspell/xcm-tools/commit/dd27640938990c06801deb9e333ab6f853824df1))
* **sdk:** Repair AAVE assets Hydration balance queiry ([4b6a829](https://github.com/paraspell/xcm-tools/commit/4b6a82926d226c350e898ae62054b9b6b674621f))
* Update Assets & Add e2e disabled chains filtering ✨ ([465bdac](https://github.com/paraspell/xcm-tools/commit/465bdaccaf2adff5531743786df98af01cefb359))
* Update documentation ([019c185](https://github.com/paraspell/xcm-tools/commit/019c185c2bc327f76fb73f7af7bfc802447e7fff))
* Update LICENSES and Sponsor logos ([2e3a881](https://github.com/paraspell/xcm-tools/commit/2e3a881a3d843101bdaf93db945e0a2bb48a7cf3))
* Update release versions to bump to v13 ([2a23119](https://github.com/paraspell/xcm-tools/commit/2a2311964761da578a7cba05732c80b65bef0ca1))
* Update snapshots ⚙️ ([2bbe052](https://github.com/paraspell/xcm-tools/commit/2bbe05248fb91cde1a93ed6ac5161c1c9e3fbccb))
* Update tests for PapiApi file. ([8ed08c3](https://github.com/paraspell/xcm-tools/commit/8ed08c3217073daa5f44b31ee47148d4dd8efbc8))
* Use XcmPaymentApi for AH if not execute & Fix transfer info calculations 🛠️ ([70e7434](https://github.com/paraspell/xcm-tools/commit/70e7434ef4a004522e563bca7db63c8e0ee8a7a4))
* **xcm-router:** Add support for snowbridge transfer to execute swaps 🔧 ([04b9f07](https://github.com/paraspell/xcm-tools/commit/04b9f07595ce6bf2fca68bb099ef6df231ae1364))
* **xcm-router:** Fix AcalaDex balance validation in getXcmFees 🔧 ([#1470](https://github.com/paraspell/xcm-tools/issues/1470)) ([0aaf854](https://github.com/paraspell/xcm-tools/commit/0aaf854a9fd5ae890284294dafad2e58e51416ee))
* **xcm-router:** Fix router getXcmFee edge case ⚙️ ([3c52c66](https://github.com/paraspell/xcm-tools/commit/3c52c66840226c367e6ef374c288040a2c08839a))


### Documentation

* Add "ALL" to docs ([602e896](https://github.com/paraspell/xcm-tools/commit/602e8965f0f0e72f72bc8d0a2b507089f1a1ada0))
* Add chopsticks ([bf92346](https://github.com/paraspell/xcm-tools/commit/bf9234612e2946ba9351a5a1765a57e8e27d7c6e))
* Add dedot documentation ([9605794](https://github.com/paraspell/xcm-tools/commit/9605794a00943454c153eb852c05455c80a2a0ba))
* Add documentation for new swap feature ([#1727](https://github.com/paraspell/xcm-tools/issues/1727)) ([3abe749](https://github.com/paraspell/xcm-tools/commit/3abe749c6ed5e44e156799db1872cd38d4f8bced))
* Add documentation for v12 ([7eb56ba](https://github.com/paraspell/xcm-tools/commit/7eb56ba85d017a042a46aa05b6801e2b14af8801))
* Add swap setup ([f5bf61b](https://github.com/paraspell/xcm-tools/commit/f5bf61b9b258e1a5bb0bd6a2887e9ed121b59377))
* Add v13 documentation ([f0b942a](https://github.com/paraspell/xcm-tools/commit/f0b942ad482ad40a4104787a9ad3a00a8f99b58e))
* Comprehensively refresh documentation ([a643836](https://github.com/paraspell/xcm-tools/commit/a643836916961d5765ffc240a3e200ddf8832f1b))
* Prepare package docs for v11 ([b533e8b](https://github.com/paraspell/xcm-tools/commit/b533e8bc77f523957483ace131f2965f0644b856))
* Remove asset claim ([7e07d06](https://github.com/paraspell/xcm-tools/commit/7e07d063d48e49d49eee2e911ae0c5a4333dcc63))
* Remove dex suffix in swap ([7e07d06](https://github.com/paraspell/xcm-tools/commit/7e07d063d48e49d49eee2e911ae0c5a4333dcc63))
* Update readmes to be up to date ([864f206](https://github.com/paraspell/xcm-tools/commit/864f206106c545fbbd68d292139ab3224e474bb2))
* Upload readmes & update snapshots ([d515a8b](https://github.com/paraspell/xcm-tools/commit/d515a8b990a531e7ecb172aadcec666757940c3e))


### Code Refactoring

* Improve transfers to Ethereum ✨ ([303f0a2](https://github.com/paraspell/xcm-tools/commit/303f0a2c233bdeb3f8b571766c98576b4c1c1ae3))
* Overhaul error classes ✨ ([eaa27ea](https://github.com/paraspell/xcm-tools/commit/eaa27ea8a16238874830452f80932d185b488dc4))
* **sdk-core:** Fully refactor balance logic 🧹 ([028d65d](https://github.com/paraspell/xcm-tools/commit/028d65d975e93a614e10ed5a8e853cf5eab9fd7b))
* **sdk-core:** Generalize relayToPara scenarios ⚙️ ([b565946](https://github.com/paraspell/xcm-tools/commit/b565946ec0241b6589e3271bee056f0af4a14ee4))
* **sdk-core:** Migrate all transfers to tautat where available 🪄 ([23bc7f5](https://github.com/paraspell/xcm-tools/commit/23bc7f5d189f8e84deba11b6f2d0d78bff3f27c5))
* **sdk-core:** Refactor polkadot xcm asset creation 🔧 ([77203d6](https://github.com/paraspell/xcm-tools/commit/77203d6783b5d73275e35473c4fc52d44a28b501))
* **sdk-core:** Refactor transferEthAssetViaAh to use shared typeAndThen function 🧹 ([2225b1f](https://github.com/paraspell/xcm-tools/commit/2225b1fae9c64431e14d04d3971f3680b5a12642))
* **sdk-core:** Rename TSendOptions to TTransferOptions for clarity ✨ ([384453e](https://github.com/paraspell/xcm-tools/commit/384453e8514377184c8c35337bc8940d7340c3a6))
* **sdk-core:** Validate destination asset support by location ✨ ([d3383ec](https://github.com/paraspell/xcm-tools/commit/d3383ecadc35b07b4e07ea0cfd7745a4e6defce2))
* **swap:** Remove dex suffix to simplify code 🔧 ([3974b18](https://github.com/paraspell/xcm-tools/commit/3974b18a479df51c27c51495db973410aabb60d2))
* Update logic to account for non-null locations 🔧 ([5ce50cd](https://github.com/paraspell/xcm-tools/commit/5ce50cd4bb611483152bf412da6777bdc784b037))
* Use dryRun bypass in every func ✨ ([5997993](https://github.com/paraspell/xcm-tools/commit/59979932ced5a3d91ee3873d2b470597eb87e7e8))
* **xcm-router:** Use native bigint instead of bignumber.js 📦 ([e0d227e](https://github.com/paraspell/xcm-tools/commit/e0d227e3ad0d59578fccf494bd0598c6e2d39b51))


### Tests

* **sdk:** Add dry run bypass E2E tests 🧪 ([36fe5a9](https://github.com/paraspell/xcm-tools/commit/36fe5a9203542334525b34d22d0c8a698ff8cdf3))
* **sdk:** Add e2e tests with Chopsticks 🧪 ([675f795](https://github.com/paraspell/xcm-tools/commit/675f795a69b94adcdd111dab720237867162d0d2))
* **sdk:** Add more to Ethereum test cases 🧪 ([#1748](https://github.com/paraspell/xcm-tools/issues/1748)) ([32331fb](https://github.com/paraspell/xcm-tools/commit/32331fb85d7cc4e798529a82b701f36356440a2e))


### Build System

* **assets:** Add some missing locations to chains 🔧 ([9164bb2](https://github.com/paraspell/xcm-tools/commit/9164bb209fcefbe49639a4044c7257223c413a1f))
* Migrate packages & visualizer-be to ESM only 🪄 ([2afa5a9](https://github.com/paraspell/xcm-tools/commit/2afa5a94f81adcf3b00c14bb351de6c4c58df16c))
* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))
* Perform a monthly check 🪄 ([6d53c32](https://github.com/paraspell/xcm-tools/commit/6d53c32c3e4e9921053528a148c0687c3249c040))
* Perform a monthly check 🪄 ([0da5837](https://github.com/paraspell/xcm-tools/commit/0da5837c2b424274bf4dfa53afa6dfde5c7e6be6))
* Perform a monthly maintenance check ⚙️ ([87d1246](https://github.com/paraspell/xcm-tools/commit/87d1246a107ccecb97f7106fc16948a1078d6de6))
* Perform a monthly maintenance check ⚙️ ([65d72b0](https://github.com/paraspell/xcm-tools/commit/65d72b032251ba023ff5340fce8d737bb884968a))
* Perform a monthly maintenance check 🔧 ([1d7a4c3](https://github.com/paraspell/xcm-tools/commit/1d7a4c37cbcf94438b29a1c6e2be2874fc49f7db))
* Perform a monthly maintenance check 🧹 ([6a5d4ab](https://github.com/paraspell/xcm-tools/commit/6a5d4ab8838d70ed81582fb3e7abcc54a400ae77))
* Update PAPI version 📦 ([61fc210](https://github.com/paraspell/xcm-tools/commit/61fc210568e1d4f1dff51aad1c6400435892bda7))
* Update to TypeScript v6 📦 ([0ecad63](https://github.com/paraspell/xcm-tools/commit/0ecad63ab0c39484572232bd33f7fbc0f3409de2))
* Update viem to v2.45.0 📦 ([124a73a](https://github.com/paraspell/xcm-tools/commit/124a73a1565082ed3eea6ac5af549e7c4aa9db68))

## [12.9.7](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.6...sdk-v12.9.7) (2026-03-31)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.9.6](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.5...sdk-v12.9.6) (2026-03-31)


### Build System

* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))

## [12.9.5](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.4...sdk-v12.9.5) (2026-03-26)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.9.4](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.3...sdk-v12.9.4) (2026-03-26)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.9.3](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.2...sdk-v12.9.3) (2026-03-25)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.9.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.1...sdk-v12.9.2) (2026-03-25)


### Documentation

* Add swap setup ([f5bf61b](https://github.com/paraspell/xcm-tools/commit/f5bf61b9b258e1a5bb0bd6a2887e9ed121b59377))

## [12.9.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.9.0...sdk-v12.9.1) (2026-03-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.9...sdk-v12.9.0) (2026-03-17)


### Features

* **sdk-dedot:** Add support for Dedot 🪄✨ ([928c691](https://github.com/paraspell/xcm-tools/commit/928c691e92c413ddffc7bc3aa67496967939024c))


### Documentation

* Add dedot documentation ([9605794](https://github.com/paraspell/xcm-tools/commit/9605794a00943454c153eb852c05455c80a2a0ba))

## [12.8.9](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.8...sdk-v12.8.9) (2026-03-17)


### Tests

* **sdk:** Add more to Ethereum test cases 🧪 ([#1748](https://github.com/paraspell/xcm-tools/issues/1748)) ([32331fb](https://github.com/paraspell/xcm-tools/commit/32331fb85d7cc4e798529a82b701f36356440a2e))

## [12.8.8](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.7...sdk-v12.8.8) (2026-03-10)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.7](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.6...sdk-v12.8.7) (2026-03-10)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.6](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.5...sdk-v12.8.6) (2026-03-09)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.5](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.4...sdk-v12.8.5) (2026-03-09)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.4](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.3...sdk-v12.8.4) (2026-03-09)


### Documentation

* Add documentation for new swap feature ([#1727](https://github.com/paraspell/xcm-tools/issues/1727)) ([3abe749](https://github.com/paraspell/xcm-tools/commit/3abe749c6ed5e44e156799db1872cd38d4f8bced))

## [12.8.3](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.2...sdk-v12.8.3) (2026-03-03)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.1...sdk-v12.8.2) (2026-03-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.8.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.8.0...sdk-v12.8.1) (2026-02-27)


### Build System

* Perform a monthly check 🪄 ([6d53c32](https://github.com/paraspell/xcm-tools/commit/6d53c32c3e4e9921053528a148c0687c3249c040))

## [12.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.7.1...sdk-v12.8.0) (2026-02-20)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.7.0...sdk-v12.7.1) (2026-02-18)


### Bug Fixes

* **xcm-router:** Add support for snowbridge transfer to execute swaps 🔧 ([04b9f07](https://github.com/paraspell/xcm-tools/commit/04b9f07595ce6bf2fca68bb099ef6df231ae1364))

## [12.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.6.3...sdk-v12.7.0) (2026-02-13)


### Features

* **xcm-api,playground:** Expose getAssetReserveChain ✨ ([81ecaa9](https://github.com/paraspell/xcm-tools/commit/81ecaa90adc333aae4ed374a0301ffd4c749961c))

## [12.6.3](https://github.com/paraspell/xcm-tools/compare/sdk-v12.6.2...sdk-v12.6.3) (2026-02-11)


### Documentation

* Add chopsticks ([bf92346](https://github.com/paraspell/xcm-tools/commit/bf9234612e2946ba9351a5a1765a57e8e27d7c6e))

## [12.6.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.6.1...sdk-v12.6.2) (2026-02-11)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.6.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.6.0...sdk-v12.6.1) (2026-02-10)


### Code Refactoring

* Update logic to account for non-null locations 🔧 ([5ce50cd](https://github.com/paraspell/xcm-tools/commit/5ce50cd4bb611483152bf412da6777bdc784b037))

## [12.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.5.1...sdk-v12.6.0) (2026-02-05)


### Features

* Add support for transact XCM instruction 🪄 ([a855e45](https://github.com/paraspell/xcm-tools/commit/a855e455a9d6cd846b55b315b2f41995a8a04637))
* **sdk-core:** Add support for external signer in builder 🪄 ([1f4ddea](https://github.com/paraspell/xcm-tools/commit/1f4ddea3558004451ac60e4f589ca98a48443a57))


### Documentation

* Upload readmes & update snapshots ([d515a8b](https://github.com/paraspell/xcm-tools/commit/d515a8b990a531e7ecb172aadcec666757940c3e))

## [12.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.5.0...sdk-v12.5.1) (2026-01-30)


### Build System

* Perform a monthly check 🪄 ([0da5837](https://github.com/paraspell/xcm-tools/commit/0da5837c2b424274bf4dfa53afa6dfde5c7e6be6))

## [12.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.4.0...sdk-v12.5.0) (2026-01-30)


### Bug Fixes

* **sdk:** Fix Astar execution fee estimation 🔧 ([4460583](https://github.com/paraspell/xcm-tools/commit/4460583c83d9575bd734e9957280b9fc0c19710a))


### Code Refactoring

* **sdk-core:** Generalize relayToPara scenarios ⚙️ ([b565946](https://github.com/paraspell/xcm-tools/commit/b565946ec0241b6589e3271bee056f0af4a14ee4))


### Build System

* Update viem to v2.45.0 📦 ([124a73a](https://github.com/paraspell/xcm-tools/commit/124a73a1565082ed3eea6ac5af549e7c4aa9db68))

## [12.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.3.0...sdk-v12.4.0) (2026-01-22)


### Bug Fixes

* Add logos that change based on mode ☀️🌑 ([fb3dedf](https://github.com/paraspell/xcm-tools/commit/fb3dedf4683453942c8d07e0744e15d78e71cdc0))
* Update LICENSES and Sponsor logos ([2e3a881](https://github.com/paraspell/xcm-tools/commit/2e3a881a3d843101bdaf93db945e0a2bb48a7cf3))


### Documentation

* Update readmes to be up to date ([864f206](https://github.com/paraspell/xcm-tools/commit/864f206106c545fbbd68d292139ab3224e474bb2))

## [12.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.2.2...sdk-v12.3.0) (2026-01-19)


### Features

* Add support for Westend, Paseo snowbridge ↔ ([d3954d5](https://github.com/paraspell/xcm-tools/commit/d3954d539a1f5348c140e5e31d955d5e66dad055))


### Code Refactoring

* **sdk-core:** Migrate all transfers to tautat where available 🪄 ([23bc7f5](https://github.com/paraspell/xcm-tools/commit/23bc7f5d189f8e84deba11b6f2d0d78bff3f27c5))


### Tests

* **sdk:** Add e2e tests with Chopsticks 🧪 ([675f795](https://github.com/paraspell/xcm-tools/commit/675f795a69b94adcdd111dab720237867162d0d2))

## [12.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.2.1...sdk-v12.2.2) (2026-01-13)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.2.0...sdk-v12.2.1) (2026-01-08)


### Bug Fixes

* **sdk-pjs:** Add client pool ✨ ([332c13b](https://github.com/paraspell/xcm-tools/commit/332c13baaf481e4dddeb604b980e0afca2fc79d2))

## [12.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.1.2...sdk-v12.2.0) (2026-01-07)


### Features

* Add support for local accounts 🪄 ([d92fc44](https://github.com/paraspell/xcm-tools/commit/d92fc440441bed3bcf913bbfcbed07c18a541b6c))


### Bug Fixes

* **sdk-core:** Fix MYTH transfer scenarios 🔧 ([2441ca4](https://github.com/paraspell/xcm-tools/commit/2441ca4f093731a5b138c4c504f92665f804de99))

## [12.1.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.1.1...sdk-v12.1.2) (2026-01-06)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.1.0...sdk-v12.1.1) (2025-12-30)


### Bug Fixes

* **sdk,sdk-pjs:** Fix Hydration custom fee asset conversion 🔧 ([0020702](https://github.com/paraspell/xcm-tools/commit/0020702b26e8d3edcd3727b30b45b4fbc18fd411))


### Build System

* Perform a monthly maintenance check ⚙️ ([87d1246](https://github.com/paraspell/xcm-tools/commit/87d1246a107ccecb97f7106fc16948a1078d6de6))

## [12.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.6...sdk-v12.1.0) (2025-12-25)


### Features

* Extend substrate bridge asset support 🪄 ([69ebb18](https://github.com/paraspell/xcm-tools/commit/69ebb182de979e89d2c37cbf6121eb84fe1d3f3e))

## [12.0.6](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.5...sdk-v12.0.6) (2025-12-24)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.0.5](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.4...sdk-v12.0.5) (2025-12-23)


### Bug Fixes

* **sdk-core:** Handle Hydration custom fee assets ⚙️ ([c7bfc88](https://github.com/paraspell/xcm-tools/commit/c7bfc88a0fcf1498ff843d779698823cc4917555))
* Update documentation ([019c185](https://github.com/paraspell/xcm-tools/commit/019c185c2bc327f76fb73f7af7bfc802447e7fff))

## [12.0.4](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.3...sdk-v12.0.4) (2025-12-22)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.0.3](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.2...sdk-v12.0.3) (2025-12-19)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.0.2](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.1...sdk-v12.0.2) (2025-12-18)


### Documentation

* Comprehensively refresh documentation ([a643836](https://github.com/paraspell/xcm-tools/commit/a643836916961d5765ffc240a3e200ddf8832f1b))

## [12.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v12.0.0...sdk-v12.0.1) (2025-12-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [12.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.9...sdk-v12.0.0) (2025-12-12)


### ⚠ BREAKING CHANGES

* **sdk-core:** Merge assets into one array 🧹
* Migrate packages & visualizer-be to ESM only 🪄
* **sdk-core:** Remove foreign & native balance methods 🧹
* Remove getOriginFeeDetails function & deprecate estimate funcs 🧹
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹

### Features

* Remove getOriginFeeDetails function & deprecate estimate funcs 🧹 ([45ec791](https://github.com/paraspell/xcm-tools/commit/45ec791e4eccfe66e6874699514cd0dc41ed66ff))
* **sdk-core:** Merge assets into one array 🧹 ([b7ce50b](https://github.com/paraspell/xcm-tools/commit/b7ce50bc3e29f7b6b0c23ab1aec6f3f714117ef6))
* **sdk-core:** Remove deprecated assetHub, bridgeHub objects 🧹 ([a997907](https://github.com/paraspell/xcm-tools/commit/a997907f4356dc121d633f9bf183ce3d2b392fad))
* **sdk-core:** Remove foreign & native balance methods 🧹 ([5b34577](https://github.com/paraspell/xcm-tools/commit/5b34577e361504a52dde974b356cd1ef1032c550))
* Update [@scure](https://github.com/scure) & [@noble](https://github.com/noble) libs to v2 📦 ([c9e65f1](https://github.com/paraspell/xcm-tools/commit/c9e65f18570f009c239b0cafc5321906225f3b27))


### Documentation

* Add documentation for v12 ([7eb56ba](https://github.com/paraspell/xcm-tools/commit/7eb56ba85d017a042a46aa05b6801e2b14af8801))


### Code Refactoring

* Overhaul error classes ✨ ([eaa27ea](https://github.com/paraspell/xcm-tools/commit/eaa27ea8a16238874830452f80932d185b488dc4))


### Build System

* Migrate packages & visualizer-be to ESM only 🪄 ([2afa5a9](https://github.com/paraspell/xcm-tools/commit/2afa5a94f81adcf3b00c14bb351de6c4c58df16c))

## [11.14.9](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.8...sdk-v11.14.9) (2025-12-09)


### Code Refactoring

* **sdk-core:** Validate destination asset support by location ✨ ([d3383ec](https://github.com/paraspell/xcm-tools/commit/d3383ecadc35b07b4e07ea0cfd7745a4e6defce2))

## [11.14.8](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.7...sdk-v11.14.8) (2025-12-02)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.14.7](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.6...sdk-v11.14.7) (2025-11-29)


### Code Refactoring

* Improve transfers to Ethereum ✨ ([303f0a2](https://github.com/paraspell/xcm-tools/commit/303f0a2c233bdeb3f8b571766c98576b4c1c1ae3))


### Build System

* Perform a monthly maintenance check 🔧 ([1d7a4c3](https://github.com/paraspell/xcm-tools/commit/1d7a4c37cbcf94438b29a1c6e2be2874fc49f7db))

## [11.14.6](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.5...sdk-v11.14.6) (2025-11-26)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.14.5](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.4...sdk-v11.14.5) (2025-11-25)


### Bug Fixes

* Update snapshots ⚙️ ([2bbe052](https://github.com/paraspell/xcm-tools/commit/2bbe05248fb91cde1a93ed6ac5161c1c9e3fbccb))


### Code Refactoring

* **sdk-core:** Fully refactor balance logic 🧹 ([028d65d](https://github.com/paraspell/xcm-tools/commit/028d65d975e93a614e10ed5a8e853cf5eab9fd7b))

## [11.14.4](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.3...sdk-v11.14.4) (2025-11-21)


### Bug Fixes

* **sdk-core:** Add SDK level address validation 📕 ([57c6a2c](https://github.com/paraspell/xcm-tools/commit/57c6a2c9aaef9d0e152d6f4f1de1fe668237f9bc))
* **sdk-core:** Use TypeAndThen for BILL asset 🔧 ([ad07a47](https://github.com/paraspell/xcm-tools/commit/ad07a47dc59d9298ddc2c364db87c5efd42d078e))

## [11.14.3](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.2...sdk-v11.14.3) (2025-11-19)


### Bug Fixes

* Fix router moonbeam transfers & SDK acala balance 🔧 ([baaf2b8](https://github.com/paraspell/xcm-tools/commit/baaf2b8cbd3c7bb13c70ac5d32950e31d0c28994))
* **sdk-core:** Fix min transferable amount incorrect result 🛠️ ([#1469](https://github.com/paraspell/xcm-tools/issues/1469)) ([a964629](https://github.com/paraspell/xcm-tools/commit/a964629012989c0e18b3e590e6dc723e20681f97))
* **xcm-router:** Fix AcalaDex balance validation in getXcmFees 🔧 ([#1470](https://github.com/paraspell/xcm-tools/issues/1470)) ([0aaf854](https://github.com/paraspell/xcm-tools/commit/0aaf854a9fd5ae890284294dafad2e58e51416ee))

## [11.14.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.1...sdk-v11.14.2) (2025-11-14)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.14.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.14.0...sdk-v11.14.1) (2025-11-13)


### Bug Fixes

* **sdk:** Fix e2e errors 🔧 ([4619da8](https://github.com/paraspell/xcm-tools/commit/4619da83cf5fdc7ea384b3d6b2decd1d8146f88c))

## [11.14.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.13.0...sdk-v11.14.0) (2025-11-12)


### Features

* **sdk:** Add support for more specific dry run errors ✨ ([0cdb43d](https://github.com/paraspell/xcm-tools/commit/0cdb43d5ee9516cc509136abeba6638a845c44e2))


### Bug Fixes

* **sdk-core:** improve PAPI enhancer usage ([5e409ab](https://github.com/paraspell/xcm-tools/commit/5e409ab48c5fef002159f0213f04a5f259ff0531))
* Update Assets & Add e2e disabled chains filtering ✨ ([465bdac](https://github.com/paraspell/xcm-tools/commit/465bdaccaf2adff5531743786df98af01cefb359))

## [11.13.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.15...sdk-v11.13.0) (2025-11-11)


### Features

* Remove Composable Finance chain 🧹 ([0475bbc](https://github.com/paraspell/xcm-tools/commit/0475bbc365050f36086526ffd006b038108aefc3))

## [11.12.15](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.14...sdk-v11.12.15) (2025-11-10)


### Bug Fixes

* **sdk-core:** Always use AH as reserve in system asset transfers ⚙️ ([eae3708](https://github.com/paraspell/xcm-tools/commit/eae37087cc5656e1052eecf7ee46939ee5cca1af))


### Code Refactoring

* **sdk-core:** Refactor polkadot xcm asset creation 🔧 ([77203d6](https://github.com/paraspell/xcm-tools/commit/77203d6783b5d73275e35473c4fc52d44a28b501))

## [11.12.14](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.13...sdk-v11.12.14) (2025-11-05)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.13](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.12...sdk-v11.12.13) (2025-11-04)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.12](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.11...sdk-v11.12.12) (2025-11-04)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.11](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.10...sdk-v11.12.11) (2025-11-04)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.10](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.9...sdk-v11.12.10) (2025-11-03)


### Bug Fixes

* **sdk-core:** Fix NeuroWebPaseo minting & Update getXcmFee retry logic 🔧 ([fd0b0b8](https://github.com/paraspell/xcm-tools/commit/fd0b0b8437331568eeb35f6747f24d8f2187e3ce))

## [11.12.9](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.8...sdk-v11.12.9) (2025-10-31)


### Build System

* Perform a monthly maintenance check ⚙️ ([65d72b0](https://github.com/paraspell/xcm-tools/commit/65d72b032251ba023ff5340fce8d737bb884968a))

## [11.12.8](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.7...sdk-v11.12.8) (2025-10-31)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.7](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.6...sdk-v11.12.7) (2025-10-30)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.6](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.5...sdk-v11.12.6) (2025-10-30)


### Bug Fixes

* **sdk-core:** Fix incorrect feeAsset when relay asset is not attached 🔧 ([aefc3eb](https://github.com/paraspell/xcm-tools/commit/aefc3eb19869370bdd4a92819047ad59fc5fa789))

## [11.12.5](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.4...sdk-v11.12.5) (2025-10-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.4](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.3...sdk-v11.12.4) (2025-10-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.3](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.2...sdk-v11.12.3) (2025-10-27)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.1...sdk-v11.12.2) (2025-10-22)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.12.0...sdk-v11.12.1) (2025-10-21)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.12.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.11.0...sdk-v11.12.0) (2025-10-21)


### Code Refactoring

* **xcm-router:** Use native bigint instead of bignumber.js 📦 ([e0d227e](https://github.com/paraspell/xcm-tools/commit/e0d227e3ad0d59578fccf494bd0598c6e2d39b51))

## [11.11.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.10.0...sdk-v11.11.0) (2025-10-14)


### Features

* **sdk-core:** Add getReceivableAmount func to builder 🧱 ([6691a0d](https://github.com/paraspell/xcm-tools/commit/6691a0d294b9df3c4a05e8557ea45d36ff46c0a6))

## [11.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.9.3...sdk-v11.10.0) (2025-10-13)


### Features

* **xcm-router:** Add support for apiOverrides ✨ ([12ac6b8](https://github.com/paraspell/xcm-tools/commit/12ac6b8cdea3479fc486535036bb68253eb09238))

## [11.9.3](https://github.com/paraspell/xcm-tools/compare/sdk-v11.9.2...sdk-v11.9.3) (2025-10-10)


### Bug Fixes

* **sdk-pjs:** Fix PJS dry run & fees implementation 🛠️ ([ac107a9](https://github.com/paraspell/xcm-tools/commit/ac107a91ea5191ee34cdf4d9a364180d2f94183f))

## [11.9.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.9.1...sdk-v11.9.2) (2025-10-10)


### Bug Fixes

* **sdk:** Add PAPI support for legacy chains 🔧 ([5388409](https://github.com/paraspell/xcm-tools/commit/538840978eb132b36ba78e93c19927d553781d11))

## [11.9.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.9.0...sdk-v11.9.1) (2025-10-09)


### Bug Fixes

* **sdk-core:** Add amount all handling for fee functions ✨ ([ceead0e](https://github.com/paraspell/xcm-tools/commit/ceead0ef919080f18123f6289e1d3b2a7f33663c))


### Documentation

* Add "ALL" to docs ([602e896](https://github.com/paraspell/xcm-tools/commit/602e8965f0f0e72f72bc8d0a2b507089f1a1ada0))

## [11.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.6...sdk-v11.9.0) (2025-10-08)


### Features

* **sdk-core:** Add support for ALL amount for local transfers ✨ ([4d06874](https://github.com/paraspell/xcm-tools/commit/4d06874e7365cb55e9522e7b42433118992d7551))

## [11.8.6](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.5...sdk-v11.8.6) (2025-10-06)


### Bug Fixes

* Fix type then teleport to system chains 🔧 ([f0d9cf1](https://github.com/paraspell/xcm-tools/commit/f0d9cf1f574451ea706330b1a59438a319ae9839))
* Perform a monthly check ⚙️ ([e5fba54](https://github.com/paraspell/xcm-tools/commit/e5fba54c4b724b716c20f26ae92e7a0f8d9b0524))
* **sdk-core:** Add relay asset reserve auto-select ✨ ([a7fb4b4](https://github.com/paraspell/xcm-tools/commit/a7fb4b4bd6c18448a70a9fef75e951870c30ae51))


### Tests

* **sdk:** Add dry run bypass E2E tests 🧪 ([36fe5a9](https://github.com/paraspell/xcm-tools/commit/36fe5a9203542334525b34d22d0c8a698ff8cdf3))

## [11.8.5](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.4...sdk-v11.8.5) (2025-09-26)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.8.4](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.3...sdk-v11.8.4) (2025-09-24)


### Bug Fixes

* **sdk-core:** Fix BridgeHub fees 💰 ([e9c4d87](https://github.com/paraspell/xcm-tools/commit/e9c4d87b750b5c1ce506e49ef78d35c09a29ad35))

## [11.8.3](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.2...sdk-v11.8.3) (2025-09-24)


### Bug Fixes

* **sdk-core:** Fix sufficient param calculations ⚙️ ([81327c5](https://github.com/paraspell/xcm-tools/commit/81327c50765dd71574af00dc66159a210b1cf6d4))

## [11.8.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.1...sdk-v11.8.2) (2025-09-22)


### Bug Fixes

* Add delivery fees fetching ⚙️ ([e8a2193](https://github.com/paraspell/xcm-tools/commit/e8a2193734c998e8f9535da39b0ecb872d5a3d56))

## [11.8.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.8.0...sdk-v11.8.1) (2025-09-19)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.7.2...sdk-v11.8.0) (2025-09-19)


### Features

* Add Xode parachain 🪄 ([d051bef](https://github.com/paraspell/xcm-tools/commit/d051bef2eee54dcd4d7d40a7a5395cba0d068068))


### Bug Fixes

* Override XCM Payment API on System chains ([aedb287](https://github.com/paraspell/xcm-tools/commit/aedb2874c72538e6ac41b07d48a8c96cea19a540))
* **xcm-router:** Fix router getXcmFee edge case ⚙️ ([3c52c66](https://github.com/paraspell/xcm-tools/commit/3c52c66840226c367e6ef374c288040a2c08839a))


### Build System

* **assets:** Add some missing locations to chains 🔧 ([9164bb2](https://github.com/paraspell/xcm-tools/commit/9164bb209fcefbe49639a4044c7257223c413a1f))

## [11.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.7.1...sdk-v11.7.2) (2025-09-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.7.0...sdk-v11.7.1) (2025-09-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.6.1...sdk-v11.7.0) (2025-09-16)


### Features

* Add xcm format check using dry-run 👨‍💻 ([0c80198](https://github.com/paraspell/xcm-tools/commit/0c801985aa489f7c233144a39385dc5d0a6f7e70))

## [11.6.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.6.0...sdk-v11.6.1) (2025-09-16)


### Bug Fixes

* Fix compile errors 🛠️ ([3144f89](https://github.com/paraspell/xcm-tools/commit/3144f8926fb9d6d524275f97c69799e6992b1865))

## [11.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.5.1...sdk-v11.6.0) (2025-09-15)


### Features

* Add IntegriteePolkadot parachain 🪄 ([843d4d6](https://github.com/paraspell/xcm-tools/commit/843d4d68f21e9aaf52a95a8040085f1d75023358))


### Build System

* Update PAPI version 📦 ([61fc210](https://github.com/paraspell/xcm-tools/commit/61fc210568e1d4f1dff51aad1c6400435892bda7))

## [11.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.5.0...sdk-v11.5.1) (2025-09-12)


### Bug Fixes

* Use XcmPaymentApi for AH if not execute & Fix transfer info calculations 🛠️ ([70e7434](https://github.com/paraspell/xcm-tools/commit/70e7434ef4a004522e563bca7db63c8e0ee8a7a4))

## [11.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.4.2...sdk-v11.5.0) (2025-09-12)


### Features

* **sdk-core:** Add min transferable amount function 🪄 ([5bf88e1](https://github.com/paraspell/xcm-tools/commit/5bf88e146bd63ef8fc6610efbbffed6fd74fac00))

## [11.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.4.1...sdk-v11.4.2) (2025-09-11)


### Bug Fixes

* Fix Ethereum native asset search for fee queries 🔧 ([c71e004](https://github.com/paraspell/xcm-tools/commit/c71e004ff77c4b036cd75a7914709a819be20134))

## [11.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.4.0...sdk-v11.4.1) (2025-09-10)


### Bug Fixes

* Fix origin fee incorrect currency selected 🔧 ([e875c9b](https://github.com/paraspell/xcm-tools/commit/e875c9b2d34e26a71fda7b86cbde72a3f4a035d4))

## [11.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.3.2...sdk-v11.4.0) (2025-09-10)


### Features

* Add dry run preview 🪄 ([101f25d](https://github.com/paraspell/xcm-tools/commit/101f25da6a4f4fcce9435a948ddeae7b0631cdc5))

## [11.3.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.3.1...sdk-v11.3.2) (2025-09-08)


### Bug Fixes

* **sdk-core:** Temporarily disable Ajuna transfers 🔧 ([031912e](https://github.com/paraspell/xcm-tools/commit/031912e53025697712b6fc1dbee3aeb65b558431))

## [11.3.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.3.0...sdk-v11.3.1) (2025-09-06)


### Bug Fixes

* **sdk-core:** Fix use type and then condition 🔧 ([6b2fd37](https://github.com/paraspell/xcm-tools/commit/6b2fd375f250f433bf69e11827f52accd1cc3d93))

## [11.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.2.4...sdk-v11.3.0) (2025-09-06)


### Features

* Add full asset info to fee queries 🪄 ([0c56240](https://github.com/paraspell/xcm-tools/commit/0c562408361e1e3d4301799b4a5a140893385451))
* Switch system asset transfers to type and then 🛠️ ([f2c3dd5](https://github.com/paraspell/xcm-tools/commit/f2c3dd54d8e90b8f27415f0b8c8f6f3650218678))

## [11.2.4](https://github.com/paraspell/xcm-tools/compare/sdk-v11.2.3...sdk-v11.2.4) (2025-09-02)


### Bug Fixes

* Refactor location localization & fix bifrost dex issues 🔧 ([0d83ded](https://github.com/paraspell/xcm-tools/commit/0d83ded64dae482ac84986475dd76e4a8f714e82))

## [11.2.3](https://github.com/paraspell/xcm-tools/compare/sdk-v11.2.2...sdk-v11.2.3) (2025-08-31)


### Bug Fixes

* Perform monthly maintenance check ([8854677](https://github.com/paraspell/xcm-tools/commit/88546775fbb5ab4b95ec1a1dde9f0c92d99a5bb5))

## [11.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v11.2.1...sdk-v11.2.2) (2025-08-29)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.2.0...sdk-v11.2.1) (2025-08-29)


### Code Refactoring

* Use dryRun bypass in every func ✨ ([5997993](https://github.com/paraspell/xcm-tools/commit/59979932ced5a3d91ee3873d2b470597eb87e7e8))

## [11.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.1.1...sdk-v11.2.0) (2025-08-29)


### Features

* **sdk-core:** Use dryRun root bypass to always show fees 🪄 ([76fee70](https://github.com/paraspell/xcm-tools/commit/76fee703be840203a97eac07d747221c273257ab))

## [11.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.1.0...sdk-v11.1.1) (2025-08-22)


### Bug Fixes

* Re-enable mythos ([4d6027e](https://github.com/paraspell/xcm-tools/commit/4d6027e883745e451287b38d9487a2115602a66d))

## [11.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v11.0.1...sdk-v11.1.0) (2025-08-21)


### Features

* **pallets:** Add assets pallet info to pallets.json 🪄 ([66279f1](https://github.com/paraspell/xcm-tools/commit/66279f17765fccfc72b36d4ffd28b4789de88343))

## [11.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v11.0.0...sdk-v11.0.1) (2025-08-18)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [11.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.10...sdk-v11.0.0) (2025-08-16)


### ⚠ BREAKING CHANGES

* Rename `node` to `chain` 👨‍💻
* Remove multi prefix 🪄

### Features

* Add decimal abstraction feature ✨ ([604ab79](https://github.com/paraspell/xcm-tools/commit/604ab795c219f29b2276e5f0e7b644c26f4a281c))
* Remove multi prefix 🪄 ([2577fd8](https://github.com/paraspell/xcm-tools/commit/2577fd868dca2a06cca452357dc84385910b9c19))
* Rename `node` to `chain` 👨‍💻 ([ec1a66f](https://github.com/paraspell/xcm-tools/commit/ec1a66fc7d6ee3a68f2072516c2fbfd176dbaa14))


### Documentation

* Prepare package docs for v11 ([b533e8b](https://github.com/paraspell/xcm-tools/commit/b533e8bc77f523957483ace131f2965f0644b856))

## [10.11.10](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.9...sdk-v10.11.10) (2025-08-14)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.11.9](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.8...sdk-v10.11.9) (2025-08-13)


### Bug Fixes

* Add missing Moonbeam wh assets 🔧 ([25d5cbc](https://github.com/paraspell/xcm-tools/commit/25d5cbc6a4e3a99f6e30c73c777ef59e560f0139))

## [10.11.8](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.7...sdk-v10.11.8) (2025-08-11)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.11.7](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.6...sdk-v10.11.7) (2025-08-08)


### Code Refactoring

* **sdk-core:** Refactor transferEthAssetViaAh to use shared typeAndThen function 🧹 ([2225b1f](https://github.com/paraspell/xcm-tools/commit/2225b1fae9c64431e14d04d3971f3680b5a12642))

## [10.11.6](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.5...sdk-v10.11.6) (2025-08-06)


### Bug Fixes

* **sdk:** Fix Hydration balance query 🛠️ ([dd27640](https://github.com/paraspell/xcm-tools/commit/dd27640938990c06801deb9e333ab6f853824df1))

## [10.11.5](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.4...sdk-v10.11.5) (2025-08-05)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.11.4](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.3...sdk-v10.11.4) (2025-08-04)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.11.3](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.2...sdk-v10.11.3) (2025-08-03)


### Bug Fixes

* **sdk-core:** Patch transfer_assets to type_and_then 🔧 ([c6718fb](https://github.com/paraspell/xcm-tools/commit/c6718fbf8c963103205ec112b63f5805384b72db))

## [10.11.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.1...sdk-v10.11.2) (2025-08-01)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.11.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.11.0...sdk-v10.11.1) (2025-08-01)


### Bug Fixes

* Run format ([8bf26eb](https://github.com/paraspell/xcm-tools/commit/8bf26ebbb7dcc507182f9ddfe067112a97822d5f))
* **sdk:** Repair AAVE assets Hydration balance queiry ([4b6a829](https://github.com/paraspell/xcm-tools/commit/4b6a82926d226c350e898ae62054b9b6b674621f))
* Update tests for PapiApi file. ([8ed08c3](https://github.com/paraspell/xcm-tools/commit/8ed08c3217073daa5f44b31ee47148d4dd8efbc8))

## [10.11.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.11...sdk-v10.11.0) (2025-07-31)


### Features

* Enhance localhost UX 🪄 ([cb411b4](https://github.com/paraspell/xcm-tools/commit/cb411b4beef70fd55ce1fe55bad5d6dc9bdbc1a8))
* **sdk-core:** Update chains to XCM v5 🪄 ([738de6d](https://github.com/paraspell/xcm-tools/commit/738de6d32f4d636017ca26e32d8a0009c3ad2c0d))


### Bug Fixes

* **assets:** Remove XCM GAR from assets scripts 🔧 ([5a47369](https://github.com/paraspell/xcm-tools/commit/5a47369cca1d142955cd4bb5412d4d601be0725f))


### Documentation

* Add bug bounty into docs🪲 ([085ad79](https://github.com/paraspell/xcm-tools/commit/085ad799f18edb6c088bfe4271cde3c8d9d87a16))
* Add localhost feature ([1a79737](https://github.com/paraspell/xcm-tools/commit/1a79737af79144662771d6ffd316379af3c888bc))
* Fix positioning of bug bounty 🪲 ([18f51e0](https://github.com/paraspell/xcm-tools/commit/18f51e09cc40c01f4e951021c80479412e25ad90))


### Tests

* **sdk:** Add snapshot tests 🧪 ([6e34e92](https://github.com/paraspell/xcm-tools/commit/6e34e920e190e5ae447c964ac905ee546f83b9f9))


### Build System

* Perform a monthly maintenance check 🧹 ([6a5d4ab](https://github.com/paraspell/xcm-tools/commit/6a5d4ab8838d70ed81582fb3e7abcc54a400ae77))

## [10.10.11](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.10...sdk-v10.10.11) (2025-07-22)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.10.10](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.9...sdk-v10.10.10) (2025-07-22)


### Bug Fixes

* **sdk-core:** Fix incorrect DOT fees 🛠️ ([8bc61f9](https://github.com/paraspell/xcm-tools/commit/8bc61f9660269af414943c2011b2ca16fa7f0029))


### Documentation

* Add contact options ([0709bb2](https://github.com/paraspell/xcm-tools/commit/0709bb26210a3c97b913e7518eba01f400a10cd8))

## [10.10.9](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.8...sdk-v10.10.9) (2025-07-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.10.8](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.7...sdk-v10.10.8) (2025-07-16)


### Bug Fixes

* **sdk:** Fix getTransferableAmount 🔧 ([3088794](https://github.com/paraspell/xcm-tools/commit/3088794b62b625b5e8a780c09217d5a2f4bca627))

## [10.10.7](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.6...sdk-v10.10.7) (2025-07-14)


### Bug Fixes

* **sdk-core:** Fix execute swap transfer amountOut 🔧 ([2db8414](https://github.com/paraspell/xcm-tools/commit/2db8414f5de18a7a04ef9ac679fc8caad9d6ce6c))

## [10.10.6](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.5...sdk-v10.10.6) (2025-07-12)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.10.5](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.4...sdk-v10.10.5) (2025-07-11)


### Continuous Integration

* Add assets update Github action ✨ ([be9952a](https://github.com/paraspell/xcm-tools/commit/be9952a394840c883ad4faba487f2545bcf25756))

## [10.10.4](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.3...sdk-v10.10.4) (2025-07-10)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.10.3](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.2...sdk-v10.10.3) (2025-07-08)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.10.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.1...sdk-v10.10.2) (2025-07-08)


### Bug Fixes

* **xcm-router:** Fix fee query currencies 🔧 ([a09ccf8](https://github.com/paraspell/xcm-tools/commit/a09ccf809fe0079b107dfc27c032a1e0eadffc87))

## [10.10.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.10.0...sdk-v10.10.1) (2025-07-04)


### Bug Fixes

* Fix execute transfer edge cases 🔧 ([56921e0](https://github.com/paraspell/xcm-tools/commit/56921e06267262c108f937da3320f6fb4e6d2fa3))

## [10.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.9.0...sdk-v10.10.0) (2025-07-04)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.8.3...sdk-v10.9.0) (2025-07-03)


### Features

* **xcm-router:** Add support for 1-click transfer -&gt; swaps 🪄✨ ([32925d0](https://github.com/paraspell/xcm-tools/commit/32925d04d4833ec6deb67491b1855b89a6d8f9be))


### Bug Fixes

* **sdk-core:** Fix Mythos transfer & AH fee events 🛠️ ([cd4beb9](https://github.com/paraspell/xcm-tools/commit/cd4beb9da60f4dc5fcbc69e9eda3f29e1bcf2ba1))

## [10.8.3](https://github.com/paraspell/xcm-tools/compare/sdk-v10.8.2...sdk-v10.8.3) (2025-07-01)


### Bug Fixes

* **sdk:** Default to native asset on origin when using XcmPaymentApi 🔧 ([a16d161](https://github.com/paraspell/xcm-tools/commit/a16d161ec2627c6c7f81d5dd3daa45aaab515691))

## [10.8.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.8.1...sdk-v10.8.2) (2025-06-30)


### Build System

* Perform a monthly maintenance check ✨ ([9ac0349](https://github.com/paraspell/xcm-tools/commit/9ac0349d2a8e02f850588a434ffaf8d7065da128))

## [10.8.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.8.0...sdk-v10.8.1) (2025-06-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.7.2...sdk-v10.8.0) (2025-06-20)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.7.1...sdk-v10.7.2) (2025-06-20)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.7.0...sdk-v10.7.1) (2025-06-19)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.6.0...sdk-v10.7.0) (2025-06-19)


### Features

* **sdk-core:** Add execute transfers for Hydration ✨ ([d1e741a](https://github.com/paraspell/xcm-tools/commit/d1e741a8f77691c26c678d6f2178e31faf38202b))

## [10.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.5.2...sdk-v10.6.0) (2025-06-18)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.5.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.5.1...sdk-v10.5.2) (2025-06-13)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.5.0...sdk-v10.5.1) (2025-06-13)


### Bug Fixes

* **sdk:** Prefer to use XcmPaymentApi for fee calculation ✨ ([8421510](https://github.com/paraspell/xcm-tools/commit/84215108db522624d70aabc1c88036808f971b05))

## [10.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.10...sdk-v10.5.0) (2025-06-12)


### Documentation

* Add supportedDestination query ([9da0509](https://github.com/paraspell/xcm-tools/commit/9da050914ad8b4bbc436f6680d46ab2d1983312c))
* Update the supported query ([9184f1a](https://github.com/paraspell/xcm-tools/commit/9184f1ab7fe08ca7655a09ef632446f734695e6a))

## [10.4.10](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.9...sdk-v10.4.10) (2025-06-12)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.9](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.8...sdk-v10.4.9) (2025-06-11)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.8](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.7...sdk-v10.4.8) (2025-06-10)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.7](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.6...sdk-v10.4.7) (2025-06-10)


### Documentation

* Add senderAddress as recommended ([3b40e4f](https://github.com/paraspell/xcm-tools/commit/3b40e4f8dbc33bcaf1aadd16c6d014a4c1e21b8a))

## [10.4.6](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.5...sdk-v10.4.6) (2025-06-10)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.5](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.4...sdk-v10.4.5) (2025-06-10)


### Bug Fixes

* **sdk:** Fix Moonbeam dest fee calculation 🛠️ ([3aaafb0](https://github.com/paraspell/xcm-tools/commit/3aaafb0bd9121311df06bbdacfbddff777302e92))

## [10.4.4](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.3...sdk-v10.4.4) (2025-06-09)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.3](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.2...sdk-v10.4.3) (2025-06-06)


### Bug Fixes

* **sdk-core:** Allow different fee assets for execute call ✨ ([763685d](https://github.com/paraspell/xcm-tools/commit/763685de9d205d1654249903db06e0c2ed31ad07))

## [10.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.1...sdk-v10.4.2) (2025-06-05)


### Bug Fixes

* Moonbeam dest fee & AH bridged KSM transfer 🛠️ ([e126c9f](https://github.com/paraspell/xcm-tools/commit/e126c9f32b56fe6784aa65c643100a1c538e51bf))

## [10.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.4.0...sdk-v10.4.1) (2025-06-05)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.3.1...sdk-v10.4.0) (2025-06-04)


### Documentation

* Add latest news ([60226ca](https://github.com/paraspell/xcm-tools/commit/60226ca85455ebde887a27f7584cb080cfa49cea))


### Code Refactoring

* Rename xcm call section property to method 𝌡 ([20fafb3](https://github.com/paraspell/xcm-tools/commit/20fafb38ae783343a428c860091ea67be53208f6))

## [10.3.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.3.0...sdk-v10.3.1) (2025-05-30)


### Code Refactoring

* Perform a monthly maintenance check ✨📆 ([bcfe0bd](https://github.com/paraspell/xcm-tools/commit/bcfe0bdeb645ebe3048b354cb4f242e9df0b02cf))
* **xcm-router:** Rewrite AssetHub DEX to PAPI 🛠️ ([8077a2c](https://github.com/paraspell/xcm-tools/commit/8077a2c3e54d9cc8b0f86c83d2f997bf46050df4))

## [10.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.2.0...sdk-v10.3.0) (2025-05-29)


### Features

* Migrate sdk-core to viem 🪄 ([f1fc5d6](https://github.com/paraspell/xcm-tools/commit/f1fc5d67eeb2b9bcebcdfa8981d8a57644191707))

## [10.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.7...sdk-v10.2.0) (2025-05-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.1.7](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.6...sdk-v10.1.7) (2025-05-28)


### Documentation

* Fix grammar ([5d99c8a](https://github.com/paraspell/xcm-tools/commit/5d99c8a49049cbf7c50da7121eb88ae7f9fb44e2))
* Improve grammar ([0217c3d](https://github.com/paraspell/xcm-tools/commit/0217c3d01e2377b2b18feb8752bca86712cf373e))

## [10.1.6](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.5...sdk-v10.1.6) (2025-05-28)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.1.5](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.4...sdk-v10.1.5) (2025-05-27)


### Bug Fixes

* **sdk:** Fix destination fees when feeAsset is specified on AHP 🪄 ([b350d8c](https://github.com/paraspell/xcm-tools/commit/b350d8c6daf11053efac42c7fbd0539ba3fff30e))

## [10.1.4](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.3...sdk-v10.1.4) (2025-05-27)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.1.3](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.2...sdk-v10.1.3) (2025-05-27)


### Bug Fixes

* **sdk:** Handle dryRun version for all nodes ✨ ([21eb7bf](https://github.com/paraspell/xcm-tools/commit/21eb7bfe02685d609c0526b01e1de1a4ec1271f3))

## [10.1.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.1...sdk-v10.1.2) (2025-05-27)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [10.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.1.0...sdk-v10.1.1) (2025-05-26)


### Bug Fixes

* **sdk-core:** Fix incorrect origin when calculating dest fee 🛠️ ([6acebf1](https://github.com/paraspell/xcm-tools/commit/6acebf148c437f1cd7e5885e9b17eb82cce1aaf6))

## [10.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v10.0.2...sdk-v10.1.0) (2025-05-26)


### Features

* **sdk-core:** Enhance getTransferInfo ✨ ([bd568e0](https://github.com/paraspell/xcm-tools/commit/bd568e0a38d240224dea6adbc4791ad7a8674e26))

## [10.0.2](https://github.com/paraspell/xcm-tools/compare/sdk-v10.0.1...sdk-v10.0.2) (2025-05-23)


### Bug Fixes

* Use custom errors instead of generic errors to prevent HTTP 500 🔧 ([1e192da](https://github.com/paraspell/xcm-tools/commit/1e192da24e472997cb7b96901f8f2c7507a90630))

## [10.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v10.0.0...sdk-v10.0.1) (2025-05-22)


### Bug Fixes

* **sdk-core:** Use conversion fee if fee asset specified 🔧 ([01921b1](https://github.com/paraspell/xcm-tools/commit/01921b13c1f75761505a55a4579b45047f57503f))


### Documentation

* Add fee asset to transfer info queries ([91e5e95](https://github.com/paraspell/xcm-tools/commit/91e5e9544b6aed384310989ddb9c0fcf3f366885))

## [10.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v9.2.2...sdk-v10.0.0) (2025-05-21)


### ⚠ BREAKING CHANGES

* **sdk-core:** Refactor transfer / fee helper functions 👷

### Documentation

* Add refactored Transfer info queries ([61b5863](https://github.com/paraspell/xcm-tools/commit/61b58637ed886e7c36793cf78bd9b66eb08f4ac1))


### Code Refactoring

* **sdk-core:** Refactor transfer / fee helper functions 👷 ([1b33cb7](https://github.com/paraspell/xcm-tools/commit/1b33cb704fdca2b7c80d53384210761d3a85a76a))

## [9.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v9.2.1...sdk-v9.2.2) (2025-05-20)


### Bug Fixes

* Fix Polimec dryRun & add native asset multi-location 🔧 ([5043d7d](https://github.com/paraspell/xcm-tools/commit/5043d7dafc8dda9fa5bc93590e1012e912d9d458))

## [9.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v9.2.0...sdk-v9.2.1) (2025-05-19)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [9.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v9.1.2...sdk-v9.2.0) (2025-05-17)


### Features

* **xcm-router:** Add router XCM fees query 🪄 ([4b31830](https://github.com/paraspell/xcm-tools/commit/4b31830bbd36d91f49ca49101629185f529cc096))

## [9.1.2](https://github.com/paraspell/xcm-tools/compare/sdk-v9.1.1...sdk-v9.1.2) (2025-05-16)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [9.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v9.1.0...sdk-v9.1.1) (2025-05-16)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [9.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v9.0.0...sdk-v9.1.0) (2025-05-15)


### Features

* **xcm-router:** Add asset pairs checks & expose function ✨ ([8c0d6a3](https://github.com/paraspell/xcm-tools/commit/8c0d6a3767cd54bdfed5b7a4905876fcd0bae22e))


### Miscellaneous Chores

* **main:** release main libraries ([7d1a8bd](https://github.com/paraspell/xcm-tools/commit/7d1a8bd18709af151783235794ea63efc6acfe89))

## [9.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v9.0.0...sdk-v9.0.0) (2025-05-14)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [9.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.16.0...sdk-v9.0.0) (2025-05-13)


### Miscellaneous Chores

* Fix readmes ([ee3a239](https://github.com/paraspell/xcm-tools/commit/ee3a23935b177c5f4fe616d7d4215e5985486066))
* Reorganize readmes ([4256ecd](https://github.com/paraspell/xcm-tools/commit/4256ecdc0b24e0fe1b81e7c1d2745c44c80610f2))


### Tests

* Fix SDK e2e tests 🔧 ([dd01275](https://github.com/paraspell/xcm-tools/commit/dd0127515c9c26782ca53a9382fa99f9a25f4c51))

## [8.16.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.15.2...sdk-v8.16.0) (2025-05-12)


### Features

* **sdk-core:** Add SS58 address conversion 🪄 ([be1dbd6](https://github.com/paraspell/xcm-tools/commit/be1dbd648d132b5e8ba39e3773192af2407ba4af))


### Miscellaneous Chores

* Add SS58 Conversion query ([e7f32f1](https://github.com/paraspell/xcm-tools/commit/e7f32f1f4f448c5603f5efcd9de3e2a73cba74d5))

## [8.15.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.15.1...sdk-v8.15.2) (2025-05-09)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.15.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.15.0...sdk-v8.15.1) (2025-05-09)


### Bug Fixes

* Fix Moonbeam ERC-20 asset balance fetching 🔧 ([5cb497b](https://github.com/paraspell/xcm-tools/commit/5cb497bd293b6ec92a95d04097e8ff07924296a7))


### Miscellaneous Chores

* Update docs for sdk and api ([472daf2](https://github.com/paraspell/xcm-tools/commit/472daf2f458d8f674faeafb7cd11f53878032133))

## [8.15.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.14.0...sdk-v8.15.0) (2025-05-07)


### Miscellaneous Chores

* Add docs for Fee asset query ([51a0fea](https://github.com/paraspell/xcm-tools/commit/51a0feaee1565a1318aa358e08a8a616dab1319d))

## [8.14.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.13.2...sdk-v8.14.0) (2025-05-07)


### Features

* **sdk:** Add papi client pool 🪄 ([41f4597](https://github.com/paraspell/xcm-tools/commit/41f459710e986e1eaf5414d66d9291675886f3b9))

## [8.13.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.13.1...sdk-v8.13.2) (2025-05-06)


### Bug Fixes

* **sdk-core:** Fix dry run errors on Kusama ecosystem 🛠️ ([3fda754](https://github.com/paraspell/xcm-tools/commit/3fda75434dc25f4fa6bb7a4e61875869271ee916))

## [8.13.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.13.0...sdk-v8.13.1) (2025-05-05)


### Bug Fixes

* **sdk-core:** Fix incorrect balances returning on AH 🔧 ([d7b870d](https://github.com/paraspell/xcm-tools/commit/d7b870decca5b288fe760497ec022716190d0557))


### Build System

* Update polkadot-api version 📦 ([9e2957f](https://github.com/paraspell/xcm-tools/commit/9e2957f628ff3662e7e1ed6338fe472653fe742a))

## [8.13.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.12.1...sdk-v8.13.0) (2025-05-05)


### Features

* Improve dryRun function to check destination ✨ ([8c78c8c](https://github.com/paraspell/xcm-tools/commit/8c78c8c922d8b2b53b8979d0951586e81fc48ce3))


### Miscellaneous Chores

* Update senderAddress parameter ([07b4ab5](https://github.com/paraspell/xcm-tools/commit/07b4ab591e0bd54785b5d885834da92f04b15b3a))

## [8.12.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.12.0...sdk-v8.12.1) (2025-05-01)


### Bug Fixes

* Fix Moonbeam -&gt; Ethereum transfer 🔧 ([8981eaf](https://github.com/paraspell/xcm-tools/commit/8981eaf9832a9145b31bbfc941136ebdcad33378))

## [8.12.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.11.1...sdk-v8.12.0) (2025-04-30)


### Features

* **sdk-core:** Add XCM fee queries ✨ ([1bcca3f](https://github.com/paraspell/xcm-tools/commit/1bcca3f45d45c47714a1ffb20d32c83486df2179))


### Miscellaneous Chores

* Perform monthly maintenance check ✨ ([2922557](https://github.com/paraspell/xcm-tools/commit/292255751429cb59dc5086b3f4dd93b4b4ee8f21))
* **xcm-tools:** Add XCM fee query docs ([96cd0be](https://github.com/paraspell/xcm-tools/commit/96cd0be399a63382fd673c5360a135dafc5b713a))

## [8.11.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.11.0...sdk-v8.11.1) (2025-04-29)


### Miscellaneous Chores

* **sdk:** Add fee asset ([c0738ae](https://github.com/paraspell/xcm-tools/commit/c0738aece3a9348bd87b1d0b6af898242fafa994))
* **xcm-tools:** Add Local transfers ([3a37b22](https://github.com/paraspell/xcm-tools/commit/3a37b222a40d0475a48646bcd5653d6ba6c4de65))

## [8.11.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.10.0...sdk-v8.11.0) (2025-04-22)


### Features

* **sdk-core:** Add support for local transfers 🪄 ([fcefd1a](https://github.com/paraspell/xcm-tools/commit/fcefd1a3fe0ea93c5701c9544f43ae9f870597d3))

## [8.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.10...sdk-v8.10.0) (2025-04-17)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.10](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.9...sdk-v8.9.10) (2025-04-15)


### Bug Fixes

* Handle bifrost dry-run call 🔧 ([96a6dac](https://github.com/paraspell/xcm-tools/commit/96a6dac178a5cf709a350deb3d056b4aed37a290))

## [8.9.9](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.8...sdk-v8.9.9) (2025-04-14)


### Bug Fixes

* Add Ethereum bridge status checks 🛠️ ([7347cca](https://github.com/paraspell/xcm-tools/commit/7347cca0b43fc900028951db05b2217b3be19573))

## [8.9.8](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.7...sdk-v8.9.8) (2025-04-10)


### Bug Fixes

* **xcm-api:** Change dry-run unsupported node error to 400 🪛 ([80cf395](https://github.com/paraspell/xcm-tools/commit/80cf39578276b8be02b6719b70c658483e2e9841))

## [8.9.7](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.6...sdk-v8.9.7) (2025-04-09)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.6](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.5...sdk-v8.9.6) (2025-04-07)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.5](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.4...sdk-v8.9.5) (2025-04-07)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.4](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.3...sdk-v8.9.4) (2025-04-06)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.3](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.2...sdk-v8.9.3) (2025-04-01)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.1...sdk-v8.9.2) (2025-03-27)


### Miscellaneous Chores

* Perform a monthly check 🪄 ([d0e49e1](https://github.com/paraspell/xcm-tools/commit/d0e49e1d808e81e3179ff64a714f89559b46c6f8))
* Perform a monthly check 🪄 ([baa54a1](https://github.com/paraspell/xcm-tools/commit/baa54a1e37ea1324643005c813983fe5ef86dbf8))

## [8.9.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.9.0...sdk-v8.9.1) (2025-03-24)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.8.0...sdk-v8.9.0) (2025-03-18)


### Code Refactoring

* Create separate packages for assets and common code ✨ ([d1ed352](https://github.com/paraspell/xcm-tools/commit/d1ed3523e86219916e810fffa06e53b2a3ef96ea))
* Create separate packages for assets and common code e ✨ ([371b3ec](https://github.com/paraspell/xcm-tools/commit/371b3ec72558e2177c6d7129871820ad50a02a4e))

## [8.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.7.1...sdk-v8.8.0) (2025-03-13)


### Features

* **xcm-router:** Add support for precise exchange auto-select ✨ ([ee018a3](https://github.com/paraspell/xcm-tools/commit/ee018a38f72cba5b8e20b4f7d537a6ad4027f92a))

## [8.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.7.0...sdk-v8.7.1) (2025-03-13)


### Miscellaneous Chores

* **sdk:** Synchronize main versions

## [8.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.6.2...sdk-v8.7.0) (2025-03-12)


### Features

* **sdk-core:** Add support for PolkadotXCM execute transfers ✨ ([7387c96](https://github.com/paraspell/xcm-tools/commit/7387c96ab45dbc4e20cfa8254f808c5d621504b7))
* **sdk-core:** Add support for PolkadotXCM execute transfers ✨ ([3fee6ac](https://github.com/paraspell/xcm-tools/commit/3fee6ac6f45808758ebcbf1fedddbd3e825bcbd2))

## [8.6.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.6.1...sdk-v8.6.2) (2025-03-11)


### Code Refactoring

* **sdk-core:** Refactor override currency logic 🔧 ([6f4f636](https://github.com/paraspell/xcm-tools/commit/6f4f63685402907efb18b6346ce4c189773d219f))
* **sdk-core:** Refactor override currency logic 🔧 ([905e9c5](https://github.com/paraspell/xcm-tools/commit/905e9c5355fd7e0f1e8defbef34d4247e6b39f9d))

## [8.6.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.6.0...sdk-v8.6.1) (2025-03-10)


### Code Refactoring

* Improve builder type safety 🔧 ([41389de](https://github.com/paraspell/xcm-tools/commit/41389dee44246fc83d46f45512f97433fd773b50))
* **playground:** Use builder method for dry-run 🔧 ([915662f](https://github.com/paraspell/xcm-tools/commit/915662f88103de5e6bc060f10fbef4ea73acc7d5))


### Tests

* **sdk-core:** Add assets E2E tests 🧪 ([e3dee4e](https://github.com/paraspell/xcm-tools/commit/e3dee4edd4d80cb4a806ed711862e5b9e3bb862e))


### Build System

* Add sort-imports ESlint rule ✨ ([d9bd402](https://github.com/paraspell/xcm-tools/commit/d9bd4024ba87f6c8fedad012100ea76fdf7658c8))

## [8.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.5.3...sdk-v8.6.0) (2025-02-28)


### Features

* **xcm-router:** Add support for AssetHub DEX ✨ ([274ad41](https://github.com/paraspell/xcm-tools/commit/274ad41d8e7f70f327d2918a8d2fd0aca5374101))


### Miscellaneous Chores

* Perform monthly check 🔧 ([fdcb194](https://github.com/paraspell/xcm-tools/commit/fdcb194681947b4e92ff8b34ebd7b3c84e6d0048))

## [8.5.3](https://github.com/paraspell/xcm-tools/compare/sdk-v8.5.2...sdk-v8.5.3) (2025-02-25)


### Bug Fixes

* Add PAPI support for Moonbeam -&gt; Ethereum transfer ✨ ([84b80c3](https://github.com/paraspell/xcm-tools/commit/84b80c3539106313b6cfa90279f1eee249ecabdd))
* Remove ahAddress field in favor of senderAddress & Router fixes 🔧 ([9c2680a](https://github.com/paraspell/xcm-tools/commit/9c2680afe64caec8b7e91b2e1a584cf8e527eb8e))

## [8.5.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.5.1...sdk-v8.5.2) (2025-02-21)


### Bug Fixes

* **sdk-core:** Accept public key address 📇 ([46ed82d](https://github.com/paraspell/xcm-tools/commit/46ed82d6c140b2a02d5449e10b2d3df0a49f10cd))

## [8.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.5.0...sdk-v8.5.1) (2025-02-19)


### Bug Fixes

* **sdk-core:** Add multi-locations to native assets ([8e40da1](https://github.com/paraspell/xcm-tools/commit/8e40da1450722e37de7cf0365a806e424b58c453))

## [8.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.4.2...sdk-v8.5.0) (2025-02-18)


### Features

* Add eth fee function & new transfers ✨ ([0ec3c78](https://github.com/paraspell/xcm-tools/commit/0ec3c78e449c58640b4f439eeb5a32b332d70e92))

## [8.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.4.1...sdk-v8.4.2) (2025-02-17)


### Miscellaneous Chores

* **sdk:** Synchronize SDKgroup versions

## [8.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.4.0...sdk-v8.4.1) (2025-02-14)


### Miscellaneous Chores

* **sdk:** Synchronize SDKgroup versions

## [8.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.3.1...sdk-v8.4.0) (2025-02-13)


### Miscellaneous Chores

* **sdk:** Synchronize SDKgroup versions

## [8.3.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.3.0...sdk-v8.3.1) (2025-02-11)


### Miscellaneous Chores

* **sdk:** Synchronize SDKgroup versions

## [8.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.2.2...sdk-v8.3.0) (2025-02-11)


### Bug Fixes

* **xcm-router:** Modify fee calculations ([9e0f19b](https://github.com/paraspell/xcm-tools/commit/9e0f19bab007b58033dacde352e2529530b380b5))

## [8.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.2.1...sdk-v8.2.2) (2025-02-08)


### Miscellaneous Chores

* **sdk:** Synchronize SDKgroup versions

## [8.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.2.0...sdk-v8.2.1) (2025-01-27)


### Bug Fixes

* **sdk-core:** Fix dry run 🔧 ([7864be5](https://github.com/paraspell/xcm-tools/commit/7864be50ff1de8a398920e44a6d4eb2bcbc217a7))

## [8.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.1.0...sdk-v8.2.0) (2025-01-25)


### Bug Fixes

* Fix batch transfers for PAPI & Improve playground symbol selection ✨ ([e6f38b1](https://github.com/paraspell/xcm-tools/commit/e6f38b17bdb7dd9cdc6d898485c7ba2a2ed8e191))
* **playground:** Improve mobile responsivity📱 ([ecdf91b](https://github.com/paraspell/xcm-tools/commit/ecdf91b14882b72b637f800cd76d08f1ecf8f6aa))


### Miscellaneous Chores

* Perform monthly check 🔧 ([b459bc4](https://github.com/paraspell/xcm-tools/commit/b459bc48044711b02e3ed1bf0ea1d9ddecd32098))

## [8.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v8.0.3...sdk-v8.1.0) (2025-01-16)


### Features

* **sdk-core:** Add builder method for api disconnecting & Update docs ([5771425](https://github.com/paraspell/xcm-tools/commit/5771425b5c33ae788c03171d5c27c755a9add1d1))


### Code Refactoring

* **xcm-api:** Use automatic api creating ✨ ([3e840b1](https://github.com/paraspell/xcm-tools/commit/3e840b1ab1d141c97bfd6322d83a62d4199d9305))


### Tests

* Refactor and improve SDK e2e tests 🧪 ([7220d0d](https://github.com/paraspell/xcm-tools/commit/7220d0dc529ab7e08a35cc3cb2e87e5569634792))

## [8.0.3](https://github.com/paraspell/xcm-tools/compare/sdk-v8.0.2...sdk-v8.0.3) (2025-01-06)


### Bug Fixes

* Fix Evm Moonbeam transfer for PAPI 🔧 ([1e29cfa](https://github.com/paraspell/xcm-tools/commit/1e29cfa93308dceacd35ba5ca17f6e2d2d7b6288))
* Fix package json warnings 🔧 ([de6ea5d](https://github.com/paraspell/xcm-tools/commit/de6ea5df89513753b7a83e4053121a4b207a97c5))

## [8.0.2](https://github.com/paraspell/xcm-tools/compare/sdk-v8.0.1...sdk-v8.0.2) (2025-01-03)


### Bug Fixes

* Improve EVM builder ✨ ([76afbf3](https://github.com/paraspell/xcm-tools/commit/76afbf3505460fbe85d4a91190a45e14cd8f2491))

## [8.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v8.0.0...sdk-v8.0.1) (2025-01-03)


### Bug Fixes

* Enable support for bigint literals ✨ ([0090106](https://github.com/paraspell/xcm-tools/commit/0090106babe2dcecf66d4eaa532d3963a230958b))
* Fix assets export 🛠️ ([cdf1d03](https://github.com/paraspell/xcm-tools/commit/cdf1d03a90e11c9f15a76c6fd77475f89e71d536))
* **sdk-core:** Remove keep alive feature 🔧 ([5d7761e](https://github.com/paraspell/xcm-tools/commit/5d7761ede0c87e7b6c00e4d1f416323409211870))
* Update Rollup TypeScript plugin to official version ⬆ ([20c0f25](https://github.com/paraspell/xcm-tools/commit/20c0f25224a86b859ac1ad043c5cf04febdf743e))

## [8.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.10...sdk-v8.0.0) (2024-12-29)


### ⚠ BREAKING CHANGES

* Split SDK into separate packages for PJS and PAPI ✨
* **sdk:** Refactor transfer Builder to explicitly include from, to parameters for relaychains

### Features

* **playground:** Add support for multi-assets to playground 🛝 ([132f475](https://github.com/paraspell/xcm-tools/commit/132f4753e49f89f479cd29043b67917ad9993755))
* **sdk-core:** Add support for pallet/method override ✨ ([aa11c6b](https://github.com/paraspell/xcm-tools/commit/aa11c6b0b8484b7566d76b6d2c6bf1821b840b6d))
* **sdk:** Add dry run support ✨ ([b544a7f](https://github.com/paraspell/xcm-tools/commit/b544a7f58951f2e4830147641b80c1bfe24fc0bb))
* **sdk:** Add fail-safe support ✨ ([18b1328](https://github.com/paraspell/xcm-tools/commit/18b1328ba3f079d03adebc67ba2d15634d115055))
* **sdk:** Add support for Moonbeam EVM transfers ✨ ([d30ba8e](https://github.com/paraspell/xcm-tools/commit/d30ba8e941c9f0835b35d9887339e88e9f1986e8))
* **sdk:** Refactor transfer Builder to explicitly include from, to parameters for relaychains ([395b45e](https://github.com/paraspell/xcm-tools/commit/395b45e2d1bfe68c84cea7d19b44e16f2a3b4cd8))
* Split SDK into separate packages for PJS and PAPI ✨ ([ff465e9](https://github.com/paraspell/xcm-tools/commit/ff465e92e57640f525c7d350afec0b9dcf364453))


### Bug Fixes

* **sdk:** Fix Dry run call for relaychains 🛠️ ([4c9a35d](https://github.com/paraspell/xcm-tools/commit/4c9a35d68fba5734337f9b490fc2384a18521dbe))
* **sdk:** Fix PAPI client automatic disconnect 🔧 ([f858e03](https://github.com/paraspell/xcm-tools/commit/f858e0390cb50964b64b6b84f0ccf1ab30c58185))


### Miscellaneous Chores

* Perform monthly maintenance check  👨‍🔧 ([a85c3bd](https://github.com/paraspell/xcm-tools/commit/a85c3bd427b6d1d829155bf32a4524637eb78a1f))
* **sdk:** Add changes ([64af95c](https://github.com/paraspell/xcm-tools/commit/64af95c3eaba8003793e2ed56c50ebeb92921554))
* **sdk:** fix readme ([0ec4dcc](https://github.com/paraspell/xcm-tools/commit/0ec4dcc25fc381001e0d4827bd2d41e92ac872e5))
* **xcm-tools:** Add readme ([4de56b2](https://github.com/paraspell/xcm-tools/commit/4de56b24d62a3158e07a701334b81ed2d1722a98))
* **xcm-tools:** Update readme ([c10bdbb](https://github.com/paraspell/xcm-tools/commit/c10bdbb8ce16b5e8700c30f8b82d1912f604b966))


### Continuous Integration

* Update Node.js to v22 LTS 📦 ([f7d4902](https://github.com/paraspell/xcm-tools/commit/f7d49029e295fb4bd3840ab27abe40d3168beae5))

## [7.2.10](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.9...sdk-v7.2.10) (2024-12-17)


### Bug Fixes

* **sdk:** Fix Moonbeam balance querying 🛠️ ([83360eb](https://github.com/paraspell/xcm-tools/commit/83360ebb1daf62ace1ce3bd52aeb25671c534528))

## [7.2.9](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.8...sdk-v7.2.9) (2024-12-16)


### Bug Fixes

* **sdk:** Fix Moonbeam foreign assets 🔧 ([cf046df](https://github.com/paraspell/xcm-tools/commit/cf046dffb8687d4c3ed5c70a60cc55eccdfbb945))

## [7.2.8](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.7...sdk-v7.2.8) (2024-12-14)


### Bug Fixes

* **sdk:** Fix incomplete Assethub asset symbols 🔧 ([f03aa32](https://github.com/paraspell/xcm-tools/commit/f03aa32e243051e9caf3474884863e737bc7030e))

## [7.2.7](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.6...sdk-v7.2.7) (2024-12-11)


### Bug Fixes

* **sdk:** Fix Centrifuge balance query 🔧 ([f780996](https://github.com/paraspell/xcm-tools/commit/f78099684042d4b2427cc258a7c62464d2d1e897))

## [7.2.6](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.5...sdk-v7.2.6) (2024-12-07)


### Bug Fixes

* **sdk:** Add existential deposits for foreign assets ✨ ([0c9b2bf](https://github.com/paraspell/xcm-tools/commit/0c9b2bfbb5bdc7309b74af21c7dfcef35aac2967))

## [7.2.5](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.4...sdk-v7.2.5) (2024-11-30)


### Miscellaneous Chores

* Perform November monthly check 🔧 ([6aceb38](https://github.com/paraspell/xcm-tools/commit/6aceb38be5fd65c9f7dbfd037bdcc947c9cf37d8))

## [7.2.4](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.3...sdk-v7.2.4) (2024-11-26)


### Bug Fixes

* **sdk:** Fix transfer from Polimec to AHP 🔧 ([c2b116c](https://github.com/paraspell/xcm-tools/commit/c2b116c4bd6250c3a58cf2c587543b8c9d93ccc1))


### Code Refactoring

* **sdk:** Refactor ParaToPara and ParaToRelay transfer function 🧑‍💻 ([4d49456](https://github.com/paraspell/xcm-tools/commit/4d49456273141a9b973cb31d481331c542e96dac))
* **sdk:** Refactor transferRelayToPara function 🔧 ([608ff63](https://github.com/paraspell/xcm-tools/commit/608ff638c012fd9c69d44097317d31f424855ede))

## [7.2.3](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.2...sdk-v7.2.3) (2024-11-24)


### Bug Fixes

* Add destination address checks ([f072da7](https://github.com/paraspell/xcm-tools/commit/f072da7c032ed9fb871191f4975115e779608ed0))
* **sdk:** Fix Moonbeam & Moonriver transfer 🔧 ([f5343f3](https://github.com/paraspell/xcm-tools/commit/f5343f354de1a2568c363facbff455db4a1dfb42))
* **xcm-api:** Remove old XCM API code 👴 ([973dfde](https://github.com/paraspell/xcm-tools/commit/973dfde2cc6206ebdee90b45bda1cd871c0063b3))

## [7.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.1...sdk-v7.2.2) (2024-11-19)


### Bug Fixes

* **sdk:** Fix getOriginFeeDetails API disconnect 🛠️ ([346ecd0](https://github.com/paraspell/xcm-tools/commit/346ecd0c953f861850290da8ca1494f643388a48))
* **sdk:** Properly disconnect auto-created API client ✅ ([50735d5](https://github.com/paraspell/xcm-tools/commit/50735d59188c093de293836329bed474cd4c815b))

## [7.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v7.2.0...sdk-v7.2.1) (2024-11-19)


### Bug Fixes

* **sdk:** Fix Bifrost balance fetching 🔧 ([50455ef](https://github.com/paraspell/xcm-tools/commit/50455ef9e72a25fbfc820583e11d7b05651228a0))

## [7.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v7.1.2...sdk-v7.2.0) (2024-11-16)


### Features

* **sdk:** Add asset search by multi-location ✨ ([54d0d46](https://github.com/paraspell/xcm-tools/commit/54d0d46d96e4b17b315856a61563a13209fef026))
* **sdk:** Add support for abstracted assets selection ✨ ([b5ffed8](https://github.com/paraspell/xcm-tools/commit/b5ffed8958aa5680a5ffc9308f0f7f0dd1c1d727))


### Bug Fixes

* **sdk:** Fix asset checks relaychain symbol validation 🛠️ ([bc498ac](https://github.com/paraspell/xcm-tools/commit/bc498ace69ba6b76810cb2aa95969d2027ddfddc))
* **sdk:** Remove @polkadot/apps-config depencency ([8a5bbc7](https://github.com/paraspell/xcm-tools/commit/8a5bbc7e5f31ec928e4be2714a69f666fd706fd1))


### Miscellaneous Chores

* **sdk:** Add advanced symbol selection info ([a4db9c3](https://github.com/paraspell/xcm-tools/commit/a4db9c3dc33768cd247980454f4bbcce3fe49689))
* **sdk:** Update readme with PJS-less PAPI version ([896bc60](https://github.com/paraspell/xcm-tools/commit/896bc600bbe44efa1b2c26db691b230b7fec7db5))
* **sdk:** Update README.md ([0fd4655](https://github.com/paraspell/xcm-tools/commit/0fd4655627a7e643d7fff52af8cee9720a91e6b8))
* **xcm-tools:** Update readme ([66f9278](https://github.com/paraspell/xcm-tools/commit/66f92788d60589dc92e0ec388b1870968551fcbe))

## [7.1.2](https://github.com/paraspell/xcm-tools/compare/sdk-v7.1.1...sdk-v7.1.2) (2024-11-05)


### Bug Fixes

* **sdk:** Add support for AHP &gt; BifrostPolkadot transfer 🔧 ([8a5823b](https://github.com/paraspell/xcm-tools/commit/8a5823be4faa8963a833864f761ae765bfb4485d))
* **sdk:** Fix Snowbridge asset selection ✨ ([8a2709f](https://github.com/paraspell/xcm-tools/commit/8a2709fdfbff7a94a42a7cfebebd0b5f57cac7d0))

## [7.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v7.1.0...sdk-v7.1.1) (2024-11-04)


### Bug Fixes

* **sdk:** Fix Hydration &lt;&gt; AHP transfers 🔧 ([8f5965d](https://github.com/paraspell/xcm-tools/commit/8f5965db50c12e2b46e550d7c9c0cffe0237516e))

## [7.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v7.0.1...sdk-v7.1.0) (2024-11-04)


### Features

* **sdk:** Add support to Hydration &gt; Ethereum transfer 🪄 ([b6f4c81](https://github.com/paraspell/xcm-tools/commit/b6f4c818bf53d3a0ed080a6f1d7959a08cb97556))
* **sdk:** Allow to pass RPC url to create API client ✨ ([6fb3af9](https://github.com/paraspell/xcm-tools/commit/6fb3af9cbc58921189ce7c6cdceabb10d5271dcd))


### Bug Fixes

* **sdk:** Fix USDT transfer from Bifrost to AssetHub ✏️ ([68eb167](https://github.com/paraspell/xcm-tools/commit/68eb16742e8d187de78d8d86d28ed5296be4ccc9))


### Miscellaneous Chores

* **sdk:** Update optional ws_url parameter ([c6fb8ae](https://github.com/paraspell/xcm-tools/commit/c6fb8aea82236e3a2fbb95ade336744f96396886))

## [7.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v7.0.0...sdk-v7.0.1) (2024-11-01)


### Bug Fixes

* **sdk:** Fix Moonbeam 'xc' prefix handling 🔧 ([a986bf8](https://github.com/paraspell/xcm-tools/commit/a986bf886f977499057a5ed49cb078953b770330))

## [7.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v6.2.4...sdk-v7.0.0) (2024-11-01)


### ⚠ BREAKING CHANGES

* **sdk:** Add PolkadotAPI(PAPI) support ✨

### Features

* **sdk:** Add PolkadotAPI(PAPI) support ✨ ([b3a1e72](https://github.com/paraspell/xcm-tools/commit/b3a1e72f11d13b7f43f077bb2f68cb27903cc7cc))


### Bug Fixes

* **playground:** Remove Ethereum option from some selects ✨ ([825702e](https://github.com/paraspell/xcm-tools/commit/825702e55f2cfab2d52f0c3c6bfcab7904b285a5))
* **sdk:** Fix and improve getAssetBalance function 🔧 ([395dc7c](https://github.com/paraspell/xcm-tools/commit/395dc7c4e5b0727ea9d8b25eeb82c67d43b41509))


### Miscellaneous Chores

* Perform a monthly check 🛠️ ([46a8802](https://github.com/paraspell/xcm-tools/commit/46a8802cb68a49b28f131b337e5b4b4731e01fd4))
* **sdk:** Update docs about PAPI ([50db221](https://github.com/paraspell/xcm-tools/commit/50db221e01294d42855318d5c7f3516cd85ca3b5))
* **sdk:** Update README.md ([a7dad60](https://github.com/paraspell/xcm-tools/commit/a7dad60befc0f97c647ea79b525622d7aa1397d2))
* **sdk:** Update README.md ([1fbb395](https://github.com/paraspell/xcm-tools/commit/1fbb395d04466e3cbf34e13617faabe62dd6bb40))

## [6.2.4](https://github.com/paraspell/xcm-tools/compare/sdk-v6.2.3...sdk-v6.2.4) (2024-10-25)


### Bug Fixes

* **sdk:** Add relaychain support for getTNode function ⚙️ ([c8fdf3e](https://github.com/paraspell/xcm-tools/commit/c8fdf3eec9c3feddec8cbcc65ad566ba1d8a8f40))

## [6.2.3](https://github.com/paraspell/xcm-tools/compare/sdk-v6.2.2...sdk-v6.2.3) (2024-10-24)


### Bug Fixes

* **sdk:** Export getOriginFeeDetails function 📦 ([41fe7a0](https://github.com/paraspell/xcm-tools/commit/41fe7a06e25f9b4b4e5083139c8f5e8aec212257))

## [6.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-v6.2.1...sdk-v6.2.2) (2024-10-23)


### Bug Fixes

* **sdk:** Fix transfer info invalid currency error handling 🛠️ ([139bcfc](https://github.com/paraspell/xcm-tools/commit/139bcfcddc487216c6cc4992bfb168b017e676c6))

## [6.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v6.2.0...sdk-v6.2.1) (2024-10-21)


### Bug Fixes

* **sdk:** Fix Bifrost transfers 🛠️ ([9eb6a2b](https://github.com/paraspell/xcm-tools/commit/9eb6a2bc88d471b56d26d3c99c3b1df3bd15c66e))

## [6.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v6.1.1...sdk-v6.2.0) (2024-10-19)


### Features

* **xcm-api:** Add balance queries to XCM-API 👨‍🔧 ([4475ea7](https://github.com/paraspell/xcm-tools/commit/4475ea721765638fd4d69681e9613bfd6023a3a7))


### Bug Fixes

* **sdk:** Fix AssetHub transfer issues 🔧 ([412c9ab](https://github.com/paraspell/xcm-tools/commit/412c9ab6f595ee6729167d8f4868784ed11c8031))


### Documentation

* Add TSDoc reference comments to exported functions 📄 ([73b8cfe](https://github.com/paraspell/xcm-tools/commit/73b8cfe6d0944a0ea2c649552c844501ad10b19c))


### Miscellaneous Chores

* Add consistent type imports ESlint rule ✏️ ([61c20ae](https://github.com/paraspell/xcm-tools/commit/61c20ae24b83d871a6a5e3819e09748df3026061))
* **xcm-tools:** Add starter template projects to readme ([8e9cbf7](https://github.com/paraspell/xcm-tools/commit/8e9cbf7f6a8c25e7bf7dd48287d0dd66557c4c02))


### Code Refactoring

* **sdk:** Generalize Builder class - preparation for PAPI implementation 🛠️ ([5d3f34f](https://github.com/paraspell/xcm-tools/commit/5d3f34f8937d33e8a3d823988a8966f841ae9064))
* **sdk:** Generalize PolkadotJS code ⚙️ ([582fbdf](https://github.com/paraspell/xcm-tools/commit/582fbdfce3c907cc464352867bc80d007f81cc99))


### Tests

* Improve overall unit test coverage to above 90% 🧪 ([aeb32bb](https://github.com/paraspell/xcm-tools/commit/aeb32bb6a54c1bc2e527cf587b8e0a44e3c397a5))
* **sdk:** Correctly mock ApiPromise in Builder / transfer tests 🧪 ([8e01c4f](https://github.com/paraspell/xcm-tools/commit/8e01c4f6fd40190b6be4cae7d1adf14533cd964d))

## [6.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v6.1.0...sdk-v6.1.1) (2024-09-30)


### Miscellaneous Chores

* **sdk:** Remove docs and replace link in Readme ([bfa11cd](https://github.com/paraspell/xcm-tools/commit/bfa11cd2c3d8493ceb73a6b45ae8cba3c2cfb33d))
* **sdk:** Update README.md ([48b950a](https://github.com/paraspell/xcm-tools/commit/48b950a5f004fbcc5a14c13dba33830d0ea75613))

## [6.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v6.0.0...sdk-v6.1.0) (2024-09-30)


### Features

* Add ParaSpell landing page ([91ceeba](https://github.com/paraspell/xcm-tools/commit/91ceeba999473cd618edae70f028f5e2bdfd25d9))


### Miscellaneous Chores

* Perform monthly maintenance check 🛠️ ([e85ed15](https://github.com/paraspell/xcm-tools/commit/e85ed15e709ccf3b59f7aa8c0fcaf7134e0fe8a3))

## [6.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.10.0...sdk-v6.0.0) (2024-09-21)


### ⚠ BREAKING CHANGES

* **sdk:** Refactor asset selection 🛠️

### Features

* **playground:** Add E2E tests using Playwright 🧪 ([ebb5ad2](https://github.com/paraspell/xcm-tools/commit/ebb5ad21a399abed42dcea7be2fff678acea8f21))
* Remove HRMP channel functionality ([d7b4f0d](https://github.com/paraspell/xcm-tools/commit/d7b4f0d3d8303e64debb39efcca355ceee80412d))
* **sdk:** Add Coretime Polkadot parachain ✨ ([8e6510e](https://github.com/paraspell/xcm-tools/commit/8e6510e574d021a1b0ac0a3b878e575a86823c1e))
* **sdk:** Add foreignAssets pallet multi-location checks ([eb2f190](https://github.com/paraspell/xcm-tools/commit/eb2f190c9f270f6a8117229c8fbf58e33409f160))
* **sdk:** Refactor asset selection 🛠️ ([5e54a11](https://github.com/paraspell/xcm-tools/commit/5e54a11086383699e4f2096e36610c96cc476306))
* **xcm-api:** Add support for new currency input types ✨ ([5d8655a](https://github.com/paraspell/xcm-tools/commit/5d8655a50e26b9c2ca110acfb2caa187e889d581))
* **xcm-router:** Refactor currency inputs ✨ ([28db4a9](https://github.com/paraspell/xcm-tools/commit/28db4a918f896f496a5b8c984d9f0413d6f827ae))


### Bug Fixes

* Fix ignored ESlint errors 🔧 ([495fc06](https://github.com/paraspell/xcm-tools/commit/495fc067758db128df1d0c46c1c2534dc28aaf3f))


### Code Refactoring

* **sdk:** Add types for method property ✨ ([58abfb6](https://github.com/paraspell/xcm-tools/commit/58abfb6efcb3bcaa3bf12ea62399806cb6680c75))


### Build System

* **sdk:** Setup more benevolent peer dependencies 📦 ([be65545](https://github.com/paraspell/xcm-tools/commit/be655457f7673e5c5d47cc7ccb39278fe7463989))


### Continuous Integration

* Setup Codecov bundle analysis 📦 ([c3e0e53](https://github.com/paraspell/xcm-tools/commit/c3e0e535cef0e2d8dd77035cb10ee596163d54a0))

## [5.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.9.0...sdk-v5.10.0) (2024-08-30)


### Features

* **sdk:** Add support for batch utility to Builder ✨ ([4163a52](https://github.com/paraspell/xcm-tools/commit/4163a52a5c84a7409e045467c68ed49435eb01e5))
* **xcm-api:** Add support for directly returning hex of extrinsics ✨ ([566fac3](https://github.com/paraspell/xcm-tools/commit/566fac3541d05184f1776afeb49ae5148b32f778))
* **xcm-api:** Add support for XCM Router API Snowbridge transfers ([c468a80](https://github.com/paraspell/xcm-tools/commit/c468a804845fa3fd78649f01af7eee32a7305aae))


### Bug Fixes

* **sdk:** Fix Astar and Shiden native asset transfers 🪲 ([da13fd2](https://github.com/paraspell/xcm-tools/commit/da13fd287fa6efa4e071bf564b06acaf1050d6d9))


### Miscellaneous Chores

* Perform montly check ✨ ([3f20805](https://github.com/paraspell/xcm-tools/commit/3f20805195f11ca9f37c57f1c6ee6e37c07f6edc))
* **sdk:** Add readme ([029bf6f](https://github.com/paraspell/xcm-tools/commit/029bf6f5892f564d51387fb24a6dd7ab9bb0ce92))
* **xcm-tools:** Update readme to reflect latest changes ([65c7a72](https://github.com/paraspell/xcm-tools/commit/65c7a72963eaf9eaba147a13c2b9da654d5cf8fb))

## [5.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.8.0...sdk-v5.9.0) (2024-08-12)


### Features

* Add Select component for selecting assets ([850483f](https://github.com/paraspell/xcm-tools/commit/850483fc75dbef266b46a5bbb15da8517985c620))


### Bug Fixes

* **sdk:** Fix Mythos transfer & assets ([d46f739](https://github.com/paraspell/xcm-tools/commit/d46f7394f7cc686448dd556b5655ee991f891c2a))


### Code Refactoring

* **sdk:** Add types and remove 'any' from TTransfer.ts file 🧩 ([3c50ba7](https://github.com/paraspell/xcm-tools/commit/3c50ba7070fbae9eb2a71b72c054be94ef884525))


### Continuous Integration

* Integrate Codecov PR comments 💬 ([220da1b](https://github.com/paraspell/xcm-tools/commit/220da1b6d060b7aa4d8262e779256e40ce145f3f))

## [5.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.7.0...sdk-v5.8.0) (2024-08-02)


### Features

* **sdk:** Add support for AHP -&gt; MYTHOS transfers 🛠️ ([c29c630](https://github.com/paraspell/xcm-tools/commit/c29c630689916c763f0ed88c2bc5879348ce405f))
* **sdk:** Enable direct entry of asset symbol or ID as currency ✨ ([987be79](https://github.com/paraspell/xcm-tools/commit/987be79ddd7198f541654cd8c5353c714f3caf37))

## [5.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.6.0...sdk-v5.7.0) (2024-07-27)


### Features

* Add support for Snowbridge transfers (Ethereum -&gt; Polkadot) ❄️ ([2f16524](https://github.com/paraspell/xcm-tools/commit/2f165245137766d4d11cc5f8a592082f68fc4ff8))
* Add support for Snowbridge transfers (Polkadot -&gt; Ethereum) ❄️ ([631cd55](https://github.com/paraspell/xcm-tools/commit/631cd5562a9efdde991276daafc16fc72b635287))


### Miscellaneous Chores

* **sdk:** Perform monthly maintenance check 🛠️ ([71e0bdd](https://github.com/paraspell/xcm-tools/commit/71e0bdd6e4df2c87bb428a66d6dea637131f27c1))
* **sdk:** Update readme ([c64e35b](https://github.com/paraspell/xcm-tools/commit/c64e35b7de41f396f15bddc8716c15a0c975662d))
* **sdk:** Update Readme ([8599604](https://github.com/paraspell/xcm-tools/commit/85996041d51228502b33ac0e1216a941b8db715e))
* Update docs ([1cea10f](https://github.com/paraspell/xcm-tools/commit/1cea10f78a1377ce4526dba7a54ad3a806afc024))
* Update Polkadot dependencies to latest version ([319ec70](https://github.com/paraspell/xcm-tools/commit/319ec70e4f3771f0ca339f770d6474a8fcceb8ed))


### Code Refactoring

* Upgrade ESlint to v9 & create shared config ([524161b](https://github.com/paraspell/xcm-tools/commit/524161b9a9509c3beb15af99bfc0151c7eeb5619))

## [5.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.5.0...sdk-v5.6.0) (2024-06-30)


### Features

* Add playground "use API" option to transfer-info & asset claim ([8d9bbcb](https://github.com/paraspell/xcm-tools/commit/8d9bbcb602de89fee28def064bf9d765a711c7e5))
* Add support for V4 MultiAsset ([3d6c68b](https://github.com/paraspell/xcm-tools/commit/3d6c68b9b146aa0d42210e84b0f332c3bf60c0aa))
* **sdk:** Add ability to override XCM version ✨ ([3a5459c](https://github.com/paraspell/xcm-tools/commit/3a5459c2b54535e98db82d86bd11a4a3e7d9b329))
* **xcm-router:** Add support for EVM signer ([569f4fc](https://github.com/paraspell/xcm-tools/commit/569f4fc3e0316df4ac82a1b4f3714a7528548c14))


### Bug Fixes

* Fix WS endpoints timing out ([32f34b8](https://github.com/paraspell/xcm-tools/commit/32f34b8eecaf46be06b968bbd97b817860dd8e52))


### Miscellaneous Chores

* Perform monthly maintenance check ([5b1b76a](https://github.com/paraspell/xcm-tools/commit/5b1b76a249d52568488242908581fe061dee2750))
* **sdk:** Fix typos ([678eb6a](https://github.com/paraspell/xcm-tools/commit/678eb6ac5ee4c5beed067891599d73e70ee9564e))
* Update SDK dependencies ⚙️ ([281d5c7](https://github.com/paraspell/xcm-tools/commit/281d5c7a5fd043c7a5b3d323218ccfdba9ef0a56))


### Code Refactoring

* **sdk:** Remove duplicate code from Astar, Shiden classes ([c347cd0](https://github.com/paraspell/xcm-tools/commit/c347cd021abd983b7f8c8544ebee281f9f1695e2))

## [5.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.4.2...sdk-v5.5.0) (2024-06-08)


### Features

* Add support for Polkadot and Kusama bridge ([0b935fe](https://github.com/paraspell/xcm-tools/commit/0b935fecf6e49e7e58abb1efee239bce53126a0b))


### Bug Fixes

* Fix maps JSON print width ([a98814b](https://github.com/paraspell/xcm-tools/commit/a98814b801365a729bc89d101cd73a84619c25ff))

## [5.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-v5.4.1...sdk-v5.4.2) (2024-06-02)


### Miscellaneous Chores

* **sdk:** Add transfer info docs ([7754941](https://github.com/paraspell/xcm-tools/commit/7754941e639f75d0e3882cc627103c0881d0c148))

## [5.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-v5.4.0...sdk-v5.4.1) (2024-05-31)


### Miscellaneous Chores

* **sdk:** Run maintenance scripts ([2503c84](https://github.com/paraspell/xcm-tools/commit/2503c8441bbd628570da366d4bee6a68e7b329b7))
* **sdk:** run prettier ([936d9a3](https://github.com/paraspell/xcm-tools/commit/936d9a31e1733bb5bef7b854483f87531bed9cf0))
* **sdk:** Update README.md ([eb79ad1](https://github.com/paraspell/xcm-tools/commit/eb79ad18d34482aac6223156bdd2a1139d08b88b))
* **sdk:** Update supportedNodes.md ([08bc76e](https://github.com/paraspell/xcm-tools/commit/08bc76e918f5a3baaa37ace223adebfc7005ce65))


### Code Refactoring

* Refactor scripts code ([91db3fe](https://github.com/paraspell/xcm-tools/commit/91db3fe2a1bdaecee5ef469a40725b0c334a9947))

## [5.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.3.0...sdk-v5.4.0) (2024-05-24)


### Features

* Add support for querying balances for parachains ([c236def](https://github.com/paraspell/xcm-tools/commit/c236def6abec0f484febc247a62ac86f2b429241))
* update TransferInfo ([931c4e0](https://github.com/paraspell/xcm-tools/commit/931c4e0f1f789f204a5b8950295a95e7b29c4499))


### Miscellaneous Chores

* **sdk:** Update supportedNodes.md ([f9b13ec](https://github.com/paraspell/xcm-tools/commit/f9b13eca32a4f178406ec404283ddaed27927ea8))

## [5.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.2.1...sdk-v5.3.0) (2024-05-20)


### Features

* Add support for asset claim 🔧 ([b02f8ed](https://github.com/paraspell/xcm-tools/commit/b02f8ed5af5a78598cca2af1e16ddb5c4a55ea4b))
* Add support for Curio chain ([f1197c5](https://github.com/paraspell/xcm-tools/commit/f1197c55b3c048a42533933bfca2b52cfa33be91))
* Add support for overriding multi assets ([e35e521](https://github.com/paraspell/xcm-tools/commit/e35e521dde4f12adf4d03da9ab07476bdbee455e))


### Miscellaneous Chores

* **sdk:** Add claimAssets+MultiassetArray to Readme ([99abab9](https://github.com/paraspell/xcm-tools/commit/99abab9aa42e4506122fd5e281ec9126e198dd11))
* **sdk:** Fix supportedNodes.md ([9dcee6c](https://github.com/paraspell/xcm-tools/commit/9dcee6c8184f35f1e57af3eed722bed18fca403e))
* **sdk:** Update supportedNodes.md ([6743d23](https://github.com/paraspell/xcm-tools/commit/6743d23c9ff46b1a7f875f1bd9cc72f1bdba11c0))
* Update Node.js to v20 LTS ([4b00caa](https://github.com/paraspell/xcm-tools/commit/4b00caa58649051f4dea57e7f6ebb94baa6e307a))

## [5.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-v5.2.0...sdk-v5.2.1) (2024-04-30)


### Miscellaneous Chores

* **sdk:** Update readme and docs ([f8d6613](https://github.com/paraspell/xcm-tools/commit/f8d6613a77d302229fac98e427b040096111eb24))

## [5.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.1.0...sdk-v5.2.0) (2024-04-30)


### Features

* **sdk:** Allow fee asset customization ⚙️ ([a42be92](https://github.com/paraspell/xcm-tools/commit/a42be924a70faf323b59de24c528e2294408c1a2))


### Miscellaneous Chores

* **sdk:** Perform monthly check ⚙️ ([0edf441](https://github.com/paraspell/xcm-tools/commit/0edf441af391711f4884032a8ed0f9c3b1818cc6))
* **sdk:** Update documentation ([aec7f13](https://github.com/paraspell/xcm-tools/commit/aec7f1305ba011de8f11f32cd011100bdbec8ba5))
* **sdk:** Update License ([042a62b](https://github.com/paraspell/xcm-tools/commit/042a62bf4e90412e55552b053042619fe8559033))


### Code Refactoring

* **sdk:** Add types for MultiLocations structures ([13c417b](https://github.com/paraspell/xcm-tools/commit/13c417b1d57d8cfa81a669692e1c24d1be2b5a73))
* **sdk:** Split types.ts file into multiple organized type definition files ([951e6ca](https://github.com/paraspell/xcm-tools/commit/951e6ca2d7b77d5b04aba2f594634155ddd1dddd))
* **sdk:** Update README.md ([8330056](https://github.com/paraspell/xcm-tools/commit/8330056bd37e916e734dec8709d6001648cc5ede))

## [5.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v5.0.1...sdk-v5.1.0) (2024-04-13)


### Features

* **sdk:** Add MultiLocation override feature ⛓️ ([eb6cdbe](https://github.com/paraspell/xcm-tools/commit/eb6cdbedd8bdfb2570e0bc94192afe6079a20b11))

## [5.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-v5.0.0...sdk-v5.0.1) (2024-04-11)


### Bug Fixes

* add asset symbol and decimal ([bafb8d9](https://github.com/paraspell/xcm-tools/commit/bafb8d9c9c117080066a9043e8c3fdcd4eb4aeec))
* **sdk:** Repair decimals ([19acd63](https://github.com/paraspell/xcm-tools/commit/19acd63908202c1978377079c2370b8708c758f4))
* **sdk:** Repair formatter ([172050b](https://github.com/paraspell/xcm-tools/commit/172050bcb9d496f0a2c46e13a274e5d6f370265a))


### Miscellaneous Chores

* added DED token ([63539fd](https://github.com/paraspell/xcm-tools/commit/63539fd5037889f1e64840181952c6d43e2271c8))
* added USDC asset id ([d7ef963](https://github.com/paraspell/xcm-tools/commit/d7ef96309d02220b20bca3b69621c860702070d8))

## [5.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-v4.1.1...sdk-v5.0.0) (2024-03-23)


### ⚠ BREAKING CHANGES

* **sdk:** Refactor public functions to use parameter object ⚙️

### Bug Fixes

* **sdk:** Update README.md ([b79742e](https://github.com/paraspell/xcm-tools/commit/b79742eae39109f7015b05359d25499104456fd3))
* Update SDK README.md ([330323c](https://github.com/paraspell/xcm-tools/commit/330323c7727bd784dbfddb4ab06b1ce4f460871b))


### Miscellaneous Chores

* **sdk:** Monthly check ✨ ([bee15fb](https://github.com/paraspell/xcm-tools/commit/bee15fb231932705bdfcdb14a13770b8f566035d))


### Code Refactoring

* **sdk:** Refactor public functions to use parameter object ⚙️ ([53e81b5](https://github.com/paraspell/xcm-tools/commit/53e81b56523e14e90f5f1ffc0103cb2bd9420c08))

## [4.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-v4.1.0...sdk-v4.1.1) (2024-02-25)


### Bug Fixes

* update docs ([f4d9013](https://github.com/paraspell/xcm-tools/commit/f4d90134d84b1664d86890af26ac25f05163661d))


### Miscellaneous Chores

* Rebrand parachain OriginTrail to NeuroWeb ([6b034de](https://github.com/paraspell/xcm-tools/commit/6b034debf1f4ad37df152a81be9c6ec7c31adbf6))

## [4.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-v4.0.1...sdk-v4.1.0) (2024-02-21)


### Features

* Migrate to a pnpm monorepo 🗂️ ([e8dc883](https://github.com/paraspell/xcm-tools/commit/e8dc883900ab2cc31e293efd205e93478619e572))
