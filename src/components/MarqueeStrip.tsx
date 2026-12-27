import { SERVICE_MODULES } from "@/data/experience";

export function MarqueeStrip() {
  const items = SERVICE_MODULES.map((m) => m.title);
  const track = [...items, ...items];

  return (
    <div
      aria-label="Core services marquee"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-[#F3F3EE]/12 bg-[#141418] py-4 select-none"
    >
      <div className="animate-marquee flex items-center">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 font-display text-sm font-medium tracking-[0.04em] text-[#F3F3EE] uppercase sm:text-base">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-[#C6F135]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
