'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform, useMotionValue, animate } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Link2,
  Check,
} from 'lucide-react';
import Newsletter from '@/components/clientComp/Newsletter';
import {type SanityPost } from '@/sanity/queries/blogqueries';
import ViewCount from '../serverComp/ViewCount';

// ─── Design tokens ────────────────────────────────────────────────────────────

const PALETTE = ['#F5E900', '#FF3B30', '#2E4BFF', '#FFB4B0', '#8FD3FF'];
const ROTS    = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-1'];

// ─── Ceiling light toggle ─────────────────────────────────────────────────────

function CeilingLightToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  // pullY tracks how far the bulb/knot has been pulled down
  const pullY = useMotionValue(0);
  // Wire bottom y2 extends as the bulb is pulled
  const wireY2 = useTransform(pullY, (y) => 66 + y);

  const handleClick = async () => {
    onToggle();
    await animate(pullY, 22, { type: 'spring', stiffness: 320, damping: 7 });
    animate(pullY, 0, { type: 'spring', stiffness: 160, damping: 14 });

  };

  const mountColor  = dark ? '#EEEBE3' : '#14121A';
  const wireColor   = dark ? '#EEEBE3' : '#14121A';
  const bulbFill    = dark ? '#FFD97D' : '#D8D4BC';
  const socketColor = dark ? '#EEEBE3' : '#14121A';

  return (
    <div
      className="fixed top-0 right-10 z-50 cursor-pointer select-none"
      onClick={handleClick}
      title={dark ? 'Turn the Lights On' : 'Let there be Darkness'}
    >
      <svg width="48" height="160" viewBox="0 0 48 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ceiling bracket — always fixed */}
        <rect x="4" y="0" width="40" height="11" rx="3" fill={mountColor} />
        <rect x="20" y="8" width="8" height="5" rx="1" fill={mountColor} />

        {/* Wire — top is anchored at ceiling (y1=13), bottom stretches with pullY */}
        <motion.line
          x1="24" y1="13" x2="24" y2={wireY2}
          stroke={wireColor} strokeWidth="2.5" strokeLinecap="round"
        />

        {/* Hanging elements only — translate down with pullY */}
        <motion.g style={{ y: pullY }}>
          {/* Pull knot */}
          <circle cx="24" cy="67" r="3.5" fill={wireColor} />

          {/* Socket */}
          <rect x="16" y="70" width="16" height="11" rx="3" fill={socketColor} />
          <rect x="18" y="80" width="12" height="4" rx="1" fill={socketColor} fillOpacity="0.6" />

          {/* Glow halo when dark */}
          {dark && (
            <ellipse cx="24" cy="104" rx="22" ry="26" fill="#FFD97D" fillOpacity="0.18" />
          )}

          {/* Bulb */}
          <ellipse cx="24" cy="100" rx="14" ry="18" fill={bulbFill} stroke={socketColor} strokeWidth="1.5" />

          {/* Filament */}
          <path
            d="M18 97 Q21 91 24 97 Q27 91 30 97"
            stroke={dark ? '#FF8C00' : wireColor}
            strokeWidth="1.3"
            fill="none"
            strokeOpacity={dark ? 1 : 0.3}
          />

          {/* Base rings */}
          <rect x="17" y="113" width="14" height="3"  rx="1" fill={socketColor} fillOpacity="0.45" />
          <rect x="18" y="117" width="12" height="3"  rx="1" fill={socketColor} fillOpacity="0.3" />
        </motion.g>
      </svg>
    </div>
  );
}

// ─── Small UI pieces ──────────────────────────────────────────────────────────

function CopyLink({ dark }: { dark: boolean }) {
  const [copied, setCopied] = useState(false);

  const border  = dark ? '#EEEBE3' : '#14121A';
  const bg      = dark ? '#1C1C1C' : '#FFFFFF';
  const hoverBg = '#F5E900';
  const text    = dark ? '#EEEBE3' : '#14121A';

  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(window.location.href); } catch {}
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="inline-flex items-center gap-2 px-4 py-2.5 border-2 rounded-full text-xs font-bold tracking-widest uppercase transition-colors hover:bg-[#F5E900]"
      style={{
        fontFamily: "'IBM Plex Mono',monospace",
        borderColor: border,
        backgroundColor: bg,
        color: text,
      }}
    >
      {copied ? <Check size={13} /> : <Link2 size={13} />}
      {copied ? 'Copied!' : 'Copy link'}
    </button>
  );
}

// ─── Content block renderer ───────────────────────────────────────────────────

function Block({
  block,
  index,
  dark,
}: {
  block: SanityPost['content'][number];
  index: number;
  dark: boolean;
}) {
  const color = PALETTE[index % PALETTE.length];
  const rot   = ROTS[index % ROTS.length];

  const fg     = dark ? '#EEEBE3' : '#14121A';
  const muted  = dark ? 'rgba(238,235,227,0.65)' : 'rgba(20,18,26,0.75)';
  const border = dark ? '#EEEBE3' : '#14121A';

  if (block.type === 'paragraph')
    return (
      <p className="text-base sm:text-lg leading-relaxed" style={{ color: muted }}>
        {block.text}
      </p>
    );

  if (block.type === 'heading')
    return (
      <h2
        id={block.id}
        className="scroll-mt-28 flex items-center gap-3 text-2xl sm:text-3xl tracking-tight pt-4"
        style={{ fontFamily: "'Archivo Black',sans-serif", color: fg }}
      >
        <span
          className="inline-block w-8 h-2.5 flex-shrink-0 border"
          style={{ backgroundColor: color, borderColor: `${border}33` }}
        />
        {block.text}
      </h2>
    );

  if (block.type === 'quote')
    return (
      <blockquote
        className={`${rot} border-2 rounded-lg p-6 sm:p-8`}
        style={{
          backgroundColor: color,
          borderColor: border,
          boxShadow: `5px 5px 0 ${border}`,
        }}
      >
        <span
          className="block text-5xl leading-none mb-2"
          style={{ fontFamily: "'Archivo Black',sans-serif", color: 'rgba(20,18,26,0.2)' }}
          aria-hidden
        >
          &ldquo;
        </span>
        <p
          className="text-lg sm:text-xl leading-snug text-[#14121A]"
          style={{ fontFamily: "'Archivo Black',sans-serif" }}
        >
          {block.text}
        </p>
        {block.cite && (
          <p
            className="text-[11px] font-bold tracking-widest uppercase mt-3 text-[#14121A]/60"
            style={{ fontFamily: "'IBM Plex Mono',monospace" }}
          >
            &mdash; {block.cite}
          </p>
        )}
      </blockquote>
    );

  if (block.type === 'image')
    return (
      <figure>
        <div
          className="rounded-lg overflow-hidden border-4 shadow-xl"
          style={{ borderColor: dark ? '#333' : '#FFFFFF' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} className="w-full h-auto object-cover" />
        </div>
        {block.caption && (
          <figcaption
            className="text-xs mt-2 text-center"
            style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
          >
            {block.caption}
          </figcaption>
        )}
      </figure>
    );

  if (block.type === 'table') {
    const rowEven = dark ? '#1C1C1C' : '#FFFDF5';
    const rowOdd  = dark ? '#222218' : '#FFF6DE';
    return (
      <figure style={{ overflowX: 'auto', transform: 'rotate(-0.5deg)' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: `2px solid ${border}`,
            boxShadow: `5px 5px 0 ${border}`,
          }}
        >
          {block.hasHeaderRow && block.rows.length > 0 && (
            <thead>
              <tr>
                {block.rows[0].cells.map((cell, ci) => (
                  <th
                    key={ci}
                    style={{
                      padding: '10px 16px',
                      border: `1px solid ${border}33`,
                      fontFamily: "'Archivo Black',sans-serif",
                      fontSize: 13,
                      textAlign: 'left',
                      backgroundColor: '#14121A',
                      color: '#FFFDF5',
                    }}
                  >
                    {cell.value}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {block.rows.slice(block.hasHeaderRow ? 1 : 0).map((row, ri) => (
              <tr key={ri}>
                {row.cells.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{
                      padding: '10px 16px',
                      border: `1px solid ${border}33`,
                      fontFamily: "'Inter',sans-serif",
                      fontSize: 14,
                      textAlign: 'left',
                      backgroundColor: ri % 2 === 0 ? rowEven : rowOdd,
                      color: fg,
                    }}
                  >
                    {cell.value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {block.caption && (
          <figcaption
            style={{
              fontFamily: "'IBM Plex Mono',monospace",
              fontSize: 11,
              color: muted,
              marginTop: 8,
              textAlign: 'center',
            }}
          >
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return null;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogArticle({ post, slug }: { post: SanityPost; slug: string }) {

  // const [dark, setDark] = useState(localStorage.getItem("theme"==="dark?true:false));
  const [dark, setDark] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const barHeight = useTransform(scaleY, [0, 1], ['0%', '100%']);

  // ── Color palette ──
  const bg       = dark ? '#111111'  : '#FFFDF5';
  const fg       = dark ? '#EEEBE3'  : '#14121A';
  const muted    = dark ? 'rgba(238,235,227,0.55)' : 'rgba(20,18,26,0.55)';
  const card     = dark ? '#1C1C1C'  : '#FFFFFF';
  const tocBg    = dark ? '#1A1A14'  : '#FFF6DE';
  const border   = dark ? '#EEEBE3'  : '#14121A';
  const shadow   = dark ? `5px 5px 0 #EEEBE3` : `5px 5px 0 #14121A`;
  const divider  = dark ? 'rgba(238,235,227,0.12)' : 'rgba(20,18,26,0.10)';

  // ── 404 state ──
  if (!post) {
    return (
      <div
        className="w-full min-h-[70vh] flex items-center justify-center px-6"
        style={{ fontFamily: "'Inter',sans-serif", backgroundColor: bg, color: fg }}
      >
        <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <div className="text-center space-y-6 max-w-md">
          <span
            className="inline-block px-4 py-1.5 border-2 rounded-full text-[11px] font-bold tracking-widest uppercase -rotate-2"
            style={{ fontFamily: "'IBM Plex Mono',monospace", borderColor: border, backgroundColor: '#FF3B30', color: '#FFFFFF' }}
          >
            404 · Draft not found
          </span>
          <h1 className="text-3xl sm:text-4xl tracking-tight" style={{ fontFamily: "'Archivo Black',sans-serif" }}>
            This post got lost in the edit.
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: muted }}>
            The link might be old, mistyped, or the piece hasn&apos;t been published yet.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase rounded-full transition-colors"
            style={{ backgroundColor: fg, color: bg }}
          >
            <ArrowLeft size={14} /> Back to the blog
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = `https://www.anshuanand.in/${post.slug}/`;

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* ── Ceiling light toggle ── */}
      <CeilingLightToggle dark={dark} onToggle={() => setDark((d) => !d)} />

      {/* ── Scroll progress rope ── */}
      <div className="hidden md:block fixed top-4 left-4 bottom-6 w-3 z-50 pointer-events-none">
        <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <pattern id="rope-pattern" width="8" height="10" patternUnits="userSpaceOnUse">
                <rect width="100%" height="100%" className="fill-slate-200 dark:fill-slate-800" />
                <path d="M -2 0 L 10 6 M -2 5 L 10 11" className="stroke-slate-300 dark:stroke-slate-900" strokeWidth="2" />
                <path d="M -2 2 L 10 8 M -2 7 L 10 13" className="stroke-white dark:stroke-slate-700" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#rope-pattern)" />
          </svg>
        </div>
        <motion.div
          className="absolute top-0 w-full rounded-full bg-gradient-to-b from-blue-600 via-purple-600 to-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)] origin-top"
          style={{ height: barHeight }}
        >
          <div className="absolute bottom-[-3rem] left-1/2 -translate-x-1/2 w-[3rem] h-[3rem] z-10 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="drop-shadow-[0_0_15px_rgba(255,100,0,0.7)]"
            >
              <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M50 0C30 30 10 70 10 100C10 130 50 130 90 100C90 70 70 30 50 0Z" fill="#FF4500" />
                <path d="M50 30C35 50 20 80 20 100C20 120 50 120 80 100C80 80 65 50 50 30Z" fill="#FF8C00" />
                <path d="M50 60C45 70 35 90 35 100C35 110 50 110 65 100C65 90 55 70 50 60Z" fill="#FFD700" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── Main page ── */}
      <motion.div
        className="w-full overflow-x-clip"
        animate={{ backgroundColor: bg, color: fg }}
        transition={{ duration: 0.35 }}
        style={{ fontFamily: "'Inter',sans-serif" }}
      >
        <ViewCount slug={slug} />

        {/* ── Back nav ── */}
        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-4">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors"
            style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
          >
            <ArrowLeft size={14} /> Back to blog
          </Link>
        </div>

        {/* ── Header ── */}
        <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 pb-10">
          <div className="flex flex-wrap gap-2.5 mb-6">
            {post.categories.map((cat, i) => (
              <span
                key={cat}
                className={`px-3 py-1 border-2 rounded-full text-[11px] font-bold tracking-widest uppercase ${i % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
                style={{
                  backgroundColor: PALETTE[i % PALETTE.length],
                  fontFamily: "'IBM Plex Mono',monospace",
                  borderColor: border,
                  color: '#14121A',
                }}
              >
                {cat}
              </span>
            ))}
          </div>

          <h1
            className="text-3xl sm:text-5xl md:text-[3.4rem] leading-[1.05] tracking-tight"
            style={{ fontFamily: "'Archivo Black',sans-serif", color: fg }}
          >
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-7">
            <div className="flex items-center gap-2.5 ">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-9 h-9 scale-100 -rotate-4 object-cover"
                style={{ borderColor: border }}
              />
              <span className="text-sm font-semibold" style={{ color: fg }}>{post.author.name}</span>
            </div>
            <span
              className="inline-flex items-center gap-1.5 text-xs"
              style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
            >
              <Calendar size={13} /> {post.date}
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-xs"
              style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
            >
              <Clock size={13} /> {post.readTime}
            </span>
          </div>
        </header>

        {/* ── Cover image ── */}
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 relative mb-16">
          <div
            className="rounded-lg overflow-hidden border-4 shadow-2xl -rotate-1"
            style={{ borderColor: dark ? '#333' : '#FFFFFF' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverImage} alt={post.title} className="w-full h-64 sm:h-96 object-cover" />
          </div>
          <span className="absolute -top-3 left-14 w-16 h-7 bg-[#8FD3FF]/80 rotate-[-5deg] block pointer-events-none" />
          <span className="absolute -bottom-3 right-14 w-16 h-7 bg-[#F5E900]/80 rotate-[4deg] block pointer-events-none" />
        </div>

        {/* ── Body + sidebar ── */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-14 items-start pb-10">

          {/* Article */}
          <article className="max-w-2xl mx-auto lg:mx-0 space-y-8">
            {post.content.map((block, i) => (
              <Block key={i} block={block} index={i} dark={dark} />
            ))}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-6" style={{ borderTop: `2px solid ${divider}` }}>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wide"
                  style={{
                    fontFamily: "'IBM Plex Mono',monospace",
                    borderColor: `${border}33`,
                    color: muted,
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Share row */}
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="text-[11px] font-bold tracking-widest uppercase"
                style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
              >
                Share
              </span>
              <CopyLink dark={dark} />
              {[
                { label: '𝕏', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
                { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 border-2 rounded-full text-xs font-bold tracking-widest uppercase transition-colors hover:bg-[#F5E900]"
                  style={{
                    fontFamily: "'IBM Plex Mono',monospace",
                    borderColor: border,
                    backgroundColor: card,
                    color: fg,
                  }}
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Author bio card */}
            <div
              className="relative border-2 rounded-lg p-6 sm:p-7 -rotate-[0.5deg] flex items-start gap-4"
              style={{
                backgroundColor: card,
                borderColor: border,
                boxShadow: shadow,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-14 h-14 rounded-full object-cover border-2 flex-shrink-0"
                style={{ borderColor: border }}
              />
              <div>
                <p
                  className="text-[10px] font-bold tracking-widest uppercase mb-1"
                  style={{ fontFamily: "'IBM Plex Mono',monospace", color: '#FF3B30' }}
                >
                  Written by
                </p>
                <p className="text-base font-bold mb-1.5" style={{ color: fg }}>{post.author.name}</p>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>{post.author.bio}</p>
              </div>
            </div>
          </article>

          {/* TOC sidebar */}
          <motion.aside
            className="hidden lg:block sticky top-10"
            initial={{ x: 500, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <nav
              className="border-2 rounded-lg p-6 -rotate-1"
              style={{
                backgroundColor: tocBg,
                borderColor: border,
                boxShadow: `4px 4px 0 ${border}`,
              }}
              aria-label="Table of contents"
            >
              <p
                className="text-[10px] font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "'IBM Plex Mono',monospace", color: muted }}
              >
                On this page
              </p>
              <ul className="space-y-3">
                {post.toc.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-start gap-2.5 text-sm leading-snug transition-colors"
                      style={{ color: muted }}
                    >
                      <span
                        className="w-2.5 h-2.5 mt-1.5 rounded-full flex-shrink-0 border"
                        style={{ backgroundColor: PALETTE[i % PALETTE.length], borderColor: `${border}55` }}
                      />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.aside>
        </div>

        {/* ── Newsletter ── */}
        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-20">
          <Newsletter />
        </section>
      </motion.div>
    </>
  );
}
