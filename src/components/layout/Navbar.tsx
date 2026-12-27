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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
        scrolled || mobileOpen
          ? "border-[#F3F3EE]/12 bg-[#0E0E11]"
          : "border-[#F3F3EE]/8 bg-[#0E0E11]/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <AivaLogo size="sm" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.sectionId);
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] ${
                  active
                    ? "text-[#F3F3EE]"
                    : "text-[#9E9EA6] hover:text-[#F3F3EE]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C6F135]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("aiva:open-cmd"))}
            aria-label="Open quick navigation"
            className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/16 px-3 text-[#9E9EA6] transition-[border-color,color] duration-150 hover:border-[#F3F3EE]/40 hover:text-[#F3F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <kbd className="font-mono text-[10px]">⌘K</kbd>
          </button>

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="inline-flex h-9 items-center gap-1.5 rounded-[2px] bg-[#C6F135] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-[background-color,color] duration-150 hover:bg-[#F3F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E11]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F3F3EE]/18 text-[#F3F3EE] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#F3F3EE]/12 bg-[#0E0E11] px-6 py-6 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="divide-y divide-[#F3F3EE]/10">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.sectionId);
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className={`flex items-center justify-between py-3.5 font-display text-lg font-medium transition-colors ${
                      active ? "text-[#C6F135]" : "text-[#F3F3EE] hover:text-[#C6F135]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="h-1.5 w-1.5 bg-[#C6F135]" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#F3F3EE]/12 pt-5">
              {SECONDARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9E9EA6] hover:text-[#F3F3EE]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-[#C6F135] font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0E0E11]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
