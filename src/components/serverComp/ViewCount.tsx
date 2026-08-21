'use client';

import { useEffect, useRef, useState } from 'react';
import { incrementViews } from '@/app/actions/action.viewCount';

interface ViewCountProps {
  slug: string;
}

export default function ViewCount({ slug }: ViewCountProps) {
  // 1. Initial null state avoids showing "0" while fetching
  const [views, setViews] = useState<number | null>(null);


  // 2. Guard against React 18 Strict Mode double-invocations
  const hasIncremented = useRef(false);


  useEffect(() => {
    // Don't run if slug isn't ready yet!
    if (!slug || hasIncremented.current) return;
    hasIncremented.current = true;

    // console.log("Calling incrementViews with slug:", slug);

    incrementViews(slug)
      .then((newCount) => {
        // console.log("Received newCount from server:", newCount);
        if (typeof newCount === 'number') {
          setViews(newCount);
        } else {
          console.warn("newCount is not a number:", newCount);
        }
      })
      .catch((err) => {
        console.error("Error calling incrementViews:", err);
      });
  }, [slug]);

  // console.log(views)

  // Render nothing until the count is resolved (prevents layout shift)
  if (views === null) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 12,
        right: 12,
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "5px 12px 5px 8px",
        backgroundColor: "#F5E900",
        border: "2px solid #14121A",
        borderRadius: 999,
        boxShadow: "3px 3px 0 #14121A",
        transform: "rotate(-1.5deg)",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#14121A",
        whiteSpace: "nowrap",
        zIndex: 10,
      }}
    >
      {/* Inline SVG Eye Icon */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#14121A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>

      {/* Number formatted with commas (e.g., 1,234) */}
      {views}
    </div>
  );
}
