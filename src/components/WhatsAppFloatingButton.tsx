import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AIVA Labs on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 bg-[#141418] px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3EE] transition-[background-color,color,border-color] duration-150 hover:border-[#C6F135] hover:bg-[#C6F135] hover:text-[#0E0E11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
    >
      <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
