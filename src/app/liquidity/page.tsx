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
        <div className="w-full max-w-[700px] rounded-[28px] border border-white/[0.09] bg-[#101415]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.38)] sm:p-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9ff70]/15 bg-[#d9ff70]/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d9ff70]">
            <span className="size-1.5 rounded-full bg-[#d9ff70]" />
            Liquidity is coming
          </div>
          <h1 className="max-w-xl text-3xl font-semibold tracking-[-0.055em] text-white sm:text-[42px]">
            Put your <span className="text-[#d9ff70]">$CHAR</span> to work.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/50 sm:text-base">
            Liquidity provisioning is in the works. We’re preparing a focused
            set of pools to support the Charlie Bull ecosystem.
          </p>

          <div className="mt-9 space-y-3">
            {pools.map((pool) => (
              <article
                key={pool.name}
                className={`flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
                  pool.featured
                    ? "border-[#d9ff70]/20 bg-[#d9ff70]/[0.045]"
                    : "border-white/[0.07] bg-white/[0.025]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      pool.featured
                        ? "bg-[#d9ff70] text-[#10130b]"
                        : "bg-white/[0.08] text-white/80"
                    }`}
                  >
                    {pool.name === "Aerodrome" ? "A" : "U"}
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      {pool.name} <span className="text-white/40">on {pool.network}</span>
                    </h2>
                    <p className="mt-1 text-xs text-white/40">{pool.timing}</p>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/45">
                  {pool.status}
                </span>
              </article>
            ))}
          </div>

          <p className="mt-6 border-t border-white/[0.07] pt-5 text-xs leading-5 text-white/35">
            Pool details and launch timing are previews and may change before
            TGE. No liquidity actions are available yet.
          </p>
        </div>
    </main>
  );
}
