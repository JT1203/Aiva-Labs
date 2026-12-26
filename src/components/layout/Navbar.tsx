"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { AivaLogo } from "@/components/AivaLogo";
import { PRIMARY_NAV, SECONDARY_LINKS } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const ids = PRIMARY_NAV.map((item) => item.sectionId);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (!isHome) return;
    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      setActiveSection(sectionId);
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void };
        }
      ).__lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  const isActive = (sectionId: string) => {
    if (isHome) return activeSection === sectionId;
    if (sectionId === "about") return pathname === "/about";
    if (sectionId === "services") return pathname.startsWith("/services");
    if (sectionId === "projects") return pathname.startsWith("/work");
    if (sectionId === "contact") return pathname.startsWith("/contact");
    return false;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 sm:px-6 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "border-[#8998AE]/20 bg-[#05070B]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "border-[#8998AE]/10 bg-[#05070B]/45 backdrop-blur-md"
        }`}
      >
        <AivaLogo size="sm" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#8998AE]/12 bg-[#0B1220]/55 p-1"
        >
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.sectionId);
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                data-cursor="interactive"
                className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                  active
                    ? "text-[#F5F8FF]"
                    : "text-[#8998AE] hover:text-[#F5F8FF]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#00D9FF]/30 bg-[#087FFF]/20 shadow-[0_0_16px_rgba(0,217,255,0.18)]"
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("aiva:open-cmd"))}
            aria-label="Open quick navigation"
            data-cursor="interactive"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#8998AE]/20 bg-[#0B1220]/70 px-3 text-xs text-[#8998AE] transition-colors hover:border-[#00D9FF]/40 hover:text-[#F5F8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <kbd className="font-mono text-[10px] text-[#8998AE]">⌘K</kbd>
          </button>

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            data-cursor="interactive"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#087FFF] px-4 text-xs font-semibold tracking-[0.04em] text-[#F5F8FF] shadow-[0_0_24px_rgba(8,127,255,0.35)] transition-all duration-200 hover:bg-[#1A8BFF] hover:shadow-[0_0_28px_rgba(0,217,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8998AE]/20 bg-[#0B1220]/80 text-[#F5F8FF] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#8998AE]/20 bg-[#05070B]/95 p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.sectionId);
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "border border-[#00D9FF]/30 bg-[#087FFF]/15 text-[#F5F8FF]"
                        : "text-[#8998AE] hover:bg-[#0B1220] hover:text-[#F5F8FF]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#8998AE]/12 pt-4">
              {SECONDARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#8998AE]/15 bg-[#0B1220]/70 px-3 py-1.5 text-xs text-[#8998AE] hover:text-[#F5F8FF]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 pt-2">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#087FFF] px-5 text-sm font-semibold text-[#F5F8FF] shadow-[0_0_24px_rgba(8,127,255,0.3)]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
