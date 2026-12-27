export function EarthFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E11]"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:translate-x-[22%] rounded-full border border-[#F3F3EE]/16">
        <div className="absolute inset-8 rounded-full border border-[#F3F3EE]/8" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#F3F3EE]/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#F3F3EE]/10" />
        <span className="absolute left-[54%] top-[44%] h-2 w-2 rounded-full bg-[#C6F135]" />
      </div>
    </div>
  );
}

export function NeuralFallback({ activeId = "ai" }: { activeId?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#141418]">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#C6F135]/40">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6F135]">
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
      className="flex h-full w-full items-center justify-center bg-[#0E0E11]"
    >
      <div className="h-24 w-24 rotate-12 border border-[#F3F3EE]/20" />
    </div>
  );
}

export function ProcessEnergyFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#141418]"
    >
      <div className="h-px w-full bg-[#C6F135]/45" />
    </div>
  );
}

export function PortalFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#0E0E11]"
    >
      <div className="h-56 w-56 rounded-full border border-[#C6F135]/30" />
    </div>
  );
}
