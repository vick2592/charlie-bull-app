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
import { createConfig, http, injected } from "wagmi";
import { walletConnect } from "wagmi/connectors";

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

const configuredWalletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim();

export const walletConnectProjectId =
  configuredWalletConnectProjectId || "YOUR_PROJECT_ID";

const walletConnectProjectIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const wagmiConfig = createConfig({
  connectors: [
    injected(),
    ...(configuredWalletConnectProjectId &&
    walletConnectProjectIdPattern.test(configuredWalletConnectProjectId)
      ? [walletConnect({ projectId: configuredWalletConnectProjectId })]
      : []),
  ],
  chains: supportedChains,
  transports: {
    [base.id]: http(),
    [arbitrum.id]: http(),
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [optimism.id]: http(),
    [bsc.id]: http(),
    [avalanche.id]: http(),
    [linea.id]: http(),
    [hyperEvm.id]: http(),
  },
  ssr: true,
});
