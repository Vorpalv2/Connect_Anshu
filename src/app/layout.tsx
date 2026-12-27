import type { Metadata } from "next";
import {
  Archivo_Black,
  Caveat,
  Fraunces,
  IBM_Plex_Mono,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/clientComp/SiteChrome";
// import { SanityLive } from "@/sanity/lib/live";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "600", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.anshuanand.com"
  ),
  title: {
    default: "Connect - Anshu Anand - Content Creator & Marketer",
    template: "%s | Anshu Anand",
  },
  description:
    "Personal blog and portfolio of Anshu Anand — content creator, marketer, and storyteller.",
  openGraph: {
    type: "website",
    siteName: "Connect — Anshu Anand",
    title: "Connect - Anshu Anand - Content Creator & Marketer",
    description:
      "Personal blog and portfolio of Anshu Anand — content creator, marketer, and storyteller.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${fraunces.variable} ${spaceGrotesk.variable} ${archivoBlack.variable} ${ibmPlexMono.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <SiteChrome>{children}</SiteChrome>
        {/*<SanityLive/>*/}
      </body>
    </html>
  );
}
