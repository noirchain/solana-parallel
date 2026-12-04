# Solana Parallel

**The chain moved. Run it again.**

Solana Parallel puts a confirmed transaction beside a fresh simulation of the same instructions on today's chain. Paste a signature. See two moments of Solana side by side: execution status, compute units, fees and errors.

[Run it again](https://solana-parallel.netlify.app) · [Follow on X](https://x.com/solanaparallel)

## Run locally

Requires Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000. Set the server-side SOLANA_RPC_URL to use your Solana mainnet RPC. The default uses Solana's public endpoint.

## Build

    npm run build
    npm run start

## API

POST /api/replay accepts a JSON body with a base58 Solana transaction signature. It calls getTransaction with base64 encoding, then simulateTransaction with replaceRecentBlockhash true and sigVerify false. The endpoint returns the confirmed and current-state outcomes.

## Brand assets

The approved glass mark and X cover are in `assets/x/profile-v4.png` and `assets/x/header-v7.png`. The site uses `public/mark-glass.png`.

## License

MIT
