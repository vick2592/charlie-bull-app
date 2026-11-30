"use client";

import {
  RainbowKitProvider,
  type RainbowKitProviderProps,
} from "@rainbow-me/rainbowkit/components";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "@/src/config/chains";

const charlieDarkTheme = {
  colors: {
    accentColor: "#d9ff70",
    accentColorForeground: "#11150b",
    actionButtonBorder: "#252c29",
    actionButtonBorderMobile: "#252c29",
    actionButtonSecondaryBackground: "#202725",
    closeButton: "#a5ada8",
    closeButtonBackground: "#202725",
    connectButtonBackground: "#d9ff70",
    connectButtonBackgroundError: "#b54747",
    connectButtonInnerBackground: "#171c1a",
    connectButtonText: "#11150b",
    connectButtonTextError: "#ffffff",
    connectionIndicator: "#d9ff70",
    downloadBottomCardBackground: "#171c1a",
    downloadTopCardBackground: "#202725",
    error: "#f26b6b",
    generalBorder: "#303735",
    generalBorderDim: "#222827",
    menuItemBackground: "#202725",
    modalBackdrop: "rgba(0, 0, 0, 0.65)",
    modalBackground: "#111615",
    modalBorder: "#2a302e",
    modalText: "#f5f6f2",
    modalTextDim: "#8b9490",
    modalTextSecondary: "#b8c0bc",
    profileAction: "#1d2421",
    profileActionHover: "#272f2c",
    profileForeground: "#111615",
    selectedOptionBorder: "#d9ff70",
    standby: "#f5c451",
  },
  fonts: { body: "Arial, Helvetica, sans-serif" },
  radii: {
    actionButton: "12px",
    connectButton: "999px",
    menuButton: "12px",
    modal: "24px",
    modalMobile: "24px",
  },
  shadows: {
    connectButton: "0 4px 12px rgba(0, 0, 0, 0.18)",
    dialog: "0 18px 60px rgba(0, 0, 0, 0.4)",
    profileDetailsAction: "0 2px 6px rgba(0, 0, 0, 0.2)",
    selectedOption: "0 0 0 1px #d9ff70",
    selectedWallet: "0 0 0 1px #d9ff70",
    walletLogo: "0 2px 6px rgba(0, 0, 0, 0.25)",
  },
  blurs: { modalOverlay: "blur(4px)" },
} satisfies NonNullable<RainbowKitProviderProps["theme"]>;

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          appInfo={{ appName: "Charlie Bull" }}
          theme={charlieDarkTheme}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
