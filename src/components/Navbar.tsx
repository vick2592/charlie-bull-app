"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit/components";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Bridge" },
  { href: "/liquidity", label: "Liquidity", soon: true },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-brand-border bg-[#071321]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Charlie Bull home">
          <span className="flex size-10 items-center justify-center overflow-hidden rounded-full border border-brand-accent/30 bg-surface-raised shadow-[0_0_22px_rgba(112,208,220,0.12)]">
            <Image
              src="/favicon.png"
              alt=""
              width={40}
              height={40}
              priority
              className="size-full object-cover"
            />
          </span>
          <span className="font-brand text-[16px] tracking-wide text-foreground">
            Charlie Bull
          </span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main navigation">
          {navigation.map(({ href, label, soon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm transition-colors ${
                  active
                    ? "bg-brand-primary-deep/70 font-medium text-foreground"
                    : "text-muted hover:bg-white/[0.05] hover:text-foreground"
                }`}
              >
                {label}
                {soon && (
                  <span className="rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-accent/80">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <a
            href="https://charliebull.art"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-xs text-muted transition hover:text-brand-accent lg:flex"
          >
            charliebull.art
            <span aria-hidden="true" className="text-[10px]">↗</span>
          </a>
          <ConnectButton
            showBalance={false}
            chainStatus="icon"
            accountStatus={{ smallScreen: "avatar", largeScreen: "address" }}
          />
        </div>
      </div>
      <nav className="flex border-t border-brand-border px-4 py-2 sm:hidden" aria-label="Mobile navigation">
        {navigation.map(({ href, label, soon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`mr-2 flex h-9 items-center gap-2 rounded-full px-3 text-xs ${
                active ? "bg-brand-primary-deep/70 text-foreground" : "text-muted"
              }`}
            >
              {label}
              {soon && (
                <span className="rounded-full border border-brand-accent/25 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.1em] text-brand-accent/80">
                  Soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
