# Charlie Bull ($CHAR)

The Charlie Bull dApp is the multichain home for $CHAR bridging and liquidity.
The Next.js App Router frontend is being prepared for `app.charliebull.art`.
The current bridge view previews Axelar ITS routes; live gas estimation and
contract writes are not enabled.

## Supported EVM chains

Base is the default source network. All chain identifiers below are the
configured Axelar chain names used by the route preview.

| Network | Chain ID | Axelar chain name |
| --- | ---: | --- |
| Base (default) | 8453 | `base` |
| Arbitrum | 42161 | `arbitrum` |
| Ethereum | 1 | `ethereum` |
| Polygon | 137 | `polygon` |
| Optimism | 10 | `optimism` |
| BNB Chain | 56 | `binance` |
| Avalanche | 43114 | `avalanche` |
| Linea | 59144 | `linea` |
| HyperEVM | 999 | `hyperliquid` |

HyperEVM uses `https://rpc.hyperliquid.xyz/evm` and `https://hyperevmscan.io`.

Canonical $CHAR ERC-20 contract: `0x7F9532940e98eB7c2da6ba23c3f3D06315BfaAF1`
(18 decimals).

## Local development

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env.local
```

Set `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in `.env.local` to a Reown /
WalletConnect project ID, then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Other useful commands:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Deployment

Import the repository into Vercel and use the Next.js framework preset with
`npm run build` as the build command. Add
`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` to the Vercel project's production
environment variables, then assign `app.charliebull.art` as a custom domain
and configure its DNS records as provided by Vercel. Redeploy after changing
environment variables.

The fallback project ID keeps local builds possible before a real ID is
configured; wallet connection should be configured with a valid project ID
before production release.
