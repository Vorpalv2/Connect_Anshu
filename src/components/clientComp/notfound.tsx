"use client"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="w-full min-h-[70vh] bg-[#FFFDF5] text-[#14121A] flex items-center justify-center px-6" style={{ fontFamily: "'Inter',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div className="text-center space-y-6 max-w-md">
        <span className="inline-block px-4 py-1.5 border-2 border-[#14121A] rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#FF3B30] text-white -rotate-2" style={{ fontFamily: "'IBM Plex Mono',monospace" }}>
          404 · Draft not found
        </span>
        <h1 className="text-3xl sm:text-4xl tracking-tight" style={{ fontFamily: "'Archivo Black',sans-serif" }}>
          This post got lost in the edit.
        </h1>
        <p className="text-[#14121A]/60 text-sm leading-relaxed">
          The link might be old, mistyped, or the piece hasn&apos;t been published yet.
        </p>
        <Link href="/blogs" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#14121A] text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#2E4BFF] transition-colors">
          <ArrowLeft size={14} /> Back to the blog
        </Link>
      </div>
    </div>
  )
}
