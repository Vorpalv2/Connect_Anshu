import type { Metadata } from "next";
import "./globals.css";
import CMDPaletteModal from "@/components/clientComp/CMDPaletteModal";
import Navbar from "@/components/clientComp/Navbar";
import Footer from "@/components/clientComp/Footer";
import { ChatProvider } from "@/components/context/AIChatContext";
import AIChatDrawer from "@/components/AIChatDrawer";
// import { SanityLive } from "@/sanity/lib/live";

export const metadata: Metadata = {
  title: "Connect - Anshu Anand - Content Creator & Marketer | Connect Now",
  description:
    "Connect - Anshu Anand - Content Creator & Marketer | Connect Now",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="data-scroll-behavior='smooth' ">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,900;1,9..144,600;1,9..144,900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ChatProvider>
          <Navbar />
          {children}
          <Footer />
          <CMDPaletteModal />
          <AIChatDrawer />
        </ChatProvider>
        {/*<SanityLive/>*/}
      </body>
    </html>
  );
}
