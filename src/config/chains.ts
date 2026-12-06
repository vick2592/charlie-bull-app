import {
  arbitrum,
  avalanche,
  base,
  bsc,
  linea,
  mainnet,
  optimism,
  polygon,
  arbitrumSepolia,
  avalancheFuji,
  baseSepolia,
  bscTestnet,
  lineaSepolia,
  optimismSepolia,
  polygonAmoy,
  sepolia,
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

type ChainWithIcon = Chain & { icon: string | null };

export const mainnetChains = [
  { ...base, icon: "/BaseLogo.png" },
  { ...arbitrum, icon: "/ArbLogo.png" },
  { ...mainnet, icon: "/ETHLogo.png" },
  { ...polygon, icon: "/PolLogo.png" },
  { ...optimism, icon: null },
  { ...bsc, icon: "/BNBLogo.png" },
  { ...avalanche, icon: "/AvaxLogo.png" },
  { ...linea, icon: "/LineaLogo.png" },
  { ...hyperEvm, icon: "/HyperLiquidLogo.png" },
] as const satisfies readonly [ChainWithIcon, ...ChainWithIcon[]];

export const testnetChains = [
  { ...sepolia, icon: "/ETHLogo.png" },
  { ...arbitrumSepolia, icon: "/ArbLogo.png" },
  { ...baseSepolia, icon: "/BaseLogo.png" },
  { ...optimismSepolia, icon: null },
  { ...polygonAmoy, icon: "/PolLogo.png" },
  { ...lineaSepolia, icon: "/LineaLogo.png" },
  { ...avalancheFuji, icon: "/AvaxLogo.png" },
  { ...bscTestnet, icon: "/BNBLogo.png" },
] as const satisfies readonly [ChainWithIcon, ...ChainWithIcon[]];

export const networkMode =
  process.env.NEXT_PUBLIC_NETWORK_MODE === "testnet" ? "testnet" : "mainnet";

export const supportedChains =
  networkMode === "testnet" ? testnetChains : mainnetChains;

export const defaultChain = networkMode === "testnet" ? baseSepolia : base;

export const testnetAxelarChainNames: Record<number, string> = {
  [sepolia.id]: "ethereum-sepolia",
  [arbitrumSepolia.id]: "arbitrum-sepolia",
  [baseSepolia.id]: "base-sepolia",
  [optimismSepolia.id]: "optimism-sepolia",
  [polygonAmoy.id]: "polygon-sepolia",
  [lineaSepolia.id]: "linea-sepolia",
  [avalancheFuji.id]: "Avalanche",
  [bscTestnet.id]: "binance",
};

export const axelarChainNames: Record<number, string> =
  networkMode === "testnet"
    ? testnetAxelarChainNames
    : {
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

const providerChains: [Chain, ...Chain[]] =
  process.env.NODE_ENV === "development"
    ? [...mainnetChains, ...testnetChains]
    : networkMode === "testnet"
      ? [...testnetChains]
      : [...mainnetChains];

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
  chains: providerChains,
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
    [sepolia.id]: http(),
    [arbitrumSepolia.id]: http(),
    [baseSepolia.id]: http(),
    [optimismSepolia.id]: http(),
    [polygonAmoy.id]: http(),
    [lineaSepolia.id]: http(),
    [avalancheFuji.id]: http(),
    [bscTestnet.id]: http(),
  },
  ssr: true,
});
