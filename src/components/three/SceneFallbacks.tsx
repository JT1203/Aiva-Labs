export function EarthFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#05070B]"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:translate-x-[22%] rounded-full border border-[#087FFF]/35">
        <div className="absolute inset-8 rounded-full border border-[#00D9FF]/15" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#F5F8FF]/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#F5F8FF]/10" />
        <span className="absolute left-[54%] top-[44%] h-2 w-2 rounded-full bg-[#00D9FF]" />
      </div>
    </div>
  );
}

export function NeuralFallback({ activeId = "ai" }: { activeId?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#0B0F17]">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#00D9FF]/40">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00D9FF]">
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
      className="flex h-full w-full items-center justify-center bg-[#05070B]"
    >
      <div className="h-24 w-24 rotate-12 border border-[#087FFF]/35" />
    </div>
  );
}

export function ProcessEnergyFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#0B0F17]"
    >
      <div className="h-px w-full bg-[#00D9FF]/45" />
    </div>
  );
}

export function PortalFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#05070B]"
    >
      <div className="h-56 w-56 rounded-full border border-[#087FFF]/35" />
    </div>
  );
}

export function PipelineFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#0B0F17]"
    >
      <div className="h-32 w-32 rotate-45 border border-[#00D9FF]/35" />
    </div>
  );
}
