"use client";

const MARQUEE_ITEMS = [
  "Business Websites",
  "WhatsApp Automation",
  "Custom CRM & Billing",
  "Interactive Cost Estimators",
  "Restaurant & Cafe Ordering",
  "Gym & Salon Booking",
  "AI Document Assistants",
  "Power BI Dashboards",
  "India · USA · UK",
] as const;

export function MarqueeStrip() {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-b border-[#1F1B16]/10 bg-[#1F1B16] py-3.5 text-[#F7F4EE]"
      aria-label="Capabilities overview"
    >
      <div className="animate-marquee flex items-center gap-8">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, index) => (
          <span
            key={`${label}-${index}`}
            className="inline-flex items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.02em] text-[#F7F4EE]/90"
          >
            <span>{label}</span>
            <span
              className="h-1 w-1 rounded-full bg-[#3B82F6]"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
