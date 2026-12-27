export function EarthFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#05070B]"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:translate-x-[18%] rounded-full border border-[#00D9FF]/30 bg-[radial-gradient(circle_at_35%_30%,#10386B_0%,#081931_42%,#05070B_75%)] shadow-[0_0_110px_rgba(8,127,255,0.28),inset_-24px_-24px_60px_rgba(0,0,0,0.85),inset_12px_12px_40px_rgba(0,217,255,0.22)]">
        <div className="absolute -inset-6 rounded-full border border-[#087FFF]/20 animate-slow-spin" />
        <div
          className="absolute -inset-12 rounded-full border border-dashed border-[#00D9FF]/15 animate-slow-spin"
          style={{ animationDirection: "reverse", animationDuration: "42s" }}
        />
        <span className="absolute left-[48%] top-[44%] h-2.5 w-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_14px_#00D9FF]" />
        <span className="absolute left-[31%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#087FFF]" />
        <span className="absolute left-[68%] top-[52%] h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
      </div>
    </div>
  );
}

export function NeuralFallback({ activeId = "ai" }: { activeId?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-[#8998AE]/15 bg-[#070C17]">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#00D9FF]/50 bg-[#087FFF]/15 shadow-[0_0_60px_rgba(0,217,255,0.28)]">
        <span className="font-display text-xs tracking-[0.2em] text-[#F5F8FF]">
          AIVA
        </span>
      </div>
      <span className="sr-only">Active capability: {activeId}</span>
    </div>
  );
}

export function ServiceObjectFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_center,rgba(8,127,255,0.22)_0%,#060A14_70%)]"
    >
      <div className="h-36 w-36 rounded-2xl border border-[#00D9FF]/35 bg-[#0B1220]/70 rotate-12 shadow-[0_0_60px_rgba(0,217,255,0.25)]" />
    </div>
  );
}

export function ProcessEnergyFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-[#087FFF]/25 via-[#00D9FF] to-[#087FFF]/25" />
    </div>
  );
}

export function PortalFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#05070B]"
    >
      <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full border-2 border-[#00D9FF]/50 bg-[radial-gradient(circle,rgba(8,127,255,0.22)_0%,rgba(5,7,11,0.92)_68%)] shadow-[0_0_100px_rgba(8,127,255,0.28),inset_0_0_60px_rgba(0,217,255,0.18)]">
        <div className="absolute -inset-6 rounded-full border border-[#087FFF]/25 animate-slow-spin" />
      </div>
    </div>
  );
}
