<!-- Modifications © 2025 Horizontal Systems. -->

## 4.1.42

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.42
  - @tcswap/helpers@4.5.31
  - @tcswap/plugins@4.2.36
  - @tcswap/toolboxes@4.3.36

## 4.1.41

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.41

## 4.1.40

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.40

## 4.1.39

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.30
  - @tcswap/toolboxes@4.3.35
  - @tcswap/wallets@4.3.39
  - @tcswap/plugins@4.2.35

## 4.1.38

### Patch Changes

- Updated dependencies []:
  - @tcswap/plugins@4.2.34
  - @tcswap/toolboxes@4.3.34
  - @tcswap/helpers@4.5.29
  - @tcswap/wallets@4.3.38

## 4.1.37

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.33
  - @tcswap/helpers@4.5.29
  - @tcswap/wallets@4.3.37
  - @tcswap/plugins@4.2.33

## 4.1.36

### Patch Changes

- WalletConnect:

  - Fix the WalletConnect connector: propose chains as optional namespaces so a wallet can approve a subset, match accounts by exact CAIP-2 id, return a real `TransactionResponse` from EVM `sendTransaction`, sign with `personal_sign`, sign THORChain, Maya, Cosmos and Kujira through the cosmos toolbox via `cosmos_signAmino`, reject as soon as the QR modal is closed, reuse a live session (and `restoreOnly` to reconnect without a QR code), keep one sign client per page, and log errors only.
  - New `preloadWalletconnect(options)` loads WalletConnect ahead of a connect, so the QR modal opens at once.
  - The QR modal opens immediately with a spinner until the QR code is ready.
  - New `isWalletconnectDismissed(error)` detects a closed QR modal (`wallet_walletconnect_modal_closed`).
  - Connects run one at a time.
  - `restoreOnly` restores every chain, even when they were connected in different sessions.
  - A chain that fails to connect is skipped with a warning; the connect fails only if every chain does.
  - Sessions that are no longer used, cancelled, or fail to disconnect are cleaned up, so they are never reused without a QR code.
  - The QR modal no longer hangs when its wallet list or UI fails to load.
  - Metadata `url` defaults to the page's origin; an app's own `name` no longer gets TCSwap's description and logo.

  Core:

  - New `disconnectWallet(option)` disconnects every chain of one wallet and hands each chain back to another connected wallet.
  - A wallet no longer inherits another wallet's `disconnect` or balance, or a balance from a different address.
  - A failing `disconnect` no longer stops the rest of a disconnect.

- Updated dependencies []:
  - @tcswap/helpers@4.5.28
  - @tcswap/wallets@4.3.36
  - @tcswap/plugins@4.2.32
  - @tcswap/toolboxes@4.3.32

## 4.1.35

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.27
  - @tcswap/wallets@4.3.35
  - @tcswap/plugins@4.2.31
  - @tcswap/toolboxes@4.3.31

## 4.1.34

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.26
  - @tcswap/wallets@4.3.34
  - @tcswap/plugins@4.2.30
  - @tcswap/toolboxes@4.3.30

## 4.1.33

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.29
  - @tcswap/helpers@4.5.25
  - @tcswap/plugins@4.2.29
  - @tcswap/wallets@4.3.33

## 4.1.32

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.28
  - @tcswap/helpers@4.5.25
  - @tcswap/plugins@4.2.28
  - @tcswap/wallets@4.3.32

## 4.1.31

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.27
  - @tcswap/helpers@4.5.25
  - @tcswap/plugins@4.2.27
  - @tcswap/wallets@4.3.31

## 4.1.30

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.26
  - @tcswap/helpers@4.5.25
  - @tcswap/plugins@4.2.26
  - @tcswap/wallets@4.3.30

## 4.1.29

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.25
  - @tcswap/plugins@4.2.25
  - @tcswap/toolboxes@4.3.25
  - @tcswap/wallets@4.3.29

## 4.1.28

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.24
  - @tcswap/plugins@4.2.24
  - @tcswap/toolboxes@4.3.24
  - @tcswap/wallets@4.3.28

## 4.1.27

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.23
  - @tcswap/wallets@4.3.27
  - @tcswap/plugins@4.2.23
  - @tcswap/toolboxes@4.3.23

## 4.1.26

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.22
  - @tcswap/plugins@4.2.22
  - @tcswap/toolboxes@4.3.22
  - @tcswap/wallets@4.3.26

## 4.1.25

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.21
  - @tcswap/toolboxes@4.3.21
  - @tcswap/plugins@4.2.21
  - @tcswap/wallets@4.3.25

## 4.1.24

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.20
  - @tcswap/plugins@4.2.20
  - @tcswap/toolboxes@4.3.20
  - @tcswap/wallets@4.3.24

## 4.1.23

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.23

## 4.1.22

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.22

## 4.1.21

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.19
  - @tcswap/plugins@4.2.19
  - @tcswap/toolboxes@4.3.19
  - @tcswap/wallets@4.3.21

## 4.1.20

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.18
  - @tcswap/toolboxes@4.3.18
  - @tcswap/plugins@4.2.18
  - @tcswap/wallets@4.3.20

## 4.1.19

### Patch Changes

- Updated dependencies []:
  - @tcswap/wallets@4.3.19

## 4.1.18

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.17
  - @tcswap/toolboxes@4.3.17
  - @tcswap/plugins@4.2.17
  - @tcswap/wallets@4.3.18

## 4.1.17

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.16
  - @tcswap/helpers@4.5.16
  - @tcswap/wallets@4.3.17
  - @tcswap/plugins@4.2.16

## 4.1.16

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.15
  - @tcswap/plugins@4.2.15
  - @tcswap/toolboxes@4.3.15
  - @tcswap/wallets@4.3.16

## 4.1.15

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.14
  - @tcswap/plugins@4.2.14
  - @tcswap/toolboxes@4.3.14
  - @tcswap/wallets@4.3.15

## 4.1.14

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.13
  - @tcswap/plugins@4.2.13
  - @tcswap/toolboxes@4.3.13
  - @tcswap/wallets@4.3.14

## 4.1.13

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.12
  - @tcswap/plugins@4.2.12
  - @tcswap/toolboxes@4.3.12
  - @tcswap/wallets@4.3.13

## 4.1.12

### Patch Changes

- Updated dependencies []:
  - @tcswap/toolboxes@4.3.11
  - @tcswap/helpers@4.5.11
  - @tcswap/plugins@4.2.11
  - @tcswap/wallets@4.3.12

# @tcswap/core

## 4.1.11

### Patch Changes

- Updated dependencies [[`7cbd7b6`](https://github.com/horizontalsystems/USwap/commit/7cbd7b6aac79fbf186149ebc78954f513e7ae0dd), [`a3c50c0`](https://github.com/horizontalsystems/USwap/commit/a3c50c0ef56eb00121009ed9f13ea601cc8ece38)]:
  - @tcswap/toolboxes@4.3.10
  - @tcswap/helpers@4.5.9
  - @tcswap/plugins@4.2.10
  - @tcswap/wallets@4.3.11

## 4.1.10

### Patch Changes

- Updated dependencies [[`4bf4ca6`](https://github.com/horizontalsystems/USwap/commit/4bf4ca65b55ea81c00aafa555aef6f50009e7a20)]:
  - @tcswap/helpers@4.5.9
  - @tcswap/plugins@4.2.9
  - @tcswap/toolboxes@4.3.9
  - @tcswap/wallets@4.3.10

## 4.1.9

### Patch Changes

- Updated dependencies [[`e792600`](https://github.com/horizontalsystems/USwap/commit/e792600199e2e488bd1817f405839f649d9debde)]:
  - @tcswap/wallets@4.3.9

## 4.1.8

### Patch Changes

- Updated dependencies [[`eb73020`](https://github.com/horizontalsystems/USwap/commit/eb73020fc9703e778c23ee4a17954b00730d1461), [`3f02210`](https://github.com/horizontalsystems/USwap/commit/3f02210940cb5861ceb8319d7ba1fdd8ea8fb0a0)]:
  - @tcswap/toolboxes@4.3.8
  - @tcswap/helpers@4.5.8
  - @tcswap/wallets@4.3.8
  - @tcswap/plugins@4.2.8

## 4.1.7

### Patch Changes

- Updated dependencies [[`3ef370f`](https://github.com/horizontalsystems/USwap/commit/3ef370fd628a8cc4d37d3643209b66927b16b48c), [`b4ad8d4`](https://github.com/horizontalsystems/USwap/commit/b4ad8d4a06eb8a12250e80c82eb2a5998badb2d1)]:
  - @tcswap/toolboxes@4.3.7
  - @tcswap/helpers@4.5.7
  - @tcswap/wallets@4.3.7
  - @tcswap/plugins@4.2.7

## 4.1.6

### Patch Changes

- Updated dependencies [[`a49664e`](https://github.com/horizontalsystems/USwap/commit/a49664e1e6ea20164fd4bfade21557f5fbb22603)]:
  - @tcswap/toolboxes@4.3.6
  - @tcswap/helpers@4.5.6
  - @tcswap/plugins@4.2.6
  - @tcswap/wallets@4.3.6

## 4.1.5

### Patch Changes

- Updated dependencies [[`d38864a`](https://github.com/horizontalsystems/USwap/commit/d38864a0d82f65f52e75cb4360b3880801b2b9cc)]:
  - @tcswap/helpers@4.5.5
  - @tcswap/wallets@4.3.5
  - @tcswap/plugins@4.2.5
  - @tcswap/toolboxes@4.3.5

## 4.1.4

### Patch Changes

- Updated dependencies [[`0244423`](https://github.com/horizontalsystems/USwap/commit/02444235e172e3227688a3bc6a25e863a52f97e4)]:
  - @tcswap/helpers@4.5.4
  - @tcswap/plugins@4.2.4
  - @tcswap/toolboxes@4.3.4
  - @tcswap/wallets@4.3.4

## 4.1.3

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.3
  - @tcswap/plugins@4.2.3
  - @tcswap/toolboxes@4.3.3
  - @tcswap/wallets@4.3.3

## 4.1.2

### Patch Changes

- Updated dependencies [[`948bc18`](https://github.com/horizontalsystems/USwap/commit/948bc1889870c1bf4fb00abf72e8ad1fe13474a0), [`5c84d8a`](https://github.com/horizontalsystems/USwap/commit/5c84d8a6525973692b23676a01995091df4a7a7d)]:
  - @tcswap/toolboxes@4.3.2
  - @tcswap/helpers@4.5.2
  - @tcswap/wallets@4.3.2
  - @tcswap/plugins@4.2.2

## 4.1.1

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.5.1
  - @tcswap/plugins@4.2.1
  - @tcswap/toolboxes@4.3.1
  - @tcswap/wallets@4.3.1

## 4.1.0

### Minor Changes

- [`2f181c6`](https://github.com/horizontalsystems/USwap/commit/2f181c6d891d963854c5b7702a3de583c38d9317) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Updates to isolated modules & wallet extensions extraction

### Patch Changes

- Updated dependencies [[`e6f25c7`](https://github.com/horizontalsystems/USwap/commit/e6f25c78b0469131c9ff6895cc506075ead6290c), [`bcb9509`](https://github.com/horizontalsystems/USwap/commit/bcb9509cb004f80a7b22fdeafb2ce7d34d831c99), [`2f181c6`](https://github.com/horizontalsystems/USwap/commit/2f181c6d891d963854c5b7702a3de583c38d9317)]:
  - @tcswap/toolboxes@4.3.0
  - @tcswap/helpers@4.5.0
  - @tcswap/plugins@4.2.0
  - @tcswap/wallets@4.3.0

## 4.0.44

### Patch Changes

- Updated dependencies [[`ad97c7f`](https://github.com/horizontalsystems/USwap/commit/ad97c7fac861bf86ebb0eac7dd6d8e369965cd61)]:
  - @tcswap/helpers@4.4.5
  - @tcswap/toolboxes@4.2.1

## 4.0.43

### Patch Changes

- Updated dependencies [[`9bc18fc`](https://github.com/horizontalsystems/USwap/commit/9bc18fcd4724a1c09731feca3e0a3e1926a8b2a4)]:
  - @tcswap/toolboxes@4.2.0
  - @tcswap/helpers@4.4.4

## 4.0.42

### Patch Changes

- Updated dependencies [[`955172a`](https://github.com/horizontalsystems/USwap/commit/955172a033d7b5989d84e8e6f28d20a0b322952b)]:
  - @tcswap/toolboxes@4.1.13
  - @tcswap/helpers@4.4.3

## 4.0.41

### Patch Changes

- Updated dependencies [[`2c328fd`](https://github.com/horizontalsystems/USwap/commit/2c328fd19a23c16d241ca1c6bd5abe163e502b85)]:
  - @tcswap/toolboxes@4.1.12
  - @tcswap/helpers@4.4.2

## 4.0.40

### Patch Changes

- Updated dependencies [[`aef8b5a`](https://github.com/horizontalsystems/USwap/commit/aef8b5a1b83861d3b99941ac82136294fb85d8d8)]:
  - @tcswap/helpers@4.4.1
  - @tcswap/toolboxes@4.1.11

## 4.0.39

### Patch Changes

- Updated dependencies [[`3536550`](https://github.com/horizontalsystems/USwap/commit/3536550dc088c491d2d5efb874439bbf39005186)]:
  - @tcswap/helpers@4.4.0
  - @tcswap/toolboxes@4.1.10

## 4.0.38

### Patch Changes

- Updated dependencies [[`ad9ddce`](https://github.com/horizontalsystems/USwap/commit/ad9ddceab07c1fb4dbce12da34ce6ce486ee483b)]:
  - @tcswap/toolboxes@4.1.9
  - @tcswap/helpers@4.3.4

## 4.0.37

### Patch Changes

- Updated dependencies [[`19f4248`](https://github.com/horizontalsystems/USwap/commit/19f42485c528c006e78e1bd335e7911b90481949)]:
  - @tcswap/toolboxes@4.1.8
  - @tcswap/helpers@4.3.3

## 4.0.36

### Patch Changes

- Updated dependencies [[`68cb4ce`](https://github.com/horizontalsystems/USwap/commit/68cb4cef9ee3a4451a44eea45f52dca34506b973)]:
  - @tcswap/toolboxes@4.1.7
  - @tcswap/helpers@4.3.2

## 4.0.35

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.3.1
  - @tcswap/toolboxes@4.1.6

## 4.0.34

### Patch Changes

- Updated dependencies [[`357a262`](https://github.com/horizontalsystems/USwap/commit/357a2625fe7d528b377b2cac954dcab7a6adc421), [`0d56165`](https://github.com/horizontalsystems/USwap/commit/0d56165668372c41711bb3fbea21436cb1c7bbec)]:
  - @tcswap/toolboxes@4.1.5
  - @tcswap/helpers@4.3.0

## 4.0.33

### Patch Changes

- Updated dependencies [[`921364f`](https://github.com/horizontalsystems/USwap/commit/921364f65a63df09734a7b79472d1c732446c508), [`d7b12b5`](https://github.com/horizontalsystems/USwap/commit/d7b12b5d9b521672598c1372ce8801699c1f751d)]:
  - @tcswap/toolboxes@4.1.4
  - @tcswap/helpers@4.2.3

## 4.0.32

### Patch Changes

- Updated dependencies [[`41ea03c`](https://github.com/horizontalsystems/USwap/commit/41ea03cc82888137680b97f1fba986f5750692c2)]:
  - @tcswap/helpers@4.2.2
  - @tcswap/toolboxes@4.1.3

## 4.0.31

### Patch Changes

- Updated dependencies [[`0700c2b`](https://github.com/horizontalsystems/USwap/commit/0700c2b7f1990e6ddebe77df88506ae3c08ff8e1)]:
  - @tcswap/helpers@4.2.1
  - @tcswap/toolboxes@4.1.2

## 4.0.30

### Patch Changes

- Updated dependencies [[`327aefe`](https://github.com/horizontalsystems/USwap/commit/327aefe0d5fd97cac3c3e999b3fb1eed5de2eb79)]:
  - @tcswap/helpers@4.2.0
  - @tcswap/toolboxes@4.1.1

## 4.0.29

### Patch Changes

- [#1498](https://github.com/horizontalsystems/USwap/pull/1498) [`3192cc0`](https://github.com/horizontalsystems/USwap/commit/3192cc00a132dfc02715829586b3cb6ed94ca15f) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Migrate to @tcswap/types

- Updated dependencies [[`3192cc0`](https://github.com/horizontalsystems/USwap/commit/3192cc00a132dfc02715829586b3cb6ed94ca15f), [`053ea04`](https://github.com/horizontalsystems/USwap/commit/053ea04567dc10a6df3e0869262056a856ab966e), [`3192cc0`](https://github.com/horizontalsystems/USwap/commit/3192cc00a132dfc02715829586b3cb6ed94ca15f), [`da3ca10`](https://github.com/horizontalsystems/USwap/commit/da3ca102dabe00ea14b811ca2f55e1d94b185c09)]:
  - @tcswap/toolboxes@4.1.0
  - @tcswap/helpers@4.1.0

## 4.0.28

### Patch Changes

- Updated dependencies [[`080de9c`](https://github.com/horizontalsystems/USwap/commit/080de9c07a893a97ff537b7599012dd71ddcd1ca)]:
  - @tcswap/helpers@4.0.27
  - @tcswap/toolboxes@4.0.27

## 4.0.27

### Patch Changes

- Updated dependencies [[`83f2caf`](https://github.com/horizontalsystems/USwap/commit/83f2caf27e3a652e45a034ea0540b718767efe97)]:
  - @tcswap/helpers@4.0.26
  - @tcswap/toolboxes@4.0.26

## 4.0.26

### Patch Changes

- Updated dependencies [[`8814bad`](https://github.com/horizontalsystems/USwap/commit/8814bad42e06568e759c66f71d25679bb7ac8021)]:
  - @tcswap/toolboxes@4.0.25
  - @tcswap/helpers@4.0.25

## 4.0.25

### Patch Changes

- Updated dependencies [[`c9fea0f`](https://github.com/horizontalsystems/USwap/commit/c9fea0f45d8eaeb2e9ed857eaefe4691e15454e6)]:
  - @tcswap/toolboxes@4.0.24
  - @tcswap/helpers@4.0.24

## 4.0.24

### Patch Changes

- Updated dependencies [[`67c3786`](https://github.com/horizontalsystems/USwap/commit/67c3786b4d6a0ceebfd6f8de014f770933c79903)]:
  - @tcswap/helpers@4.0.23
  - @tcswap/toolboxes@4.0.23

## 4.0.23

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.22
  - @tcswap/toolboxes@4.0.22

## 4.0.22

### Patch Changes

- [#1501](https://github.com/horizontalsystems/USwap/pull/1501) [`968346a`](https://github.com/horizontalsystems/USwap/commit/968346ae59b3a46eb2f07f1b6f3d16c435c5be25) Thanks [@towanTG](https://github.com/towanTG)! - Fixes empty wallet handling

## 4.0.21

### Patch Changes

- [#1452](https://github.com/horizontalsystems/USwap/pull/1452) [`d18b78d`](https://github.com/horizontalsystems/USwap/commit/d18b78d91f05a840829539e94bd2877e26078f3f) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Migrate to @tcswap/types

- Updated dependencies [[`d18b78d`](https://github.com/horizontalsystems/USwap/commit/d18b78d91f05a840829539e94bd2877e26078f3f)]:
  - @tcswap/toolboxes@4.0.21
  - @tcswap/helpers@4.0.21

## 4.0.20

### Patch Changes

- Updated dependencies [[`1977b48`](https://github.com/horizontalsystems/USwap/commit/1977b483b4f806f353e97fa4ab5d1f2d846b25f2)]:
  - @tcswap/toolboxes@4.0.20
  - @tcswap/helpers@4.0.20

## 4.0.19

### Patch Changes

- Updated dependencies [[`6365b50`](https://github.com/horizontalsystems/USwap/commit/6365b506e3ed6587298fa6ba71c846bdf7341391)]:
  - @tcswap/helpers@4.0.19
  - @tcswap/toolboxes@4.0.19

## 4.0.18

### Patch Changes

- Updated dependencies [[`69ca725`](https://github.com/horizontalsystems/USwap/commit/69ca725828d4adf996d627e494c560a71fdefc4b)]:
  - @tcswap/toolboxes@4.0.18
  - @tcswap/helpers@4.0.18

## 4.0.17

### Patch Changes

- Updated dependencies [[`98afc83`](https://github.com/horizontalsystems/USwap/commit/98afc83feacf172b495e460d4e7e3f331e3dd953)]:
  - @tcswap/toolboxes@4.0.17
  - @tcswap/helpers@4.0.17

## 4.0.16

### Patch Changes

- Updated dependencies [[`99aa35e`](https://github.com/horizontalsystems/USwap/commit/99aa35e985b7f04738ce12199ac9106c2ad8707c)]:
  - @tcswap/toolboxes@4.0.16
  - @tcswap/helpers@4.0.16

## 4.0.15

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.15
  - @tcswap/toolboxes@4.0.15

## 4.0.14

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.14
  - @tcswap/toolboxes@4.0.14

## 4.0.13

### Patch Changes

- Updated dependencies [[`c048f39`](https://github.com/horizontalsystems/USwap/commit/c048f39a74b21182d2093e97883c1dc8971293f3)]:
  - @tcswap/helpers@4.0.13
  - @tcswap/toolboxes@4.0.13

## 4.0.12

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.12
  - @tcswap/toolboxes@4.0.12

## 4.0.11

### Patch Changes

- Updated dependencies [[`229c06d`](https://github.com/horizontalsystems/USwap/commit/229c06dde2fe6a65542aecffddbd38e64fd139d0)]:
  - @tcswap/helpers@4.0.11
  - @tcswap/toolboxes@4.0.11

## 4.0.10

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.10
  - @tcswap/toolboxes@4.0.10

## 4.0.9

### Patch Changes

- Updated dependencies [[`27a3f83`](https://github.com/horizontalsystems/USwap/commit/27a3f8387d518d2eeb10262495ae7c3663318d77)]:
  - @tcswap/toolboxes@4.0.9
  - @tcswap/helpers@4.0.9

## 4.0.8

### Patch Changes

- Updated dependencies [[`b6b826a`](https://github.com/horizontalsystems/USwap/commit/b6b826aa586f0e7cc88533f25fa91627dc954b06)]:
  - @tcswap/toolboxes@4.0.8
  - @tcswap/helpers@4.0.8

## 4.0.7

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.7
  - @tcswap/toolboxes@4.0.7

## 4.0.6

### Patch Changes

- Updated dependencies [[`c4605c6`](https://github.com/horizontalsystems/USwap/commit/c4605c667d3737691d348dde8c8d9d677b79f2ec)]:
  - @tcswap/helpers@4.0.6
  - @tcswap/toolboxes@4.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [[`5d334e6`](https://github.com/horizontalsystems/USwap/commit/5d334e69299e3aca21329ff71287498fed4d41a7), [`5d334e6`](https://github.com/horizontalsystems/USwap/commit/5d334e69299e3aca21329ff71287498fed4d41a7)]:
  - @tcswap/toolboxes@4.0.5
  - @tcswap/helpers@4.0.5

## 4.0.4

### Patch Changes

- Updated dependencies [[`8d3a6a9`](https://github.com/horizontalsystems/USwap/commit/8d3a6a975645f205dcb3c0711319d6405e759533)]:
  - @tcswap/helpers@4.0.4
  - @tcswap/toolboxes@4.0.4

## 4.0.3

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.3
  - @tcswap/toolboxes@4.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [[`bc7dc5a`](https://github.com/horizontalsystems/USwap/commit/bc7dc5a01e65564aad8fa6745937254dfeaab699)]:
  - @tcswap/helpers@4.0.2
  - @tcswap/toolboxes@4.0.2

## 4.0.1

### Patch Changes

- [#1448](https://github.com/horizontalsystems/USwap/pull/1448) [`c1b3ac4`](https://github.com/horizontalsystems/USwap/commit/c1b3ac42119519bc42b1f3949ae64b8710db995c) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Fix cycling dependencies & update biome to v2

- Updated dependencies [[`1d11e7f`](https://github.com/horizontalsystems/USwap/commit/1d11e7fa5280aa5eb7d42df3f9e944d49b2c0d08), [`c1b3ac4`](https://github.com/horizontalsystems/USwap/commit/c1b3ac42119519bc42b1f3949ae64b8710db995c)]:
  - @tcswap/helpers@4.0.1
  - @tcswap/toolboxes@4.0.1

## 4.0.0

### Patch Changes

- [#1426](https://github.com/horizontalsystems/USwap/pull/1426) [`bd61ef7`](https://github.com/horizontalsystems/USwap/commit/bd61ef7b0f5adf4f5a517b76d5988cb42bd002b2) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Update for new exports and usability

- [#1404](https://github.com/horizontalsystems/USwap/pull/1404) [`0c7a3a2`](https://github.com/horizontalsystems/USwap/commit/0c7a3a24dbfdfe0562b838993f34ded4dbe573bc) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Server/Client split, type definitions and new goodies

- Updated dependencies [[`1ad81e7`](https://github.com/horizontalsystems/USwap/commit/1ad81e76e6848a9e1ea8346da1b6ea8fab602436), [`f97daf0`](https://github.com/horizontalsystems/USwap/commit/f97daf02e7e9961a55d0ba9a0f4bac7dd6b3392d), [`cc7514f`](https://github.com/horizontalsystems/USwap/commit/cc7514fa39cc2a0f91be28fe51415a56ac657ce5), [`c963338`](https://github.com/horizontalsystems/USwap/commit/c96333881e81b8a14937dcde5f0d98c005981bb8), [`bd61ef7`](https://github.com/horizontalsystems/USwap/commit/bd61ef7b0f5adf4f5a517b76d5988cb42bd002b2), [`0d8f498`](https://github.com/horizontalsystems/USwap/commit/0d8f498f7450552067aa95f27d513c71775ea67d), [`3c3a3da`](https://github.com/horizontalsystems/USwap/commit/3c3a3da284989bc6209fcd10af4b328d89a11b92), [`52a6412`](https://github.com/horizontalsystems/USwap/commit/52a6412c95e14430c33d66de09ef1242028442af), [`3fdd6c3`](https://github.com/horizontalsystems/USwap/commit/3fdd6c396f486a4cb9b1a84820cabef752e7904f), [`0c7a3a2`](https://github.com/horizontalsystems/USwap/commit/0c7a3a24dbfdfe0562b838993f34ded4dbe573bc), [`66d9b26`](https://github.com/horizontalsystems/USwap/commit/66d9b2611b7eba507209c119a254b6cdd8d23197), [`23c9e54`](https://github.com/horizontalsystems/USwap/commit/23c9e549d3591266efd9727aef349ef602ac1a18), [`a333581`](https://github.com/horizontalsystems/USwap/commit/a333581318eeb6c8d47be567e84d1efaab790cc5), [`0f2e55a`](https://github.com/horizontalsystems/USwap/commit/0f2e55aba9efcdbfa74fcf9a4311534b9da780ed), [`ec8cc57`](https://github.com/horizontalsystems/USwap/commit/ec8cc5726d5adb9e9fbb07eab743de1d7bd64773)]:
  - @tcswap/toolboxes@4.0.0
  - @tcswap/helpers@4.0.0

## 4.0.0-beta.68

### Patch Changes

- Updated dependencies [[`1ad81e7`](https://github.com/horizontalsystems/USwap/commit/1ad81e76e6848a9e1ea8346da1b6ea8fab602436)]:
  - @tcswap/toolboxes@4.0.0-beta.67
  - @tcswap/helpers@4.0.0-beta.50

## 4.0.0-beta.67

### Patch Changes

- Updated dependencies [[`cc7514f`](https://github.com/horizontalsystems/USwap/commit/cc7514fa39cc2a0f91be28fe51415a56ac657ce5)]:
  - @tcswap/toolboxes@4.0.0-beta.66
  - @tcswap/helpers@4.0.0-beta.49

## 4.0.0-beta.66

### Patch Changes

- Updated dependencies [[`ec8cc57`](https://github.com/horizontalsystems/USwap/commit/ec8cc5726d5adb9e9fbb07eab743de1d7bd64773)]:
  - @tcswap/helpers@4.0.0-beta.48
  - @tcswap/toolboxes@4.0.0-beta.65

## 4.0.0-beta.65

### Patch Changes

- Updated dependencies [[`23c9e54`](https://github.com/horizontalsystems/USwap/commit/23c9e549d3591266efd9727aef349ef602ac1a18)]:
  - @tcswap/toolboxes@4.0.0-beta.64
  - @tcswap/helpers@4.0.0-beta.47

## 4.0.0-beta.64

### Patch Changes

- Updated dependencies [[`0d8f498`](https://github.com/horizontalsystems/USwap/commit/0d8f498f7450552067aa95f27d513c71775ea67d)]:
  - @tcswap/toolboxes@4.0.0-beta.63
  - @tcswap/helpers@4.0.0-beta.46

## 4.0.0-beta.63

### Patch Changes

- Updated dependencies [[`c963338`](https://github.com/horizontalsystems/USwap/commit/c96333881e81b8a14937dcde5f0d98c005981bb8)]:
  - @tcswap/helpers@4.0.0-beta.45
  - @tcswap/toolboxes@4.0.0-beta.62

## 4.0.0-beta.62

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.0-beta.44
  - @tcswap/toolboxes@4.0.0-beta.61

## 4.0.0-beta.61

### Patch Changes

- Updated dependencies [[`0f2e55a`](https://github.com/horizontalsystems/USwap/commit/0f2e55aba9efcdbfa74fcf9a4311534b9da780ed)]:
  - @tcswap/toolboxes@4.0.0-beta.60
  - @tcswap/helpers@4.0.0-beta.43

## 4.0.0-beta.60

### Patch Changes

- Updated dependencies [[`3c3a3da`](https://github.com/horizontalsystems/USwap/commit/3c3a3da284989bc6209fcd10af4b328d89a11b92)]:
  - @tcswap/helpers@4.0.0-beta.42
  - @tcswap/toolboxes@4.0.0-beta.59

## 4.0.0-beta.59

### Patch Changes

- [#1426](https://github.com/horizontalsystems/USwap/pull/1426) [`bd61ef7`](https://github.com/horizontalsystems/USwap/commit/bd61ef7b0f5adf4f5a517b76d5988cb42bd002b2) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Update for new exports and usability

- Updated dependencies [[`bd61ef7`](https://github.com/horizontalsystems/USwap/commit/bd61ef7b0f5adf4f5a517b76d5988cb42bd002b2), [`66d9b26`](https://github.com/horizontalsystems/USwap/commit/66d9b2611b7eba507209c119a254b6cdd8d23197)]:
  - @tcswap/toolboxes@4.0.0-beta.58
  - @tcswap/helpers@4.0.0-beta.41

## 4.0.0-beta.58

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.0-beta.40
  - @tcswap/toolboxes@4.0.0-beta.57

## 4.0.0-beta.57

### Patch Changes

- Updated dependencies [[`3fdd6c3`](https://github.com/horizontalsystems/USwap/commit/3fdd6c396f486a4cb9b1a84820cabef752e7904f)]:
  - @tcswap/helpers@4.0.0-beta.39
  - @tcswap/toolboxes@4.0.0-beta.56

## 4.0.0-beta.56

### Patch Changes

- Updated dependencies [[`52a6412`](https://github.com/horizontalsystems/USwap/commit/52a6412c95e14430c33d66de09ef1242028442af)]:
  - @tcswap/helpers@4.0.0-beta.38
  - @tcswap/toolboxes@4.0.0-beta.55

## 4.0.0-beta.55

### Patch Changes

- Updated dependencies [[`f97daf0`](https://github.com/horizontalsystems/USwap/commit/f97daf02e7e9961a55d0ba9a0f4bac7dd6b3392d)]:
  - @tcswap/toolboxes@4.0.0-beta.54
  - @tcswap/helpers@4.0.0-beta.37

## 4.0.0-beta.54

### Patch Changes

- Updated dependencies []:
  - @tcswap/helpers@4.0.0-beta.36
  - @tcswap/toolboxes@4.0.0-beta.53

## 4.0.0-beta.53

### Patch Changes

- Updated dependencies [[`a333581`](https://github.com/horizontalsystems/USwap/commit/a333581318eeb6c8d47be567e84d1efaab790cc5)]:
  - @tcswap/helpers@4.0.0-beta.35
  - @tcswap/toolboxes@4.0.0-beta.52

## 4.0.0-beta.52

### Patch Changes

- [#1404](https://github.com/horizontalsystems/USwap/pull/1404) [`0c7a3a2`](https://github.com/horizontalsystems/USwap/commit/0c7a3a24dbfdfe0562b838993f34ded4dbe573bc) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Server/Client split, type definitions and new goodies

- Updated dependencies [[`0c7a3a2`](https://github.com/horizontalsystems/USwap/commit/0c7a3a24dbfdfe0562b838993f34ded4dbe573bc)]:
  - @tcswap/toolboxes@4.0.0-beta.51
  - @tcswap/helpers@4.0.0-beta.34

## 4.0.0-beta.51

### Patch Changes

- Updated dependencies [[`bf2a018`](https://github.com/horizontalsystems/USwap/commit/bf2a018ba2f5769158b0b90d71f4dd37fae8c6fe)]:
  - @tcswap/helpers@4.0.0-beta.33
  - @tcswap/toolboxes@4.0.0-beta.50

## 4.0.0-beta.50

### Patch Changes

- [`94724c5`](https://github.com/horizontalsystems/USwap/commit/94724c51fa064cce28ec2ad685e277e86a604dc2) Thanks [@towanTG](https://github.com/towanTG)! - Bump all packages

- Updated dependencies [[`94724c5`](https://github.com/horizontalsystems/USwap/commit/94724c51fa064cce28ec2ad685e277e86a604dc2)]:
  - @tcswap/helpers@4.0.0-beta.32
  - @tcswap/toolboxes@4.0.0-beta.49

## 4.0.0-beta.49

### Patch Changes

- Updated dependencies [[`e298d62`](https://github.com/horizontalsystems/USwap/commit/e298d623549a2027f8ecf3f8ab347663c1d405cb), [`65405b9`](https://github.com/horizontalsystems/USwap/commit/65405b95945cd18afc3605a4556fcfd4821bffb8)]:
  - @tcswap/toolboxes@4.0.0-beta.48
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.48

### Patch Changes

- Updated dependencies [[`51a438f`](https://github.com/horizontalsystems/USwap/commit/51a438fdf2f8bd1daecaa78ac347a9806d367dfd)]:
  - @tcswap/toolboxes@4.0.0-beta.47
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.47

### Patch Changes

- Updated dependencies [[`a0a6366`](https://github.com/horizontalsystems/USwap/commit/a0a6366e8abb6c02c6cce6b062a88e3774e75017)]:
  - @tcswap/toolboxes@4.0.0-beta.46
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.46

### Patch Changes

- Updated dependencies [[`df0fbd8`](https://github.com/horizontalsystems/USwap/commit/df0fbd8447977c967eb90c59c7cea59b14ef235a)]:
  - @tcswap/toolboxes@4.0.0-beta.45
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.45

### Patch Changes

- Updated dependencies [[`30fd190`](https://github.com/horizontalsystems/USwap/commit/30fd1900c35df6cd305800102c558468e623abe2)]:
  - @tcswap/toolboxes@4.0.0-beta.44
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.44

### Patch Changes

- [#1388](https://github.com/horizontalsystems/USwap/pull/1388) [`54e38a0`](https://github.com/horizontalsystems/USwap/commit/54e38a074f5393c162b8f7b007a8aef46e7d8002) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Addition of `@noble/hashes` version 2.0.0

- Updated dependencies [[`54e38a0`](https://github.com/horizontalsystems/USwap/commit/54e38a074f5393c162b8f7b007a8aef46e7d8002)]:
  - @tcswap/toolboxes@4.0.0-beta.43
  - @tcswap/helpers@4.0.0-beta.31

## 4.0.0-beta.43

### Patch Changes

- Updated dependencies [[`69b4aec`](https://github.com/horizontalsystems/USwap/commit/69b4aec824013ede9ca797aa11244442ef389250)]:
  - @tcswap/helpers@4.0.0-beta.30
  - @tcswap/toolboxes@4.0.0-beta.42

## 4.0.0-beta.42

### Patch Changes

- Updated dependencies [[`2bebe67`](https://github.com/horizontalsystems/USwap/commit/2bebe67b7933887b33b92863590a2e89ef73b9b7)]:
  - @tcswap/toolboxes@4.0.0-beta.41
  - @tcswap/helpers@4.0.0-beta.29

## 4.0.0-beta.41

### Patch Changes

- Updated dependencies [[`c5f646c`](https://github.com/horizontalsystems/USwap/commit/c5f646cc40fe1fc1347b68e1996321f048f9d3ac), [`8e89afc`](https://github.com/horizontalsystems/USwap/commit/8e89afc5c8d9490ddefd616d4567c883cf02787f)]:
  - @tcswap/toolboxes@4.0.0-beta.40
  - @tcswap/helpers@4.0.0-beta.28

## 4.0.0-beta.40

### Patch Changes

- [`dfaf1fb`](https://github.com/horizontalsystems/USwap/commit/dfaf1fb64043ca706e463b244135afe998ce2e07) Thanks [@towanTG](https://github.com/towanTG)! - General bump to fix bun lock

- Updated dependencies [[`dfaf1fb`](https://github.com/horizontalsystems/USwap/commit/dfaf1fb64043ca706e463b244135afe998ce2e07)]:
  - @tcswap/helpers@4.0.0-beta.27
  - @tcswap/toolboxes@4.0.0-beta.39

## 4.0.0-beta.39

### Patch Changes

- [`b341967`](https://github.com/horizontalsystems/USwap/commit/b341967b9db2ef591fa8e6adda5dcfccb14e0fa8) Thanks [@towanTG](https://github.com/towanTG)! - General Patch Bump

- Updated dependencies [[`b341967`](https://github.com/horizontalsystems/USwap/commit/b341967b9db2ef591fa8e6adda5dcfccb14e0fa8), [`a74d2ee`](https://github.com/horizontalsystems/USwap/commit/a74d2ee7dbfa5c9426855e8a09d3be3ae2bf967b)]:
  - @tcswap/helpers@4.0.0-beta.26
  - @tcswap/toolboxes@4.0.0-beta.38

## 4.0.0-beta.38

### Patch Changes

- [`52243ac`](https://github.com/horizontalsystems/USwap/commit/52243acf87fc3cb7e7f50173f2dba05bc07ffc9b) Thanks [@towanTG](https://github.com/towanTG)! - Fixes Tron Explorer Urls

- Updated dependencies [[`cbc71e3`](https://github.com/horizontalsystems/USwap/commit/cbc71e3f5a76018db4984e7b90e78ba7aaa7208b), [`cbc71e3`](https://github.com/horizontalsystems/USwap/commit/cbc71e3f5a76018db4984e7b90e78ba7aaa7208b)]:
  - @tcswap/toolboxes@4.0.0-beta.37
  - @tcswap/helpers@4.0.0-beta.25

## 4.0.0-beta.37

### Patch Changes

- Updated dependencies [[`5551184`](https://github.com/horizontalsystems/USwap/commit/5551184456b78169b60113a1e3569dec948020e1)]:
  - @tcswap/toolboxes@4.0.0-beta.36
  - @tcswap/helpers@4.0.0-beta.24

## 4.0.0-beta.36

### Patch Changes

- [#1375](https://github.com/horizontalsystems/USwap/pull/1375) [`0575471`](https://github.com/horizontalsystems/USwap/commit/0575471042bb3514163ac6ed703cc637c1e14569) Thanks [@ice-chillios](https://github.com/ice-chillios)! - Update range for deps and lock for devDeps

- Updated dependencies [[`0575471`](https://github.com/horizontalsystems/USwap/commit/0575471042bb3514163ac6ed703cc637c1e14569)]:
  - @tcswap/toolboxes@4.0.0-beta.35
  - @tcswap/helpers@4.0.0-beta.24

## 4.0.0-beta.35

### Patch Changes

- Updated dependencies [[`88e5235`](https://github.com/horizontalsystems/USwap/commit/88e52351b7104bb91e94d19798c73c9ee8f35aad)]:
  - @tcswap/toolboxes@1.0.0-beta.34
  - @tcswap/helpers@3.0.0-beta.22

## 4.0.0-beta.34

### Patch Changes

- Updated dependencies [[`ffb68e0`](https://github.com/horizontalsystems/USwap/commit/ffb68e040ef2b5505507a7cf07f51a39f07c5054)]:
  - @tcswap/toolboxes@1.0.0-beta.33
  - @tcswap/helpers@3.0.0-beta.22

## 4.0.0-beta.33

### Patch Changes

- Updated dependencies [[`97162d9`](https://github.com/horizontalsystems/USwap/commit/97162d9b33aca66304489db059fd18d76fa3a709)]:
  - @tcswap/helpers@3.0.0-beta.22
  - @tcswap/toolboxes@1.0.0-beta.32

## 4.0.0-beta.32

### Patch Changes

- Updated dependencies [[`3d10c9a`](https://github.com/horizontalsystems/USwap/commit/3d10c9afcc107879afb917ba4491eb6bd555f6e0)]:
  - @tcswap/helpers@3.0.0-beta.21
  - @tcswap/toolboxes@1.0.0-beta.31

## 4.0.0-beta.31

### Patch Changes

- Updated dependencies [[`296316d`](https://github.com/horizontalsystems/USwap/commit/296316dd8e56d51ccb39ee2145e52b09ee01a880)]:
  - @tcswap/helpers@3.0.0-beta.20
  - @tcswap/toolboxes@1.0.0-beta.30

## 4.0.0-beta.30

### Patch Changes

- Updated dependencies [[`c4764b6`](https://github.com/horizontalsystems/USwap/commit/c4764b6178c4aa94c35f827c052288566d4f2ed5)]:
  - @tcswap/helpers@3.0.0-beta.19
  - @tcswap/toolboxes@1.0.0-beta.29

## 4.0.0-beta.29

### Patch Changes

- Updated dependencies [[`f66d9e1`](https://github.com/horizontalsystems/USwap/commit/f66d9e1839e3a387a06a1123a3764e0bef73d02e)]:
  - @tcswap/toolboxes@1.0.0-beta.28
  - @tcswap/helpers@3.0.0-beta.18

## 4.0.0-beta.28

### Patch Changes

- Updated dependencies [[`ee9cf70`](https://github.com/horizontalsystems/USwap/commit/ee9cf70ae6585ebd3754a99f97a79f216d4918f9)]:
  - @tcswap/toolboxes@1.0.0-beta.27
  - @tcswap/helpers@3.0.0-beta.18

## 4.0.0-beta.27

### Patch Changes

- Updated dependencies [[`bb5c35a`](https://github.com/horizontalsystems/USwap/commit/bb5c35a9a3ceff75cbfe411f7343e15f256a5717)]:
  - @tcswap/toolboxes@1.0.0-beta.26
  - @tcswap/helpers@3.0.0-beta.17

## 4.0.0-beta.26

### Patch Changes

- Updated dependencies [[`8ea9ce7`](https://github.com/horizontalsystems/USwap/commit/8ea9ce78c9c718dff8237a54187547f26693f01e)]:
  - @tcswap/toolboxes@1.0.0-beta.25
  - @tcswap/helpers@3.0.0-beta.17

## 4.0.0-beta.25

### Patch Changes

- Updated dependencies [[`ed8019e`](https://github.com/horizontalsystems/USwap/commit/ed8019efdb010a0d024e5bd7b0ddb2f6afa4d956)]:
  - @tcswap/toolboxes@1.0.0-beta.24
  - @tcswap/helpers@3.0.0-beta.17

## 4.0.0-beta.24

### Patch Changes

- Updated dependencies [[`97fb9d4`](https://github.com/horizontalsystems/USwap/commit/97fb9d4399d4eb55981f72017aa802d70579e6d7)]:
  - @tcswap/toolboxes@1.0.0-beta.23
  - @tcswap/helpers@3.0.0-beta.16

## 4.0.0-beta.23

### Patch Changes

- Updated dependencies [[`96346ac`](https://github.com/horizontalsystems/USwap/commit/96346acf03f1cd80ce073b95c52bc85ee13ef443)]:
  - @tcswap/toolboxes@1.0.0-beta.22
  - @tcswap/helpers@3.0.0-beta.16

## 4.0.0-beta.22

### Patch Changes

- Updated dependencies [[`08e32d1`](https://github.com/horizontalsystems/USwap/commit/08e32d1f74f08083f22bf8d7d64ae17df49ef123)]:
  - @tcswap/toolboxes@1.0.0-beta.21
  - @tcswap/helpers@3.0.0-beta.15

## 4.0.0-beta.21

### Patch Changes

- Updated dependencies [[`12af242`](https://github.com/horizontalsystems/USwap/commit/12af242176195a99821d9b49c5af8355bcf920a5), [`12af242`](https://github.com/horizontalsystems/USwap/commit/12af242176195a99821d9b49c5af8355bcf920a5)]:
  - @tcswap/toolboxes@1.0.0-beta.20
  - @tcswap/helpers@3.0.0-beta.15
