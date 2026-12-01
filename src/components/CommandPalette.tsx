"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, MessageCircle, Phone, Search, X } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PRIMARY_NAV, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = PRIMARY_NAV.map((n) => ({
      id: `nav-${n.href}`,
      label: n.label,
      group: "Pages",
      action: () => router.push(n.href),
    }));

    const serviceItems: CommandItem[] = SERVICES.map((s) => ({
      id: `svc-${s.slug}`,
      label: s.title,
      group: "Services",
      action: () => router.push(`/services/${s.slug}`),
    }));

    const quickActions: CommandItem[] = [
      {
        id: "act-jeel",
        label: "Jeel Elegant Surfaces case study",
        group: "Work",
        action: () => router.push("/work/jeel-elegant-surfaces"),
      },
      {
        id: "act-wa",
        label: "Chat on WhatsApp",
        group: "Direct",
        action: () => window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-call",
        label: `Call ${SITE_CONFIG.phoneDisplay}`,
        group: "Direct",
        action: () => {
          window.location.href = SITE_CONFIG.phoneHref;
        },
      },
    ];

    return [...navItems, ...serviceItems, ...quickActions];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setActiveIndex(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => {
      setOpen(true);
      setQuery("");
      setActiveIndex(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("aiva:open-cmd", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("aiva:open-cmd", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  const runItem = (item: CommandItem) => {
    setOpen(false);
    item.action();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1F1B16]/45 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#1F1B16]/15 bg-white shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[#1F1B16]/10 px-4 py-3">
          <Search className="h-4 w-4 text-[#787065]" strokeWidth={1.5} aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (!filtered.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) => (i + 1) % filtered.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
              } else if (e.key === "Enter") {
                e.preventDefault();
                runItem(filtered[safeIndex]);
              }
            }}
            placeholder="Search pages and services"
            className="flex-1 bg-transparent text-sm text-[#1F1B16] placeholder-[#787065] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close quick navigation"
            className="rounded-md p-1 text-[#787065] hover:text-[#1F1B16]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-1.5" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-xs text-[#787065]">
              No matching pages or services
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => runItem(item)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 ${
                      selected
                        ? "bg-[#EFE9DF] text-[#1F1B16]"
                        : "text-[#575046] hover:text-[#1F1B16]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.id === "act-wa" ? (
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#787065]" strokeWidth={1.5} aria-hidden="true" />
                      ) : item.id === "act-call" ? (
                        <Phone className="h-4 w-4 shrink-0 text-[#787065]" strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#787065]" strokeWidth={1.5} aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-xs text-[#787065]">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
