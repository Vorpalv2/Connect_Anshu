'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import { incrementViews } from '@/app/actions/action.viewCount';

interface ViewCountProps {
  slug: string;
  dark?: boolean;
}

export default function ViewCount({ slug, dark = false }: ViewCountProps) {
  const [views, setViews] = useState<number | null>(null);
  const hasIncremented = useRef(false);

  useEffect(() => {
    if (!slug || hasIncremented.current) return;
    hasIncremented.current = true;

    incrementViews(slug)
      .then((newCount) => {
        if (typeof newCount === 'number') {
          setViews(newCount);
        }
      })
      .catch((err) => {
        console.error('Error calling incrementViews:', err);
      });
  }, [slug]);

  if (views === null) return null;

  const border = dark ? '#EEEBE3' : '#14121A';
  const bg = dark ? '#1C1C1C' : '#FFFDF5';
  const fg = dark ? '#EEEBE3' : '#14121A';

  return (
    <div
      aria-label={`${views.toLocaleString()} ${views === 1 ? 'read' : 'reads'}`}
      className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border-2 text-[11px] font-bold tracking-[0.12em] uppercase select-none transition-colors duration-200"
      style={{
        fontFamily: 'var(--font-ibm-plex-mono), monospace',
        backgroundColor: bg,
        borderColor: border,
        color: fg,
        boxShadow: `3px 3px 0 ${border}`,
      }}
    >
      <span className="w-5 h-5 rounded-full flex items-center justify-center bg-[#F5E900] text-[#14121A] border border-[#14121A] shrink-0">
        <Eye size={11} strokeWidth={2.5} />
      </span>
      <span>{views.toLocaleString()}</span>
      <span className="opacity-55">{views === 1 ? 'read' : 'reads'}</span>
    </div>
  );
}
