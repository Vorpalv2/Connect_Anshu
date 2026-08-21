import { ArrowUpRight } from "lucide-react";
import { ticker } from "@/data/posts";
import Newsletter from "@/components/clientComp/Newsletter";
// import PostGrid from "@/components/serverComp/PostGrid";
import FeaturedPost, {
  FeaturedPostSkeleton,
} from "@/components/serverComp/FeaturedPost";
// import { getPostsList } from "@/sanity/queries/blogqueries";
import BlogPageServerWrapper from "@/components/serverComp/BlogPageServerWrapper";
import { Suspense } from "react";
import { PostGridSkeleton } from "@/components/serverComp/PostGrid";

export const metadata = {
  title: "Blog - Anshu Anand - Content Creator & Marketer",
};

// ─── Tokens ───────────────────────────────────────────────────────────────────

// ─── Highlighter mark ─────────────────────────────────────────────────────────

function Mark({
  children,
  color = "#F5E900",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      style={{
        padding: "0 4px",
        backgroundImage: `linear-gradient(120deg,${color} 0%,${color} 100%)`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 42%",
        backgroundPosition: "0 90%",
      }}
    >
      {children}
    </span>
  );
}

// ─── Inline newsletter ────────────────────────────────────────────────────────

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Blog() {
  const tickerItems = [...ticker, ...ticker];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes morph {
          0%,100% { border-radius: 42% 58% 63% 37% / 45% 41% 59% 55%; }
          50%      { border-radius: 58% 42% 39% 61% / 55% 62% 38% 45%; }
        }
        .post-card:hover { transform: translateY(-4px); box-shadow: 8px 8px 0 #14121A !important; }
        .post-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .cta-btn:hover { background-color: #FF3B30 !important; }
        .read-btn:hover { background-color: #8FD3FF !important; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#FFFDF5",
          color: "#14121A",
          overflowX: "clip",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        {/* ── Ticker ── */}
        <div
          style={{
            overflow: "hidden",
            whiteSpace: "nowrap",
            backgroundColor: "#FF3B30",
            borderBottom: "2px solid #14121A",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              animation: "marquee 28s linear infinite",
            }}
          >
            {tickerItems.map((item, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  padding: "10px 28px",
                  fontFamily: "'Archivo Black',sans-serif",
                  fontStyle: "italic",
                  textTransform: "uppercase",
                  fontSize: 13,
                  letterSpacing: "0.06em",
                  color: "#FFFDF5",
                }}
              >
                {item} ·
              </span>
            ))}
          </div>
        </div>

        {/* ── Hero ── */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "40px 5vw",
            alignItems: "center",
            padding: "2vw 6vw 4vw ",
          }}
        >
          {/* Left */}
          <div>
            {/* draft pill */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 14px",
                border: "2px solid #14121A",
                borderRadius: 999,
                fontSize: 11,
                fontFamily: "'IBM Plex Mono',monospace",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                backgroundColor: "#fff",
                boxShadow: "3px 3px 0 #14121A",
                transform: "rotate(-1deg)",
                marginBottom: 24,
              }}
            >
              Draft No. 001 · Personal lifestyle
            </div>

            <h1
              style={{
                fontFamily: "'Archivo Black',sans-serif",
                fontSize: "clamp(42px,8vw,88px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                margin: "0 0 20px",
              }}
            >
              life,{" "}
              <span
                style={{
                  display: "inline-block",
                  padding: "0 10px",
                  backgroundColor: "#F5E900",
                  border: "2px solid #14121A",
                  boxShadow: "4px 4px 0 #14121A",
                  transform: "rotate(-1.5deg)",
                  fontStyle: "italic",
                }}
              >
                loosely
              </span>
              <br />
              organized.
            </h1>

            <p
              style={{
                fontSize: "clamp(15px,1.5vw,18px)",
                lineHeight: 1.7,
                color: "rgba(20,18,26,0.68)",
                maxWidth: "44ch",
                margin: "0 0 28px",
              }}
            >
              Notes on ordinary days — the meals that turned out better than
              planned, the neighbourhoods I got lost in on purpose, and
              everything else in between.
            </p>

            <a
              href="#latest"
              className="cta-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 24px",
                backgroundColor: "#14121A",
                color: "#FFFDF5",
                borderRadius: 999,
                fontSize: 12,
                fontFamily: "'IBM Plex Mono',monospace",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              Read the latest <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Right — morphing blob */}
          <div
            style={{
              position: "relative",
              maxWidth: 320,
              width: "100%",
              margin: "0 auto",
            }}
          >
            {/* tape */}
            <span
              aria-hidden
              style={{
                position: "absolute",
                top: -12,
                left: "50%",
                transform: "translateX(-50%) rotate(-3deg)",
                width: 64,
                height: 24,
                backgroundColor: "#8FD3FF",
                opacity: 0.85,
                zIndex: 10,
              }}
            />

            <div
              style={{
                width: "100%",
                aspectRatio: "1/1",
                backgroundColor: "#2E4BFF",
                border: "2px solid #14121A",
                boxShadow: "8px 8px 0 #14121A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "morph 9s ease-in-out infinite",
                transform: "rotate(1.5deg)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Archivo Black',sans-serif",
                  fontStyle: "italic",
                  color: "#F5E900",
                  textAlign: "center",
                  maxWidth: "62%",
                  fontSize: "clamp(14px,1.5vw,18px)",
                  lineHeight: 1.4,
                }}
              >
                currently: iced coffee &amp; open windows
              </span>
            </div>

            {/* Est. badge */}
            <div
              style={{
                position: "absolute",
                top: -20,
                right: -12,
                width: 88,
                height: 88,
                borderRadius: "50%",
                backgroundColor: "#F5E900",
                border: "2px solid #14121A",
                boxShadow: "4px 4px 0 #14121A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                transform: "rotate(12deg)",
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                lineHeight: 1.3,
                zIndex: 20,
              }}
            >
              est.
              <br />
              2026
            </div>
          </div>
        </section>

        {/* ── Featured post ── */}
        <Suspense fallback={<FeaturedPostSkeleton />}>
          <FeaturedPost />
        </Suspense>

        {/* ── Section header ── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            padding: "0 6vw",
            marginBottom: 32,
          }}
        >
          <h3
            style={{
              fontFamily: "'Archivo Black',sans-serif",
              fontSize: "clamp(24px,3vw,36px)",
              margin: 0,
            }}
          >
            Recent <Mark color="#8FD3FF">Blogs</Mark>
          </h3>
          <a
            href={`/blogs/all`}
            style={{
              fontFamily: "'IBM Plex Mono',monospace",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "underline",
              textUnderlineOffset: 4,
              color: "#14121A",
            }}
          >
            View archive
          </a>
        </div>

        {/* ── Post grid ── */}
        <Suspense fallback={<PostGridSkeleton />}>
          <BlogPageServerWrapper />
        </Suspense>

        {/* ── Newsletter ── */}
        <Newsletter />
      </div>
    </>
  );
}
