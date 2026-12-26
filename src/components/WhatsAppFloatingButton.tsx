import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AIVA Labs on WhatsApp"
      data-cursor="interactive"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B1220]/90 px-4 text-xs font-medium text-[#F5F8FF] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(8,127,255,0.2)] transition-all duration-200 hover:border-[#00D9FF]/75 hover:bg-[#087FFF]/25 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
    >
      <MessageCircle
        className="h-4 w-4 text-[#00D9FF]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
