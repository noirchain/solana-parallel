# Solana Parallel

The same transaction, another state of Solana.

Solana Parallel is a public read-only simulator. Paste a finalized Solana transaction signature. The app fetches the confirmed transaction and simulates its signed instructions against current finalized state. It compares execution status, compute units, fees and errors.

The replay replaces the expired blockhash and skips signature re-verification. It does not edit transaction inputs, reproduce historical state, broadcast a transaction, move funds or predict future outcomes. It is an independent experiment, unaffiliated with Solana Labs or the Solana Foundation. $SOLP is a concept name; no token is live.

## Run locally

Requires Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000. An optional server-side SOLANA_RPC_URL can point to a compatible Solana mainnet RPC. The default is Solana's public endpoint and may rate limit or lack old transaction history.

## Build

    npm run build
    npm run start

## API

POST /api/replay accepts a JSON body with a base58 Solana transaction signature. It calls getTransaction with base64 encoding, then simulateTransaction with replaceRecentBlockhash true and sigVerify false. The endpoint returns the original and simulated outcome. No wallet connection or signature submission is requested.

## Brand assets

X profile, header, launch cards and source SVGs are in assets/x. Run node scripts/render-brand.mjs to regenerate PNGs.

## License

MIT
