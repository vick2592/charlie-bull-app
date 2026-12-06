import Image from "next/image";

const pools = [
  {
    name: "Aerodrome",
    network: "Base",
    timing: "At December 2026 TGE",
    status: "TGE launch",
    featured: true,
  },
  {
    name: "Uniswap",
    network: "Arbitrum",
    timing: "Test pool integration",
    status: "Upcoming",
    featured: false,
  },
];

export default function LiquidityPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-7xl flex-col items-center px-4 pb-16 pt-14 sm:px-8 sm:pt-20">
        <div className="w-full max-w-[700px] rounded-[28px] border border-brand-border bg-surface/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.38)] sm:p-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-accent/25 bg-brand-accent/[0.07] px-3 py-1.5 font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
            <span className="size-1.5 rounded-full bg-brand-accent" />
            Liquidity is coming
          </div>
          <h1 className="max-w-xl font-brand text-3xl tracking-wide text-foreground sm:text-[42px]">
            Put your <span className="text-brand-accent">$CHAR</span> to work.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-muted sm:text-base">
            Liquidity provisioning is in the works. We’re preparing a focused
            set of pools to support the Charlie Bull ecosystem.
          </p>

          <div className="mt-9 space-y-3">
            {pools.map((pool) => (
              <article
                key={pool.name}
                className={`flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
                  pool.featured
                    ? "border-brand-accent/25 bg-brand-accent/[0.045]"
                    : "border-brand-border bg-surface-raised/35"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand-border bg-surface-raised">
                    <Image
                      src="/token-main.svg"
                      alt="$CHAR"
                      width={36}
                      height={36}
                    />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">
                      {pool.name} <span className="text-muted">on {pool.network}</span>
                    </h2>
                    <p className="mt-1 text-xs text-muted">{pool.timing}</p>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-brand-border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-brand-secondary/75">
                  {pool.status}
                </span>
              </article>
            ))}
          </div>

          <p className="mt-6 border-t border-brand-border pt-5 text-xs leading-5 text-muted/80">
            Pool details and launch timing are previews and may change before
            TGE. No liquidity actions are available yet.
          </p>
        </div>
    </main>
  );
}
