"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit/components";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Bridge" },
  { href: "/liquidity", label: "Liquidity", soon: true },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#080b0c]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Charlie Bull home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#d9ff70] text-sm font-black text-[#11150b]">
            C
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.03em] text-white">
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
                    ? "bg-white/[0.09] font-medium text-white"
                    : "text-white/55 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {label}
                {soon && (
                  <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/45">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <ConnectButton
            showBalance={false}
            chainStatus="icon"
            accountStatus={{ smallScreen: "avatar", largeScreen: "address" }}
          />
        </div>
      </div>
      <nav className="flex border-t border-white/[0.06] px-4 py-2 sm:hidden" aria-label="Mobile navigation">
        {navigation.map(({ href, label, soon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`mr-2 flex h-9 items-center gap-2 rounded-full px-3 text-xs ${
                active ? "bg-white/[0.09] text-white" : "text-white/55"
              }`}
            >
              {label}
              {soon && (
                <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.1em] text-white/45">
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
