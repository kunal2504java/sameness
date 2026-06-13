import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const domain = searchParams.get("domain") || "example.com";
  const scoreText = String(Number(searchParams.get("score") || "0"));
  const band = searchParams.get("band") || "DISTINCT";
  const pattern = searchParams.get("pattern") || "0";
  const infractionsRaw = searchParams.get("infractions") || "";
  const infractions = infractionsRaw
    .split(" | ")
    .filter(Boolean)
    .slice(0, 3)
    .join("  ·  ");

  const caption = `Looks unique. Isnt. Shared by ${pattern} sites.`;
  const scoreNum = Number(scoreText);

  const fingerprint = Array.from({ length: 32 }).map((_, i) => {
    const v = ((scoreNum * 7 + i * 13) % 9) + 1;
    return {
      x: i * 11,
      y: 36 - v * 2.5,
      width: 6 + (v % 3) * 2,
      height: 20 + v * 4,
      fill: i % 7 === 0 ? "#C8412B" : "#574A9E",
      opacity: 0.5 + (v % 5) / 10,
    };
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#E7E9E0",
          color: "#1B1A17",
          display: "flex",
          flexDirection: "column",
          padding: "48px 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 16,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#574A9E",
              fontWeight: 700,
            }}
          >
            THE BUREAU OF SAMENESS
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginTop: 32,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#574A9E",
                }}
              >
                Verdict
              </div>
              <div
                style={{
                  fontFamily: "'Zilla Slab', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: 64,
                  marginTop: 8,
                }}
              >
                {domain}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 18,
                  marginTop: 12,
                }}
              >
                Edition 4099 of an identical run.
              </div>
            </div>

            <div
              style={{
                border: "4px solid #C8412B",
                color: "#C8412B",
                padding: "20px 28px",
                textAlign: "center",
                transform: "rotate(-4deg)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Zilla Slab', Georgia, serif",
                  fontWeight: 700,
                  fontSize: 72,
                  lineHeight: 1,
                }}
              >
                {scoreText}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontWeight: 700,
                  fontSize: 16,
                  letterSpacing: "0.1em",
                  marginTop: 6,
                }}
              >
                {band}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 36,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 14,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#574A9E",
                marginBottom: 12,
              }}
            >
              Sameness fingerprint
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg
                width={360}
                height={72}
                viewBox="0 0 360 72"
                preserveAspectRatio="none"
              >
                {fingerprint.map((r, i) => (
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
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 14,
                  maxWidth: 200,
                }}
              >
                {caption}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 14,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#574A9E",
                marginBottom: 8,
              }}
            >
              Infractions noted
            </div>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 18,
              }}
            >
              {infractions || "None logged"}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
