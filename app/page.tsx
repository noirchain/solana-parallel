"use client";

import { FormEvent, useEffect, useState } from "react";

const SAMPLE =
  "3vHsN5DBbX67TL3h438C64YrEMHaEaEDvqXrjwsBjbBf2q83XPDXQC68PBxzxUkJJjhdm5BdJxnPRAYy4qebQRrr";

type Outcome = {
  slot: number;
  status: "success" | "failed";
  error: unknown;
  fee: number | null;
  units: number | null;
  logs: string[];
  blockTime?: number | null;
};

type Replay = {
  signature: string;
  original: Outcome;
  parallel: Outcome;
  note: string;
};

function Mark({ small = false }: { small?: boolean }) {
  return <span className={small ? "mark mark-small" : "mark"} aria-hidden="true" />;
}

function shortSignature(value: string) {
  return value.slice(0, 10) + "..." + value.slice(-9);
}

function formatTime(seconds: number | null | undefined) {
  if (!seconds) return "Time unavailable";
  return new Date(seconds * 1000).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";
}

function amount(lamports: number | null) {
  return lamports === null ? "Unavailable" : (lamports / 1_000_000_000).toFixed(6) + " SOL";
}

function OutcomeCard({
  label,
  eyebrow,
  outcome,
  variant,
}: {
  label: string;
  eyebrow: string;
  outcome: Outcome;
  variant: "original" | "parallel";
}) {
  return (
    <article className={"outcome-card outcome-" + variant}>
      <div className="outcome-topline">
        <span className="outcome-index">{variant === "original" ? "01" : "02"}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="outcome-main">
        <div>
          <h3>{label}</h3>
          <p className="outcome-slot">SLOT {outcome.slot.toLocaleString()}</p>
        </div>
        <span className={"status status-" + outcome.status}>{outcome.status}</span>
      </div>
      <div className="outcome-stats">
        <div><span>EXECUTION</span><strong>{outcome.status === "success" ? "Passed" : "Failed"}</strong></div>
        <div><span>COMPUTE</span><strong>{outcome.units === null ? "Unavailable" : outcome.units.toLocaleString() + " CU"}</strong></div>
        <div><span>FEE</span><strong>{amount(outcome.fee)}</strong></div>
      </div>
      {outcome.blockTime && <p className="outcome-time">Confirmed {formatTime(outcome.blockTime)}</p>}
      {outcome.status === "failed" && (
        <p className="outcome-error">{JSON.stringify(outcome.error)}</p>
      )}
    </article>
  );
}

export default function Home() {
  const [signature, setSignature] = useState(SAMPLE);
  const [data, setData] = useState<Replay | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(value: string) {
    setBusy(true);
    setError("");
    setData(null);
    try {
      const response = await fetch("/api/replay", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ signature: value.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Replay failed.");
      setData(result as Replay);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Replay failed.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    run(SAMPLE);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    run(signature);
  }

  return (
    <main>
      <div className="notice-strip">
        <span className="live-square" />
        SOLANA PARALLEL / LIVE ON MAINNET
        <span className="strip-right">THE CHAIN MOVED. RUN IT AGAIN.</span>
      </div>
      <header className="site-header">
        <a href="#" className="brand" aria-label="Solana Parallel home">
          <Mark />
          <span>SOLANA<br />PARALLEL</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#simulator">Simulator</a>
          <a href="#method">Method</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#simulator">RUN IT AGAIN <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span>SP / 001</span><span>SOLANA TRANSACTION REPLAY</span></div>
          <h1>RUN IT<br /><em>AGAIN.</em></h1>
          <p>Every Solana transaction captures a moment. Run its instructions against the chain today and see what changed.</p>
          <a href="#simulator" className="text-link">TRY A TRANSACTION <span>↘</span></a>
        </div>
        <div className="hero-art" aria-label="Solana Parallel split-state mark">
          <div className="art-label art-label-top">01 / CONFIRMED ONCHAIN</div>
          <div className="hero-symbol" aria-hidden="true" />
          <div className="art-label art-label-bottom">02 / SIMULATED AT A LATER STATE</div>
        </div>
      </section>

      <section className="ticker-band" aria-label="Product statement">
        <div>ONE TRANSACTION <span>+</span> TWO STATES <span>+</span> A CHAIN THAT NEVER STOPS <span>+</span> ONE TRANSACTION <span>+</span> TWO STATES <span>+</span> A CHAIN THAT NEVER STOPS <span>+</span></div>
      </section>

      <section className="sim-section" id="simulator">
        <div className="section-heading">
          <div className="section-eyebrow"><span className="eyebrow-line" /> 01 / THE SIMULATOR</div>
          <h2>COMPARE<br /><i>THE TWO</i> RUNS.</h2>
          <p>Paste a Solana transaction signature. See its confirmed execution beside a fresh simulation on the current chain.</p>
        </div>
        <div className="sim-panel">
          <form onSubmit={submit} className="signature-form">
            <label htmlFor="signature">TRANSACTION SIGNATURE</label>
            <div className="input-row">
              <input
                id="signature"
                value={signature}
                onChange={(event) => setSignature(event.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-describedby="input-hint"
              />
              <button type="submit" disabled={busy}>{busy ? "RUNNING..." : "RUN PARALLEL ↗"}</button>
            </div>
            <div className="form-bottom">
              <span id="input-hint">SOLANA MAINNET / SIGNATURE ONLY</span>
              <button type="button" onClick={() => { setSignature(SAMPLE); run(SAMPLE); }}>LOAD SAMPLE</button>
            </div>
          </form>

          {busy && <div className="progress-state" role="status"><span className="progress-line" />RETRIEVING ORIGINAL. SIMULATING PARALLEL.</div>}
          {error && <div className="error-state" role="alert"><strong>REPLAY INTERRUPTED</strong><p>{error}</p><button onClick={() => run(signature)}>TRY AGAIN ↗</button></div>}
          {data && (
            <div className="results" aria-live="polite">
              <div className="result-heading">
                <div><span className="result-overline">RESULT / LIVE RPC</span><h3>Two states, one transaction.</h3></div>
                <a href={"https://solscan.io/tx/" + data.signature} target="_blank" rel="noreferrer">{shortSignature(data.signature)} ↗</a>
              </div>
              <div className="outcome-grid">
                <OutcomeCard label="As it happened" eyebrow="CONFIRMED ONCHAIN" outcome={data.original} variant="original" />
                <OutcomeCard label="Run again now" eyebrow="SIMULATED / CURRENT STATE" outcome={data.parallel} variant="parallel" />
              </div>
              <div className="result-foot">
                <span className="result-foot-mark"><Mark small /></span>
                <p>{data.original.status !== data.parallel.status
                  ? "Execution changed. Same instructions, another moment on Solana."
                  : "Execution matched. Compare compute and fees across the two states."}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="method-section" id="method">
        <div className="section-eyebrow"><span className="eyebrow-line" /> 02 / HOW IT WORKS</div>
        <div className="method-grid">
          <h2>SAME INPUT.<br /><i>NEW STATE.</i></h2>
          <div className="method-steps">
            <div className="method-step"><span>01</span><div><h3>TAKE WHAT HAPPENED.</h3><p>We fetch the original confirmed transaction and its recorded execution result.</p></div></div>
            <div className="method-step"><span>02</span><div><h3>RUN THE SAME INSTRUCTIONS.</h3><p>Solana simulates the transaction against the current finalized state.</p></div></div>
            <div className="method-step"><span>03</span><div><h3>COMPARE THE TWO.</h3><p>Status, compute units, fees and any execution error appear side by side.</p></div></div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-top"><span>SP / THE THESIS</span><span>ONE CHAIN. TWO MOMENTS.</span></div>
        <h2>HISTORY<br /><i>MEETS NOW.</i></h2>
        <div className="manifesto-bottom">
          <p>Solana never stands still. Bring a confirmed transaction into the present and see its instructions meet the chain as it exists today.</p>
          <a href="#simulator">RUN IT AGAIN <span>↗</span></a>
        </div>
      </section>
      <footer>
        <a href="#" className="footer-brand"><Mark small /><span>SOLANA PARALLEL</span></a>
        <p>THE CHAIN MOVED. RUN IT AGAIN.</p>
        <a href="https://github.com/noirchain/solana-parallel" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </footer>
    </main>
  );
}
