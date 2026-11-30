import type { Address } from "viem";

export const charTokenAddress =
  "0x7F9532940e98eB7c2da6ba23c3f3D06315BfaAF1" as Address;
export const charTokenSymbol = "CHAR";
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
      { name: "tokenId", type: "address" },
      { name: "destinationChain", type: "string" },
      { name: "destinationAddress", type: "string" },
      { name: "amount", type: "uint256" },
      { name: "metadata", type: "bytes" },
      { name: "gasValue", type: "uint256" },
    ],
    outputs: [],
  },
] as const;
