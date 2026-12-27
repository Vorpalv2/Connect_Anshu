'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/clientComp/Navbar';
import Footer from '@/components/clientComp/Footer';
import CMDPaletteModal from '@/components/clientComp/CMDPaletteModal';
import AIChatDrawer from '@/components/AIChatDrawer';
import { ChatProvider } from '@/components/context/AIChatContext';

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith('/studio');
  const isBlogPost =
    Boolean(pathname?.startsWith('/blogs/')) &&
    pathname !== '/blogs/' &&
    pathname !== '/blogs/all' &&
    !pathname?.startsWith('/blogs/all/');

  if (isStudio) {
    return (
      <>
        {children}
        <Link
          href="/"
          className="fixed bottom-3 left-3 z-[9999] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14121A] text-[#FFFDF5] border-2 border-[#14121A] shadow-[3px_3px_0_#F5E900] hover:bg-[#2E4BFF] text-[11px] font-bold uppercase tracking-wider transition-colors"
          style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}
        >
          <ArrowLeft size={13} />
          Back to site
        </Link>
      </>
    );
  }

  return (
    <ChatProvider>
      {!isBlogPost && <Navbar />}
      {children}
      {!isBlogPost && <Footer />}
      <CMDPaletteModal />
      <AIChatDrawer />
    </ChatProvider>
  );
}
