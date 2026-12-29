# Changelog

## [14.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.7.1...sdk-dedot-v14.7.2) (2026-12-29)


### Bug Fixes

* **sdk,sdk-dedot:** Fix incorrect Astar origin fee 🔧 ([bdb4c62](https://github.com/paraspell/xcm-tools/commit/bdb4c62aafbe225426fb6112cf1f0c35ece62ae2)), refs [#2315](https://github.com/paraspell/xcm-tools/issues/2315)


### Build System

* Perform a monthly check 🪄 ([66b480b](https://github.com/paraspell/xcm-tools/commit/66b480bc775934b465913d044b9283a4d7301613))

## [14.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.7.0...sdk-dedot-v14.7.1) (2026-12-25)


### Bug Fixes

* **sdk-core:** Handle Ethereum Sepolia asset validation correctly 🛠️ ([5830364](https://github.com/paraspell/xcm-tools/commit/5830364f0b5917ad557b2305b68d329e8d4beeb8))
* **sdk-dedot:** Bump dedot and fix new runtime incompatibility ([adda153](https://github.com/paraspell/xcm-tools/commit/adda153ab062f665385c75b536067f79dbceacbb))
* **sdk-pjs,sdk-dedot:** Fix explicit fee asset ignored on Hydration 🔧 ([f61cd1b](https://github.com/paraspell/xcm-tools/commit/f61cd1b5861efa4b65ef1a54546c9a20b2fe09d1))


### Documentation

* **xcm-tools:** Overhaul docs ([e6835de](https://github.com/paraspell/xcm-tools/commit/e6835de3f0ad74ef5d8e1b224ef2f8af7ab6e9e3))


### Code Refactoring

* **sdk-dedot:** Simplify nested call conversion 🧹 ([88ae36e](https://github.com/paraspell/xcm-tools/commit/88ae36ebaa460d8396bb918acb4e774769a50aea))

## [14.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.6.0...sdk-dedot-v14.7.0) (2026-12-11)


### Bug Fixes

* Fix missing custom chain contexts params ⚙️ ([ee9bc0a](https://github.com/paraspell/xcm-tools/commit/ee9bc0a8fdd0c34ca93fc1152a7828383b0371da))
* **sdk-dedot:** Fix Ethereum chainId transforming 🔧 ([ab05c80](https://github.com/paraspell/xcm-tools/commit/ab05c8033c441026e727b0546c5b531f8d9b8e84))
* **sdk-dedot:** Fix token currency ids transforming 🔧 ([0fcd4a9](https://github.com/paraspell/xcm-tools/commit/0fcd4a9a04cc23e1259d3945b8242d44793d4d5c))

## [14.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.5.4...sdk-dedot-v14.6.0) (2026-11-28)


### Features

* Perform a monthly check 🪄 ([04b891c](https://github.com/paraspell/xcm-tools/commit/04b891c8e1d8f24cc81ecf8b9aecb454e19f455c))


### Code Refactoring

* Create new shared UI package 🪄 ([2eecb68](https://github.com/paraspell/xcm-tools/commit/2eecb689b7bd0f41984d0c5771cdfb9829a7c79d))

## [14.5.4](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.5.3...sdk-dedot-v14.5.4) (2026-11-26)


### Bug Fixes

* Handle xcm weight query errors 🔧 ([70a97fd](https://github.com/paraspell/xcm-tools/commit/70a97fdf7b1c3e69a31118145309af3355a6ddf2))


### Code Refactoring

* Remove unused fee asset param from computeOriginFee 🧹 ([0000e66](https://github.com/paraspell/xcm-tools/commit/0000e6604074d175a7439a978371d56d7cba659f))

## [14.5.3](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.5.2...sdk-dedot-v14.5.3) (2026-11-11)


### Bug Fixes

* **sdk-dedot:** Fix dry run error resolver 🛠️ ([587caa5](https://github.com/paraspell/xcm-tools/commit/587caa516ab5d6fbdf8f9b2ed0bf6525d4cdf243))

## [14.5.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.5.1...sdk-dedot-v14.5.2) (2026-11-05)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.5.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.5.0...sdk-dedot-v14.5.1) (2026-11-04)


### Bug Fixes

* **sdk-core:** Enable People chain to Hydration transfers ([d26e425](https://github.com/paraspell/xcm-tools/commit/d26e4258564e03b0512207a57ef38f4369131753))
* **sdk-core:** Fix Xode minting error 🔧 ([bb8cfbe](https://github.com/paraspell/xcm-tools/commit/bb8cfbe33b23934a31077872c8c61effa33571a0))

## [14.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.4.4...sdk-dedot-v14.5.0) (2026-10-30)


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

## [14.4.4](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.4.3...sdk-dedot-v14.4.4) (2026-10-20)


### Bug Fixes

* **sdk-dedot:** Fix dedot not awaited rpc call 🔧 ([c7a4c35](https://github.com/paraspell/xcm-tools/commit/c7a4c354b250b5c67dc2e85c0601080cd9b68b43))

## [14.4.3](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.4.2...sdk-dedot-v14.4.3) (2026-10-12)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.4.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.4.1...sdk-dedot-v14.4.2) (2026-10-12)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.4.0...sdk-dedot-v14.4.1) (2026-10-12)


### Bug Fixes

* Do not ignore isPrefixed option when address is hex 🛠️ ([479e4ac](https://github.com/paraspell/xcm-tools/commit/479e4ac1e78b566474446ab533ed461df8f986ab))
* **sdk-core:** Fix Unique minting logic for dry-run 🪄 ([23387a5](https://github.com/paraspell/xcm-tools/commit/23387a509606e84f465f3eb9e36a1e063326b5ce))

## [14.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.6...sdk-dedot-v14.4.0) (2026-09-30)


### Features

* Perform a monthly check 🪄 ([c37ac84](https://github.com/paraspell/xcm-tools/commit/c37ac84d985694f64fc7347b246c9dbdfcc74fe0))


### Bug Fixes

* **sdk-core:** Handle fee asset leftover deposits 🔧 ([9ff9457](https://github.com/paraspell/xcm-tools/commit/9ff945768f4fd8815ec7c4b7b8db979cb6169058))

## [14.3.6](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.5...sdk-dedot-v14.3.6) (2026-09-17)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.3.5](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.4...sdk-dedot-v14.3.5) (2026-09-15)


### Bug Fixes

* **sdk-core:** Fix fee asset reserve selection logic 🔧 ([49b83bc](https://github.com/paraspell/xcm-tools/commit/49b83bcf6124b7cdfd36d495e3a8492f7e03b373))
* **sdk-core:** Use xcms from export message in substrate bridge calls 🔧 ([d852e87](https://github.com/paraspell/xcm-tools/commit/d852e87ee8fae19d771fd0f04466970ab0f7ba2c))

## [14.3.4](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.3...sdk-dedot-v14.3.4) (2026-09-07)


### Bug Fixes

* **sdk-dedot:** Check dispatch error after tx is finalized ⚙️ ([f74bc27](https://github.com/paraspell/xcm-tools/commit/f74bc27215aae029fccaad761fea35146759f1c7))
* **swap:** Fix swap fee assets relaychain checks 🔧 ([0a19a8f](https://github.com/paraspell/xcm-tools/commit/0a19a8ffd196e99ceac886add7d8c46e8d4016eb))

## [14.3.3](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.2...sdk-dedot-v14.3.3) (2026-09-02)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.3.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.1...sdk-dedot-v14.3.2) (2026-09-02)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.3.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.3.0...sdk-dedot-v14.3.1) (2026-09-02)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.2.2...sdk-dedot-v14.3.0) (2026-08-29)


### Features

* Perform a monthly check 🪄 ([13a6105](https://github.com/paraspell/xcm-tools/commit/13a61053d4c03950ef7aa79c313cdd2cfce8e494))


### Bug Fixes

* **swap:** Improve asset support checks 🔧 ([5cb3057](https://github.com/paraspell/xcm-tools/commit/5cb305789bb8c4ddfad316ec6d9451f17b5c9483))
* **xcm-analyser:** Fix Network location types 🔧 ([02cd0a0](https://github.com/paraspell/xcm-tools/commit/02cd0a08e7fbc51c72ae462b54fffc01bad3fa0b))

## [14.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.2.1...sdk-dedot-v14.2.2) (2026-08-21)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.2.0...sdk-dedot-v14.2.1) (2026-08-21)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.1.1...sdk-dedot-v14.2.0) (2026-08-19)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.1.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.1.0...sdk-dedot-v14.1.1) (2026-08-07)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [14.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v14.0.0...sdk-dedot-v14.1.0) (2026-07-31)


### Features

* Perform a monthly check 🪄 ([7bf0ba2](https://github.com/paraspell/xcm-tools/commit/7bf0ba243441aebedbfe8b5b29796492fe86a38c))


### Code Refactoring

* **xcm-api:** Simplify error handling with new ParaSpell error class ✨ ([8bd3eb6](https://github.com/paraspell/xcm-tools/commit/8bd3eb6b9f27ed51fb1bc0c2535a945d73332d25))


### Tests

* **sdk-dedot:** Add missing tests and Codecov upload 🧪 ([4ca3f33](https://github.com/paraspell/xcm-tools/commit/4ca3f33c0b14606fe82ef210d35d83927206428f))


### Build System

* Setup OIDC 🪄 ([c296f42](https://github.com/paraspell/xcm-tools/commit/c296f42068890786c802bb6e8301ed6916f8454b))

## [14.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.11.0...sdk-dedot-v14.0.0) (2026-07-20)


### ⚠ BREAKING CHANGES

* Unify dry run and XCM fee error fields under dryRunError 🔧
* Remove deprecated asset query functions 🧹
* Remove deprecated location override code 🧹

### Features

* Remove deprecated asset query functions 🧹 ([400d538](https://github.com/paraspell/xcm-tools/commit/400d5380f6e6bb4ed3e62efaaf331ce3f751e2e4))
* Remove deprecated location override code 🧹 ([dfc7f32](https://github.com/paraspell/xcm-tools/commit/dfc7f32738e1aa9eb35cf6d61e304dcb1b8bcf6f))
* **sdk:** Add papi type descriptors and use typed api ✨ ([21c9723](https://github.com/paraspell/xcm-tools/commit/21c972375e913e08a70f4b74ad206edd50bc293a))


### Bug Fixes

* **xcm-api:** Update error handling list 🔧 ([ad015f6](https://github.com/paraspell/xcm-tools/commit/ad015f6dbb215744edba96c69823924101109270))


### Documentation

* Add readme for descriptors package ✨ ([cb1f1ca](https://github.com/paraspell/xcm-tools/commit/cb1f1ca5f64539e81236f2b07153440a39f2e97d))
* Update docs to reflect v14 ✨ ([1b9c70f](https://github.com/paraspell/xcm-tools/commit/1b9c70fa310118fe090e2fbb4de1a479d68547da))


### Code Refactoring

* Remove TSubstrateChain type casts 🔧 ([3d99cb7](https://github.com/paraspell/xcm-tools/commit/3d99cb7f15190a55bba5af789bb192a8e597e333))
* Unify dry run and XCM fee error fields under dryRunError 🔧 ([6b6849b](https://github.com/paraspell/xcm-tools/commit/6b6849b4c214fdcbee230ee6628ad257effc4281))

## [13.11.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.10.1...sdk-dedot-v13.11.0) (2026-07-07)


### Features

* **sdk-core:** Add failure instruction field ✨ ([5235aac](https://github.com/paraspell/xcm-tools/commit/5235aacb086f6f93ef8bd189e1ab3134de2cfd5a))


### Code Refactoring

* **sdk-core:** Use api.* instead of impl methods directly ([0a0d2f8](https://github.com/paraspell/xcm-tools/commit/0a0d2f8d4830f97dc31c73ae40069cd9159c5d3b))

## [13.10.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.10.0...sdk-dedot-v13.10.1) (2026-07-03)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.10.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.9.0...sdk-dedot-v13.10.0) (2026-06-30)


### Bug Fixes

* **sdk-core:** Enable native asset teleports to and from AssetHub 🔧 ([a8931b2](https://github.com/paraspell/xcm-tools/commit/a8931b250126a24a9c681f2bbcd2ed225107701e))


### Build System

* Perform a monthly check 🪄 ([a3ae1ed](https://github.com/paraspell/xcm-tools/commit/a3ae1ed6cf634c839a239ff2dc6a562b2b9787f6))

## [13.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.8.0...sdk-dedot-v13.9.0) (2026-06-22)


### Features

* **sdk:** Expose failing XCM instruction index in dry run results ✨ ([4d46339](https://github.com/paraspell/xcm-tools/commit/4d46339e447c6ce0d3a764f0d8fb4d96d64bfabc))

## [13.8.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.7.2...sdk-dedot-v13.8.0) (2026-06-18)


### Code Refactoring

* Update all scripts to use polkadot-api (PAPI) 🪄 ([92499f5](https://github.com/paraspell/xcm-tools/commit/92499f51898cc80d8f81af788536f296d38254da))

## [13.7.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.7.1...sdk-dedot-v13.7.2) (2026-06-11)


### Code Refactoring

* **sdk-core:** Make custom chains fully type safe 🔧 ([9447cb6](https://github.com/paraspell/xcm-tools/commit/9447cb6636a8759c39cfea0d7300d41c5a57aefe))

## [13.7.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.7.0...sdk-dedot-v13.7.1) (2026-06-08)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.7.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.6.0...sdk-dedot-v13.7.0) (2026-06-05)


### Bug Fixes

* **sdk-core:** Fix errors when setting custom chain as destination 🔧 ([0fbc1af](https://github.com/paraspell/xcm-tools/commit/0fbc1afea5e1ed7c556438e1a4ea24360abc0dc7))


### Documentation

* Add ed ([a2f0f5c](https://github.com/paraspell/xcm-tools/commit/a2f0f5c105d468603aea3453db5a22be6b61a1d9))

## [13.6.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.5.0...sdk-dedot-v13.6.0) (2026-05-31)


### Features

* Support custom chains & Custom assets support in builder config 🪄 ([079dc0e](https://github.com/paraspell/xcm-tools/commit/079dc0e73e5a46d3cfd2c4e34be335171fc67d31))


### Documentation

* Push override feature documentation ([213dfa6](https://github.com/paraspell/xcm-tools/commit/213dfa60a064e6d6c606fa95639212a497e0f4d1))
* Update address to recipient ([32f4520](https://github.com/paraspell/xcm-tools/commit/32f45206e981f0b9c85aa53cff5bd4d13a0c0574))


### Build System

* Perform a monthly check 🪄 ([1edf4c5](https://github.com/paraspell/xcm-tools/commit/1edf4c503ca6bf69118c5677dc44f392c6fca097))

## [13.5.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.4.1...sdk-dedot-v13.5.0) (2026-05-13)


### Features

* **swap:** Extend builder methods support 🪄 ([22f893e](https://github.com/paraspell/xcm-tools/commit/22f893ef6cec8f2cbfa1d7124bd71140ab2f3222))


### Bug Fixes

* **sdk-dedot:** Fix transact hex error 🔧 ([d3b0b2b](https://github.com/paraspell/xcm-tools/commit/d3b0b2be7892d734b22ee8128d0ceffb0da07ad0))


### Documentation

* Add swap helper queries ([c40a86a](https://github.com/paraspell/xcm-tools/commit/c40a86a0b032f630a11a40fe1497fb0acc75df46))

## [13.4.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.4.0...sdk-dedot-v13.4.1) (2026-04-30)


### Build System

* Perform a monthly check 🪄 ([e0a64a1](https://github.com/paraspell/xcm-tools/commit/e0a64a1513786f3c729d1699788f1a47a7b1ed3c))

## [13.4.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.3.0...sdk-dedot-v13.4.0) (2026-04-28)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.3.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.2.2...sdk-dedot-v13.3.0) (2026-04-28)


### Bug Fixes

* Remove unnecessary type casts 🔧 ([d878270](https://github.com/paraspell/xcm-tools/commit/d87827082ab8180626eff4aa952cac3fb277712a))
* Remove unused cjs build files link 🔧 ([612d3e4](https://github.com/paraspell/xcm-tools/commit/612d3e4a5f38e4168ea85b7d784cab0ae8dd9be2))
* Update transact call param encoding 🔧 ([5c450cb](https://github.com/paraspell/xcm-tools/commit/5c450cb6f4ce1628ab3e5d703a8eb7caa359bc0f))


### Documentation

* Add evm extension docs ([8f46808](https://github.com/paraspell/xcm-tools/commit/8f4680841646b8a1586e96d8416fd0c5550bf68f))
* Update documentation links ([eed2f41](https://github.com/paraspell/xcm-tools/commit/eed2f4131c850d04cd6064a14bac8cb0f8e00bcc))


### Code Refactoring

* **swap:** Make AH exchange generic 🔧 ([a56de67](https://github.com/paraspell/xcm-tools/commit/a56de67238f4df7aadb46cf8d4754adc7c591e79))

## [13.2.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.2.1...sdk-dedot-v13.2.2) (2026-04-16)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.2.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.2.0...sdk-dedot-v13.2.1) (2026-04-16)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.2.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.1.0...sdk-dedot-v13.2.0) (2026-04-16)


### Bug Fixes

* Fix some XCM v3 transfers not working 🔧 ([536d291](https://github.com/paraspell/xcm-tools/commit/536d291e9820ca22b0febc215ebb80a4b7b8c9fe))


### Documentation

* Remove snyk ([c9385d3](https://github.com/paraspell/xcm-tools/commit/c9385d3c88b72d9fc333a4a6b13cd29d46b804d3))


### Tests

* Add e2e for Dedot & PJS sdks 🧪 ([b4816ba](https://github.com/paraspell/xcm-tools/commit/b4816ba08e42756330fe44b2cac3a9b2c8ae2ee3))


### Build System

* **sdk:** Update to Papi v2 ✨ ([be558c6](https://github.com/paraspell/xcm-tools/commit/be558c69cfbf4e9ec0060f60355007a339645a07))

## [13.1.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.0.1...sdk-dedot-v13.1.0) (2026-04-08)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.0.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v13.0.0...sdk-dedot-v13.0.1) (2026-04-02)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [13.0.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.10.0...sdk-dedot-v13.0.0) (2026-04-02)


### ⚠ BREAKING CHANGES

* **swap:** Remove dex suffix to simplify code 🔧
* **swap:** Make swap package generic ⚡️
* **sdk-core:** Rename TSendOptions to TTransferOptions for clarity ✨
* Remove deprecated fee estimate functions 🧹

### Features

* **assets:** Make findAssetInfo destination optional ✨ ([0617bc8](https://github.com/paraspell/xcm-tools/commit/0617bc8286eeb240cdbe6591b23824c3fb6ea082))
* Remove deprecated fee estimate functions 🧹 ([3d2b422](https://github.com/paraspell/xcm-tools/commit/3d2b422ebac75afb64c86fce87555b7c211406ab))
* **sdk-dedot:** Add support for Dedot 🪄✨ ([928c691](https://github.com/paraspell/xcm-tools/commit/928c691e92c413ddffc7bc3aa67496967939024c))
* **swap:** Make swap package generic ⚡️ ([5f35a8e](https://github.com/paraspell/xcm-tools/commit/5f35a8e43d7874c839bcd7d062e96f5e44d62e3b))


### Bug Fixes

* **sdk-core:** Update code to use new generic router builder ✨ ([6c8d8d0](https://github.com/paraspell/xcm-tools/commit/6c8d8d0a4927fdd627ece58bd9a18a1b8a918c7e))
* **sdk-pjs:** Fix PJS tx decoder 🔧 ([6ee82ef](https://github.com/paraspell/xcm-tools/commit/6ee82efc7c6a22cf77fbd18b0567e88fc9ecb740))
* Update release versions to bump to v13 ([2a23119](https://github.com/paraspell/xcm-tools/commit/2a2311964761da578a7cba05732c80b65bef0ca1))


### Documentation

* Add dedot documentation ([9605794](https://github.com/paraspell/xcm-tools/commit/9605794a00943454c153eb852c05455c80a2a0ba))
* Add v13 documentation ([f0b942a](https://github.com/paraspell/xcm-tools/commit/f0b942ad482ad40a4104787a9ad3a00a8f99b58e))
* Remove asset claim ([7e07d06](https://github.com/paraspell/xcm-tools/commit/7e07d063d48e49d49eee2e911ae0c5a4333dcc63))
* Remove dex suffix in swap ([7e07d06](https://github.com/paraspell/xcm-tools/commit/7e07d063d48e49d49eee2e911ae0c5a4333dcc63))


### Code Refactoring

* **sdk-core:** Rename TSendOptions to TTransferOptions for clarity ✨ ([384453e](https://github.com/paraspell/xcm-tools/commit/384453e8514377184c8c35337bc8940d7340c3a6))
* **swap:** Remove dex suffix to simplify code 🔧 ([3974b18](https://github.com/paraspell/xcm-tools/commit/3974b18a479df51c27c51495db973410aabb60d2))


### Build System

* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))
* Update to TypeScript v6 📦 ([0ecad63](https://github.com/paraspell/xcm-tools/commit/0ecad63ab0c39484572232bd33f7fbc0f3409de2))

## [12.9.7](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.6...sdk-dedot-v12.9.7) (2026-03-31)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.6](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.5...sdk-dedot-v12.9.6) (2026-03-31)


### Build System

* Perform a monthly check 🪄 ([e33f659](https://github.com/paraspell/xcm-tools/commit/e33f659683b48702e7b3d3a9fae4b4fa75f09b93))

## [12.9.5](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.4...sdk-dedot-v12.9.5) (2026-03-26)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.4](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.3...sdk-dedot-v12.9.4) (2026-03-26)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.3](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.2...sdk-dedot-v12.9.3) (2026-03-25)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.2](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.1...sdk-dedot-v12.9.2) (2026-03-25)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.1](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.9.0...sdk-dedot-v12.9.1) (2026-03-17)


### Miscellaneous Chores

* **sdk-dedot:** Synchronize main versions

## [12.9.0](https://github.com/paraspell/xcm-tools/compare/sdk-dedot-v12.8.9...sdk-dedot-v12.9.0) (2026-03-17)


### Features

* **sdk-dedot:** Add support for Dedot 🪄✨ ([928c691](https://github.com/paraspell/xcm-tools/commit/928c691e92c413ddffc7bc3aa67496967939024c))


### Documentation

* Add dedot documentation ([9605794](https://github.com/paraspell/xcm-tools/commit/9605794a00943454c153eb852c05455c80a2a0ba))
