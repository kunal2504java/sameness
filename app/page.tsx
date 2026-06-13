"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Infraction = { code: string; charge: string; sharedBy: number };
type Receipt = { domain: string; url: string; quote: string };
type AnalysisResult = {
  domain: string;
  score: number;
  band: string;
  edition: number;
  fingerprintSeed: number[];
  patternSharedBy: number;
  infractions: Infraction[];
  receipts: Receipt[];
};

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [scanning, setScanning] = useState(false);
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const intakeRef = useRef<HTMLElement>(null);
  const specimenRef = useRef<HTMLElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) {
      if (reduceMotion) {
        if (intakeRef.current) intakeRef.current.style.display = "none";
        specimenRef.current?.classList.add("show");
        window.scrollTo(0, 0);
      } else {
        setScanning(true);
        setTimeout(() => {
          if (intakeRef.current) intakeRef.current.style.display = "none";
          specimenRef.current?.classList.add("show");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 900);
        setTimeout(() => setScanning(false), 1700);
      }
    }
  }, [result, reduceMotion]);

  async function handleRun() {
    if (!url.trim()) return;
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Analysis failed");
      }
      setResult(data as AnalysisResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Specimen rejected. The machine couldn't read this page — check the URL and resubmit."
      );
      setLoading(false);
    }
  }

  function handleAgain() {
    specimenRef.current?.classList.remove("show");
    if (intakeRef.current) intakeRef.current.style.display = "flex";
    setResult(null);
    setError(null);
    setUrl("");
  }

  function handleShare() {
    if (!result) return;
    const params = new URLSearchParams({
      domain: result.domain,
      score: String(result.score),
      band: result.band,
      pattern: String(result.patternSharedBy),
      infractions: result.infractions.map((i) => i.charge).join(" | "),
    });
    window.open(`/api/og?${params.toString()}`, "_blank");
  }

  const fingerprintRects = useMemo(() => {
    if (!result) return [];
    let x = 0;
    return result.fingerprintSeed.map((v, i) => {
      const w = 2 + (v % 4) * 2.1;
      const h = 20 + ((v * 5.4) % 52);
      const gap = 2 + (i % 3);
      const op = 0.45 + ((v * i) % 6) / 12;
      const rect = {
        x,
        y: (72 - h) / 2,
        width: w,
        height: h,
        fill: i % 7 === 0 ? "#C8412B" : "#574A9E",
        opacity: Number(op.toFixed(2)),
      };
      x += w + gap;
      return rect;
    });
  }, [result]);

  const displayInfractions = result?.infractions.slice(0, 3) || [];

  return (
    <main className="stage">
      {/* SVG ink-gain filters */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <filter id="inkgain-soft">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="1"
            seed="4"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="1.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="inkgain-hard">
          <feMorphology operator="dilate" radius="0.35" result="d" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="2"
            seed="9"
            result="n"
          />
          <feDisplacementMap
            in="d"
            in2="n"
            scale="2.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* Registration crop marks */}
      <svg className="crop tl" viewBox="0 0 26 26">
        <path d="M13 0v26M0 13h26" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <svg className="crop tr" viewBox="0 0 26 26">
        <path d="M13 0v26M0 13h26" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <svg className="crop bl" viewBox="0 0 26 26">
        <path d="M13 0v26M0 13h26" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <svg className="crop br" viewBox="0 0 26 26">
        <path d="M13 0v26M0 13h26" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      {/* Scan sweep */}
      <div className={`scan ${scanning ? "go" : ""}`} ref={scanRef}>
        <div className="bar" />
      </div>

      <div className="frame">
        <header className="masthead">
          <div className="bureau">
            <span className="seal">✛</span> The Bureau of Sameness
          </div>
          <div className="filing">Filings · 4,098 specimens processed</div>
        </header>

        {/* INTAKE */}
        <section className="intake" ref={intakeRef}>
          <div className="ghost-stack" aria-hidden="true">
            <div className="ghost" style={{ ["--r" as string]: "-8deg" }} />
            <div className="ghost" style={{ ["--r" as string]: "-3deg" }} />
            <div className="ghost" style={{ ["--r" as string]: "4deg" }} />
            <div className="ghost" style={{ ["--r" as string]: "10deg" }} />
          </div>
          <div className="intake-inner">
            <p className="kicker">Originality inspection · no. SS-1</p>
            <h1 className="headline">
              Feed a URL
              <br />
              into the machine.
            </h1>
            <p className="subline">
              We&apos;ll tell you how generic your landing page is — and show
              you the strangers whose sites say the exact same thing.
            </p>
            <div className="intake-row">
              <input
                className="url-in"
                placeholder="https://your-startup.com"
                aria-label="URL to inspect"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleRun();
                }}
                disabled={loading}
              />
              <button
                className="run"
                onClick={handleRun}
                disabled={loading || !url.trim()}
              >
                {loading ? "Developing specimen…" : "Run it through ▸"}
              </button>
            </div>
            {error && <p className="error-msg">{error}</p>}
            <p className="micro">
              1 specimen · ~9 sec · no account · we link, we never copy
            </p>
          </div>
        </section>

        {/* SPECIMEN */}
        <section className="specimen" ref={specimenRef} aria-live="polite">
          {result && (
            <>
              <div className="spec-tag">
                Specimen No. {result.edition.toLocaleString()} — received,
                developed, filed
              </div>

              <div className="verdict-row">
                <div className="verdict-left">
                  <h2>Verdict</h2>
                  <p className="domain">{result.domain}</p>
                  <p className="edition">
                    Edition <b>{result.edition.toLocaleString()}</b> of an
                    identical run.
                  </p>
                </div>
                <div className="stamp">
                  <div className="num">{result.score}</div>
                  <div className="band">{result.band}</div>
                </div>
              </div>

              <div className="block">
                <h3 className="block-h">
                  Infractions noted{" "}
                  <span>
                    {displayInfractions.length} of{" "}
                    {result.infractions.length} logged
                  </span>
                </h3>
                {displayInfractions.length > 0 ? (
                  <ul className="infractions">
                    {displayInfractions.map((inf, idx) => (
                      <li key={idx}>
                        <span className="code">{inf.code}</span>
                        <span className="charge">{inf.charge}</span>
                        <span className="count">
                          shared by {inf.sharedBy.toLocaleString()} sites
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="micro">No notable infractions logged.</p>
                )}
              </div>

              <div className="block">
                <h3 className="block-h">Sameness fingerprint</h3>
                <div className="fp-wrap">
                  <svg
                    className="fp"
                    viewBox="0 0 360 72"
                    preserveAspectRatio="none"
                    aria-label="Generated sameness fingerprint"
                  >
                    {fingerprintRects.map((r, i) => (
                      <rect
                        key={i}
                        x={r.x}
                        y={r.y}
                        width={r.width}
                        height={r.height}
                        fill={r.fill}
                        opacity={r.opacity}
                      />
                    ))}
                  </svg>
                  <p className="fp-cap">
                    Looks unique. Isn&apos;t. This exact pattern is shared by{" "}
                    <b>{result.patternSharedBy.toLocaleString()} sites</b>.
                  </p>
                </div>
              </div>

              <div className="block">
                <h3 className="block-h">
                  Receipts <span>sites that sound like you</span>
                </h3>
                <div className="receipts">
                  {result.receipts.map((r, i) => (
                    <a
                      key={i}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`copy-card cc${i + 1}`}
                    >
                      <div className="cc-h">{r.domain}</div>
                      <div className="cc-q">{r.quote}</div>
                      <div className="cc-link">→ open</div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="actions">
                <button className="btn primary" onClick={handleShare}>
                  Share verdict
                </button>
                <button className="btn" onClick={handleAgain}>
                  Run another
                </button>
              </div>

              <p className="footer-note">
                Filed under: {result.band.toLowerCase()}.
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
