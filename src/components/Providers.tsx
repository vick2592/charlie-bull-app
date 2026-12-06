"use client";

import {
  RainbowKitProvider,
  type RainbowKitProviderProps,
} from "@rainbow-me/rainbowkit/components";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "@/src/config/chains";

function createCharlieTheme(light: boolean) {
  const accent = light ? "#147d8d" : "#70d0dc";
  const surface = light ? "#ffffff" : "#0f1e33";
  const raised = light ? "#e9f1f8" : "#162d4a";
  const foreground = light ? "#162d4a" : "#f9fbff";
  const muted = light ? "#61758d" : "#9fb3cd";
  const border = light ? "#c5d3e2" : "#29425f";

  return {
    colors: {
      accentColor: accent,
      accentColorForeground: light ? "#ffffff" : "#0a1422",
      actionButtonBorder: border,
      actionButtonBorderMobile: border,
      actionButtonSecondaryBackground: raised,
      closeButton: foreground,
      closeButtonBackground: raised,
      connectButtonBackground: accent,
      connectButtonBackgroundError: "#b54747",
      connectButtonInnerBackground: surface,
      connectButtonText: light ? "#ffffff" : "#0a1422",
      connectButtonTextError: "#ffffff",
      connectionIndicator: accent,
      downloadBottomCardBackground: surface,
      downloadTopCardBackground: raised,
      error: "#d94e4e",
      generalBorder: border,
      generalBorderDim: border,
      menuItemBackground: raised,
      modalBackdrop: light ? "rgba(22, 45, 74, 0.35)" : "rgba(0, 0, 0, 0.65)",
      modalBackground: surface,
      modalBorder: border,
      modalText: foreground,
      modalTextDim: muted,
      modalTextSecondary: light ? "#355575" : "#c1d4f0",
      profileAction: raised,
      profileActionHover: light ? "#dce9f7" : "#1d3b5e",
      profileForeground: foreground,
      selectedOptionBorder: accent,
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
      connectButton: "0 4px 12px rgba(0, 0, 0, 0.18)",
      dialog: "0 18px 60px rgba(0, 0, 0, 0.3)",
      profileDetailsAction: "0 2px 6px rgba(0, 0, 0, 0.16)",
      selectedOption: `0 0 0 1px ${accent}`,
      selectedWallet: `0 0 0 1px ${accent}`,
      walletLogo: "0 2px 6px rgba(0, 0, 0, 0.2)",
    },
    blurs: { modalOverlay: "blur(4px)" },
  } satisfies NonNullable<RainbowKitProviderProps["theme"]>;
}

const charlieDarkTheme = createCharlieTheme(false);
const charlieLightTheme = createCharlieTheme(true);

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const applyTheme = (nextTheme: string) => {
      if (nextTheme === "light" || nextTheme === "dark") {
        setTheme(nextTheme);
      }
    };
    applyTheme(document.documentElement.dataset.theme ?? "dark");
    const onThemeChange = (event: Event) => {
      applyTheme((event as CustomEvent<string>).detail);
    };
    window.addEventListener("charlie:themeChange", onThemeChange);
    return () => window.removeEventListener("charlie:themeChange", onThemeChange);
  }, []);

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          appInfo={{ appName: "Charlie Bull" }}
          theme={
            theme === "light"
              ? charlieLightTheme satisfies NonNullable<RainbowKitProviderProps["theme"]>
              : charlieDarkTheme satisfies NonNullable<RainbowKitProviderProps["theme"]>
          }
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
