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
    accentColor: "#70d0dc",
    accentColorForeground: "#0a1422",
    actionButtonBorder: "#29425f",
    actionButtonBorderMobile: "#29425f",
    actionButtonSecondaryBackground: "#162d4a",
    closeButton: "#c1d4f0",
    closeButtonBackground: "#162d4a",
    connectButtonBackground: "#70d0dc",
    connectButtonBackgroundError: "#b54747",
    connectButtonInnerBackground: "#0f1e33",
    connectButtonText: "#0a1422",
    connectButtonTextError: "#ffffff",
    connectionIndicator: "#70d0dc",
    downloadBottomCardBackground: "#0f1e33",
    downloadTopCardBackground: "#162d4a",
    error: "#f26b6b",
    generalBorder: "#29425f",
    generalBorderDim: "#1d3b5e",
    menuItemBackground: "#162d4a",
    modalBackdrop: "rgba(0, 0, 0, 0.65)",
    modalBackground: "#0f1e33",
    modalBorder: "#29425f",
    modalText: "#f9fbff",
    modalTextDim: "#9fb3cd",
    modalTextSecondary: "#c1d4f0",
    profileAction: "#162d4a",
    profileActionHover: "#1d3b5e",
    profileForeground: "#0a1422",
    selectedOptionBorder: "#70d0dc",
    standby: "#f5c451",
  },
  fonts: { body: "var(--font-geist-sans), sans-serif" },
  radii: {
    actionButton: "14px",
    connectButton: "14px",
    menuButton: "14px",
    modal: "22px",
    modalMobile: "22px",
  },
  shadows: {
    connectButton: "0 4px 12px rgba(0, 0, 0, 0.25)",
    dialog: "0 18px 60px rgba(0, 0, 0, 0.45)",
    profileDetailsAction: "0 2px 6px rgba(0, 0, 0, 0.2)",
    selectedOption: "0 0 0 1px #70d0dc",
    selectedWallet: "0 0 0 1px #70d0dc",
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
