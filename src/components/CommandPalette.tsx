"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PRIMARY_NAV, SECONDARY_LINKS, buildWhatsAppUrl } from "@/data/site";

interface CommandItem {
  id: string;
  label: string;
  category: string;
  href: string;
  external?: boolean;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [
      ...PRIMARY_NAV.map((n) => ({
        id: `nav-${n.sectionId}`,
        label: n.label,
        category: "Section",
        href: n.href,
      })),
      ...SECONDARY_LINKS.map((s) => ({
        id: `sec-${s.href}`,
        label: s.label,
        category: "Page",
        href: s.href,
      })),
      {
        id: "contact-page",
        label: "Start a Project (Enquiry Page)",
        category: "Page",
        href: "/contact",
      },
    ];

    const serviceItems: CommandItem[] = SERVICES.map((s) => ({
      id: `svc-${s.slug}`,
      label: s.title,
      category: "Service",
      href: `/services/${s.slug}`,
    }));

    const projectItems: CommandItem[] = PORTFOLIO_PROJECTS.map((p) => ({
      id: `prj-${p.slug}`,
      label: p.name,
      category: "Project",
      href: `/work/${p.slug}`,
    }));

    const actions: CommandItem[] = [
      {
        id: "act-whatsapp",
        label: "Message AIVA Labs on WhatsApp",
        category: "Action",
        href: buildWhatsAppUrl(),
        external: true,
      },
    ];

    return [...pages, ...serviceItems, ...projectItems, ...actions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("aiva:open-cmd", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("aiva:open-cmd", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
  }, [open]);

  function selectItem(item: CommandItem) {
    setOpen(false);
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + Math.max(1, filtered.length)) %
          Math.max(1, filtered.length)
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      selectItem(filtered[activeIndex]);
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#05070B]/75 px-4 pt-24 backdrop-blur-md"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#00D9FF]/25 bg-[#0B1220] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#8998AE]/15 px-4 py-3.5">
          <Search
            className="h-4 w-4 text-[#00D9FF]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a section, service, or project..."
            className="flex-1 bg-transparent text-sm text-[#F5F8FF] placeholder-[#8998AE] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close quick navigation"
            className="rounded-lg p-1 text-[#8998AE] hover:bg-[#05070B] hover:text-[#F5F8FF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[#8998AE]">
              No matching pages or projects found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => selectItem(item)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "bg-[#087FFF]/20 text-[#F5F8FF]"
                      : "text-[#8998AE] hover:bg-[#05070B]/60 hover:text-[#F5F8FF]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-16 font-mono text-[10px] tracking-[0.12em] text-[#00D9FF]/80 uppercase">
                      {item.category}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
