"use client";

import React, { useState, useMemo } from "react";
import {Search, X } from "lucide-react";
import { posts, ticker, featured } from "@/data/posts";
import { SanityPost } from "@/sanity/queries/blogqueries";
import PostGrid from "../serverComp/PostGrid";

// ─── Tokens ───────────────────────────────────────────────────────────────────
const PALETTE = ["#F5E900", "#FF3B30", "#2E4BFF", "#FFB4B0", "#8FD3FF"];
// const ROTS    = ["-2deg", "2deg", "-1deg", "1.5deg", "-1.5deg", "2.5deg"];
// const SWATCH: Record<string, string> = {
//   coral: "#FF3B30",
//   lime:  "#F5E900",
//   plum:  "#2E4BFF",
// };

// Combine featured + all posts into one unified list for the archive
// const ALL_POSTS = [
//   {
//     title:    featured.title,
//     excerpt:  featured.excerpt,
//     category: featured.category,
//     date:     featured.date,
//     swatch:   "coral" as const,
//     featured: true,
//     readTime: featured.readTime,
//   },
//   ...posts.map((p) => ({ ...p, featured: false, readTime: "3 min read" })),
// ];

// Derive unique categories


// function Mark({ children, color = "#F5E900" }: { children: React.ReactNode; color?: string }) {
//   return (
//     <span style={{ padding: "0 4px", backgroundImage: `linear-gradient(120deg,${color} 0%,${color} 100%)`, backgroundRepeat: "no-repeat", backgroundSize: "100% 42%", backgroundPosition: "0 90%" }}>
//       {children}
//     </span>
//   );
// }

export default function Archive({ AllBlogs }: { AllBlogs: SanityPost[] }) {
  const tickerItems = [...ticker, ...ticker];
  const [allBlogs, setAllBlogs] = useState<SanityPost[]>(AllBlogs);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery]                   = useState("");
  const [searchOpen, setSearchOpen]         = useState(false);

  // console.log(allBlogs.length)

  const ALL_CATEGORIES = ["All", ...new Set(allBlogs.flatMap((p) => p.categories ?? []))];

  const filtered = useMemo(() => {
    console.log(activeCategory)
    return allBlogs.filter((p) => {
      // const matchCat = activeCategory === "All" || p.categories.filter((category) => category === activeCategory);
      // // ✅ FIXED (returns a boolean true/false)
      const matchCat = activeCategory === "All" || p.categories?.includes(activeCategory);
      // console.log(matchCat)
      // const matchQ    = query.trim() === "" || p.title.toLowerCase().includes(query.toLowerCase()) || p.excerpt.toLowerCase().includes(query.toLowerCase());
      // // ✅ FIXED (safely handles missing excerpt fields)
      const matchQ =
        query.trim() === "" ||
        p.title?.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt?.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [activeCategory, query,allBlogs]);
  // console.log(filtered,"filtered")

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .cat-btn:hover  { background-color: #14121A !important; color: #FFFDF5 !important; }
        .post-card:hover { transform: translateY(-4px); box-shadow: 8px 8px 0 #14121A !important; }
        .post-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .view-btn:hover { background-color: #FF3B30 !important; }
        .search-input:focus { outline: none; border-bottom-color: #2E4BFF !important; }
      `}</style>

      <div style={{ minHeight: "100vh", backgroundColor: "#FFFDF5", color: "#14121A", overflowX: "clip", fontFamily: "'Inter',sans-serif" }}>

        {/* ── Ticker ── */}
        <div style={{ overflow: "hidden", whiteSpace: "nowrap", backgroundColor: "#FF3B30", borderBottom: "2px solid #14121A" }}>
          <div style={{ display: "inline-flex", animation: "marquee 28s linear infinite" }}>
            {tickerItems.map((item, i) => (
              <span key={i} style={{ display: "inline-block", padding: "10px 28px", fontFamily: "'Archivo Black',sans-serif", fontStyle: "italic", textTransform: "uppercase", fontSize: 13, letterSpacing: "0.06em", color: "#FFFDF5" }}>
                {item} ·
              </span>
            ))}
          </div>
        </div>

        {/* ── Page header ── */}
        <section style={{ padding: "clamp(48px,8vw,80px) 6vw clamp(32px,4vw,48px)", borderBottom: "2px solid #14121A", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, backgroundColor: "#FFF6DE" }}>
          <div>
            {/* draft pill */}
            <div style={{ display: "inline-flex", padding: "5px 14px", border: "2px solid #14121A", borderRadius: 999, fontSize: 11, fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", backgroundColor: "#fff", boxShadow: "3px 3px 0 #14121A", transform: "rotate(-1deg)", marginBottom: 20 }}>
              Draft No. 002 · Full archive
            </div>
            <h1 style={{ fontFamily: "'Archivo Black',sans-serif", fontSize: "clamp(42px,8vw,96px)", lineHeight: 1.0, letterSpacing: "-0.02em", margin: 0 }}>
              Every{" "}
              <span style={{ display: "inline-block", padding: "5px 14px", margin:"15px 0px", backgroundColor: "#F5E900", border: "2px solid #14121A", boxShadow: "5px 5px 0 #14121A", fontStyle: "italic", transform: "rotate(-1.5deg)" }}>
                Blog
              </span>
              ,<br />ever written.
            </h1>

            <p style={{ marginTop: 18, fontSize: 16, lineHeight: 1.7, color: "rgba(20,18,26,0.65)", maxWidth: "44ch" }}>
              {allBlogs.length} pieces across {ALL_CATEGORIES.length - 1} categories. Filter, search, or just scroll.
            </p>
          </div>

          {/* Search toggle */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            {searchOpen ? (
              <div style={{ display: "flex", alignItems: "center", gap: 0, border: "2px solid #14121A", borderRadius: 999, overflow: "hidden", boxShadow: "4px 4px 0 #14121A", backgroundColor: "#fff" }}>
                <input
                  autoFocus
                  type="text"
                  placeholder="Search blogs…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="search-input"
                  style={{ border: "none", borderBottom: "2px solid transparent", padding: "10px 18px", fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, width: 220, backgroundColor: "transparent", color: "#14121A" }}
                />
                <button onClick={() => { setSearchOpen(false); setQuery(""); }} style={{ padding: "10px 14px", backgroundColor: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
                  <X size={16} color="#14121A" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 18px", border: "2px solid #14121A", borderRadius: 999, backgroundColor: "#fff", fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", boxShadow: "3px 3px 0 #14121A" }}
              >
                <Search size={14} /> Search
              </button>
            )}

            {/* post count badge */}
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(20,18,26,0.45)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {filtered.length} / {allBlogs.length} posts
            </div>
          </div>
        </section>

        {/* ── Category filter strip ── */}
        <div style={{ padding: "20px 6vw", borderBottom: "2px solid #14121A", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", backgroundColor: "#FFFDF5", overflowX: "auto" }}>
          <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(20,18,26,0.4)", marginRight: 4, whiteSpace: "nowrap" }}>
            Filter:
          </span>
          {ALL_CATEGORIES.map((cat, i) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={active ? "" : "cat-btn"}
                style={{
                  padding: "5px 14px",
                  border: "2px solid #14121A",
                  borderRadius: 999,
                  fontFamily: "'IBM Plex Mono',monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background-color 0.15s, color 0.15s",
                  backgroundColor: active ? "#14121A" : PALETTE[(i - 1 + PALETTE.length) % PALETTE.length],
                  color: active ? "#FFFDF5" : "#14121A",
                  boxShadow: active ? "none" : "2px 2px 0 #14121A",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Post grid ── */}
        <div style={{ padding: "48px 6vw 80px" }}>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <div style={{ display: "inline-block", padding: "6px 18px", backgroundColor: "#FFB4B0", border: "2px solid #14121A", fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", transform: "rotate(-2deg)", marginBottom: 20, boxShadow: "3px 3px 0 #14121A" }}>
                Nothing here
              </div>
              <h3 style={{ fontFamily: "'Archivo Black',sans-serif", fontSize: 28, margin: "0 0 10px" }}>
                No posts match that filter.
              </h3>
              <p style={{ fontSize: 14, color: "rgba(20,18,26,0.55)" }}>
                Try a different category or clear your search.
              </p>
            </div>
          )}

          {/* Grid */}
          <PostGrid allBlogs={filtered }/>
        </div>

        {/* ── Footer ── */}

      </div>
    </>
  );
}
