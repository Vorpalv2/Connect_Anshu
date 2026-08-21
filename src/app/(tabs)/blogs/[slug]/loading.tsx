export const metadata = {
  title: "Loading blog",
};

export default function Loading() {
  return (
    <>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes float-up {
          0%   { transform: translateY(0px) rotate(-2deg); }
          50%  { transform: translateY(-10px) rotate(1deg); }
          100% { transform: translateY(0px) rotate(-2deg); }
        }
        @keyframes float-down {
          0%   { transform: translateY(0px) rotate(3deg); }
          50%  { transform: translateY(10px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(3deg); }
        }
        @keyframes bar-grow {
          0%   { width: 0%; }
          60%  { width: 85%; }
          80%  { width: 88%; }
          100% { width: 92%; }
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#FFFDF5",
          display: "flex",
          flexDirection: "column",
          overflowX: "clip",
          fontFamily: "'Inter', sans-serif",
          color: "#14121A",
        }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* ── Top ticker ── */}
        <div
          style={{
            overflow: "hidden",
            whiteSpace: "nowrap",
            backgroundColor: "#FF3B30",
            borderBottom: "2px solid #14121A",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              animation: "marquee 10s linear infinite",
            }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  padding: "9px 28px",
                  fontFamily: "'Archivo Black',sans-serif",
                  fontStyle: "italic",
                  textTransform: "uppercase",
                  fontSize: 13,
                  letterSpacing: "0.06em",
                  color: "#FFFDF5",
                }}
              >
                Loading article ·
              </span>
            ))}
          </div>
        </div>

        {/* ── Progress bar ── */}
        <div
          style={{
            height: 3,
            backgroundColor: "rgba(20,18,26,0.08)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              height: "100%",
              backgroundColor: "#2E4BFF",
              animation: "bar-grow 2.4s cubic-bezier(0.4,0,0.2,1) forwards",
            }}
          />
        </div>

        {/* ── Main content ── */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "6vw",
            position: "relative",
          }}
        >
          {/* background scribbles */}
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: "12%",
              left: "6%",
              width: 96,
              height: 36,
              backgroundColor: "#F5E900",
              opacity: 0.5,
              transform: "rotate(-5deg)",
              pointerEvents: "none",
            }}
          />
          <span
            aria-hidden
            style={{
              position: "absolute",
              bottom: "14%",
              right: "8%",
              width: 72,
              height: 28,
              backgroundColor: "#8FD3FF",
              opacity: 0.45,
              transform: "rotate(4deg)",
              pointerEvents: "none",
            }}
          />
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: "30%",
              right: "5%",
              width: 56,
              height: 22,
              backgroundColor: "#FFB4B0",
              opacity: 0.4,
              transform: "rotate(-2deg)",
              pointerEvents: "none",
            }}
          />

          {/* floating stickers */}
          <div
            style={{
              position: "absolute",
              top: "18%",
              left: "8%",
              animation: "float-up 3.2s ease-in-out infinite",
            }}
          >
            <div
              style={{
                padding: "6px 14px",
                backgroundColor: "#F5E900",
                border: "2px solid #14121A",
                boxShadow: "3px 3px 0 #14121A",
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                transform: "rotate(-6deg)",
              }}
            >
              one sec
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "20%",
              right: "7%",
              animation: "float-down 3.8s ease-in-out infinite",
            }}
          >
            <div
              style={{
                padding: "6px 14px",
                backgroundColor: "#FFB4B0",
                border: "2px solid #14121A",
                boxShadow: "3px 3px 0 #14121A",
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                transform: "rotate(5deg)",
              }}
            >
              almost there
            </div>
          </div>

          {/* centre cluster */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
            }}
          >
            {/* spinning ring with inner text */}
            <div style={{ position: "relative", width: 160, height: 160 }}>
              {/* spinning outer ring */}
              <svg
                width="160"
                height="160"
                viewBox="0 0 160 160"
                style={{
                  animation: "spin-slow 8s linear infinite",
                  position: "absolute",
                  inset: 0,
                }}
              >
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  fill="none"
                  stroke="#14121A"
                  strokeWidth="2"
                  strokeDasharray="6 10"
                />
              </svg>

              {/* inner coloured circle */}
              <div
                style={{
                  position: "absolute",
                  inset: 14,
                  borderRadius: "50%",
                  backgroundColor: "#2E4BFF",
                  border: "2px solid #14121A",
                  boxShadow: "5px 5px 0 #14121A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Archivo Black',sans-serif",
                    fontStyle: "italic",
                    fontSize: 18,
                    color: "#F5E900",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  hold
                  <br />
                  tight
                </span>
              </div>

              {/* tape strip across ring */}
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  left: "50%",
                  transform: "translateX(-50%) rotate(-3deg)",
                  width: 56,
                  height: 20,
                  backgroundColor: "#8FD3FF",
                  opacity: 0.9,
                }}
              />
            </div>

            {/* headline */}
            <div style={{ textAlign: "center" }}>
              <h1
                style={{
                  fontFamily: "'Archivo Black',sans-serif",
                  fontSize: "clamp(36px,7vw,80px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                fetching your{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "0 8px",
                    backgroundColor: "#F5E900",
                    border: "2px solid #14121A",
                    boxShadow: "4px 4px 0 #14121A",
                    fontStyle: "italic",
                    transform: "rotate(-1.5deg)",
                  }}
                >
                  read
                </span>
              </h1>
            </div>

            {/* blinking mono label */}
            <div
              style={{
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(20,18,26,0.45)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#FF3B30",
                  animation: "blink 1s ease-in-out infinite",
                }}
              />
              loading article
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#FF3B30",
                  animation: "blink 1s ease-in-out infinite 0.5s",
                }}
              />
            </div>

            {/* skeleton lines — preview of incoming article */}
            <div
              style={{
                width: "min(480px,80vw)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: 0.35,
              }}
            >
              {[90, 75, 95, 60].map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 12,
                    borderRadius: 4,
                    backgroundColor: "#14121A",
                    width: `${w}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            borderTop: "2px solid #14121A",
            padding: "14px 6vw",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 11,
            color: "rgba(20,18,26,0.45)",
          }}
        >
          <span>
            loosely<span style={{ color: "#FF3B30" }}>.</span>
          </span>
          <span style={{ letterSpacing: "0.1em", textTransform: "uppercase" }}>
            preparing article
            <span style={{ animation: "blink 1.2s steps(1) infinite" }}>_</span>
          </span>
        </div>
      </div>
    </>
  );
}
