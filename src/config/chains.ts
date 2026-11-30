import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import {
  arbitrum,
  avalanche,
  base,
  bsc,
  linea,
  mainnet,
  optimism,
  polygon,
  type Chain,
} from "viem/chains";
import { defineChain } from "viem";

export const hyperEvm = defineChain({
  id: 999,
  name: "HyperEVM",
  nativeCurrency: {
    name: "HYPE",
    symbol: "HYPE",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.hyperliquid.xyz/evm"],
    },
  },
  blockExplorers: {
    default: {
      name: "HyperEVM Scan",
      url: "https://hyperevmscan.io",
    },
  },
});

export const supportedChains = [
  base,
  arbitrum,
  mainnet,
  polygon,
  optimism,
  bsc,
  avalanche,
  linea,
  hyperEvm,
] as const satisfies readonly [Chain, ...Chain[]];

export const defaultChain = base;

export const axelarChainNames: Record<(typeof supportedChains)[number]["id"], string> = {
  [base.id]: "base",
  [arbitrum.id]: "arbitrum",
  [mainnet.id]: "ethereum",
  [polygon.id]: "polygon",
  [optimism.id]: "optimism",
  [bsc.id]: "binance",
  [avalanche.id]: "avalanche",
  [linea.id]: "linea",
  [hyperEvm.id]: "hyperliquid",
};

export const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID";

export const wagmiConfig = getDefaultConfig({
  appName: "Charlie Bull",
  projectId: walletConnectProjectId,
  chains: supportedChains,
  ssr: true,
});
