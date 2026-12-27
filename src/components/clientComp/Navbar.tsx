"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Socials from "./Socials";

interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
  color: string;
  rotate: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "ME", href: "/",color: '#F5E900', rotate: '-rotate-3'},
  { label: "BLOG", href: "/blogs",color: '#ff5a36', rotate: 'rotate-2' },
  // { label: "ABOUT ME", href: "/about",  color: '#8FD3FF', rotate: 'rotate-3' },
  { label: "CONTACT", href: "/contact",  color: '#8FD3FF', rotate: '-rotate-2'},
]

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-sm border-b-2 border-[#14121A] shadow-[0_4px_14px_rgba(20,18,26,0.12)] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          {/* Stylized Logo */}
          <motion.div
            initial={{
              opacity: 0,
              filter: "blur(16px)",
              letterSpacing: "0.3em",
              scale: 1.15,
            }}
            animate={{
              opacity: 1,
              filter: "blur(0px)",
              letterSpacing: "-0.025em", // matches tracking-tight
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1], // custom cubic-bezier for a sharp snap-in
            }}
            className="text-3xl md:text-4xl text-black select-none transition-transform hover:scale-105"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            Anshu Anand
          </motion.div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8" style={{viewTransitionName:'navbar'}}>
            {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    style={{
                      backgroundColor: isActive ? item.color : "transparent",
                    }}
                    className={`relative text-xs font-semibold tracking-wider py-1 px-2 rounded border-2 border-[#14121A] shadow-[4px_4px_0_#14121A] hover:-translate-y-1 hover:shadow-[6px_6px_0_#14121A] transition-transform duration-200 ${
                      isActive ? item.rotate : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}


          </nav>

          {/* Social Icons & Search */}
          <div className="hidden md:flex items-center space-x-5 text-gray-700">
              <Socials size={42}/>
            <motion.span
              initial={{ y: 0,x:0 }}
              animate={{ y: [0, -4, 4, -4, 4, 0],x: [0, -8, 8, -8, 8, 0] }}
              transition={{ duration: 0.5, delay: 0.8, ease: "easeInOut" }}
              className="inline-flex items-center gap-0.5 rounded-xl border border-neutral-200 bg-black px-3 py-1.5 text-[14px] font-semibold text-white shadow-xs"
            >
              <kbd className="font-sans">⌘</kbd>+K

            </motion.span>
          </div>


          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-2 border-t border-gray-100 mt-3 space-y-3">
            <nav className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-xs font-semibold tracking-wider py-1.5 px-2 rounded ${
                      isActive
                        ? "bg-gray-100 text-black"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center space-x-4 pt-3 border-t border-gray-100 text-gray-700">
             <Socials size={32}/>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
