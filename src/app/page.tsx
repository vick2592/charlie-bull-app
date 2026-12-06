"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit/components";
import Image from "next/image";
import { formatUnits, isAddress } from "viem";
import { useAccount, useReadContract, useSwitchChain } from "wagmi";
import { useState } from "react";
import {
  axelarChainNames,
  defaultChain,
  networkMode,
  supportedChains,
} from "@/src/config/chains";
import {
  activeTokenAddress,
  charTokenAddress,
  charTokenDecimals,
  charTokenSymbol,
  erc20Abi,
} from "@/src/config/token";

function formatCharBalance(balance: bigint) {
  const [whole, fraction = ""] = formatUnits(balance, charTokenDecimals).split(".");
  const displayFraction = fraction.slice(0, 6).replace(/0+$/, "");
  return displayFraction ? `${whole}.${displayFraction}` : whole;
}

function CharBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-accent/25 bg-brand-accent/[0.08] py-1 pl-1 pr-2.5 text-xs font-semibold text-brand-accent-soft">
      <Image src="/token-main.svg" alt="" width={22} height={22} />
      {charTokenSymbol}
    </span>
  );
}

export default function BridgePage() {
  const { address, chainId, isConnected } = useAccount();
  const { switchChain, isPending: isSwitching, error: switchError } = useSwitchChain();
  const [sourceChainId, setSourceChainId] = useState<number>(defaultChain.id);
  const [destinationChainId, setDestinationChainId] = useState<number>(
    supportedChains.find((chain) => chain.id !== defaultChain.id)?.id ?? defaultChain.id,
  );
  const [amount, setAmount] = useState("");
  const [useCustomRecipient, setUseCustomRecipient] = useState(false);
  const [recipient, setRecipient] = useState("");

  const sourceChain =
    supportedChains.find((chain) => chain.id === sourceChainId) ?? defaultChain;
  const destinationChain =
    supportedChains.find((chain) => chain.id === destinationChainId) ?? defaultChain;

  const {
    data: balance,
    isLoading: isBalanceLoading,
    isError: isBalanceError,
  } = useReadContract({
    address: activeTokenAddress ?? charTokenAddress,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: sourceChain.id,
    query: { enabled: Boolean(address && activeTokenAddress) },
  });

  const onSourceChange = (nextId: number) => {
    if (nextId === destinationChainId) {
      setDestinationChainId(sourceChainId);
    }
    setSourceChainId(nextId);
  };

  const onDestinationChange = (nextId: number) => {
    if (nextId === sourceChainId) {
      setSourceChainId(destinationChainId);
    }
    setDestinationChainId(nextId);
  };

  const isWrongNetwork = isConnected && chainId !== sourceChain.id;
  const isRecipientInvalid =
    useCustomRecipient && recipient.length > 0 && !isAddress(recipient);
  const canShowPreview = isConnected && !isWrongNetwork;
  let balanceText = "0";
  if (networkMode === "testnet" && !activeTokenAddress) {
    balanceText = "Set test token";
  } else if (balance !== undefined) {
    balanceText = formatCharBalance(balance);
  } else if (isBalanceLoading) {
    balanceText = "Loading";
  } else if (isBalanceError) {
    balanceText = "Unavailable";
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-7xl flex-col items-center px-4 pb-16 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-border bg-surface/75 px-3 py-1.5 font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          <span className="size-1.5 rounded-full bg-brand-accent shadow-[0_0_10px_var(--brand-accent)]" />
          The $CHAR cross-chain gateway
        </div>
        <h1 className="font-brand text-3xl tracking-wide text-foreground sm:text-[40px]">
          Move with <span className="text-brand-accent">$CHAR.</span>
        </h1>
        <p className="mt-3 text-sm text-muted sm:text-base">
          One token. Nine networks. Your move.
        </p>
      </div>

      <section className="w-full max-w-[500px] rounded-[26px] border border-brand-border bg-surface/95 p-4 shadow-[0_28px_90px_rgba(0,0,0,0.42)] sm:p-6">
        <div className="mb-5 flex items-center justify-between px-1">
          <div>
            <h2 className="text-base font-semibold tracking-[-0.02em]">Bridge tokens</h2>
            <p className="mt-1 text-xs text-muted">Choose your route</p>
          </div>
          <span className="rounded-full border border-brand-accent/25 bg-brand-accent/[0.07] px-2.5 py-1 text-[10px] font-medium tracking-wide text-brand-accent">
            AXELAR ITS
          </span>
        </div>

        <div className="relative space-y-2.5">
          <div className="rounded-2xl border border-brand-border bg-surface-raised/80 p-4">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="source-chain" className="text-xs text-muted">
                From
              </label>
              <span className="text-[11px] text-muted">
                Balance:{" "}
                <span className="font-medium tabular-nums text-brand-secondary">
                  {isConnected ? balanceText : "Connect wallet"} {isConnected && charTokenSymbol}
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <select
                id="source-chain"
                value={sourceChain.id}
                onChange={(event) => onSourceChange(Number(event.target.value))}
                className="h-11 max-w-[58%] cursor-pointer rounded-xl border border-brand-border bg-surface-field px-3 text-sm font-medium text-foreground outline-none transition hover:border-brand-primary focus:border-brand-accent"
              >
                {supportedChains.map((chain) => (
                  <option key={chain.id} value={chain.id}>
                    {chain.name}
                  </option>
                ))}
              </select>
              <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                <input
                  aria-label="Transfer amount"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="min-w-0 w-full bg-transparent text-right text-2xl font-medium tracking-[-0.04em] text-foreground outline-none placeholder:text-muted/45"
                />
                <CharBadge />
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => balance !== undefined && setAmount(formatUnits(balance, charTokenDecimals))}
                disabled={!isConnected || balance === undefined || balance === BigInt(0)}
                className="text-[10px] font-bold tracking-[0.12em] text-brand-accent transition hover:text-foreground disabled:cursor-not-allowed disabled:text-muted/45"
              >
                MAX
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Swap source and destination chains"
            onClick={() => {
              setSourceChainId(destinationChain.id);
              setDestinationChainId(sourceChain.id);
            }}
            className="absolute left-1/2 top-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border-[4px] border-surface bg-brand-primary-deep text-lg text-brand-accent-soft transition hover:bg-brand-primary"
          >
            ⇅
          </button>

          <div className="rounded-2xl border border-brand-border bg-surface-raised/80 p-4">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="destination-chain" className="text-xs text-muted">
                To
              </label>
              <span className="text-[11px] text-muted/80">Estimated arrival varies by network</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <select
                id="destination-chain"
                value={destinationChain.id}
                onChange={(event) => onDestinationChange(Number(event.target.value))}
                className="h-11 max-w-[70%] cursor-pointer rounded-xl border border-brand-border bg-surface-field px-3 text-sm font-medium text-foreground outline-none transition hover:border-brand-primary focus:border-brand-accent"
              >
                {supportedChains.map((chain) => (
                  <option key={chain.id} value={chain.id}>
                    {chain.name}
                  </option>
                ))}
              </select>
              <CharBadge />
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-brand-border bg-surface-raised/80 px-4 py-3.5">
          <button
            type="button"
            aria-expanded={useCustomRecipient}
            onClick={() => setUseCustomRecipient((enabled) => !enabled)}
            className="flex w-full items-center justify-between text-left"
          >
            <span className="text-xs font-medium text-brand-secondary">Send to a custom recipient</span>
            <span
              className={`relative h-5 w-9 rounded-full transition-colors ${
                useCustomRecipient ? "bg-brand-accent" : "bg-white/15"
              }`}
              aria-hidden="true"
            >
              <span
                className={`absolute top-0.5 size-4 rounded-full transition-all ${
                  useCustomRecipient
                    ? "left-[18px] bg-surface-field"
                    : "left-0.5 bg-white/70"
                }`}
              />
            </span>
          </button>
          {useCustomRecipient && (
            <div className="mt-3">
              <input
                aria-label="Custom recipient address"
                autoComplete="off"
                placeholder="0x..."
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                className="h-11 w-full rounded-xl border border-brand-border bg-surface-field px-3 font-mono text-xs text-foreground outline-none placeholder:text-muted/45 focus:border-brand-accent"
              />
              {isRecipientInvalid && (
                <p className="mt-2 text-[11px] text-rose-300">
                  Enter a valid EVM address.
                </p>
              )}
            </div>
          )}
        </div>

        <ConnectButton.Custom>
          {({ openConnectModal }) => (
            <button
              type="button"
              onClick={() => {
                if (!isConnected) {
                  openConnectModal();
                } else if (isWrongNetwork) {
                  switchChain({ chainId: sourceChain.id });
                }
              }}
              disabled={canShowPreview || isSwitching}
              className={`mt-4 flex min-h-[58px] w-full items-center justify-center rounded-2xl px-4 text-center text-sm font-semibold transition ${
                canShowPreview
                  ? "cursor-not-allowed border border-brand-accent/25 bg-brand-accent/[0.08] text-brand-accent"
                  : "bg-brand-accent text-surface-field hover:bg-brand-accent-soft disabled:cursor-wait disabled:opacity-65"
              }`}
            >
              {!isConnected
                ? "Connect wallet to continue"
                : isWrongNetwork
                  ? isSwitching
                    ? "Switching network..."
                    : `Switch to ${sourceChain.name}`
                  : "Bridge via Axelar ITS — Testnet & TGE Wiring Next"}
            </button>
          )}
        </ConnectButton.Custom>

        {canShowPreview && (
          <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-3">
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="text-muted">Axelar route</span>
              <span className="truncate font-mono text-brand-secondary">
                {axelarChainNames[sourceChain.id]} → {axelarChainNames[destinationChain.id]}
              </span>
            </div>
          </div>
        )}

        {switchError && (
          <p role="alert" className="mt-3 text-center text-xs text-rose-300">
            Could not switch networks: {switchError.message}
          </p>
        )}

        <p className="mt-4 text-center text-[10px] leading-5 text-muted/80">
          {networkMode === "testnet"
            ? "Testnet mode is for local testing only. Configure your test token before reading balances."
            : "Cross-chain transfers will be enabled with Axelar ITS at $CHAR TGE."}
          <br />
          Always verify the destination network before bridging.
        </p>
      </section>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-muted/75">
        <span>Base</span>
        <span className="size-1 rounded-full bg-white/20" />
        <span>Arbitrum</span>
        <span className="size-1 rounded-full bg-white/20" />
        <span>Ethereum</span>
        <span className="size-1 rounded-full bg-white/20" />
        <span>6 more EVM networks</span>
      </div>
    </main>
  );
}
