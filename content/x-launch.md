# Solana Parallel X launch kit

## Profile

Display name: Solana Parallel

Ticker concept: $SOLP. No token is live.

Live bio:

~~~bash
Paste a Solana tx signature. Compare its confirmed result with a fresh simulation against current chain state. No wallet.
~~~

Live profile: https://x.com/solanaparallel

Website on profile: https://review--solana-parallel.netlify.app

The avatar, header and post drafts below are unpublished candidates pending creative review.

Avatar: assets/x/profile.png (800 x 800)

Header: assets/x/header.png (1500 x 500)

## Draft pinned post

Attachment: assets/x/post-01.png

~~~bash
Built a small Solana replay tool.

Paste a finalized transaction signature and it puts the confirmed result next to a simulation against current chain state. It doesn't send anything or need a wallet.

Try it with a tx you remember: https://review--solana-parallel.netlify.app
~~~

## Draft post 2: actual run

Attachment: assets/x/post-02.png

~~~bash
First run: the original tx used 93,380 compute units at slot 477,415,921. The later simulation used 93,381 at slot 477,422,334. Both succeeded.

A tiny difference, but a real one. I want to find cases where the execution result changes too.

https://review--solana-parallel.netlify.app
~~~

## Draft post 3: how it works

~~~bash
Replay: fetch the finalized transaction, replace the expired blockhash, and simulate its instructions against current finalized state. The simulation skips signature verification and broadcasts nothing.

It's a current-state comparison, not a rewind of Solana history.
~~~

## Draft post 4: invite examples

~~~bash
Got a Solana transaction that failed in a weird way? Send the signature. I'll run it again and compare the two results.

Signature only. No wallet connection.
~~~

## Publishing notes

After creative approval, pin the product post, then publish the real-run comparison. Check every outside signature before discussing its outcome. $SOLP remains a concept name; do not imply a token is tradable or that this is an independent blockchain.
