import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RPC = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";

type RpcResponse<T> = { result?: T; error?: { message?: string; code?: number } };

async function rpc<T>(method: string, params: unknown[], signal: AbortSignal): Promise<T> {
  const response = await fetch(RPC, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error("Solana RPC is temporarily unavailable.");
  const data = (await response.json()) as RpcResponse<T>;
  if (data.error) throw new Error(data.error.message || "Solana RPC rejected the request.");
  if (data.result === undefined) throw new Error("Solana RPC returned no result.");
  return data.result;
}

export async function POST(request: NextRequest) {
  let signature: string;
  try {
    const body = (await request.json()) as { signature?: unknown };
    signature = typeof body.signature === "string" ? body.signature.trim() : "";
  } catch {
    return NextResponse.json({ error: "Send a transaction signature." }, { status: 400 });
  }
  if (!/^[1-9A-HJ-NP-Za-km-z]{80,90}$/.test(signature)) {
    return NextResponse.json({ error: "Enter a valid Solana transaction signature." }, { status: 400 });
  }

  const timeout = AbortSignal.timeout(12000);
  try {
    const original = await rpc<{
      slot: number;
      blockTime: number | null;
      transaction: [string, string];
      meta: {
        err: unknown;
        fee: number;
        computeUnitsConsumed?: number;
        logMessages?: string[];
      } | null;
    } | null>(
      "getTransaction",
      [signature, { encoding: "base64", commitment: "finalized", maxSupportedTransactionVersion: 0 }],
      timeout,
    );
    if (!original?.transaction?.[0] || !original.meta) {
      return NextResponse.json(
        { error: "This finalized transaction was not found by the public RPC. Try a newer signature." },
        { status: 404 },
      );
    }

    const parallel = await rpc<{
      context: { slot: number };
      value: {
        err: unknown;
        fee?: number;
        unitsConsumed?: number;
        logs?: string[];
      };
    }>(
      "simulateTransaction",
      [
        original.transaction[0],
        {
          encoding: "base64",
          commitment: "finalized",
          replaceRecentBlockhash: true,
          sigVerify: false,
        },
      ],
      timeout,
    );

    return NextResponse.json({
      signature,
      original: {
        slot: original.slot,
        blockTime: original.blockTime,
        status: original.meta.err === null ? "success" : "failed",
        error: original.meta.err,
        fee: original.meta.fee,
        units: original.meta.computeUnitsConsumed ?? null,
        logs: (original.meta.logMessages || []).slice(-5),
      },
      parallel: {
        slot: parallel.context.slot,
        status: parallel.value.err === null ? "success" : "failed",
        error: parallel.value.err,
        fee: parallel.value.fee ?? null,
        units: parallel.value.unitsConsumed ?? null,
        logs: (parallel.value.logs || []).slice(-5),
      },
      note: "The same signed instructions were simulated at current finalized state. The recent blockhash was replaced and signatures were not reverified. This is a simulation, not a broadcast or a historical chain fork.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Replay failed.";
    const status = message.includes("timed out") ? 504 : 503;
    return NextResponse.json({ error: message }, { status });
  }
}
