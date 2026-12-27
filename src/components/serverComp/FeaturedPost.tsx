import { getFeaturedPost } from "@/sanity/queries/blogqueries"
import { ArrowUpRight, Clock } from "lucide-react"
import NotFound from "../clientComp/notfound"


export default async function FeaturedPost() {
  const featured = await getFeaturedPost(true)
  if(!featured) return <NotFound/>
  return (
  <section
    id="latest"
    style={{
      position: "relative", overflow: "hidden",
      margin: "0 6vw 7vw",
      display: "grid", gridTemplateColumns: "auto 1fr", gap: "32px 48px", alignItems: "center",
      padding: "clamp(32px,5vw,60px)",
      backgroundColor: "#14121A", color: "#FFFDF5",
      border: "2px solid #14121A", borderRadius: 24,
      boxShadow: "8px 8px 0 #FF3B30",
    }}
  >
    {/* ambient circle */}
    <span aria-hidden style={{ position: "absolute", right: -60, top: -60, width: 200, height: 200, borderRadius: "50%", backgroundColor: "#1e1b2e", opacity: 0.7, pointerEvents: "none" }} />

    {/* big number */}
    <div style={{ fontFamily: "var(--font-archivo-black),sans-serif", fontSize: "clamp(56px,9vw,120px)", fontStyle: "italic", color: "#FF3B30", lineHeight: 1, position: "relative" }}>
      01
    </div>

    {/*<div style={{ position: "relative" }}>
      <span style={{ display: "inline-block", padding: "3px 12px", backgroundColor: "#F5E900", border: "2px solid #FFFDF5", fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#14121A", boxShadow: "3px 3px 0 #FF3B30", transform: "rotate(-1deg)", marginBottom: 16 }}>
        {featured.tag}
      </span>*/}

      <h2 style={{ fontFamily: "var(--font-archivo-black),sans-serif", fontSize: "clamp(24px,3.5vw,44px)", lineHeight: 1.08, margin: "0 0 14px", color: "#FFFDF5" }}>
        {featured.title}
      </h2>

      <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,253,245,0.7)", maxWidth: "56ch", margin: "0 0 18px" }}>
        {featured.excerpt}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,253,245,0.5)", marginBottom: 20 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={12} />{featured.date}</span>
        <span>{featured.readTime}</span>
        {/*<span>{featured.category}</span>*/}
      </div>

      <a
        href={`/blogs/${featured.slug}`}
        className="read-btn"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 22px", borderRadius: 999, backgroundColor: "#F5E900", color: "#14121A", fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}
      >
        Read article <ArrowUpRight size={13} />
      </a>

  </section>
  )
}

import React from "react";

export function FeaturedPostSkeleton() {
  return (
    <>
      <style>{`
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .skeleton-block {
          animation: skeleton-pulse 1.8s ease-in-out infinite;
          background-color: rgba(255, 253, 245, 0.08);
        }
      `}</style>

      <section
        style={{
          position: "relative",
          overflow: "hidden",
          margin: "0 6vw 7vw",
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "32px 48px",
          alignItems: "center",
          padding: "clamp(32px,5vw,60px)",
          backgroundColor: "#14121A",
          border: "2px solid #14121A",
          borderRadius: 24,
          boxShadow: "8px 8px 0 #FF3B30",
        }}
      >
        {/* Ambient background circle */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            right: -60,
            top: -60,
            width: 200,
            height: 200,
            borderRadius: "50%",
            backgroundColor: "#1e1b2e",
            opacity: 0.7,
            pointerEvents: "none",
          }}
        />

        {/* 1. Number skeleton ("01") */}
        <div
          className="skeleton-block"
          style={{
            width: "clamp(70px, 9vw, 130px)",
            height: "clamp(56px, 9vw, 120px)",
            borderRadius: 16,
          }}
        />

        {/* 2. Content wrapper */}
        <div style={{ position: "relative", width: "100%" }}>
          {/* Title skeleton (2 lines) */}
          <div style={{ marginBottom: 16 }}>
            <div
              className="skeleton-block"
              style={{
                height: "clamp(24px, 3.5vw, 40px)",
                width: "85%",
                borderRadius: 8,
                marginBottom: 10,
              }}
            />
            <div
              className="skeleton-block"
              style={{
                height: "clamp(24px, 3.5vw, 40px)",
                width: "50%",
                borderRadius: 8,
              }}
            />
          </div>

          {/* Excerpt skeleton (2 lines) */}
          <div style={{ marginBottom: 20 }}>
            <div
              className="skeleton-block"
              style={{
                height: 14,
                width: "95%",
                borderRadius: 4,
                marginBottom: 8,
              }}
            />
            <div
              className="skeleton-block"
              style={{
                height: 14,
                width: "70%",
                borderRadius: 4,
              }}
            />
          </div>

          {/* Meta items (Date & Read time) */}
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div
              className="skeleton-block"
              style={{ width: 90, height: 12, borderRadius: 4 }}
            />
            <div
              className="skeleton-block"
              style={{ width: 70, height: 12, borderRadius: 4 }}
            />
          </div>

          {/* Button skeleton */}
          <div
            className="skeleton-block"
            style={{
              width: 148,
              height: 38,
              borderRadius: 999,
              backgroundColor: "rgba(245, 233, 0, 0.15)", // Slightly yellow-tinted skeleton button
            }}
          />
        </div>
      </section>
    </>
  );
}
