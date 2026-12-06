import { isAddress, isHex, type Address, type Hex } from "viem";

import { networkMode } from "@/src/config/chains";

export const charTokenAddress =
  "0x7F9532940e98eB7c2da6ba23c3f3D06315BfaAF1" as Address;
function getTestnetTokenAddress(value?: string): Address | undefined {
  const configuredAddress = value?.trim();
  if (!configuredAddress) return undefined;
  if (!isAddress(configuredAddress)) {
    throw new Error("NEXT_PUBLIC_TESTNET_TOKEN_ADDRESS must be a valid EVM address.");
  }
  return configuredAddress;
}

function getTestnetTokenId(value?: string): Hex | undefined {
  const configuredId = value?.trim();
  if (!configuredId) return undefined;
  if (!isHex(configuredId) || configuredId.length !== 66) {
    throw new Error("NEXT_PUBLIC_TESTNET_TOKEN_ID must be a 32-byte hex value.");
  }
  return configuredId;
}

export const testnetTokenAddress = getTestnetTokenAddress(
  process.env.NEXT_PUBLIC_TESTNET_TOKEN_ADDRESS,
);
export const testnetTokenId = getTestnetTokenId(
  process.env.NEXT_PUBLIC_TESTNET_TOKEN_ID,
);

export const activeTokenAddress =
  networkMode === "testnet" ? testnetTokenAddress : charTokenAddress;
export const charTokenSymbol = networkMode === "testnet" ? "tCHAR" : "CHAR";
export const charTokenDecimals = 18;

export const erc20Abi = [
  {
    type: "function",
    name: "balanceOf",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "allowance",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "approve",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
] as const;

export const interchainTransferAbi = [
  {
    type: "function",
    name: "interchainTransfer",
    stateMutability: "payable",
    inputs: [
      { name: "tokenId", type: "bytes32" },
      { name: "destinationChain", type: "string" },
      { name: "destinationAddress", type: "string" },
      { name: "amount", type: "uint256" },
      { name: "metadata", type: "bytes" },
      { name: "gasValue", type: "uint256" },
    ],
    outputs: [],
  },
] as const;
