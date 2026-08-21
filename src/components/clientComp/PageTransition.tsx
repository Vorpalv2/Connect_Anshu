'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname          = usePathname();
  const [visible, setVisible] = useState(true);
  const prevPath          = useRef(pathname);
  const containerRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Path changed — animate out, then back in
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;

      // Snap invisible
      setVisible(false);

      // Small tick lets the browser register the invisible state,
      // then we fade/slide back in
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(true);
        });
      });

      return () => cancelAnimationFrame(id);
    }
  }, [pathname]);

  return (
    <>
      <style>{`
        @keyframes page-in {
          0%   { opacity: 0; transform: translateY(18px) rotate(-0.4deg); }
          60%  { opacity: 1; transform: translateY(-3px) rotate(0.1deg); }
          100% { opacity: 1; transform: translateY(0) rotate(0deg); }
        }
        @keyframes page-out {
          0%   { opacity: 1; transform: translateY(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(-12px) rotate(0.3deg); }
        }
        .page-entering {
          animation: page-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .page-exiting {
          animation: page-out 0.25s ease-in forwards;
          pointer-events: none;
        }
      `}</style>

      <div
        ref={containerRef}
        className={visible ? 'page-entering' : 'page-exiting'}
      >
        {children}
      </div>
    </>
  );
}
