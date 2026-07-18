"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "ホーム", en: "Home" },
  { href: "/about", label: "私たちについて", en: "About" },
  { href: "/routes", label: "路線案内", en: "Routes" },
  { href: "/fleet", label: "車両紹介", en: "Fleet" },
  { href: "/experience", label: "乗車体験", en: "Experience" },
  { href: "/tickets", label: "きっぷ", en: "Tickets" },
  { href: "/contact", label: "お問い合わせ", en: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-lg shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M2 16L12 4L22 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 20H18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="absolute -inset-1 rounded-full bg-electric-500/20 group-hover:bg-electric-500/30 transition-colors" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-wider">蒼雷新幹線</span>
              <span className="text-[10px] text-silver-400 tracking-widest uppercase">Sōrai Shinkansen</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm text-silver-300 hover:text-white transition-colors group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-electric-500 transition-all duration-300 group-hover:w-3/4 rounded-full" />
              </Link>
            ))}
            <Link
              href="/tickets"
              className="ml-4 px-5 py-2 bg-gradient-to-r from-electric-500 to-electric-600 text-white text-sm font-medium rounded-full hover:shadow-lg hover:shadow-electric-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              予約する
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            aria-label="メニュー"
            aria-expanded={isOpen}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                  isOpen ? "opacity-0 scale-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-navy-900/98 backdrop-blur-xl transition-all duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 -mt-16">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-light text-silver-200 hover:text-white transition-colors"
              style={{
                transitionDelay: isOpen ? `${i * 60}ms` : "0ms",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.4s ease-out",
              }}
            >
              <span>{link.label}</span>
              <span className="text-xs text-silver-400 ml-2">{link.en}</span>
            </Link>
          ))}
          <Link
            href="/tickets"
            onClick={() => setIsOpen(false)}
            className="mt-4 px-8 py-3 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-medium rounded-full"
            style={{
              transitionDelay: isOpen ? `${navLinks.length * 60}ms` : "0ms",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.4s ease-out",
            }}
          >
            予約する — Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
