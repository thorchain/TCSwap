import type * as ModalCore from "@walletconnect/modal-core";
import type { WalletconnectTarget } from "./types";

/** Native iOS wallet. The selector supplies its own local icon URL. */
export const oathWalletconnectTarget: WalletconnectTarget = {
  app: { ios: "https://apps.apple.com/app/id6780187283" },
  homepage: "https://oathwallet.org",
  id: "oath-ios",
  mobile: { native: "oathwallet://" },
  name: "Oath Wallet",
};

/** iOS and Android wallet; both apps take `unstoppable.money://wc?uri=…`. The selector supplies its own local icon URL. */
export const unstoppableWalletconnectTarget: WalletconnectTarget = {
  app: {
    android: "https://play.google.com/store/apps/details?id=io.horizontalsystems.bankwallet",
    ios: "https://apps.apple.com/app/id1447619907",
  },
  homepage: "https://unstoppable.money",
  id: "unstoppable",
  mobile: { native: "unstoppable.money://" },
  name: "Unstoppable Wallet",
};

/** iOS and Android wallet; both apps take `thorwallet://wc?uri=…`. The selector supplies its own local icon URL. */
export const thorwalletWalletconnectTarget: WalletconnectTarget = {
  app: {
    android: "https://play.google.com/store/apps/details?id=defisuisse.thorwallet",
    ios: "https://apps.apple.com/app/id1592064324",
  },
  homepage: "https://www.thorwallet.org",
  id: "thorwallet",
  mobile: { native: "thorwallet://" },
  name: "THORWallet",
};

type Controllers = Pick<typeof ModalCore, "ConfigCtrl" | "RouterCtrl">;

export function targetWalletPresentation(
  { ConfigCtrl, RouterCtrl }: Controllers,
  { iconUrl, ...wallet }: WalletconnectTarget,
  device: { platform: string; maxTouchPoints: number; userAgent: string },
) {
  const images = ConfigCtrl.state.walletImages;
  if (iconUrl) ConfigCtrl.setConfig({ ...ConfigCtrl.state, walletImages: { ...images, [wallet.id]: iconUrl } });

  const ios =
    /iPhone|iPad|iPod/.test(device.userAgent) || (device.platform === "MacIntel" && device.maxTouchPoints > 1);
  // Only a wallet that names its Android app: an iOS-only one is scanned from an Android phone like from a desktop.
  const playStore = !ios && /Android/i.test(device.userAgent) ? wallet.app.android : undefined;
  // The hand-off view's store button opens `app.ios`, whatever the platform.
  const routed = playStore ? { ...wallet, app: { ...wallet.app, ios: playStore } } : wallet;
  const handoff = ios || !!playStore;
  return {
    dispose() {
      RouterCtrl.reset("ConnectWallet");
      RouterCtrl.setData(undefined);
      if (iconUrl) ConfigCtrl.setConfig({ ...ConfigCtrl.state, walletImages: images });
    },
    // Modal 2.7 synchronously resets its route on each open. Select the requested view before it renders.
    route(hasUri: boolean) {
      RouterCtrl.setData({ Wallet: routed });
      RouterCtrl.reset(handoff && hasUri ? "MobileConnecting" : "MobileQrcodeConnecting");
    },
  };
}
