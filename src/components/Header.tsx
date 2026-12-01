"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { AivaLogo } from "@/components/AivaLogo";
import { PRIMARY_NAV } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-150 ${
        scrolled || mobileOpen
          ? "border-b border-[#1F1B16]/10 bg-[#F7F4EE]/95 backdrop-blur-md"
          : "border-b border-[#1F1B16]/[0.06] bg-[#F7F4EE]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <AivaLogo />

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded px-1 py-0.5 ${
                  active
                    ? "text-[#1F1B16] font-medium"
                    : "text-[#575046] hover:text-[#1F1B16]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("aiva:open-cmd"))}
            aria-label="Open quick navigation"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-white px-3 text-xs text-[#575046] transition-colors duration-150 hover:border-[#1F1B16]/35 hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded border border-[#1F1B16]/15 bg-[#F7F4EE] px-1.5 py-0.5 font-mono text-[10px] text-[#787065]">
              ⌘K
            </kbd>
          </button>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[#1F1B16] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            Start a project
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1B16]/15 bg-white text-[#1F1B16] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-[#1F1B16]/10 bg-[#F7F4EE] px-6 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#1F1B16]/[0.08]">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm ${
                    active ? "font-medium text-[#1F1B16]" : "text-[#575046]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-full items-center justify-center rounded-lg bg-[#1F1B16] px-4 text-sm font-medium text-white"
              >
                Start a project
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
