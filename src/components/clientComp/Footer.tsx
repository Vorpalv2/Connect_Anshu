'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import Matter from 'matter-js';

interface FooterProps {
  name?: string;
  tagline?: string;
}

const PAGE_LINKS = [
  { label: 'Me', href: '/' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Archive', href: '/blogs/all' },
  { label: 'Contact', href: '/contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/theanshuanand' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/theanshuanand' },
];

type WordGroup = {
  wordIndex: number;
  letters: { char: string; id: number }[];
};

export const Footer: React.FC<FooterProps> = ({
  name = 'ANSHU ANAND',
  tagline = '',
}) => {
  let nextId = 0;
  const wordGroups: WordGroup[] = name
    .toUpperCase()
    .trim()
    .split(/\s+/)
    .map((word, wordIndex) => ({
      wordIndex,
      letters: word.split('').map((char) => ({ char, id: nextId++ })),
    }));

  const footerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const letterElsRef = useRef<Map<number, HTMLSpanElement>>(new Map());

  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Map<number, Matter.Body>>(new Map());
  const homePositionsRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragConstraintRef = useRef<Matter.Constraint | null>(null);
  const rafRef = useRef<number | null>(null);

  const cleanupPhysics = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (engineRef.current) {
      Matter.World.clear(engineRef.current.world, false);
      Matter.Engine.clear(engineRef.current);
      engineRef.current = null;
    }
    dragConstraintRef.current = null;
    bodiesRef.current.clear();
    homePositionsRef.current.clear();

    letterElsRef.current.forEach((el) => {
      el.style.transform = '';
      el.style.zIndex = '';
    });
  }, []);

  const resetLetters = useCallback(() => {
    cleanupPhysics();
  }, [cleanupPhysics]);

  const startPhysics = useCallback(
    (triggeredLetterId?: number) => {
      if (engineRef.current || !footerRef.current) return;
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const container = footerRef.current;
      const containerRect = container.getBoundingClientRect();
      const width = containerRect.width;
      const height = containerRect.height;

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.35, scale: 0.001 },
      });
      engineRef.current = engine;

      // Invisible walls bounding the footer stage
      const wallThickness = 120;
      const walls = [
        // Floor
        Matter.Bodies.rectangle(
          width / 2,
          height + wallThickness / 2 - 4,
          width + wallThickness * 2,
          wallThickness,
          { isStatic: true, restitution: 0.4, friction: 0.5 }
        ),
        // Left wall
        Matter.Bodies.rectangle(
          -wallThickness / 2,
          height / 2,
          wallThickness,
          height * 3,
          { isStatic: true, restitution: 0.5 }
        ),
        // Right wall
        Matter.Bodies.rectangle(
          width + wallThickness / 2,
          height / 2,
          wallThickness,
          height * 3,
          { isStatic: true, restitution: 0.5 }
        ),
        // High ceiling so flung letters bounce back into view
        Matter.Bodies.rectangle(
          width / 2,
          -height * 0.6 - wallThickness / 2,
          width + wallThickness * 2,
          wallThickness,
          { isStatic: true, restitution: 0.4 }
        ),
      ];

      // Invisible static collider protecting the bottom-left links & tagline area
      if (linksRef.current) {
        const linksRect = linksRef.current.getBoundingClientRect();
        const padRight = 28;
        const padTop = 24;
        const zoneRight = linksRect.right - containerRect.left + padRight;
        const zoneTop = linksRect.top - containerRect.top - padTop;
        const zoneW = Math.max(0, zoneRight);
        const zoneH = Math.max(0, height - zoneTop);

        if (zoneW > 0 && zoneH > 0) {
          walls.push(
            Matter.Bodies.rectangle(
              zoneW / 2,
              zoneTop + zoneH / 2,
              zoneW,
              zoneH,
              {
                isStatic: true,
                restitution: 0.45,
                friction: 0.2,
                chamfer: { radius: 18 },
              }
            )
          );
        }
      }

      const bodies: Matter.Body[] = [];

      letterElsRef.current.forEach((el, id) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left - containerRect.left + rect.width / 2;
        const cy = rect.top - containerRect.top + rect.height / 2;

        homePositionsRef.current.set(id, { x: cx, y: cy });

        // Tighter hitbox than line-height box so stacked letters touch visually
        const boxW = Math.max(20, rect.width * 0.86);
        const boxH = Math.max(28, rect.height * 0.72);

        const body = Matter.Bodies.rectangle(cx, cy, boxW, boxH, {
          restitution: 0.42,
          friction: 0.35,
          frictionAir: 0.008,
          density: 0.0022,
          chamfer: { radius: 4 },
        });

        // Subtle initial angular velocity so letters tumble organically like Fine Acts
        const isTrigger = id === triggeredLetterId;
        const dir = id % 2 === 0 ? 1 : -1;
        Matter.Body.setAngularVelocity(
          body,
          (isTrigger ? 0.08 : 0.015 + Math.random() * 0.03) * dir
        );
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * (isTrigger ? 5 : 2.2),
          y: isTrigger ? -2.5 : Math.random() * 1.2,
        });

        bodiesRef.current.set(id, body);
        bodies.push(body);
      });

      Matter.World.add(engine.world, [...walls, ...bodies]);

      let lastTime = performance.now();
      const step = (now: number) => {
        const delta = Math.min(now - lastTime, 32);
        lastTime = now;

        if (!engineRef.current) return;
        Matter.Engine.update(engineRef.current, delta);

        bodiesRef.current.forEach((body, id) => {
          const el = letterElsRef.current.get(id);
          const home = homePositionsRef.current.get(id);
          if (!el || !home) return;

          const dx = body.position.x - home.x;
          const dy = body.position.y - home.y;
          el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
        });

        rafRef.current = requestAnimationFrame(step);
      };

      rafRef.current = requestAnimationFrame(step);
    },
    []
  );

  // Reset cleanly on significant horizontal resize so walls match viewport
  useEffect(() => {
    let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) > 40) {
        lastWidth = window.innerWidth;
        if (engineRef.current) {
          resetLetters();
        }
      }
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cleanupPhysics();
    };
  }, [cleanupPhysics, resetLetters]);

  const getLocalPoint = (clientX: number, clientY: number) => {
    const rect = footerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handleLetterPointerDown = (
    id: number,
    e: React.PointerEvent<HTMLSpanElement>
  ) => {
    e.preventDefault();
    if (!engineRef.current) {
      startPhysics(id);
    }

    const engine = engineRef.current;
    const body = bodiesRef.current.get(id);
    if (!engine || !body) return;

    const point = getLocalPoint(e.clientX, e.clientY);

    // Local grab point relative to body center (unrotated) for realistic swinging
    const dx = point.x - body.position.x;
    const dy = point.y - body.position.y;
    const cos = Math.cos(-body.angle);
    const sin = Math.sin(-body.angle);
    const localPoint = {
      x: dx * cos - dy * sin,
      y: dx * sin + dy * cos,
    };

    if (dragConstraintRef.current) {
      Matter.World.remove(engine.world, dragConstraintRef.current);
    }

    const constraint = Matter.Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: localPoint,
      stiffness: 0.22,
      damping: 0.08,
      length: 0,
    });

    dragConstraintRef.current = constraint;
    Matter.World.add(engine.world, constraint);

    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.zIndex = '30';
  };

  const handleLetterPointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!dragConstraintRef.current) return;
    dragConstraintRef.current.pointA = getLocalPoint(e.clientX, e.clientY);
  };

  const handleLetterPointerUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (dragConstraintRef.current && engineRef.current) {
      Matter.World.remove(engineRef.current.world, dragConstraintRef.current);
      dragConstraintRef.current = null;
    }
    e.currentTarget.style.zIndex = '10';
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-[70] w-full overflow-hidden bg-[#FFFDF5] text-[#14121A] rounded-t-3xl border-t-2 border-[#14121A] shadow-[0_-12px_32px_rgba(20,18,26,0.14)] select-none min-h-[100svh] flex flex-col justify-between px-5 sm:px-10 pt-8 sm:pt-12 pb-8 sm:pb-10"
      style={{ fontFamily: 'var(--font-inter), sans-serif' }}
    >
      <style>{`
        .footer-nav-link {
          position: relative;
          display: inline-block;
          width: fit-content;
          height: 1.6em;
          line-height: 1.6em;
          overflow: hidden;
          color: #14121A;
          text-decoration: none;
        }
        .footer-nav-link-inner {
          display: flex;
          flex-direction: column;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .footer-nav-link:hover .footer-nav-link-inner,
        .footer-nav-link:focus-visible .footer-nav-link-inner {
          transform: translateY(-50%);
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-nav-link-inner {
            transition: none;
          }
        }
      `}</style>

      {/* ── Giant Interactive Wordmark ── */}
      <div
        aria-label={name}
        className="w-full flex flex-col gap-1.5 sm:flex-row sm:gap-0 sm:items-start sm:justify-between leading-[0.88] tracking-[-0.04em] pointer-events-none text-[19.5vw] sm:text-[clamp(2.9rem,11.2vw,12.2rem)]"
        style={{
          fontFamily: 'var(--font-archivo-black), sans-serif',
        }}
      >
        {wordGroups.map((group, groupIdx) => (
          <React.Fragment key={group.wordIndex}>
            {groupIdx > 0 && (
              <span
                aria-hidden="true"
                className="hidden sm:inline-block w-[0.26em] shrink-0"
              />
            )}
            <div className="w-full flex items-start justify-between sm:contents">
              {group.letters.map((item) => (
                <span
                  key={item.id}
                  ref={(el) => {
                    if (el) letterElsRef.current.set(item.id, el);
                    else letterElsRef.current.delete(item.id);
                  }}
                  onMouseEnter={() => {
                    if (!engineRef.current) startPhysics(item.id);
                  }}
                  onPointerDown={(e) => handleLetterPointerDown(item.id, e)}
                  onPointerMove={handleLetterPointerMove}
                  onPointerUp={handleLetterPointerUp}
                  onPointerCancel={handleLetterPointerUp}
                  className="relative z-10 inline-block pointer-events-auto cursor-grab active:cursor-grabbing will-change-transform touch-none"
                >
                  {item.char}
                </span>
              ))}
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* ── Bottom Editorial Navigation & Tagline ── */}
      <div className="relative z-20 mt-auto pt-24 sm:pt-32 flex flex-col gap-10 pointer-events-none">
        {/* Two-column minimal links (bottom-left, Fine Acts layout) */}
        <div
          ref={linksRef}
          className="flex items-start gap-14 sm:gap-20 text-lg sm:text-xl font-semibold pointer-events-auto w-fit"
        >
          <nav aria-label="Footer navigation" className="flex flex-col gap-1.5">
            {PAGE_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="footer-nav-link"
              >
                <span className="footer-nav-link-inner">
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </Link>
            ))}
          </nav>

          <nav aria-label="Social links" className="flex flex-col gap-1.5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-nav-link"
              >
                <span className="footer-nav-link-inner">
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom tagline bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p
            className="text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#14121A] m-0 pointer-events-auto"
            style={{ fontFamily: 'var(--font-archivo-black), sans-serif' }}
          >
            {tagline}
          </p>

          <span
            className="text-[11px] font-semibold uppercase tracking-widest text-[#14121A]/50 pointer-events-auto"
            style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}
          >
            © {new Date().getFullYear()} Anshu Anand
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
