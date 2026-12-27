'use client';

import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const transitionKey = pathname?.startsWith("/studio") ? "/studio" : pathname;

  return (
    <ViewTransition
      key={transitionKey}
      enter="page-enter"
      exit="page-exit"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
