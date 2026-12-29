---
"@tcswap/helpers": patch
"@tcswap/wallet-extensions": patch
"@tcswap/wallets": patch
"@tcswap/sdk": patch
"@tcswap/ui": patch
---

Remove the Exodus browser extension wallet (`exodusWallet`, `connectExodus`, `WalletOption.EXODUS`, the `./exodus` entry points and the `wallet_exodus_*` errors): Exodus ended support for the extension. The Passkeys wallet stays under `WalletOption.PASSKEYS`.
