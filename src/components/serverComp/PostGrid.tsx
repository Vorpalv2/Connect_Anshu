"use client"


import { type SanityPost } from "@/sanity/queries/blogqueries";
import { getImageLqip, resolveImageUrl } from "@/sanity/lib/image";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import Link from "next/link";
import { Suspense } from "react";



const PALETTE = ["#F5E900", "#FF3B30", "#2E4BFF", "#FFB4B0", "#8FD3FF"];
const ROTS = ["-2deg", "2deg", "-1deg", "1.5deg", "-1.5deg", "2.5deg"];
const SWATCH: Record<string, string> = {
  coral: "#FF3B30",
  lime:  "#F5E900",
  plum:  "#2E4BFF",
};

function PostCardSkeleton({ i }: { i: number }) {
  return (
    <div style={{ position: "relative", paddingTop: 20 }}>
      {/* folder tab skeleton */}
      <span
        style={{
          position: "absolute", top: 0, left: 24,
          width: 72, height: 24,
          backgroundColor: PALETTE[i % PALETTE.length],
          border: "2px solid #14121A",
          borderRadius: "6px 6px 0 0",
          transform: `rotate(${ROTS[i % ROTS.length]})`,
          opacity: 0.5,
        }}
      />

      {/* card body skeleton */}
      <div
        style={{
          backgroundColor: "#fff",
          border: "2px solid #14121A",
          borderRadius: 12,
          boxShadow: "5px 5px 0 #14121A",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* swatch */}
        <div
          style={{
            width: "100%", height: 100,
            borderRadius: 8,
            border: "2px solid #14121A",
            backgroundColor: PALETTE[i % PALETTE.length],
            opacity: 0.25,
          }}
        />

        {/* title lines */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ height: 16, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.1, width: "85%" }} />
          <div style={{ height: 16, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.1, width: "60%" }} />
        </div>

        {/* excerpt lines */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div style={{ height: 11, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.07, width: "100%" }} />
          <div style={{ height: 11, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.07, width: "90%" }} />
          <div style={{ height: 11, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.07, width: "70%" }} />
        </div>

        {/* footer row */}
        <div
          style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            paddingTop: 12,
            borderTop: "1px solid rgba(20,18,26,0.1)",
            marginTop: "auto",
          }}
        >
          <div style={{ height: 10, width: 80, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.08 }} />
          <div style={{ height: 10, width: 40, borderRadius: 4, backgroundColor: "#14121A", opacity: 0.08 }} />
        </div>
      </div>
    </div>
  );
}

export function PostGridSkeleton() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
        gap: 32,
        padding: "0 6vw",
        marginBottom: "8vw",
      }}
    >
      <style>{`
        @keyframes shimmer {
          0%   { opacity: 1; }
          50%  { opacity: 0.45; }
          100% { opacity: 1; }
        }
        .skeleton-pulse { animation: shimmer 1.6s ease-in-out infinite; }
      `}</style>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton-pulse" style={{ animationDelay: `${i * 0.12}s` }}>
          <PostCardSkeleton i={i} />
        </div>
      ))}
    </div>
  );
}


function Grid({posts}:{posts:SanityPost[]}) {

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
        gap: 32,
        padding: "0 6vw",
        marginBottom: "8vw",
      }}
    >
      {posts.map((post, i) => (
        <PostCard key={i} i={i} post={post} />
      ))}
    </div>
  );
}

export default function PostGrid({allBlogs}:{allBlogs:SanityPost[]}) {
  return (
    <Suspense fallback={<PostGridSkeleton />}>
      <Grid posts={allBlogs} />
    </Suspense>
  );
}

function PostCard({ post, i }: { post: SanityPost, i: number }) {
  const coverUrl = resolveImageUrl(post.coverImage, { width: 640, height: 240, quality: 80 });
  const coverLqip = getImageLqip(post.coverImage);
  const coverAlt =
    (typeof post.coverImage === "object" && post.coverImage?.alt) || post.title;

  return(
    <Link
      key={post.title}
      href={`/blogs/${post.slug}`}
      className="post-card"
      style={{ position: "relative", paddingTop: 20, display: "flex", textDecoration: "none", color: "#14121A" }}
    >
      {/* folder tab */}
      {post.categories.map((category,index) => {
        return (
          <span key={index} style={{

            position: "absolute", top: 0, left: `${4+index*2}`,
            padding: "3px 12px",
            backgroundColor: PALETTE[index % PALETTE.length],
            border: "2px solid #14121A",
            borderRadius: "6px 6px 0 0",
            fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 10, fontWeight: 700,
            letterSpacing: "0.12em", textTransform: "uppercase",
            transform: `rotate(${ROTS[index % ROTS.length]})`,
          }}>
            {category}
          </span>
        )
      })}


      {/* card body */}
      <div
        style={{
          backgroundColor: "#fff",
          border: "2px solid #14121A",
          borderRadius: 12,
          boxShadow: "5px 5px 0 #14121A",
          padding: "20px 20px 20px",
          display: "flex", flexDirection: "column", gap: 12, height: "100%",
        }}
      >
        {/* swatch */}
        <div className="overflow-hidden" style={{ width: "100%", height: 100, borderRadius: 8, border: "2px solid #14121A", backgroundColor: SWATCH[i] }}>
          {coverUrl && (
            <Image
              src={coverUrl}
              width={320}
              height={120}
              className="w-full h-full object-cover"
              alt={coverAlt}
              placeholder={coverLqip ? "blur" : "empty"}
              blurDataURL={coverLqip}
            />
          )}
        </div>

        <h4 style={{ fontFamily: "var(--font-archivo-black),sans-serif", fontSize: 18, lineHeight: 1.25, margin: 0 }}>
          {post.title}
        </h4>

        <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(20,18,26,0.65)", margin: 0, flex: 1 }}>
          {post.excerpt}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid rgba(20,18,26,0.1)", marginTop: "auto" }}>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 11, color: "rgba(20,18,26,0.45)" }}>
            {post.date}
          </span>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 4 }}>
            Read <ArrowUpRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  )
}
