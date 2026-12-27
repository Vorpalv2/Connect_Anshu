
'use client';

import React, { useId, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  PenTool,
  TrendingUp,
  Pin,
} from 'lucide-react';

const NAV_HEIGHT = 72;
const PEEK_STEP = 28;

const SECTION_TABS = [
  { id: 'intro', num: '01', label: 'Intro', dot: '#F5E900', dark: false },
  { id: 'why-me', num: '02', label: 'Why Me', dot: '#FF3B30', dark: false },
  { id: 'philosophy', num: '03', label: 'Philosophy', dot: '#F5E900', dark: true },
  { id: 'services', num: '04', label: 'Services', dot: '#2E4BFF', dark: false },
  { id: 'brand-goals', num: '05', label: 'Brand Goals', dot: '#F5E900', dark: true },
  { id: 'about-anshu', num: '06', label: 'About Anshu', dot: '#8FD3FF', dark: false },
] as const;

function FolderTab({
  num,
  label,
  dot,
  dark = false,
  onClick,
}: {
  num: string;
  label: string;
  dot: string;
  dark?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open section ${num}: ${label}`}
      className={`absolute top-0 right-4 sm:right-8 h-[28px] inline-flex items-center gap-2 px-2.5 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase cursor-pointer transition-all hover:opacity-100 ${
        dark
          ? 'text-white/85 hover:text-[#F5E900]'
          : 'text-[#14121A]/70 hover:text-[#14121A]'
      }`}
      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
    >
      <span
        className="w-2 h-2 rounded-full border shrink-0"
        style={{
          backgroundColor: dot,
          borderColor: dark ? 'rgba(255,255,255,0.6)' : '#14121A',
        }}
      />
      {/*<span>{num}</span>*/}
      {/*<span className="opacity-45">·</span>*/}
      <span>{label}</span>
    </button>
  );
}

function CircularCtaButton({
  href,
  label,
  ringText,
  external = false,
}: {
  href: string;
  label: string;
  ringText: string;
  external?: boolean;
}) {
  const pathId = useId();
  const content = (
    <>
      <svg
        viewBox="0 0 120 120"
        className="cta-ring w-full h-full p-1"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.4"
          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
        >
          <textPath href={`#${pathId}`} startOffset="0%" textLength="264">
            {ringText}
          </textPath>
        </text>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="w-11 h-11 rounded-full bg-[#F5E900] text-[#14121A] border-2 border-[#14121A] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <ArrowUpRight
            size={18}
            strokeWidth={2.5}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </span>
    </>
  );

  const className =
    "cta-circle-btn group relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#14121A] text-[#FFFDF5] border-2 border-[#14121A] shadow-[4px_4px_0_#F5E900] hover:bg-[#2E4BFF] hover:-translate-y-1 hover:shadow-[6px_6px_0_#14121A] transition-all duration-300 shrink-0";

  if (external) {
    return (
      <a href={href} aria-label={label} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={label} className={className}>
      {content}
    </Link>
  );
}

/** Highlighter-marker style span — mimics a real highlighter swipe behind text */
const Mark: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = '#F5E900',
}) => (
  <span
    className="px-1"
    style={{
      backgroundImage: `linear-gradient(120deg, ${color} 0%, ${color} 100%)`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: '100% 42%',
      backgroundPosition: '0 88%',
    }}
  >
    {children}
  </span>
);

/** Editor's red-pen correction — the crossed-out draft next to the fix */
const Edit: React.FC<{ before: string; after: string }> = ({ before, after }) => (
  <span className="inline-flex flex-wrap items-baseline gap-x-3 align-baseline">
    <span className="line-through decoration-[#FF3B30] decoration-[4px] text-[#14121A]/35">
      {before}
    </span>
    <span
      className="not-italic"
      style={{ fontFamily: "var(--font-caveat), cursive" }}
    >
      <span className="text-[#FF3B30] text-2xl sm:text-3xl mr-1">↝</span>
    </span>
    <Mark color="#F5E900">{after}</Mark>
  </span>
);

const STATS: { stat: string; label: string; color: string; rotate: string }[] = [
  { stat: '50+', label: 'Brands transformed', color: '#F5E900', rotate: '-rotate-3' },
  { stat: '10M+', label: 'Words crafted', color: '#FFFDF5', rotate: 'rotate-2' },
  { stat: '3.5x', label: 'Avg. conversion lift', color: '#8FD3FF', rotate: '-rotate-2' },
  { stat: '100%', label: 'Tailored strategy', color: '#FFB4B0', rotate: 'rotate-3' },
];

const SERVICES = [
  {
    icon: Target,
    tab: 'Strategy',
    tabColor: '#F5E900',
    title: 'Content strategy development',
    copy: "Building a roadmap for your brand's growth through targeted content that drives organic traffic, builds authority, and converts leads.",
  },
  {
    icon: PenTool,
    tab: 'Copy',
    tabColor: '#FF3B30',
    title: 'High-converting copywriting',
    copy: 'From landing pages to email sequences, I craft persuasive copy that connects emotionally and prompts your audience to act.',
  },
  {
    icon: TrendingUp,
    tab: 'Growth',
    tabColor: '#2E4BFF',
    title: 'Content marketing solutions',
    copy: "End-to-end content creation and optimization tailored to amplify your brand's reach across all digital platforms.",
  },
];

export const AboutMe: React.FC = () => {
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToSection = (index: number) => {
    const sentinel = sentinelRefs.current[index];
    if (!sentinel) return;
    const targetY =
      sentinel.getBoundingClientRect().top +
      window.scrollY -
      (NAV_HEIGHT + index * PEEK_STEP);
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  return (
    <>
      <div
        className="w-full bg-[#FFFDF5] text-[#14121A] selection:bg-[#F5E900] selection:text-[#14121A] overflow-x-clip"
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <style>{`
          @keyframes cta-ring-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .cta-ring {
            animation: cta-ring-spin 14s linear infinite;
            transform-origin: center;
          }
          .cta-circle-btn:hover .cta-ring {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .cta-ring {
              animation: none;
            }
          }
        `}</style>
        {/* ================= 1. HERO ================= */}
        <div ref={(el) => { sentinelRefs.current[0] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[0].id}
          className="sticky z-10 w-full bg-[#FFFDF5] flex flex-col justify-center"
          style={{
            top: NAV_HEIGHT,
            minHeight: `calc(100svh - ${NAV_HEIGHT}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[0]} onClick={() => scrollToSection(0)} />
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-14 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 border-2 border-[#14121A] rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase mb-6 bg-white"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                Draft No. 001 &middot; Content Strategy &amp; Copywriting
              </div>

              <h1
                className="text-4xl sm:text-6xl md:text-[5.2rem] leading-[1.02] tracking-tight"
                style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
              >
                Content that{' '}
                <span className="block sm:inline">
                  <Edit before="sounds nice" after="actually converts" />
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#14121A]/65 max-w-xl leading-relaxed pt-6">
                Whether you need high-converting copy, an engaging content strategy, or brand
                storytelling that connects &mdash; I help your business stand out in a noisy world.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-8">
                <CircularCtaButton
                  href="https://wa.me/9953128488?text=Hello%20there!%20I'd%20like%20more%20info."
                  label="Get in touch"
                  ringText={"GET IN TOUCH • GET IN TOUCH •\u00A0"}
                  external
                />
                <button
                  type="button"
                  onClick={() => scrollToSection(3)}
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-4 text-[#14121A] text-xs font-bold tracking-[0.2em] uppercase cursor-pointer"
                >
                  <Mark color="#8FD3FF">Explore services</Mark>
                </button>
              </div>
            </div>

            {/* Collage column (hidden on mobile so hero fits cleanly above stacked cards) */}
            <div className="hidden lg:block lg:col-span-4 relative h-[420px]">
              <div className="absolute top-0 right-2 w-[70%] aspect-[4/5] rotate-3 rounded-lg overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="/ProfileImage1.jpg"
                  alt="Anshu Anand"
                  className="w-full h-full object-cover"
                />
                <span className="absolute -top-3 left-8 w-14 h-6 bg-[#F5E900]/80 rotate-[-6deg] block" />
              </div>

              <div className="absolute bottom-2 left-0 w-[62%] bg-[#FF3B30] text-white p-4 rounded-lg shadow-lg -rotate-3 border-2 border-[#14121A]">
                <p
                  className="text-[10px] font-bold tracking-widest uppercase opacity-80"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  Editor&apos;s note
                </p>
                <p className="text-sm font-semibold mt-1 leading-snug">
                  Storytelling + behavioral strategy drives revenue.
                </p>
              </div>

              <div className="absolute top-6 left-0 w-11 h-11 rounded-full bg-[#2E4BFF] text-white flex items-center justify-center rotate-6 border-2 border-[#14121A]">
                <Pin size={18} />
              </div>
            </div>
          </div>

          {/* Scattered stats */}
          <div className="relative flex flex-wrap justify-center gap-5 sm:gap-8 mt-12 sm:mt-16 px-2">
            {STATS.map(({ stat, label, color, rotate }) => (
              <div
                key={label}
                className={`relative ${rotate} border-2 border-[#14121A] rounded-md px-6 py-5 shadow-[4px_4px_0_#14121A] hover:-translate-y-1 hover:shadow-[6px_6px_0_#14121A] transition-transform duration-200`}
                style={{ backgroundColor: color }}
              >
                <p
                  className="text-2xl sm:text-3xl leading-none"
                  style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
                >
                  {stat}
                </p>
                <p
                  className="text-[10px] font-semibold tracking-widest uppercase mt-2 text-[#14121A]/70"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* ================= 2. VALUE PROP & IMAGE ================= */}
        <div ref={(el) => { sentinelRefs.current[1] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[1].id}
          className="sticky z-20 w-full bg-[#FFF6DE] rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-10px_28px_rgba(20,18,26,0.12)] flex flex-col justify-center"
          style={{
            top: NAV_HEIGHT + PEEK_STEP,
            minHeight: `calc(100svh - ${NAV_HEIGHT + PEEK_STEP}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[1]} onClick={() => scrollToSection(1)} />
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-14 sm:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
              <div className="lg:col-span-5 relative">
                <div className="aspect-[4/5] w-full rounded-lg overflow-hidden border-4 border-white shadow-xl rotate-[-1.5deg]">
                  <img
                    src="/ProfileImage2.jpg"
                    alt="Anshu Anand at work"
                    className="w-full h-full object-cover"
                    style={{ filter: 'saturate(1.05)' }}
                  />
                </div>
                <span className="absolute -top-4 left-10 w-16 h-7 bg-[#8FD3FF]/80 rotate-[-4deg] block" />
                <span className="absolute -bottom-4 right-10 w-16 h-7 bg-[#F5E900]/80 rotate-[5deg] block" />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <span
                  className="text-xs font-bold tracking-[0.25em] uppercase text-[#FF3B30]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  Why choose me
                </span>
                <h2
                  className="text-3xl sm:text-5xl leading-tight tracking-tight"
                  style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
                >
                  Designed to make you{' '}
                  <Mark color="#F5E900">stand out</Mark> from the crowd
                </h2>
                <p className="text-base text-[#14121A]/65 leading-relaxed max-w-xl">
                  Great content isn&apos;t just about pretty words &mdash; it&apos;s about
                  strategy, psychology, and storytelling that drives action. I help brands build
                  trust, connect deeply with their audience, and convert readers into loyal
                  advocates.
                </p>

                <ul className="space-y-4 pt-2">
                  {[
                    ['#F5E900', 'Data-backed copy optimized for audience conversion'],
                    ['#8FD3FF', 'SEO strategies that rank on Google search'],
                    ['#FFB4B0', 'Unique brand positioning tailored to your niche'],
                  ].map(([color, item]) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-[#14121A]/85">
                      <span
                        className="w-4 h-4 rounded-sm border-2 border-[#14121A] flex-shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.2em] uppercase border-b-2 border-[#14121A] pb-1 hover:text-[#2E4BFF] hover:border-[#2E4BFF] transition-colors"
                  >
                    Discover my work <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. STATEMENT BANNER ================= */}
        <div ref={(el) => { sentinelRefs.current[2] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[2].id}
          className="sticky z-30 w-full bg-[#2E4BFF] text-white rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-10px_28px_rgba(20,18,26,0.18)] flex flex-col justify-center px-6 pt-14 pb-12 overflow-hidden"
          style={{
            top: NAV_HEIGHT + PEEK_STEP * 2,
            minHeight: `calc(100svh - ${NAV_HEIGHT + PEEK_STEP * 2}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[2]} onClick={() => scrollToSection(2)} />
          <span
            aria-hidden
            className="absolute -bottom-16 -left-10 text-[220px] sm:text-[300px] leading-none text-white/[0.08] select-none"
            style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
          >
            &ldquo;
          </span>
          <div className="relative max-w-3xl mx-auto text-center space-y-6">
            <blockquote
              className="text-2xl sm:text-4xl leading-snug"
              style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
            >
              Great content doesn&apos;t just inform &mdash; it{' '}
              <Mark color="#F5E900">transforms</Mark>. I aim to create content that leaves a
              mark and drives meaningful change.
            </blockquote>
            <p
              className="text-xs font-bold tracking-[0.3em] uppercase pt-2 text-white/70"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              &mdash; Anshu Anand
            </p>
          </div>
        </section>

        {/* ================= 4. SERVICES ================= */}
        <div ref={(el) => { sentinelRefs.current[3] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[3].id}
          className="sticky z-40 w-full bg-[#FFFDF5] rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-10px_28px_rgba(20,18,26,0.14)] flex flex-col justify-center"
          style={{
            top: NAV_HEIGHT + PEEK_STEP * 3,
            minHeight: `calc(100svh - ${NAV_HEIGHT + PEEK_STEP * 3}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[3]} onClick={() => scrollToSection(3)} />
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-14 sm:pb-14">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span
              className="text-xs font-bold tracking-[0.25em] uppercase text-[#FF3B30]"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              Services &amp; capabilities
            </span>
            <h2
              className="text-3xl sm:text-5xl tracking-tight mt-3"
              style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
            >
              How can I help?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-x-8 sm:gap-y-14 pt-4">
            {SERVICES.map(({ icon: Icon, tab, tabColor, title, copy }, i) => (
              <div key={title} className="relative pt-5">
                <span
                  className={`absolute -top-0 left-6 px-4 py-1.5 border-2 border-[#14121A] rounded-t-md text-[10px] font-bold tracking-widest uppercase ${
                    i % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[2deg]'
                  }`}
                  style={{ backgroundColor: tabColor, fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  {tab}
                </span>
                <div className="group h-full p-8 pt-10 rounded-lg bg-white border-2 border-[#14121A] shadow-[5px_5px_0_#14121A] hover:shadow-[8px_8px_0_#14121A] hover:-translate-y-1 transition-all duration-200 flex flex-col gap-5">
                  <div
                    className="w-12 h-12 rounded-md border-2 border-[#14121A] flex items-center justify-center"
                    style={{ backgroundColor: tabColor }}
                  >
                    <Icon size={22} className="text-[#14121A]" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                  <p className="text-sm text-[#14121A]/65 leading-relaxed">{copy}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* ================= 5. BRAND GOALS SPLIT ================= */}
        <div ref={(el) => { sentinelRefs.current[4] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[4].id}
          className="sticky z-50 w-full bg-[#FF3B30] text-white rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-10px_28px_rgba(20,18,26,0.18)] flex flex-col justify-center"
          style={{
            top: NAV_HEIGHT + PEEK_STEP * 4,
            minHeight: `calc(100svh - ${NAV_HEIGHT + PEEK_STEP * 4}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[4]} onClick={() => scrollToSection(4)} />
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-14 sm:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span
                  className="text-xs font-bold tracking-[0.25em] uppercase text-[#14121A]/75"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  Elevate your brand goals
                </span>
                <h2
                  className="text-3xl sm:text-5xl leading-tight tracking-tight"
                  style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
                >
                  Your brand deserves to be the next big thing&hellip;
                </h2>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                  Your story deserves to be told in a way that captures immediate attention and
                  inspires lasting loyalty. Let&apos;s collaborate to build a content system that
                  scales your business.
                </p>
                <div className="pt-2">
                  <CircularCtaButton
                    href="/contact"
                    label="Work with me"
                    ringText={"WORK WITH ME • WORK WITH ME •\u00A0"}
                  />
                </div>
              </div>

              <div className="aspect-video lg:aspect-square w-full max-w-md lg:max-w-none mx-auto rounded-lg overflow-hidden relative border-2 border-[#14121A] shadow-[8px_8px_0_#14121A] rotate-1">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                  alt="Brand architecture"
                  className="w-full h-full object-cover"
                  style={{ filter: 'sepia(0.15) saturate(1.4) hue-rotate(-10deg)' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================= 6. ABOUT ANSHU ANAND ================= */}
        <div ref={(el) => { sentinelRefs.current[5] = el; }} className="h-0" />
        <section
          id={SECTION_TABS[5].id}
          className="sticky z-[60] w-full bg-[#FFF6DE] rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-10px_28px_rgba(20,18,26,0.14)] flex flex-col justify-center"
          style={{
            top: NAV_HEIGHT + PEEK_STEP * 5,
            minHeight: `calc(100svh - ${NAV_HEIGHT + PEEK_STEP * 5}px)`,
          }}
        >
          <FolderTab {...SECTION_TABS[5]} onClick={() => scrollToSection(5)} />
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-14 sm:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1 relative">
                <div className="aspect-[4/5] w-full rounded-lg overflow-hidden border-4 border-white shadow-xl rotate-2">
                  <img
                    src="/ProfileImage2.jpg"
                    alt="Anshu Anand Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -top-4 right-8 w-16 h-7 bg-[#2E4BFF]/80 rotate-[4deg] block" />
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <span
                  className="text-xs font-bold tracking-[0.25em] uppercase text-[#FF3B30]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  Meet the strategist
                </span>
                <h2
                  className="text-3xl sm:text-5xl leading-tight tracking-tight"
                  style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
                >
                  I&apos;m Anshu Anand, your brand&apos;s{' '}
                  <Mark color="#8FD3FF">new secret weapon</Mark>
                </h2>
                <p className="text-base text-[#14121A]/65 leading-relaxed">
                  As a passionate content strategist and copywriter, I specialize in helping
                  businesses cut through digital noise. My approach combines creative
                  storytelling with behavioral research to deliver content that isn&apos;t just
                  readable, but profitable.
                </p>
                <p className="text-base text-[#14121A]/65 leading-relaxed">
                  When I&apos;m not writing high-converting campaigns, you can find me exploring
                  coffee spots, researching emerging marketing tech, or capturing street
                  photography.
                </p>
                <div className="pt-2">
                  <CircularCtaButton
                    href="/contact"
                    label="Work with me"
                    ringText={"WORK WITH ME • WORK WITH ME •\u00A0"}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 7. NEWSLETTER ================= */}

      </div>
    </>
  );
};

export default AboutMe;

// 'use client'
// import React, { useState } from 'react';
// import {
//   ArrowRight,
//   Sparkles,
//   Target,
//   PenTool,
//   TrendingUp,
//   CheckCircle2,
//   Mail,
//   Quote
// } from 'lucide-react';

// export const AboutMe: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [subscribed, setSubscribed] = useState(false);

//   const handleNewsletterSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setEmail('');
//     }
//   };

//   return (
//     <>
//       {/* Script font for signature accents */}
//       <link
//         href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap"
//         rel="stylesheet"
//       />

//       <div className="w-full bg-white text-gray-900 font-sans selection:bg-black selection:text-white pb-20">

//         {/* ================= 1. HERO SECTION ================= */}
//         <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 pb-16">
//           <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">

//             {/* Pill Badge */}
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-black text-xs font-semibold tracking-wider uppercase">
//               <Sparkles size={14} className="text-black" />
//               Content Strategy & Copywriting
//             </div>

//             {/* Headline */}
//             <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-black leading-[1.08]">
//               Helping Brands Create Content That <span className="underline decoration-2 underline-offset-8 decoration-gray-300">Actually Makes</span> An Impact
//             </h1>

//             {/* Subtitle */}
//             <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed pt-2">
//               Whether you need high-converting copy, an engaging content strategy, or brand storytelling that connects, I help your business stand out in a noisy world.
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
//               <a
//                 href="#contact"
//                 className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl"
//               >
//                 GET IN TOUCH <ArrowRight size={16} />
//               </a>
//               <a
//                 href="#services"
//                 className="inline-flex items-center justify-center px-8 py-4 border border-black text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
//               >
//                 EXPLORE SERVICES
//               </a>
//             </div>

//           </div>

//           {/* Impact Stats Banner */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 p-6 sm:p-8 bg-gray-50 border border-gray-100 rounded-2xl">
//             <div className="text-center p-2">
//               <p className="text-3xl sm:text-4xl font-extrabold text-black">50+</p>
//               <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mt-1">Brands Transformed</p>
//             </div>
//             <div className="text-center p-2 border-l border-gray-200">
//               <p className="text-3xl sm:text-4xl font-extrabold text-black">10M+</p>
//               <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mt-1">Words Crafted</p>
//             </div>
//             <div className="text-center p-2 border-l border-gray-200">
//               <p className="text-3xl sm:text-4xl font-extrabold text-black">3.5x</p>
//               <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mt-1">Avg. Conversion Lift</p>
//             </div>
//             <div className="text-center p-2 border-l border-gray-200">
//               <p className="text-3xl sm:text-4xl font-extrabold text-black">100%</p>
//               <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mt-1">Tailored Strategy</p>
//             </div>
//           </div>
//         </section>


//         {/* ================= 2. VALUE PROP & IMAGE ================= */}
//         <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-16">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

//             {/* Visual Column with Offset Card Design */}
//             <div className="lg:col-span-5 relative group">
//               <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-100 shadow-md">
//                 <img
//                   src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
//                   alt="Anshu Anand"
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//               </div>

//               {/* Floating Highlight Card */}
//               <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-black text-white p-6 rounded-xl shadow-2xl max-w-[240px] hidden sm:block">
//                 <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">PHILOSOPHY</p>
//                 <p className="text-sm font-semibold mt-1">"Storytelling combined with behavioral strategy drives revenue."</p>
//               </div>
//             </div>

//             {/* Text Column */}
//             <div className="lg:col-span-7 space-y-6 lg:pl-6">
//               <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">
//                 WHY CHOOSE ME
//               </span>
//               <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
//                 DESIGNED TO MAKE YOU Stand Out From The Crowd
//               </h2>
//               <p className="text-base text-gray-600 leading-relaxed">
//                 Great content isn't just about pretty words—it's about strategy, psychology, and storytelling that drives action. I help brands build trust, connect deeply with their audience, and convert readers into loyal advocates.
//               </p>

//               <ul className="space-y-3 pt-2">
//                 <li className="flex items-center gap-3 text-sm font-medium text-gray-800">
//                   <CheckCircle2 size={18} className="text-black flex-shrink-0" />
//                   <span>Data-backed copy optimized for audience conversion</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-sm font-medium text-gray-800">
//                   <CheckCircle2 size={18} className="text-black flex-shrink-0" />
//                   <span>SEO strategies that rank on Google search</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-sm font-medium text-gray-800">
//                   <CheckCircle2 size={18} className="text-black flex-shrink-0" />
//                   <span>Unique brand positioning tailored to your niche</span>
//                 </li>
//               </ul>

//               <div className="pt-4">
//                 <a
//                   href="#work"
//                   className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.2em] text-black uppercase border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
//                 >
//                   DISCOVER MY WORK <ArrowRight size={14} />
//                 </a>
//               </div>
//             </div>

//           </div>
//         </section>


//         {/* ================= 3. DARK STATEMENT BANNER ================= */}
//         <section className="w-full bg-black text-white py-20 px-6 my-12">
//           <div className="max-w-4xl mx-auto text-center space-y-4">
//             <Quote size={40} className="mx-auto text-gray-600 mb-2" />
//             <blockquote
//               className="text-3xl sm:text-5xl text-gray-100 leading-snug font-normal"
//               style={{ fontFamily: "var(--font-caveat), cursive" }}
//             >
//               "Great content doesn't just inform, it transforms. I aim to create content that leaves a mark and drives meaningful change."
//             </blockquote>
//             <p className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase pt-4">
//               — ANSHU ANAND
//             </p>
//           </div>
//         </section>


//         {/* ================= 4. BENTO GRID SERVICES ================= */}
//         <section id="services" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-16">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">
//               SERVICES & CAPABILITIES
//             </span>
//             <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black mt-2">
//               HOW CAN I HELP?
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//             {/* Card 1 */}
//             <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-sm hover:shadow-xl">
//               <div className="space-y-6">
//                 <div className="w-12 h-12 rounded-xl bg-black text-white group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors">
//                   <Target size={22} />
//                 </div>
//                 <span className="text-2xl font-black text-gray-300 group-hover:text-gray-700 block">01</span>
//                 <h3 className="text-xl font-bold tracking-tight uppercase">
//                   Content Strategy Development
//                 </h3>
//                 <p className="text-sm text-gray-600 group-hover:text-gray-300 leading-relaxed">
//                   Building a roadmap for your brand's growth through targeted content that drives organic traffic, builds authority, and converts leads.
//                 </p>
//               </div>
//             </div>

//             {/* Card 2 */}
//             <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-sm hover:shadow-xl">
//               <div className="space-y-6">
//                 <div className="w-12 h-12 rounded-xl bg-black text-white group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors">
//                   <PenTool size={22} />
//                 </div>
//                 <span className="text-2xl font-black text-gray-300 group-hover:text-gray-700 block">02</span>
//                 <h3 className="text-xl font-bold tracking-tight uppercase">
//                   High-Converting Copywriting
//                 </h3>
//                 <p className="text-sm text-gray-600 group-hover:text-gray-300 leading-relaxed">
//                   From landing pages to email sequences, I craft persuasive copy that connects emotionally and prompts your audience to act.
//                 </p>
//               </div>
//             </div>

//             {/* Card 3 */}
//             <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-sm hover:shadow-xl">
//               <div className="space-y-6">
//                 <div className="w-12 h-12 rounded-xl bg-black text-white group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors">
//                   <TrendingUp size={22} />
//                 </div>
//                 <span className="text-2xl font-black text-gray-300 group-hover:text-gray-700 block">03</span>
//                 <h3 className="text-xl font-bold tracking-tight uppercase">
//                   Content Marketing Solutions
//                 </h3>
//                 <p className="text-sm text-gray-600 group-hover:text-gray-300 leading-relaxed">
//                   End-to-end content creation and optimization tailored to amplify your brand's reach across all digital platforms.
//                 </p>
//               </div>
//             </div>

//           </div>
//         </section>


//         {/* ================= 5. BRAND GOALS SPLIT CARD ================= */}
//         <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12">
//           <div className="bg-black text-white rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden relative">

//             <div className="space-y-6 z-10">
//               <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">
//                 ELEVATE YOUR BRAND GOALS
//               </span>
//               <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
//                 Your brand deserves to be the next big thing...
//               </h2>
//               <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
//                 Your story deserves to be told in a way that captures immediate attention and inspires lasting loyalty. Let's collaborate to build a content system that scales your business.
//               </p>
//               <div>
//                 <a
//                   href="#contact"
//                   className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-200 transition-colors"
//                 >
//                   WORK WITH ME <ArrowRight size={14} />
//                 </a>
//               </div>
//             </div>

//             <div className="aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden relative z-10">
//               <img
//                 src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
//                 alt="Brand Architecture"
//                 className="w-full h-full object-cover grayscale contrast-125"
//               />
//             </div>

//           </div>
//         </section>


//         {/* ================= 6. ABOUT ANSHU ANAND ================= */}
//         <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-20">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

//             <div className="lg:col-span-5 order-2 lg:order-1">
//               <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
//                 <img
//                   src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
//                   alt="Anshu Anand Profile"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>

//             <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
//               <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">
//                 MEET THE STRATEGIST
//               </span>
//               <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
//                 I'M ANSHU ANAND, <span className="font-normal italic">Your Brand's New Secret Weapon</span>
//               </h2>
//               <p className="text-base text-gray-600 leading-relaxed">
//                 As a passionate content strategist and copywriter, I specialize in helping businesses cut through digital noise. My approach combines creative storytelling with behavioral research to deliver content that isn't just readable, but profitable.
//               </p>
//               <p className="text-base text-gray-600 leading-relaxed">
//                 When I'm not writing high-converting campaigns, you can find me exploring coffee spots, researching emerging marketing tech, or capturing street photography.
//               </p>
//               <div className="pt-2">
//                 <a
//                   href="#contact"
//                   className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors"
//                 >
//                   LET'S WORK TOGETHER <ArrowRight size={14} />
//                 </a>
//               </div>
//             </div>

//           </div>
//         </section>


//         {/* ================= 7. NEWSLETTER BOX ================= */}
//         <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12">
//           <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 sm:p-12 text-center space-y-6">
//             <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto">
//               <Mail size={20} />
//             </div>

//             <div className="space-y-2">
//               <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-black uppercase">
//                 SIGN UP FOR MY NEWSLETTER
//               </h2>
//               <p className="text-sm text-gray-600 max-w-md mx-auto">
//                 Actionable tips on content strategy, high-converting copywriting, and brand building delivered straight to your inbox.
//               </p>
//             </div>

//             {subscribed ? (
//               <div className="p-4 bg-black text-white rounded-xl max-w-md mx-auto text-xs font-bold tracking-widest uppercase">
//                 🎉 Thank you for subscribing!
//               </div>
//             ) : (
//               <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
//                 <input
//                   type="email"
//                   required
//                   placeholder="Enter your email address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="flex-1 px-5 py-3.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors"
//                 />
//                 <button
//                   type="submit"
//                   className="px-8 py-3.5 bg-black text-white rounded-xl text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors whitespace-nowrap shadow-md"
//                 >
//                   SUBSCRIBE
//                 </button>
//               </form>
//             )}
//           </div>
//         </section>

//       </div>
//     </>
//   );
// };

// export default AboutMe;
