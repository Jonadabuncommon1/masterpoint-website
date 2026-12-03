"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/components/shop/CartContext";

const NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Construction Services" },
  { href: "/materials", label: "Building Materials" },
  { href: "/projects", label: "Projects" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalItems } = useCart();

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={
        isHome
          ? "fixed inset-x-0 top-4 z-50 px-4 sm:top-7 sm:px-6"
          : `sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow ${
              scrolled ? "shadow-md" : "border-b border-black/5"
            }`
      }
    >
      <div
        className={
          isHome
            ? `mx-auto flex max-w-[1350px] items-center justify-between gap-4 rounded-[5px] px-5 py-3 transition-all sm:px-10 lg:h-[110px] xl:h-[135px] xl:px-[79px] ${
                scrolled
                  ? "bg-white/95 shadow-lg backdrop-blur-md"
                  : "bg-white/70 backdrop-blur-md"
              }`
            : "mx-auto flex max-w-[1350px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10"
        }
      >
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Masterpoint Resources Ltd home"
        >
          <img
            src="/images/figma/imgFrame1.svg"
            alt="Masterpoint Resources Ltd"
            className="h-12 w-auto sm:h-16 xl:h-[106px]"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-[40px]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-[16px] font-medium transition-colors hover:text-[#fc5105] xl:text-[20px] ${
                pathname === link.href ? "text-[#fc5105]" : "text-[#454644]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {totalItems > 0 && (
            <Link
              href="/cart"
              aria-label="View order list"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center text-[#454644] transition-colors hover:text-[#fc5105]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
                <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 3h2l2.2 12.2a1.5 1.5 0 0 0 1.5 1.3h8.6a1.5 1.5 0 0 0 1.5-1.2l1.4-7.3H6" />
              </svg>
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#fc5105] px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            </Link>
          )}

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-[10px] bg-[#fc5105] px-[20px] py-[12px] text-[16px] font-semibold text-[#f3f0e8] transition-all hover:scale-[1.02] hover:bg-[#b8400a] active:scale-[0.98] xl:py-[15px] xl:text-[20px]"
          >
            <img
              src="/images/figma/imgCarbonRequestQuote.svg"
              alt=""
              className="size-[20px] shrink-0"
            />
            <span>Get a Quote</span>
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {totalItems > 0 && (
            <Link
              href="/cart"
              aria-label="View order list"
              className="relative flex h-10 w-10 items-center justify-center text-[#454644]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
                <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 3h2l2.2 12.2a1.5 1.5 0 0 0 1.5 1.3h8.6a1.5 1.5 0 0 0 1.5-1.2l1.4-7.3H6" />
              </svg>
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#fc5105] px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#454644] lg:hidden"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-[1350px] rounded-[5px] border border-black/5 bg-white/95 px-5 pb-6 pt-2 shadow-lg backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-black/5 py-3 text-base font-medium ${
                    pathname === link.href ? "text-[#fc5105]" : "text-[#454644]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#fc5105] px-5 py-3 text-center text-base font-semibold text-[#f3f0e8]"
              >
                <img src="/images/figma/imgCarbonRequestQuote.svg" alt="" className="size-5" />
                <span>Get a Quote</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
