"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function WhatsAppFloatingButton() {
  return (
    <div className="fixed bottom-5 right-5 z-30">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AIVA Labs on WhatsApp"
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-white px-4 text-xs font-medium text-[#1F1B16] shadow-[0_6px_20px_rgba(31,27,22,0.08)] transition-colors duration-150 hover:border-[#1F1B16]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
      >
        <MessageCircle
          className="h-4 w-4 text-[#1D4ED8]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
